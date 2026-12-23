---
title: Diamond Scribe
slug: diamond-scribe
# TODO(Richard): add a cover screenshot
tagline: "An offline-first baseball scorekeeping app I designed and built around the official FIBS rules."
proves: "The official rules live in a tested engine, and it works offline."
ownership: own
status: beta
url: https://scorer.richardalmonte.me
trackingUrl: https://trckl.eu/ra-scorer
stack: ["TypeScript", "Next.js", "Drizzle", "PostgreSQL", "IndexedDB", "pdf-lib"]
highlights: ["Event-sourced", "Local-first", "Official PDF scoresheets"]
order: 5
accent: "#64748b"
seoTitle: "Building an offline baseball scorekeeping app with event sourcing"
seoDescription: "How I built Diamond Scribe: every play is an event, the game is replayed from the log, and scoring keeps working without a connection."
applicationCategory: SportsApplication
published: 2026-12-04
updated: 2026-12-23
---

I designed and built [Diamond Scribe](https://scorer.richardalmonte.me/), an app to score baseball games by the official rules of FIBS, the Italian baseball and softball federation. It is in beta. This page is about storing a game as a list of events and scoring without a connection.

## The problem: one wrong play changes the whole scoresheet

Scoring follows detailed official rules. One play affects runners, outs, the inning and the statistics of several players, and a mistake is often noticed later. A ball field may have no signal.

## Every play is an event

The app does not save the score as the truth. It saves the setup of the game and an ordered list of events. A TypeScript engine replays the list and derives everything else: the current state, the box score and the scoresheet are all projections of the same events. So the numbers cannot disagree with each other.

## Scoring without a connection

During a game the source of truth is the device. Each action is written to IndexedDB in the browser. The server is a replica in the background: a sync loop sends the events when the network allows, and the app remembers how many the server has confirmed.

## What happens when the log breaks

If a stored list cannot be replayed, the app finds the longest part from the start that still works and recovers the game from there, instead of losing it. Trade-off: replay needs every rule to stay compatible with games already saved.

## How I check the rules

The engine is separate from the interface, so rules can be tested without a screen. Tests cover walks and hit by pitch, strikeouts, fielder's choices and double plays, sacrifices and errors, substitutions, runner events, inning changes, and one complete reference game. The PDF scoresheet has its own rendering tests.

## What comes next

I am rewriting it as a new version, with what this one taught me. The offline approach is also in [Dugout, my attendance app for teams](/work/dugout/).
