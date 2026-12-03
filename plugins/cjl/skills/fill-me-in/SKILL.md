---
name: fill-me-in
description: Bring Chris up to speed as a coworker joining the conversation now, so he can understand where the work stands and answer what waits on him. Use when he says "fill me in", asks where something stands, returns to a long thread, or says he does not understand something an agent handed him.
---

# Fill Me In

Write for a coworker who knows the company but has not seen this conversation. After reading, he should know where things stand and be able to answer anything waiting on him without asking what a word means.

Write the prose by the `matter-of-fact-writing` skill.

## Before Writing

Check the current state of what you will report: issues, pull requests, branches, running jobs. A thread can be out of date. Say what you checked; mark the rest "not checked".

## Shape

1. **Where it stands:** the goal and how far along it is, in one or two sentences.
2. **What happened:** grouped by result, not told in order. Each "done" names the check behind it.
3. **What is still moving:** what is running and what it waits on.
4. **What waits on him.** For each decision:
   - what the thing is, in plain words;
   - how it came up;
   - what a yes changes and what a no changes;
   - the agent's suggestion, marked as a suggestion.

Leave out a part that would be empty. Size the answer to the question: one decision gets a short block; "where are we" on a week of work gets the whole shape.

## Rules

- Explain every file, setting, command, branch, tag, server or term the first time it appears: what it does, not only what it is called. Drop the name if the sentence works without it.
- Give each issue's or pull request's title next to its number.
- Put the source next to every number.
- Report only. Do not act on what the fill-in finds.
