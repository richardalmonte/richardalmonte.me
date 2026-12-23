---
title: Rendrixa
slug: rendrixa
tagline: "The real-time 3D configurator engine I built, behind the Almonte Originals glove configurator."
proves: "Built and owned by me, so it can be shaped around the product."
ownership: own
# rendrixa.com is live but has no landing page yet: add `url` once it does.
# TODO(Richard): add a cover screenshot
status: live
stack: ["React Three Fiber", "three.js", "Bun", "PostgreSQL", "Next.js", "Cloudflare R2"]
highlights: ["Own 3D engine", "Formerly visi3d", "Powers Almonte Originals"]
order: 3
featured: true
pairWith: almonte-originals
accent: "#6366f1"
seoTitle: "Building a real-time 3D product configurator engine: Rendrixa"
seoDescription: "How I built Rendrixa, a browser 3D configurator engine: first load cut from 78 MB to about 4 MB, and a viewer that knows nothing about the product."
applicationCategory: DesignApplication
published: 2026-12-04
updated: 2026-12-23
---

Rendrixa is the real-time 3D engine I built for product configurators that run in the browser. It powers the custom glove configurator of [Almonte Originals](/work/almonte-originals/). It was formerly named visi3d. This page is about load time, messy 3D files, and what I left out on purpose.

## The problem: a 3D model is not a configurator

Customers need to change a part, a colour or a text and see it at once. The 3D files come from suppliers, are heavy, and are named differently every time.

## From 78 MB to about 4 MB on first load

A glove has one body and many styles of web, the part between thumb and index finger. In a single file the model weighed 78 MB. The download was not the main cost: the browser spent its time reading every web to show one. I split the model: the body loads once, then one web at a time. The first load is about 4 MB, and changing style downloads less than 1 MB. Styles already seen stay in memory, so going back is immediate.

## Finding stray objects without trusting names

Supplier files can contain leftovers from the modelling software, such as a default cube large enough to cover the whole product. Names do not help, because every supplier uses different ones. The pipeline measures every piece, takes the median size as reference, and treats very large, very simple shapes as intruders.

## A viewer that knows nothing about gloves

The viewer receives a configuration from the page that hosts it, through browser messages: for each parameter a type, a value and the piece it applies to. So the same viewer can show another product. Types of parameter: colour, choice, part, text, image, on/off.

## What I left out

Rendrixa does not handle orders, payments or shipping. It produces a configuration that the shop uses in its own system. Every shop already has one, and supporting them all would have become the real product. Trade-off: each shop needs some integration work, and preparing a new product still takes manual work on the model.

## Fewer outside services

The decoders for compressed models and textures, and the fonts, are served from the same place as the viewer, so loading does not depend on an outside CDN.
