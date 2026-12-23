---
title: trckl.eu
slug: trckl
tagline: A cookieless link shortener I designed, built and run, hosted in the EU.
proves: "Built and run by me, from billing to the production pipeline."
ownership: own
status: live
url: https://trckl.eu
trackingUrl: https://trckl.eu/ra-trckl
stack: ["Bun", "Hono", "TypeScript", "PostgreSQL", "Redis", "Polar"]
highlights: ["No cookies on redirects", "No raw IPs in analytics", "Daily rotating salt"]
cover: ../../assets/projects/trckl.png
order: 1
featured: true
accent: "#34d399"
seoTitle: "Building cookieless link analytics: the trckl.eu case study"
seoDescription: "How I built trckl.eu: counting unique clicks without cookies or IP addresses in the analytics, using a daily rotating salt, Bun, PostgreSQL and Redis."
applicationCategory: BusinessApplication
published: 2026-12-04
updated: 2026-12-23
---

I designed, built and run [trckl.eu](https://trckl.eu/), a link shortener with analytics hosted in the EU. This page is about how the click counting works without cookies, and what I gave up for it.

## The problem: counting unique clicks without identifying anyone

Total clicks are easy. Unique clicks need to recognise a repeat visitor, normally with a cookie or a stored IP address. I wanted neither, because both put work on the customer's privacy team.

## How cookieless click counting works

1. On a click the server reads the IP address and the browser user agent.
2. It joins them with a random 16-byte salt and computes a SHA-256 hash.
3. The hash is saved with the click, together with country, device type, traffic source and UTM tags. The IP address and the full user agent are not.
4. The salt lives in Redis and expires at midnight UTC, so the same person gets a different hash the next day.

```ts
const salt = await getDailySalt(); // random, expires at midnight UTC
const dayHash = createHash('sha256').update(`${ip}:${ua}:${salt}`).digest('hex');
```

Once the salt has expired, yesterday's hashes can no longer be recomputed from an IP address.

## What this design gives up

A visitor who returns the next day counts as new, so there are no weekly or monthly unique visitors and no returning-visitor report. Two people behind the same IP address with the same browser count as one. I accepted that: a daily unique count answers the question most links need answered.

## Keeping the redirect fast and safe

Redis is checked first, PostgreSQL is the fallback, and a found link is cached for one hour. The click is recorded without making the visitor wait; if recording fails, the redirect still works. Country comes from a local GeoLite2 database, so no visitor data goes to an outside geolocation service. Public redirects are rate limited per IP address: that counter does hold the address, in Redis, for one minute, and never reaches the analytics.

## How I check that the privacy claims stay true

Automated tests cover the promises one by one: a redirect must not set a cookie, the clicks table must not contain a raw IP address, the hash must be 64 hexadecimal characters, the referrer must be a domain and never a full address.

Before production, a script runs type checks, unit tests and an end-to-end suite against a staging copy; if one fails, nothing is released.

## Running it as a product

I also run everything around the code: billing through Polar, four interface languages, hosting in Milan, a public data processing agreement. The reasoning about hosting and jurisdiction is on the [trckl.eu legal architecture page](https://trckl.eu/legal-architecture/). The visit buttons on this site are trckl links too. The same approach to personal data shaped [Dugout, my team attendance app](/work/dugout/).
