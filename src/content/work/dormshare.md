---
title: DormShare
order: 5
tagline: Need it? Rent it. Have it? Earn from it.
summary: A rental marketplace for verified NYU students, built by a team of six over a semester of sprints. I made more commits than anyone on the team and owned most of the accounts, sessions and persistence work.
context: NYU Agile Software Development · Team of 6
role: Accounts, authentication, persistence and seed data
when: Fall 2026
team:
  - { name: Samuel Evan, href: 'https://github.com/Samuel-Evan-s' }
  - { name: Muhammad Sheharyar Ullah Khan, href: 'https://github.com/SherryKhanW' }
  - { name: Omer Hayat, href: 'https://github.com/OmerNYU' }
  - { name: Aayan Ebrahim, href: 'https://github.com/aayan801' }
  - { name: Yutong Tang, href: 'https://github.com/yutong-tang' }
stack: [React, Vite, Tailwind CSS, Node.js, Express, MongoDB Atlas, JWT]
flow: [Request, Agree terms, Pick up, Return, Review]
links:
  - { label: Code, href: 'https://github.com/agile-students-fall2026/generic-mern-stack-project-dormshare' }
facts:
  - { value: '219', label: 'commits from me, the most on the team' }
  - { value: '8', label: wireframed flows before any code }
  - { value: '6', label: people, sprint by sprint }
visual: dormshare
images:
  - src: ../../assets/work/dormshare-find.png
    alt: 'Four wireframe screens for finding an item: browse, no results, item details for a portable projector, and choosing a rental period.'
    caption: One of the eight wireframe flows from Sprint 0.
    kind: wide
  - src: ../../assets/work/dormshare-pickup.png
    alt: Wireframe screens for booking, pickup and return.
    caption: Booking, pickup and return.
  - src: ../../assets/work/dormshare-app-map.png
    alt: DormShare's app map, showing how every screen connects.
    caption: The app map we planned the sprints around.
---

## The idea

Students often need something for a weekend: a projector, a drill, a tent. Buying one is wasteful when someone down the hall already owns it. Existing marketplaces are built for buying and selling, not borrowing with agreed terms. DormShare is built around temporary access. Verified NYU students list items, agree on terms, record pickup and return, and review each other afterwards.

## How we worked

The course ran like a real agile team. Sprint 0 produced the user flows, wireframes, a clickable prototype and our working agreements. After that, every feature went through sprint planning, a feature branch and a reviewed pull request.

## My part

I spent most of the semester on the parts users never see until they break.

- **Accounts and sessions.** JWT authorisation with sessions that restore properly on the frontend, revocation, guarded routes, and a clear message when an active session is rejected.
- **Password recovery that holds up.** Recovery state persisted in MongoDB with attempt limits, transactional guards so a recovery code can't be used twice, serialised state changes, and verified behaviour across backend restarts and separate Atlas instances.
- **Signup verification.** Verification emails that survive restarts, with resend, and privacy protections on the resend flow.
- **Persistence.** Moved saved items, reports, notification read-state and quick-borrow requests from memory into the database, and had the app bootstrap from it.
- **Shared seed data.** A seed framework so the whole team developed against the same realistic accounts and listings.
