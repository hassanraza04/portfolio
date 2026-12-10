---
title: Niklo
order: 1
tagline: Everything to do in Karachi, besides eating.
summary: A carefully cleaned guide to making plans in Karachi, covering sport, screens, games, parks and culture. Behind the site is a pipeline that won't publish a place without enough public evidence that it's real.
context: Solo project · Live
role: Everything, from the scraper to the CDN
when: 2026
stack: [TypeScript, Next.js, Cloudflare Workers, D1, Python, DuckDB, dbt, GitHub Actions]
flow: [Public listings, Local scraper, DuckDB + dbt, Review, Static catalog, CDN]
links:
  - { label: Live site, href: 'https://niklo.nikloapp.workers.dev' }
  - { label: Code, href: 'https://github.com/hassanraza04/niklo' }
facts:
  - { value: '464', label: places on the live map }
  - { value: '1,500+', label: site visits }
  - { value: '2:00 AM', label: nightly refresh, Karachi time }
visual: karachi
images:
  - src: ../../assets/work/niklo-home.png
    alt: Niklo's home page. The headline reads "Everything to do in Karachi, besides eating", above cards for Sports & Active, Entertainment, Outdoors & Adventure and Culture.
    caption: The home page. The Urdu line above the headline asks the question every group chat in Karachi asks.
  - src: ../../assets/work/niklo-map.png
    alt: Niklo's map page with filters for the four place types on the left, clustered pins over Karachi in the middle, and a list of visible places on the right.
    caption: The map. Every pin comes from the reviewed catalog, filtered by type and distance.
  - src: ../../assets/work/niklo-mobile.png
    alt: Niklo's home page on a phone.
    kind: mobile
---

## Why I built it

Karachi isn't short of things to do. The hard part is finding them. Listings are scattered across map apps, social pages and word of mouth, and the same place turns up three times under three spellings. I wanted one place to look when someone asks *yaar, kya karein?* (so, what should we do?), and I wanted to be able to trust what it said.

So Niklo is opinionated about data quality. It favours real places with enough public evidence, removes duplicates and poor imports, keeps its images cached locally, and makes it easy to sort by type, rating, popularity and distance.

## How the data gets there

Collection runs are deliberate and local. The pipeline loads what the scraper finds into DuckDB, cleans and validates it with dbt, and exports a reviewed seed to Cloudflare D1. From that seed it generates static catalog files that Cloudflare serves from the CDN.

D1 is a validation and export step, not something the live site depends on. Public pages are prerendered and served from a read-only static cache before the Next.js server even loads. Only the contact form stays dynamic, so Turnstile can check submissions and the site can send email.

## Two update workflows, on purpose

1. **Daily refresh.** Every night at 2:00 AM Karachi time, a GitHub Actions job checks a rotating batch of existing listings and updates safe facts, like hours and ratings, for exact matches. It never publishes a new place. Changes to a place's identity, location, category or status go to review, and every run keeps its report as an artifact. The job has made more commits to the repo than I have.
2. **Rare discovery.** New candidates go into a separate queue. Each one needs a manual evidence review before it joins the live listing.

## Things I was strict about

- Public business facts only: names, addresses, hours, ratings and review counts. Review text is never rehosted.
- Images are downloaded into the repository, never hotlinked from map services or venue websites.
- Search has checked-in regression cases, so noisy matches don't float to the top.
- CI runs the same checks on every push: unit tests, lint, build, seed checks, customer-flow checks and release checks.

## What visitors get

Browse by type, search across venues and areas, see ratings and opening hours, sort by distance from your location or a familiar landmark, build a shortlist and share it. For groups that really can't decide, there's a spin wheel.
