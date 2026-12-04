---
title: Diamond Scribe
slug: diamond-scribe
tagline: Offline-first digital baseball scorekeeping following official FIBS rules.
proves: I can turn complex domain rules into reliable software.
ownership: own
status: in-development
stack: ["TypeScript", "Next.js", "Drizzle", "PostgreSQL", "IndexedDB"]
order: 5
accent: "#64748b"
---

The problem

Baseball scorekeeping follows detailed official rules (FIBS) that generic apps don't encode, and ballparks often lack reliable network. Scorekeepers need an offline-first tool that still produces official scoresheets.

What I built

- Event-sourced scoring engine in TypeScript with an extensive test suite
- Local-first (IndexedDB) with sync when the connection returns
- Next.js API with Drizzle and PostgreSQL
- Generates official PDF scoresheets

What this means for you

Complex domain rules become reliable, tested software — and the app keeps working even without a network connection.
