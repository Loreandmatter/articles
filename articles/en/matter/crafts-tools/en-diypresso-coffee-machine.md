---
title: "diyPresso Coffee Machine"
slug: "en-diypresso-coffee-machine"
conceptId: "diypresso-masina-za-kafu"
description: "What you actually build in a diyPresso espresso-machine kit, why the official assembly order matters, how to recognise clean workmanship, and where open-source experimentation must give way to the current safety manual."
excerpt: "diyPresso is less interesting as a shortcut to cheap espresso than as a machine you can assemble, inspect and later understand. The craft is in alignment, routing, staged assembly and verification — not improvising around mains electricity or pressure."
legacyCategory: "zanati"
era: "lab"
topic: "zanati-alati"
subcategory: "alati"
year: 2022
region: "Europe"
country: "Netherlands"
originBasis: "documented-context"
originCountries: ["Netherlands"]
originCanonical: true
yearDisplay: "2022 — Bernard Hulshof and Pieter Raat publicly document starting the diyPresso project in October 2022 in the Netherlands; this is the project milestone, not the origin of espresso machines or DIY coffee makers"
originDisplay: "Netherlands — documented project-start context for diyPresso, without claiming a broader origin for self-built espresso machines"
tags: ["crafts", "tools", "modern methods", "energy", "espresso machines", "DIY", "safety"]
coverImage: "/images/en/lab/zanati-alati/en-diypresso-coffee-machine/cover.webp"
coverImageAlt: "diyPresso Coffee Machine"
gallery: []
sources:
  - title: "diyPresso One — Assembly Manual V1.1.4"
    url: "https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf"
  - title: "diyPresso — official website"
    url: "https://www.diypresso.com/"
  - title: "diyPresso — Quick Installation & User Guide"
    url: "https://www.diypresso.com/quick-installation-and-user-guide/"
  - title: "diyPresso/diyPresso-One — GitHub repository"
    url: "https://github.com/diyPresso/diyPresso-One"
  - title: "diyPresso-One v2.0.0 — GitHub release"
    url: "https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0"
  - title: "KoffieTcacao — diyPresso Two gets steam pipe"
    url: "https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/"
  - title: "Pieter Raat — diyPresso project launch and October 2022 start"
    url: "https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI"
language: "en"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
readTime: 10
featured: false
video:
  youtubeId: "jITehdEHGqI"
  title: "Homemade Espresso Machine"
  description: "Related video titled Homemade Espresso Machine. Original uploader, footage, components, controller, operating pressure, temperatures and electrical safeguards have not been independently verified. A maker build is not a certified appliance or a complete safe construction plan. Hot water or steam, pressure, mains electricity and food-contact materials require separately validated protections."
  url: "https://www.youtube.com/watch?v=jITehdEHGqI"
howToHeading: "How to approach a diyPresso One build as an assembly job"
---


<aside class="article-warning" role="note"><strong>This is a mains-powered machine with hot water and a pressurised hydraulic path.</strong> Use the current official assembly and user guides for the exact kit revision. Do not improvise mains wiring, defeat protective components, alter pressure-containing parts or treat open-source software safeguards as failsafe protection. If you are not competent to verify the electrical and pressure work required for your installation, have it checked by a qualified person before first power-up.</aside>

The interesting part of diyPresso is not that someone hands you raw copper and asks you to fabricate an espresso machine from first principles.

It is almost the opposite.

The precision parts already exist. Your job is to turn a box of frame members, panels, hydraulic components, sensors, electronics and fasteners into **one aligned machine whose mechanical, hydraulic and control systems agree with each other**.

The craft is in the orientation, fit, routing, sequencing and checking your work before the next subsystem hides it.

## What you are actually building

diyPresso One brings together an aluminium extrusion frame, stainless-steel and acrylic panels, an E61 lever group, a **0.6 L copper boiler**, a ULKA vibration pump, a **1.5 L reservoir**, a PT1000 temperature sensor, an Arduino MKR1010, a MAX31865 RTD interface, a load cell under the reservoir, and solid-state switching with its accompanying wiring harness.

Current One documentation specifies **230 V AC, 50 Hz**, **1300 W absorbed power**, an **18 kg** machine mass, and a pump range of **1–16 bar with a recommended 10 bar maximum**.

Those figures belong to the **One**.

The later diyPresso Two adds a separate steam system and has different electrical and physical specifications. Mixing the two models is exactly the kind of workshop error this guide is designed to prevent.

## diyPresso One and Two are not the same build

The Two retains self-assembly and open-source software, but adds milk steaming.

Current manufacturer materials specify a **1200 W thermoblock** for steam, **2500 W total power**, and a mass of **21 kg**. KoffieTcacao documented its presentation at the Amsterdam Coffee Festival in April 2026.

| Item | diyPresso One | diyPresso Two |
| --- | --- | --- |
| Brew heat | 0.6 L copper boiler | 0.6 L copper boiler |
| Steam | No integrated steam wand | 1200 W thermoblock + wand |
| Stated total power | 1300 W | 2500 W |
| Mass | 18 kg | 21 kg |
| Public documentation | One manual V1.1.4 available | Verify model-specific documentation |

Do not carry numbers, wiring assumptions or procedures from one model to the other simply because they look similar.

## The official build is six jobs, not one

The manual divides the One into six sections:

| Section | Steps | Estimate |
| --- | ---: | ---: |
| Frame | 30 | ~60 min |
| Electronic panel | 7 | ~20 min |
| Hardware | 11 | ~30 min |
| Front panel & boiler | 13 | ~60 min |
| Electronics | 11 | ~75 min |
| Side/top panels & tray | 16 | ~45 min |

The total is approximately **290 minutes — 4 h 50 min**.

The official website cites **around 7 hours**. Both are planning numbers, not speed targets. The manual sums nominal blocks; the wider figure leaves room to organize, inspect and correct.

**Do not turn assembly into a race.**

## Why the order matters

The frame goes first because every subsequent alignment relies upon it.

The electronic panel is mounted while open access exists. Pump, scale and internal hardware go in before panels restrict reach. Boiler and front panel align before final electronics and outer enclosure.

The sequence creates natural inspection windows.

That detail has a practical consequence: each assembly stage should leave visible whatever still needs to be verified. When an area is enclosed prematurely, a missing bolt, a pinched hose or an inverted part ceases to be an obvious mistake and becomes a costly teardown.

Treat every transition in accessibility as a checkpoint. Before a panel or the boiler conceals an area, compare it against the drawing and ensure you can explain the exact position of every component.

Before a screw is hidden, check the frame. Before wire bundles fill the rear cavity, inspect mechanical routing. Before closing panels, distinguish between parts that naturally align and parts forced into place by panel pressure.

The manual gives specific part orientations — such as load cell direction, boiler/panel alignment and electronic module mounting — because an asymmetrical part can appear assembled while remaining backwards.

## How to approach a diyPresso One build as an assembly job

1. **Lock down the revision before opening bags.** Match One kit revision, current manual, Quick Guide and intended firmware release. Do not build from obsolete screenshots.
2. **Inventory before fastening.** Separate extrusions, panels, fasteners, hydraulics, electronics and tools by assembly section.
3. **Build the frame as reference geometry.** Follow the sequence and check squareness and stability before moving on. Do not rely on later panels to pull a racked frame straight.
4. **Mechanically outfit the electronic panel while accessible.** Mount components in the specified orientation before chassis cavity space becomes cramped.
5. **Pre-install internal hardware cleanly.** Route pump, tubing and load cell wiring while connection points remain clearly visible and reachable.
6. **Align boiler and front panel.** Mount subassemblies, seating sealing faces and mechanical connections without preload before locking boiler fasteners.
7. **Treat mains wiring as revision-specific safety work.** Follow the exact manufacturer schematic without guessing connections or bypassing protections; protective earthing and electrical safety require a qualified check.
8. **Inspect before closing side panels.** Verify every fastener torque, hydraulic fitting and hose path; never cover an unverified subsystem.
9. **Fit outer enclosure panels and drip tray.** Ensure panels slip into place without pinching internal harnesses or requiring excessive force.
10. **Separate cold inspection from live commissioning.** With the plug disconnected check stability, visible hose/cable routing and damage. Qualified electrical tests and any hydraulic or thermal power-up must follow the revision-specific official guide.

This is a ten-step assembly overview, not a mains-wiring or commissioning tutorial. A successful firmware boot does not establish appliance safety.

## What good workmanship looks like

A clean assembly reveals quality long before pulling the first espresso shot.

The frame sits flat without rocking. Panels align without acting as clamps on a twisted chassis. Boiler and group sit squarely where the manual expects them. Wiring follows designated channels instead of being pinched by sheet metal. Hoses have generous bend radii. No mysterious spare hardware remains at the end.

The official manual concludes by requesting checks on screw tightness, machine stability and absence of loose parts before power-up.

The guiding craft principle is: **the next step should never hide or compensate for a defect in the previous one**.

In a kit of precision pre-fabricated parts, this is a central quality standard. Craft does not mean fabricating every component by hand, but preserving nominal geometry as successive layers accumulate. If a part only fits because it forces another aside, the build may look complete but will prove difficult to inspect, service or diagnose.

Good workmanship also remains legible when opened months later: anyone can trace which hose serves which line, where a cable leads, and why a part is oriented as it is. That legibility is an essential element of repairability, not merely cosmetic tidiness.

## Where a build usually goes wrong conceptually

| Symptom | What to verify before proceeding |
| --- | --- |
| Panel aligns only under heavy force | Frame squareness and prior bracket alignment |
| Cable or hose must be severely deflected | Documented routing channels and component orientation |
| Asymmetrical part fits in two directions | Assembly manual isometric illustration |
| Fastener left over after completing a section | Bill of materials before enclosing the area |
| Subsequent step fails to match current position | Check earlier assembly steps before altering anything |
| Urge to modify mains or pressure on first build | Complete documented factory configuration first |

Open source invites experimentation, but commissioning an unverified custom electrical or hydraulic modification simultaneously with an initial build complicates troubleshooting and introduces unnecessary hazard.

## Open source does not mean failsafe

The diyPresso-One repository makes the control architecture inspectable.

The public diyPresso firmware repository is under **GPL-3.0**. As checked on **12 November 2026**, its latest published stable release is **v2.0.0 (29 October 2026)**, with One/Two model detection and Two steam support. Do **not** infer that this release must be flashed onto every One: confirm kit revision, compatibility, settings backups and official commissioning instructions before updating.

The same repository explicitly notes its limits: sanity checks and watchdogs provide baseline protection, **but the system is not failsafe**.

Open source means logic can be reviewed and modified. It does not mean every modification is safe, that developmental code is production-ready, or that software can replace physical hardware safeguards.

The repo separates the main development branch from tested releases. For maintenance, knowing whether you are running an experimental build or a verified release is critical.

This separation also protects repeatability. If a machine functions reliably on a specific release, recording that version provides a known reference before attributing operational anomalies to mechanical causes. Altering hardware and firmware simultaneously destroys troubleshooting baselines.

## Build time is a planning number, not a quality target

The manual section estimates sum to approximately **4 h 50 min**; general product literature cites **around 7 hours**.

Neither number represents a speed record to break.

A first-time build typically takes longer as the builder sorts similar screws, verifies orientations, rereads drawings, or corrects earlier alignments.

The better question is not "did I finish in seven hours?", but "does each completed stage leave the next easier to assemble and inspect?"

The difference between the 4 h 50 min of nominal sub-assemblies and the 7 hours cited in overview material prevents unrealistic expectations. In an initial build, pausing to differentiate two similar fasteners or re-checking an illustration represents good craftsmanship, not delay.

Speed only has value when it leaves inspection checkpoints intact.

## Repairability starts during assembly

A machine is far easier to repair when you understand its internal layers before closing them.

If you installed the pump, routed tubing, wired the sensor interface and observed where the controller lives, future troubleshooting begins with a physical mental map rather than a sealed black box.

That does not turn every repair into a DIY task.

Mains electrical faults, pressurized hydraulic leaks, damaged thermal safeguards and questionable components in the hot-water path still require qualified competence. Knowing the assembly helps pinpoint the subsystem; it does not grant automatic authorization to work on live equipment.

The practical advantage appears whenever the machine must be reopened: a mental map of component hierarchy already exists. Retaining personal build photographs, kit revision notes and firmware tags complements — but never replaces — current official documentation. If an approved part is replaced, logging the change avoids future diagnostic confusion.

Retain kit revision, firmware release, current manuals and a log of replacement parts, and always restore documented routing and protections upon closing the enclosure.

## The project begins in 2022; the Two marks a later branch

Pieter Raat and Bernard Hulshof publicly documented launching the diyPresso project in **October 2022** in the Netherlands.

This represents a documented origin milestone for **this specific project**, not for DIY espresso machines in general.

The One subsequently established itself as a self-assembly espresso kit. The Two was introduced in **April 2026** at the Amsterdam Coffee Festival featuring an integrated steam system.

The meaningful historical narrative traces the evolution of a modular espresso project into a broader barista platform while maintaining self-assembly and open-source principles.

## What to remember

diyPresso makes the most sense as an exercise in machine building rather than a shortcut.

The supplied precision components remove the necessity of machining a boiler, group or controller from raw stock. Yet genuine workshop craftsmanship remains essential: establishing reference geometry, respecting orientation, routing cleanly, staging enclosures, and separating assembly from commissioning.

For diyPresso One, adhere strictly to **One** specifications: **230 V AC / 1300 W / 18 kg**. Do not import the 2500 W rating of the Two.

And maintain the primary safety boundary: open-source firmware invites learning, but mains voltage, boiling water and hydraulic pressure never become trivial because code is visible.

## Sources

- [diyPresso One — Assembly Manual V1.1.4](https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf)
- [diyPresso — official website](https://www.diypresso.com/)
- [diyPresso — Quick Installation & User Guide](https://www.diypresso.com/quick-installation-and-user-guide/)
- [diyPresso/diyPresso-One — GitHub repository](https://github.com/diyPresso/diyPresso-One)
- [diyPresso-One v2.0.0 — GitHub release](https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0)
- [KoffieTcacao — diyPresso Two gets steam pipe](https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/)
- [Pieter Raat — diyPresso project launch and October 2022 start](https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI)
