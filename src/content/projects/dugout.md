---
title: Dugout
slug: dugout
tagline: "An attendance app for sports teams that I designed, built and run, made to work without signal."
proves: "Owner, admin and coach roles, designed around how a club works."
ownership: own
status: live
url: https://dugout.richardalmonte.me
trackingUrl: https://trckl.eu/ra-dugout
stack: [".NET 10", "React", "TypeScript", "Docker", "Cloudflare Tunnel"]
highlights: ["Granular roles", "PWA", "EU services"]
cover: ../../assets/projects/dugout.png
order: 4
accent: "#fbbf24"
seoTitle: "Building an offline team attendance app: the Dugout case study"
seoDescription: "How I built Dugout: roll call that works offline, two layers of data isolation between clubs with PostgreSQL row-level security, .NET 10 and React."
applicationCategory: SportsApplication
published: 2026-12-04
updated: 2026-12-23
---

I designed, built and run [Dugout](https://dugout.richardalmonte.me/), an attendance app for sports teams and their staff. This page is about two hard parts: a roll call that works without signal, and keeping each club's data separate.

## The problem: roll call happens on the field

A coach takes attendance on a phone, at the start of practice, with players arriving. The target I set is a 15-player roll call in 30 seconds or less. Every player starts unmarked, so nobody is counted as present by default. One tap switches between present and absent.

## A roll call that works offline

1. Each change is saved on the phone in IndexedDB, in a queue.
2. A sync worker sends the queue when the connection returns, waiting longer after each failure.
3. Each request carries an idempotency key, so a repeated request is not applied twice.

The coach sees when changes are still waiting to be sent.

## Two barriers between one club and another

The players can be minors, so one forgotten filter must not show a club's data to another club. The first barrier is in the application: Entity Framework Core filters every query by organisation. The second is in the database: PostgreSQL row-level security applies the same rule on its own, inside each transaction. Cost: every read must run in a transaction that declares the organisation, otherwise the database returns nothing. I prefer an empty page to a leak.

## Collecting less data

A player has a name, an optional nickname and jersey number, and the dates of joining and leaving. No birth date and no photo. Product analytics run without cookies.

## Roles that follow a real club

Owner, admin and coach, with granular permissions, because a club is not organised like a company.

## How I check it

The backend is .NET 10, the app is a React and TypeScript PWA. Integration tests run against a real PostgreSQL database. A dedicated set of tests creates two organisations and checks that one can never see the other's data.

I use the same care for click data in [trckl.eu, my cookieless link shortener](/work/trckl/).
