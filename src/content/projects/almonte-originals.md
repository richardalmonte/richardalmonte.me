---
title: Almonte Originals
slug: almonte-originals
tagline: "My custom baseball glove brand, with a 3D configurator instead of a catalogue."
proves: "Its 3D configurator runs on Rendrixa, my own engine."
ownership: own
status: live
url: https://almonteoriginals.com
trackingUrl: https://trckl.eu/ra-almonte
stack: ["Vite", "i18next", "Cloudflare", "Netlify", "Odoo"]
highlights: ["3D glove configurator", "Request and quote flow", "Odoo backend"]
cover: ../../assets/projects/almonte-originals.png
order: 2
featured: true
pairWith: rendrixa
accent: "#d97706"
seoTitle: "Selling custom baseball gloves with a 3D configurator: case study"
seoDescription: "How I built Almonte Originals, a custom baseball glove brand: a 3D configurator, a request instead of a cart, and Odoo behind it."
published: 2026-12-04
updated: 2026-12-23
---

[Almonte Originals](https://almonteoriginals.com/) is my own brand of custom baseball gloves. I built the site, the 3D configurator and the systems behind it. This page is about selling a product that does not exist until a customer designs it.

## The problem: a custom glove has no product photo

A custom glove is made of many choices, and every combination looks different. Static photos show one of them. Customers want to see their own glove before they ask for it.

## A 3D configurator instead of a catalogue

The customer changes the glove in 3D in the browser and sees each choice at once. The 3D part runs on [Rendrixa, the engine I built](/work/rendrixa/). I kept the engine separate from the brand: Rendrixa knows about pieces and colours, Almonte Originals decides what a glove can be.

## A request, not a cart

The configuration becomes a request for a quote, not an immediate payment. A custom glove deserves a check by a person before production. Trade-off: it is slower than a buy button, and some people will not wait. For a made-to-order product I prefer a confirmed request to an order that has to be corrected.

## Odoo behind the site

Products and sales are kept in Odoo, an open-source business system. A request from the configurator first reaches an admin panel I built, where I can review it and export it as a PDF. Keeping my own site in front means design and speed do not depend on the business system.

## One set of texts, two languages

The site is in English and Italian. The page and the function that sends the confirmation email read the same translation files, so a visitor gets the email in the language of the page. Signing up twice with the same address does not create a second record.

## What I learn as the owner

I am the developer and the client. Every technical choice comes back to me as a cost or as a customer's question. It is the reason I build products instead of only writing code.
