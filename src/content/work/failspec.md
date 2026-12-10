---
title: FailSpec
order: 6
tagline: Turn "this is broken" into a failing test you can trust.
summary: Built at OpenAI Build Week 2026. FailSpec reads a bug report for a local React or Next.js app and produces one Playwright regression test, with evidence. The model writes the test. Plain, deterministic code decides whether the bug was actually reproduced.
context: OpenAI Build Week 2026 · Team of 3
role: Codex investigation, evidence model and verification
when: July 2026
team:
  - { name: Omer Hayat, href: 'https://github.com/OmerNYU' }
  - { name: Sheharyar Khan, href: 'https://github.com/Sheharyar-Khan14324' }
stack: [TypeScript, React, Vite, Express, Playwright, OpenAI Codex]
flow: [Bug report, Isolated worktree, Hypothesis, Generated test, Controlled run, Verdict]
links:
  - { label: Code, href: 'https://github.com/OmerNYU/FailSpec' }
facts:
  - { value: '1', label: test per report, on purpose }
  - { value: '4', label: possible verdicts }
visual: failspec
---

## The problem

A bug report says checkout is broken. Before anyone changes code, the team needs a failure they can reproduce. Writing that first test is tedious, and a model that writes a test and then declares it worked isn't evidence of anything.

## How it works

1. Collect what was reported and what was expected.
2. Check that the local repository is trusted, then create an isolated Git worktree to work in.
3. Codex inspects the repository, forms a hypothesis about how to reproduce the bug, and writes one constrained Playwright test.
4. The test is staged and run by a controlled runner.
5. Execution evidence is sanitised and classified into a deterministic verdict: **verified**, **partial evidence**, **not reproduced** or **execution error**.

It runs locally. It never uploads the repository or runs code from anywhere else.

## My part

- The Codex executor and the investigation flow around it.
- The evidence contracts for the analysis step, how evidence is persisted, and validation of every file path it touches.
- Verification: sanitising the signals the classifier reads and tightening what counts as evidence.
- The policy that constrains what a generated test is allowed to contain.
- The Devpost write-up.

## Why the split matters

The model is good at reading an unfamiliar codebase and guessing how a bug could be triggered. It's not a reliable judge of whether it succeeded. Keeping the verdict in ordinary code means a "verified" result is something you can actually rely on.
