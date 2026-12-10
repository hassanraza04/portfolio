---
title: Recurve
order: 7
tagline: Know your recurring revenue cold.
summary: Subscription analytics built the way a data team would build it. Stripe-shaped billing data goes through dbt models into MRR, ARR, movement waterfalls, cohort retention, NRR and a risk score that explains itself.
context: Solo project · In progress
role: Everything
when: 2026
stack: [Python, DuckDB, dbt, Dagster, PostgreSQL, FastAPI, Next.js, Docker]
flow: [Billing data, dbt staging, Intermediate models, Marts, Metrics API, Dashboard]
links:
  - { label: Code, href: 'https://github.com/hassanraza04/recurve' }
facts:
  - { value: '$65,977', label: June MRR in the demo tenant }
  - { value: '103.7%', label: net revenue retention }
  - { value: '2', label: isolated demo tenants }
visual: recurve
---

## Why

Subscription metrics look simple until you compute them yourself. An upgrade halfway through the month, a failed invoice, a customer who churns and then comes back: each one changes what MRR means. Recurve is my attempt to do it properly, from raw billing data to the dashboard, on a stack a real data team would recognise.

## What it computes

- MRR and ARR, with the monthly movement split into new, expansion, reactivation, contraction and churn.
- Cohort retention by signup month.
- Net and gross revenue retention.
- An account-risk score that explains itself. Every score comes with reason codes like *failed invoice* or *recent contraction*, so nobody has to trust a number on its own.

## How it's built

- A deterministic seeder generates Stripe-shaped billing data for two separate tenants, so every run gives the same numbers.
- dbt staging, intermediate models and marts, with data-quality tests on the way.
- Dagster runs the local pipeline.
- A read-only FastAPI metrics API reads DuckDB marts locally and static JSON for the hosted demo.
- A Next.js dashboard sits on top.
- A Postgres schema is already in place for future sign-in and Stripe connections.

## Status

The first six milestones are done: a reproducible stack and CI, the deterministic seeder, dbt models and tests, the metrics API, the dashboard, and the risk heuristic. Deployment and a final audit come next. Live Stripe keys are deliberately not supported; Stripe test-mode ingest is future work.

All the numbers on this page come from synthetic demo data.
