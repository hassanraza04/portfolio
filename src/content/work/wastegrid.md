---
title: WasteGrid
order: 4
tagline: From a photo of a rubbish pile to a crew on the way.
summary: An AI-assisted waste-response platform built at a hackathon. Residents report with a photo, the system assesses and prioritises it, organisers plan crew routes on real road travel times, and the resident hears back by iMessage.
context: Hackathon · Team of 4
role: Organiser dashboard, iMessage updates, model pilot, routing integration
when: October 2026
team:
  - { name: Omer Hayat, href: 'https://github.com/OmerNYU' }
  - { name: Muhammad Sheharyar Ullah Khan, href: 'https://github.com/SherryKhanW' }
  - { name: Nikolas Nemergut, href: 'https://github.com/NemergutN' }
stack: [Python, FastAPI, Supabase, React, Leaflet, Expo, React Native, Chalk, OSRM, Photon]
flow: [Report, Prioritise, Coordinate, Collect, Close the loop]
links:
  - { label: Code, href: 'https://github.com/hassanraza04/WasteGrid' }
facts:
  - { value: '3 days', label: from first commit to demo }
  - { value: '5', label: stages from report to resolved }
visual: wastegrid
images:
  - src: ../../assets/work/wastegrid-organizer.png
    alt: WasteGrid's organiser dashboard, headed "Every report. A clearer next step.", with cards for reports awaiting review, high-priority jobs, available crews and connected services.
    caption: The organiser workspace, shown with sample records.
---

## The problem

Someone spots waste blocking a footpath. They can take a photo, but someone else still has to work out where it is, how urgent it is, which crew can get there, and how to fit it into the day. Usually the person who reported it never hears what happened. WasteGrid connects all of those handoffs around a single report.

## How it works

- **Report.** Residents take a photo, add context and confirm the location on their phone. Submissions are saved, so a dropped connection doesn't lose them.
- **Prioritise.** Photo analysis through Chalk's model gateway picks out visible conditions, and explicit rules turn those into a priority. Suspected hazards, low confidence and possible duplicates go to a person.
- **Coordinate.** Organisers plan dispatch in a routing workspace using road travel times from OSRM, crew equipment and capacity, and work already underway. They see what doesn't fit and approve the plan themselves.
- **Collect.** Crews get ordered stops, start their jobs and report completion, with an optional cleanup photo.
- **Close the loop.** Residents can follow their report's progress, and can opt in to updates over iMessage.

## My part

- Connected the organiser dashboard to the hosted API, then reconciled the two dashboards the team had built in parallel into one.
- Built the iMessage status updates on Photon, including retries that never lose the outgoing message and handling for rejected sends.
- Ran the supervised pilot that put Chalk's photo assessment behind human review.
- Wired road-routing readiness into the organiser workspace.

## The principle

The model helps organise what comes in. People make every decision that commits a crew.
