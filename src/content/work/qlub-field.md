---
title: Qlub Field
order: 3
tagline: A sales app that keeps working when the signal doesn't.
summary: I built this on my own during my internship. It's an iPhone app, a website and a backend for Qlub's US field-sales team. Every account is on a map, visit check-ins and call logs save straight to HubSpot under the rep's own name, and anything logged offline waits on the phone until it can be sent.
context: Solo build at Qlub · Internal tool
role: Built it on my own, from spec to pilot
when: 2026
stack: [TypeScript, React Native, Expo, Supabase, PostgreSQL, HubSpot API, Cloudflare Pages, Sentry]
flow: [Rep's iPhone, Offline queue, Supabase backend, HubSpot]
facts:
  - { value: 'Solo', label: 'iPhone app, website and backend, spec to pilot' }
  - { value: '1', label: sign-in per rep, with their own HubSpot account }
visual: qlub
---

## Context

Field reps spend the day visiting restaurants. Between visits they need to see their accounts on a map, log what happened, and move on, often somewhere with poor reception. I built Qlub Field during my internship to replace the tool the team had been using.

It's an internal tool, so this page sticks to what it does and how it's engineered. There are no screenshots or internal numbers here.

## What it does

- A map of every US account, coloured and filtered by deal stage, rep, days since the last visit, and follow-up date.
- Account pages where edits follow HubSpot's own field rules, plus visit check-ins and call logging.
- Each account's full history, pulled from HubSpot.
- A lead finder, route planning and a calendar.
- Phone reminders for follow-ups, today's route and changes that haven't been sent yet.
- A website with the same accounts table and map, for when a laptop is easier.

## The hard part: writes that survive bad signal

Every edit, check-in and call goes into a queue on the phone first. When there's signal, the queue drains to the backend, which signs the change with the rep's own HubSpot account through OAuth and passes it on. Getting that right meant answering a few questions properly:

- **What if a send is retried?** Every operation carries an idempotency key, so a retry after a dropped connection can't log the same visit twice.
- **What if it keeps failing?** Failed sends retry with backoff, and the phone shows exactly what's still waiting.
- **What if someone else edited the record?** Before writing, the backend checks whether the record changed in HubSpot since the rep last saw it, instead of overwriting a colleague's update.
- **What about HubSpot's limits?** Writes are paced to stay inside the API's rate limits.

## Where it stands

The app works against live HubSpot data, with crash reporting on both the app and the backend. A pilot on real iPhones is next.
