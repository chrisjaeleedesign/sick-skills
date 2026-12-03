import json
from pathlib import Path
import tempfile
import unittest
import os
from unittest.mock import patch
from compact import read_sources, load_local_key, normalize, run_compaction

class CompactionTests(unittest.TestCase):
    def test_local_key_and_environment_precedence(self):
        with tempfile.TemporaryDirectory() as directory, patch.dict(os.environ, {}, clear=True):
            path = Path(directory) / '.env'
            path.write_text('OTHER_KEY=ignored\nexport TYPESAFE_API_KEY="test-key" # comment\n')
            load_local_key(path)
            self.assertEqual(os.environ['TYPESAFE_API_KEY'], 'test-key')
            self.assertNotIn('OTHER_KEY', os.environ)
            os.environ['TYPESAFE_API_KEY'] = 'environment-key'
            load_local_key(path)
            self.assertEqual(os.environ['TYPESAFE_API_KEY'], 'environment-key')

    def test_both_formats_and_unicode(self):
        rows=[{'type':'response_item','payload':{'type':'message','role':'user','content':[{'type':'input_text','text':'Exact\u2028quote'}]}},
              {'type':'response_item','payload':{'type':'custom_tool_call','call_id':'a','name':'exec','input':'read file'}},
              {'type':'response_item','payload':{'type':'custom_tool_call_output','call_id':'a','output':[{'type':'input_text','text':'result'}]}},
              {'message':{'role':'assistant','content':[{'type':'text','text':'Prose'},{'type':'tool_use','id':'b','name':'Read','input':{}}]}},
              {'message':{'role':'user','content':[{'type':'tool_result','tool_use_id':'b','content':'result'}]}}]
        with tempfile.TemporaryDirectory() as d:
            path=Path(d)/'source.jsonl';original='\n'.join(json.dumps(r,ensure_ascii=False) for r in rows);path.write_text(original)
            records,pairs,gaps=read_sources([path])
            self.assertEqual(len(records),5)
            self.assertEqual(len(pairs),2)
            self.assertEqual(path.read_text(),original)
            units,excluded=normalize(records,pairs)
            self.assertIn('Exact\u2028quote',[u['text'] for u in units])
            self.assertIn('Prose',[u['text'] for u in units])
            self.assertEqual(sum(u['kind']=='tool' for u in units),2)


def unit(i,role,text):
    return {'id':i,'kind':'message' if role!='tool' else 'tool','role':role,'text':text,'sources':[{'source':'fixture','line':1,'block':None,'timestamp':'2026-09-25T00:00:00Z'}]}

class RoutingTests(unittest.TestCase):
    def test_snapshot_dedup_keeps_unique_context(self):
        message={'type':'message','id':'m1','role':'user','content':[{'type':'input_text','text':'Exact original'}]}
        unique={'type':'message','id':'m2','role':'assistant','content':[{'type':'output_text','text':'Earlier unique context'}]}
        records=[{'source':'fixture','line':1,'record':{'type':'response_item','payload':message}},
                 {'source':'fixture','line':2,'record':{'type':'compacted','payload':{'replacement_history':[message,unique],'guardian_history':[message,unique]}}}]
        units,exclusions=normalize(records,{})
        self.assertEqual([u['text'] for u in units],['Exact original','Earlier unique context'])
        self.assertIsNone(units[1]['sources'][0]['timestamp'])
        self.assertEqual(units[1]['sources'][0]['snapshot_path'],'replacement_history[1]')

    def router(self,body):
        answers={}
        for c in body['state']['candidates']:
            relevant=0.9 if 'mesh' in c['text'] else 0.1
            answers['relevant_'+c['id']]={'type':'noul','noul':relevant}
            answers['exact_'+c['id']]={'type':'noul','noul':0.1}
        return {'answers':answers}

    def test_prompt_routing_and_original_quotes(self):
        units=[unit('a','user','Check the mesh, exactly.'),unit('b','user','Unrelated funding thought'),unit('c','tool','Progress. '*100+'mesh: 71 tests passed; physical test pending.')]
        seen=[]
        def summary(batch,prompt,model):
            seen.extend(batch)
            return {'summaries':[{'id':u['id'],'summary':'mesh: 71 tests passed; physical test pending.'} for u in batch]},{}
        output,d,_=run_compaction(units,'Only mesh validation',True,'test',self.router,summary)
        self.assertEqual([u['id'] for u in output],['a','c'])
        self.assertEqual(output[0]['text'],units[0]['text'])
        self.assertEqual(seen[0]['text'],units[2]['text'])
        self.assertTrue(output[1]['generated_summary'])
        output,_,_=run_compaction(units,'General review',False,'test',self.router,summary)
        self.assertIn('b',[u['id'] for u in output])

    def test_failures_keep_originals(self):
        units=[unit('a','tool','mesh '*200)]
        def fail(*args):raise RuntimeError('offline')
        for router,summary in [(fail,fail),(self.router,fail)]:
            output,d,_=run_compaction(units,'mesh',True,'test',router,summary)
            self.assertEqual(output[0]['text'],units[0]['text'])
            self.assertEqual(d['a']['action'],'keep')
        def bad_ids(*args):return {'summaries':[{'id':'wrong','summary':'invented'}]},{}
        output,d,_=run_compaction(units,'mesh',True,'test',self.router,bad_ids)
        self.assertEqual(d['a']['action'],'keep')

    def test_middle_of_long_candidate_is_classified(self):
        units=[unit('a','tool','x'*9000+' mesh '+'x'*9000)]
        def short(batch,*args):return {'summaries':[{'id':'a','summary':'mesh'}]},{}
        output,d,_=run_compaction(units,'mesh only',True,'test',self.router,short)
        self.assertEqual(d['a']['chunks'],3)
        self.assertEqual(d['a']['action'],'summarize')

if __name__=='__main__':unittest.main()
