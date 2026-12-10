---
title: Spend Memory
order: 2
tagline: Your bank statements, as a private record you can actually question.
summary: A local-first explorer that turns CSV and PDF statements into a searchable transaction history. When spending changes, it shows you the exact transactions behind the change. Nothing leaves your computer.
context: Solo project · Open source
role: Design, backend, data models, frontend and evaluation
when: 2026
stack: [Python, FastAPI, DuckDB, dbt, Tesseract OCR, Next.js, Docker, Playwright]
flow: [CSV or PDF, Isolated parser, Raw rows, dbt reconciliation, Trusted mart, Local API, Next.js]
links:
  - { label: Code, href: 'https://github.com/hassanraza04/spend-memory' }
facts:
  - { value: '864', label: transactions in the synthetic test ledger }
  - { value: '2.06 s', label: to import all of them on an M2 MacBook Air }
  - { value: '0', label: remote calls. No cloud, bank logins or trackers }
visual: spend
images:
  - src: ../../assets/work/spend-desktop.png
    alt: Spend Memory's "This month" view, headed "What happened this month?", with sent, received and net flow totals in AED for January 2026.
    caption: The monthly view, running on the synthetic demo data that ships with the repo.
  - src: ../../assets/work/spend-mobile.png
    alt: The same monthly view on a phone.
    kind: mobile
---

## The idea

Most money apps want your bank login and send your data somewhere you can't see. I wanted the opposite: drop in a statement, keep everything on your own machine, and get answers you can check. If the app says you spent more this month, it should show you which transactions did it, not a chart you just have to believe.

## Rules I didn't bend

- **Money is never a float.** Amounts are stored as signed integers in minor units (fils, cents), and no amount is ever calculated by a model or in floating point.
- **Raw stays raw.** Source rows are kept exactly as they came in. Only reconciled transactions count toward totals.
- **Heuristics suggest, people decide.** Merchant aliases, recurring payments, possible duplicates and unusual spending are notes you can review. They never quietly change a transaction or a total.

## Treating statements as untrusted input

Every file is validated first, then parsed in a separate worker process with input checks and resource limits. A malformed PDF fails on its own instead of taking the app down with it. Imports are idempotent and protected by file locks, so running the same import twice does nothing the second time. Scanned statements go through OCR; receipt images and screenshots are experimental and off by default.

After parsing, dbt normalises amounts and directions, reconciles the import, and builds the trusted tables the app reads from. Enrichment, like merchant names, categories and recurring patterns, only runs after reconciliation and is stored separately from the financial facts.

## Measured, with honest caveats

The repo includes a reproducible evaluation on an 864-row synthetic ledger I built for it.

| Measure | Result |
| --- | ---: |
| Extraction field precision / recall | 100% / 100% |
| Exact amount accuracy and reconciliation rate | 100% / 100% |
| Held-out merchant precision / recall / coverage | 100% / 100% / 100% |
| Recurring payment precision / recall | 100% / 100% |
| Search Recall@5, MRR, filter correctness | 100% / 100% / 100% |

Perfect scores on data I designed show the system does what it claims, not that it can read every bank's format. The two PDF parsers are there to prove the extension boundary works. Importing all 864 transactions took 2,063 ms on an M2 MacBook Air, and the fixed 50-query search suite ran in 0.59 ms.

## Adding a bank

A new statement format is a parser with a stable ID and version, synthetic conformance data, and a registry entry. Parsers can't calculate money, write to storage, or silently fix a source row.
