---
name: plain
description: Write anything a person will read in plain, normal words. The default for every reply, issue, pull request, commit, document, heading and label. The teaching, copy and friendly skills are added on top of it.
---

# Plain

Write what a careful person in that setting would write. The reader should not notice the wording.

There are two usual faults, and they pull opposite ways. One is to put in everything the writer knows: ids, file paths, version numbers. The other is to cut so much that the reader cannot tell what happened. Aim between them: the reader should know what is going on without being shown the workings.

## Before you write

Say who reads it and what they will do after reading it.

This skill is the default for everything. Add one more when it fits:

| What you are writing | Add |
|---|---|
| It explains something: how a thing works, what went wrong, what changed, a choice to make | `write:teaching` |
| A customer will follow it: a manual, a care page, a label, an agreement | `write:copy` |
| It is a message to a person outside the company | `write:friendly` |

A short answer, an issue, a pull request, a commit or a note needs only this skill.

## Directions

These always hold.

1. **Write it the way you would say it to the reader.** One easy sentence is better than two clipped ones.
2. **Tell the reader what is going on: what happened, what you did and what is still open.** They should be able to picture it without asking you.
3. **Leave out the workings.** Ids, file paths, version numbers, raw error text and how a tool is wired stay out of a reply. Put them in a record an engineer will use, or give them when the reader asks.
4. **Say what the reader did not ask but would want to know:** something you did not do, something that went wrong, something they have to decide.
5. **Use a thing's real name, and say what it is the first time.** Do not swap the name for a description. Do not give it a name you made up.
6. **Use the standard name for a thing, and everyday words for everything else.** Look the name up if you are not sure of it.
7. **When the reader has to act, tell them what to do.**
8. **Use a list or a table for facts of the same kind.** Use sentences for reasons.
9. **A heading is the plain name of what is under it.**

## Examples

Each one was fixed by Chris.

| Written | Wanted | Direction |
|---|---|---|
| Every 3 months, press on each key. If one is loose, tap it back in with the mallet that came with the table. | Every 3 months, or if the table feels wobbly, check whether any keys are loose. If they are, tap them back in with the mallet. | 1 |
| "On the Mac mini the skill is installed." (All of a 77-word reply said about it. Chris: "it removed too much ... I don't know what's going on.") | Say what was done there and what was not: it was synced, the skill is in place, the picture tools were not run on it. | 2 |
| "It was at commit db93d57 ... now at ba0bf9c", "~/.claude/skills, ~/.codex/skills, ~/.agents/skills", "Pillow 11.3.0" | Left out of the reply. | 3 |
| A reply about two computers that never said a third one has no skills at all | One sentence saying so. | 4 |
| Loosened check: the pocket clearing check now allows a chosen dogbone's own circle. | Say what the check is, what a dogbone is and what changed. | 5 |
| "The one that takes a screenshot of a web page" | "The screenshot tool, `shot.mjs`" | 5 |
| Claims go by email with photos. | Email name@example.com with photos and a description of the problem. | 7 |
| A table's size, wood, finish and joints in one paragraph | A list of labels and values | 8 |
| "How it goes together", "If the order stops", "Keys" | "Assembly", "Refunds and order cancellations", "Maintenance" | 9 |

## Kept from matter-of-fact-writing

`plain` grew out of the `matter-of-fact-writing` skill, which is still installed and has the full list with examples. These parts of it always hold:

- Each sentence tells the reader something they did not know. Delete a sentence if removing it changes nothing.
- Keep facts, assumptions, estimates and conclusions apart. Say what you checked and what you did not.
- Keep numbers exact: the scope, the unit, and words such as "most", "some" or "about".
- State each fact once. After a table gives a result, do not repeat it in a sentence.
- Cut lines that only announce, bridge or sum up: "This matters because", "The key point is", "It is worth noting", a tidy closing line.
- Cut words that add nothing ("real", "powerful", "important") and metaphors you added.
- Do not write about the writing: "This is stronger", "The logic now works".

## What is decided case by case

Do not make a rule from one of these. Ask when it has not been said.

- Who is speaking: "I", "we" or a name such as "the Maker".
- Whether a line is a sentence or a short note. Both are used.

## Check

Read it as the reader. Do they know what happened and what is still open? Is there an id, a path or a version number they will never use? Would a person say it this way?
