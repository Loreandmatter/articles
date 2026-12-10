---
title: "DIY Heat Recovery Ventilator (HRV)"
slug: "en-diy-hrv"
conceptId: "diy-hrv"
description: "A heat recovery ventilator (HRV) exchanges heat between separate exhaust and outdoor-air streams. This guide explains the mechanism, a safe low-voltage bench prototype, measurement, maintenance, and the limits of DIY ventilation."
excerpt: "Build and test the principle of heat recovery on a bench without presenting an uncertified DIY device as a residential ventilation system."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "ventilacija"
year: 1977
yearDisplay: "1977 · hand-built air-to-air heat-exchanger prototype in the Saskatchewan Conservation House, Regina; an early residential HRV milestone, not the invention of heat recovery"
region: "North America"
country: "Canada"
originDisplay: "Canada · 1977 Saskatchewan Conservation House residential heat-recovery-ventilation context, followed by Canadian HRV development and standards"
originBasis: "documented-context"
originCountries: ["Canada"]
originCanonical: true
tags: ["construction", "energy", "ventilation", "thermal comfort", "DIY", "safety"]
coverImage: "/images/en/lab/gradnja-energija/en-diy-hrv/cover.webp"
coverImageAlt: "Illustration of an HRV device"
gallery: []
sources:
  - title: "CMHC — Three Decades of Innovation in Housing Technology: 1966–1996"
    url: "https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf"
  - title: "Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing"
    url: "https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards"
  - title: "Natural Resources Canada — Energy and heat recovery ventilators"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators"
  - title: "Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications"
  - title: "Natural Resources Canada — Keeping The Heat In: Operating your house"
    url: "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems"
  - title: "U.S. Department of Energy — HVAC Energy Recovery Ventilation"
    url: "https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation"
  - title: "U.S. Environmental Protection Agency — Improving Indoor Air Quality"
    url: "https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality"
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "wJB3dyHDa-8"
  title: "DIY Heat Recovery Ventilators for $50: How HRV Works"
  description: "Linked reference about a DIY heat-recovery ventilator (HRV); the original build, airflow, temperature and noise measurements have not been independently verified. A low-voltage bench prototype is not a certified home ventilation system. Airflow balance, indoor air quality, condensation, frost, combustion backdrafting, electrical safety and code compliance need building-specific assessment."
  url: "https://www.youtube.com/watch?v=wJB3dyHDa-8"
featured: false
readTime: 12
related: ["pasivna-kuca", "zemljani-tuberi"]
---


<aside class="article-warning" role="note">
<strong>Keep the DIY version as a low-voltage bench prototype.</strong> A residential HRV is part of the building's ventilation, pressure, moisture and combustion-safety system. The experiment below does not provide dwelling airflow rates, duct sizing, firestopping, mains wiring, frost-control settings or approval for an occupied room. Permanent installation needs equipment and design appropriate to the building, climate and local rules.
</aside>

An airtight house creates a useful paradox: stopping uncontrolled air leakage saves heat, but people still need controlled fresh air.

A heat recovery ventilator solves that problem by making two air streams pass close to each other without deliberately mixing. Warm stale air leaves the building. Cold outdoor air enters. A heat exchanger sits between them and transfers part of the temperature difference through a wall.

The principle is simple enough to demonstrate on a workbench. The building system is not.

That gap is exactly what makes a DIY HRV worth studying. With four labelled air ports, two low-voltage fans and a removable heat-exchanger core, you can see where the heat moves, what a leak does, how airflow changes the result and why a real product needs more than an impressive temperature reading.

## Think in four air ports, not one box

A plate-type HRV has two separate paths:

**outdoor air → core → supply air to the room**

and

**room/exhaust air → core → exhaust air outdoors**

Those paths cross or run alongside one another inside the core, but the air itself should remain separated. Heat crosses the plate; ordinary HRV operation is not supposed to turn stale exhaust into recirculated supply air.

The four ports matter because each tells you something different:

- **outdoor-in:** the temperature entering from outside;
- **supply-out:** what the recovered heat did to the incoming air;
- **room/exhaust-in:** the warm reference stream entering the core;
- **exhaust-out:** how much that outgoing stream cooled before leaving.

If you measure only the outdoor inlet and supply outlet, you can show warming, but you cannot tell whether the warm exhaust stream was stable, whether the system was balanced or whether your result is repeatable.

## The core trades heat recovery against resistance

A fixed-plate core creates surface area between the two air streams. More effective contact can improve heat transfer, but narrow passages and dense geometry also create pressure drop.

That means the useful design question is not simply “How much heat can this core recover?”

It is:

**How much temperature recovery do I get at a measured airflow, with how much fan effort, leakage, noise and maintenance burden?**

A core that looks excellent at a trickle of air may become restrictive at a useful airflow. Stronger fans can push through the restriction, but their electrical power and noise rise. A poorly sealed core can also produce a flattering supply temperature because warm exhaust is leaking directly into the incoming stream rather than transferring heat through the separator.

In other words, a good HRV is simultaneously a heat exchanger and an air-handling device.

## Cross-flow, counter-flow and rotary systems are not interchangeable

A **cross-flow** plate core sends the two streams across one another, often at roughly right angles. It is mechanically straightforward and easy to understand in a bench demonstrator.

A **counter-flow** core keeps the streams moving in opposite directions over a longer shared path. That arrangement can use the available temperature difference more effectively, but its channel geometry and sealing become more demanding.

A **rotary** exchanger uses a rotating heat-storage wheel. Some rotary systems also transfer moisture and intentionally move material through both airstreams. That is a different machine with different leakage, carry-over and maintenance questions; it is not a sensible first homemade core.

For a DIY demonstration, a removable fixed-plate core is the clearest way to see the physics without pretending to reproduce a certified residential product.

## Build a removable low-voltage bench demonstrator

The safest useful prototype is a four-port box that can be opened, inspected and dried after every test.

Use a clean, documented small air-to-air plate core or a removable demonstration core; a rigid enclosure; gaskets or seals around the core perimeter and access panel; two guarded low-voltage fans; accessible filter holders; a visible condensate tray or collection path; and temperature, airflow and low-voltage electrical measuring instruments suitable for the expected range.

Then assemble and test it in this order:

1. **Label the four ports before building around the core.** Mark outdoor-in, supply-out, room/exhaust-in and exhaust-out. Trace both paths physically so that no connection accidentally turns the exchanger into a recirculation box.
2. **Seat the core in a rigid removable enclosure.** Seal around its perimeter so air is forced through the intended passages rather than around the edges. Keep the service panel removable; inaccessible seals cannot be inspected later.
3. **Add two guarded low-voltage fans.** Arrange one path for supply and one for exhaust. Keep mains wiring out of the prototype. Mount the fans so vibration is not transmitted through loose panels.
4. **Add accessible filters.** Put filter holders where they can be removed without dismantling the core. Filters protect the heat exchanger and fan; they do not make polluted outdoor air universally safe.
5. **Give water somewhere visible to go.** If a cold-side test can create condensate, place a removable tray or controlled collection path below the relevant section. Do not create a hidden wet cavity and keep water away from electrical parts.
6. **Mark the four temperature stations.** Measure close enough to the core to describe each air stream, but not where a fan motor, direct heater or cold surface distorts the reading.
7. **Run each fan separately before running both.** Confirm direction, listen for loose panels, and look for obvious bypass. Then run both fans and measure supply and exhaust airflow with the same method.
8. **Let temperatures stabilize and record the test.** Record all four temperatures, both airflows, fan voltage/current or power, ambient conditions, filter condition and fan setting. A number without its operating condition is hard to compare later.
9. **Repeat at another airflow.** A second fan setting is more informative than repeating the same point. Watch how temperature recovery, noise, fan power and balance move together.
10. **Open the box after the run.** Check gaskets, filters, the core face and condensate path. Stop using the setup if streams are visibly mixing, water reaches electrics, a fan overheats, the enclosure deforms or airflow becomes unstable.

This sequence produces a real, inspectable experiment without becoming a residential duct-design manual.

## Four temperatures let you calculate a useful bench ratio

For a winter-mode test, a simple temperature-effectiveness ratio is:

**ε_temp = (T_supply,out − T_outdoor,in) / (T_room/exhaust,in − T_outdoor,in)**

Suppose outdoor-in is 5°C, room/exhaust-in is 21°C and supply-out is 17°C.

The available temperature difference is 16°C. The incoming air gained 12°C. The bench temperature effectiveness is therefore:

**12 / 16 = 0.75, or 75%**

That is a useful experimental result — but call it what it is.

It is **not automatically a 75% Sensible Recovery Efficiency (SRE)** rating.

Natural Resources Canada defines SRE using standardized laboratory methods that account for factors including fan energy, leakage or exhaust-air transfer, mass/flow imbalance, frost control and other internal or external gains and losses. Commercial HRV data are therefore not directly comparable to a homemade four-temperature calculation.

That distinction prevents one of the most common DIY errors: turning a single favourable thermometer result into a product-level efficiency claim.

## Balance changes both the building and the measurement

An HRV is intended to be a balanced ventilation device, but two identical-looking fans do not guarantee equal airflow. Filters, duct resistance, core pressure drop and fan tolerances can make the two sides different.

On the bench, measure both flows with the same instrument and method. If they differ, report the mismatch rather than silently averaging it away.

In a building, imbalance becomes more consequential. Excess exhaust can depressurize a house; excess supply can pressurize it. Pressure differences can change where air leaks through the envelope and can interact with combustion appliances.

This is one reason a bench unit stops at the bench. Residential commissioning is not just “set both fans to the same percentage.”

## Fan power belongs in the energy story

Heat recovery saves heating or cooling energy, but the fans consume electricity to move air through the core, filters and ducts.

For a low-voltage DC bench system, you can record electrical input at each fan setting. If voltage and current are measured appropriately, input power can be estimated from:

**P_fan = V × I**

Do not subtract that number from recovered heat and call the result a certified efficiency. The point is simpler: compare operating points.

If a denser core gives only a small additional temperature rise while fan power, noise and pressure resistance increase sharply, the “better” heat exchanger may not be a better ventilation system.

This is the systems view that a thermometer alone misses.

## Condensate and frost are part of the machine

In cold weather, warm indoor exhaust air can cool below its dew point inside the exchanger. Water then condenses. If the core becomes colder still, frost can restrict passages and reduce airflow.

Commercial cold-climate HRVs therefore need a condensate strategy and some form of frost management. Defrost operation can temporarily change airflow and recovery performance, which is another reason standardized SRE testing is more meaningful than one steady-state DIY reading.

On a bench, keep water visible and removable. Do not insulate over a wet section to make the prototype look finished. A transparent inspection or easy-open service panel is more useful than a neat sealed box.

For a dwelling, frost control, drainage, insulation and freeze protection must be designed for the actual climate and product.

## Filters protect the system; intake location protects the people

An HRV is not an air purifier in the broad sense.

Filters can reduce particles and keep debris out of the core, but they do not make every intake location acceptable and they do not solve carbon monoxide, radon, solvent vapours, smoke or other gases automatically. EPA guidance treats ventilation as one part of indoor-air-quality control, alongside source control and appropriate filtration.

A permanent outdoor intake therefore has to be placed where it is not drawing from an exhaust outlet, garage, combustion flue, smoke source, traffic plume or other local contamination.

That is a building-design decision, not something a bench prototype can certify.

## HRV and ERV differ at the core

An HRV mainly transfers sensible heat between isolated air streams.

An ERV is designed to transfer heat **and moisture**. Its core or wheel therefore has material behaviour that a plain metal or plastic plate exchanger does not have.

That difference matters most in real climates and occupied buildings. Indoor moisture generation, winter dryness, summer humidity, frost behaviour and HVAC operation all affect which type is appropriate.

A homemade plate core that warms incoming air is not converted into an ERV by drilling holes, using porous household material or allowing the streams to leak. Moisture transfer has to occur through a material and system designed for that purpose.

## Why 1977 matters to the modern HRV story

The Saskatchewan Conservation House in Regina was built as a low-energy demonstration home and opened to the public in 1977. Its highly insulated, unusually airtight envelope exposed the other side of energy conservation: once random leakage was reduced, mechanical ventilation had to provide fresh air without throwing away the heat that the envelope had saved.

CMHC's history of Canadian housing technology describes a hand-built air-to-air heat exchanger in the house as a forerunner of heat recovery ventilators. The same history records how that early demonstration fed into later Canadian research, standards and a manufacturing industry, while problems such as frost buildup and fan noise had to be solved along the way.

That makes 1977 a useful documented milestone for the **modern residential HRV lineage**. It is not a claim that heat exchangers, ventilation or heat recovery were invented in Canada in that year.

## From experiment to building system

A workbench can teach you whether heat crosses the core, how airflow affects the temperature result, whether seals leak, whether condensate appears and how much low-voltage fan power changes between settings.

A home asks different questions:

- how much outdoor air each occupied space needs;
- where stale air is extracted;
- how ducts are sized and balanced;
- how penetrations meet fire and envelope requirements;
- how the unit behaves during frost and defrost;
- how condensate drains in winter;
- what happens when kitchen, bath or combustion equipment changes pressure;
- how filters and the core can actually be serviced;
- how noise reaches occupied rooms;
- whether the product and installation meet local requirements.

That is why the DIY project should end with a measured prototype, not with the sentence “now connect it to the house.”

A successful bench HRV is one that makes the heat path, air path and trade-offs visible. A successful residential HRV is a commissioned building system. They share the same physics, but they are not the same evidence.

## Sources

- [CMHC — Three Decades of Innovation in Housing Technology: 1966–1996](https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf)
- [Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing](https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards)
- [Natural Resources Canada — Energy and heat recovery ventilators](https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators)
- [Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications](https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications)
- [Natural Resources Canada — Keeping The Heat In: Operating your house](https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems)
- [U.S. Department of Energy — HVAC Energy Recovery Ventilation](https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation)
- [U.S. Environmental Protection Agency — Improving Indoor Air Quality](https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality)
