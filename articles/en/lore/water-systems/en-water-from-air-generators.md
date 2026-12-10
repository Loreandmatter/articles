---
title: "Water from Air Generators"
slug: "en-water-from-air-generators"
conceptId: "generatori-vode-iz-vazduha"
description: "Atmospheric water generators recover water vapour by condensation or sorption. Learn how climate, energy, source air, treatment, storage and maintenance determine useful output and water quality."
excerpt: "A water-from-air generator is a chain, not a magic box: air enters, moisture is captured and released, liquid water is collected, then the wet path must keep that water usable."
legacyCategory: "water"
era: "lore"
topic: "voda-sistemi"
subcategory: "water-systems"
year: 1926
yearDisplay: "1926 — Achille Knapen's Belgian priority filing documents an atmospheric condenser that circulates ambient air through a structure, condenses its moisture on cooled surfaces and collects the water in a tank; an early direct water-from-air apparatus, not an invention date for dew, fog, sorption or all atmospheric harvesting"
region: "Europe"
country: "Belgium"
originDisplay: "Belgium — Knapen's 1926 atmospheric-condenser filing directly documents collecting water from ambient air; Granville's 1943 powered refrigerated apparatus is a later active-condensation milestone"
originBasis: "documented-context"
originCountries: ["Belgium"]
originCanonical: true
tags: ["water", "water systems", "modern methods", "water harvesting", "energy", "safety", "sustainability"]
coverImage: "/images/en/lore/voda-sistemi/en-water-from-air-generators/cover.webp"
language: "en"
dateCreated: "2026-06-23T23:01:10.684Z"
dateUpdated: "2026-10-05T00:00:00.000Z"
featured: false
video:
  youtubeId: "-6T3ICXWqjc"
  title: "This Water Harvester Can Turn Desert Air into Drinkable Water"
  description: "Embedded YouTube reference about harvesting atmospheric moisture; its actual footage, uploader, research affiliation and device performance have not been independently verified. Water collected from air is not automatically safe to drink: source air, wetted materials, storage and maintenance affect quality. Potable use needs suitable treatment and testing; mains power and refrigeration systems require qualified servicing."
  url: "https://www.youtube.com/watch?v=-6T3ICXWqjc"
related: ["diy-generator-vode-iz-vazduha"]
sources:
  - title: "Google Patents — US1816592A Means to Recuperate the Atmospheric Moisture"
    url: "https://patents.google.com/patent/US1816592A/en"
  - title: "Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air"
    url: "https://patents.google.com/patent/US2409624A/en"
  - title: "U.S. EPA — Atmospheric Water Generation Technology: Technical Brief"
    url: "https://www.epa.gov/sites/default/files/2019-11/documents/awg_technical_brief_final_05nov19.pdf"
  - title: "U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality"
    url: "https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997"
  - title: "WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda"
    url: "https://www.who.int/publications/i/item/9789240121225"
  - title: "WHO — Guidelines for Drinking-water Quality: Small Water Supplies"
    url: "https://www.who.int/publications/i/item/9789240088740"
  - title: "MIT News — Solar-powered system extracts drinkable water from dry air"
    url: "https://news.mit.edu/2020/solar-extracts-drinkable-water-1014"
  - title: "Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems"
    url: "https://doi.org/10.1016/j.rineng.2026.110278"
  - title: "U.S. EPA — Section 608 Technician Certification"
    url: "https://www.epa.gov/section608/section-608-technician-certification"
gallery: []
readTime: 10
---


<aside class="article-warning" role="note">

**Water-quality boundary:** Water condensed or released from atmospheric moisture is not automatically drinking water. Source air, wetted materials, plumbing, storage and maintenance can all change its quality. Potable use needs an appropriate treatment and verification plan for the actual system and local requirements; this article does not provide a universal disinfection recipe. Refrigeration circuits and mains electrical work should be serviced by qualified people under applicable rules.

</aside>

“Water from air” sounds almost self-explanatory: air contains water vapour, so a machine collects it. The difficult part begins after that sentence.

A useful atmospheric water generator has to move enough air, separate moisture under the conditions that actually exist at the site, reject or supply heat, drain the resulting liquid, protect it from contamination, store it, and deliver it for a defined use. A system that produces litres in a warm humid test room can behave very differently on a cool dry day. A machine that makes clear-looking condensate can still have a dirty wet path.

The most useful way to understand an atmospheric water generator is therefore to follow both **water and energy** through the system.

**ambient air → moisture capture → liquid-water release or condensation → collection → treatment/storage → point of use → drainage and maintenance**

<span id="two-main-routes-to-liquid-water"></span>

An intact-appliance experiment with measured litres and kWh is detailed in [DIY Atmospheric Water Generator — A Safe Condensation Test Rig](/en/lore/water-systems/en-diy-atmospheric-water-generator/); it tests performance without presenting the collected condensate as drinking water.

## Condensation and sorption

Modern atmospheric water harvesting includes several approaches, but two active families dominate the practical discussion: **condensation** and **sorption**.

A condensation AWG works much like a purpose-built dehumidifier. A fan draws ambient air across a cold surface. If that surface is below the air's dew point, part of the water vapour becomes liquid. Droplets move to a pan or collector, then through a drain into the water path. The machine must also reject the heat removed from the air plus the energy consumed by the cooling system.

A sorption system first captures water vapour in a material such as a porous sorbent or hygroscopic medium. Heat then drives the captured moisture back out as concentrated vapour, which is condensed and collected. This separates the “capture” and “condense” stages and can extend atmospheric harvesting into conditions where direct cooling is unattractive, but it adds regeneration heat, cycle timing, sorbent durability and thermal losses to the design problem.

These routes solve the same high-level problem with different bottlenecks. The 2026 atmospheric-water review literature treats climate, heat rejection, frosting, drainage, control strategy, sorbent cycling and consistent energy accounting as central to real performance rather than side details.

| System route | Moisture step | Main energy task | Typical bottleneck to examine |
|---|---|---|---|
| Cooled-surface condensation | Cool air/surface below dew point | Refrigeration or thermoelectric cooling, fans | Dry/cool air, heat rejection, frost, compressor/control duty |
| Sorption + regeneration | Bind vapour, then release it with heat | Regeneration heat plus condensation | Sorbent capacity/cycling, heat transfer, regeneration losses, condenser performance |
| Passive dew/fog methods | Weather-driven surface condensation or interception of existing droplets | Little or no active cooling | Site weather, radiative cooling or fog availability, collection area |

Passive dew and fog harvesting belong to the wider atmospheric-water family, but they are not simply low-power versions of a compressor AWG. Their water path and site requirements are different.

<span id="start-with-the-climate-not-the-catalogue-rating"></span>

## Climate and useful output

The first design question is not “How many litres per day does this model claim?” It is “Under what temperature and humidity was that output measured?”

Relative humidity alone is not enough. Warm air can hold much more water vapour than cool air, so the same percentage relative humidity can represent very different quantities of available moisture. For condensation, dew point also determines how cold the evaporator or collecting surface must become before water appears.

This creates a double penalty in unfavourable conditions: there may be less water available, while the machine must cool farther to reach condensation. Frost and defrost cycles can become important at low coil temperatures. In sorption systems, low humidity may still be workable, but capture rate, regeneration heat, condenser temperature and cycle duration continue to control useful output.

That is why a defensible site assessment records the **conditions together with the result**. Water volume without temperature, humidity, run time and energy use tells only part of the story.

Manufacturer ratings remain useful, but only when their test conditions are close enough to the intended site and operating mode to make the comparison meaningful.

<span id="follow-the-water-after-it-leaves-the-air"></span>

## Follow the collected water

The atmosphere is only the first source surface. Once moisture becomes liquid, every wet component becomes part of the water system.

For a condensation machine, the path may be:

**intake air → filter/intake surfaces → cold coil → condensate pan → drain → storage → treatment → outlet**

For a sorption machine, the path adds the sorbent, regeneration chamber and condenser before collection.

Each stage can change the result. Airborne dust and volatile compounds can enter with the intake air. Wetted surfaces can accumulate deposits. Standing water in pans, tubing or tanks can support microbial growth. Corrosion or unsuitable materials can add contaminants after the water has already been collected.

EPA's atmospheric-water work is useful precisely because it breaks the assumption that condensation equals sterilization. Its evaluation emphasizes that atmospheric condensate is not sterile, that concentrating large volumes of air can also concentrate contaminants, and that microbial growth can occur in plumbing and stored water. Results from one evaluated machine should not be transferred automatically to every AWG.

For drinking-water use, WHO's current approach is similarly system-wide: identify hazards, control them through the full supply chain, monitor whether controls work and verify the delivered water against the applicable health-based requirements. A carbon cartridge, UV lamp or mineral stage can be useful within a validated design, but none is a universal certificate for an unknown source and wet path.

<span id="choose-the-system-around-the-intended-use"></span>

## Choose for the intended use

Before comparing machines, define what the water must actually do.

A unit intended to supply process water, irrigation or another approved non-potable use has a different verification burden from a household drinking-water supply. A backup source for occasional outages has a different duty cycle from a system expected to carry daily demand through a dry season. A research sorbent device designed around solar regeneration is not interchangeable with a commercial refrigeration unit just because both report litres of water.

A practical selection pass asks:

- **Use:** potable, non-potable, emergency backup, research, agriculture or process water?
- **Demand:** how much water is needed, and on which days?
- **Climate:** what temperature and humidity occur during the hours the unit would actually run?
- **Air quality:** is the intake exposed to smoke, solvents, combustion exhaust, heavy dust or other contaminants?
- **Energy:** electricity, solar heat, waste heat or another source; how reliable is it?
- **Heat rejection:** where does the rejected heat go, and can airflow remain unobstructed?
- **Water path:** can pans, drains, reservoirs and treatment stages be inspected and maintained?
- **Service:** are replacement parts, water tests and qualified refrigeration/electrical service realistically available?

This is also where many “off-grid” claims need careful reading. A solar-powered sorption device may avoid grid electricity at one stage but still depends on collector area, weather, thermal management, cycling and a condenser. An electrically driven condenser may be simpler to service but expensive to operate where humidity is low. The technology choice is a site-and-duty decision, not a universal ranking.

<span id="commission-the-whole-chain-not-just-the-machine"></span>

## Commission the whole system

For a commercial or research AWG, commissioning should prove that the actual installation works under known conditions and for the intended use. It is not a DIY refrigeration build.

1. **Define the use and acceptance criteria.** Decide whether the output is non-potable or part of a drinking-water supply before choosing treatment, testing and storage requirements.
2. **Characterize the intake location.** Record representative temperature and relative humidity and identify obvious air-quality hazards at the real air intake, not at a distant weather station.
3. **Check performance under comparable conditions.** Read the model documentation and test basis. Treat headline capacity as conditional, then measure site output with temperature, humidity, run time and energy recorded together.
4. **Trace the liquid-water path.** Confirm that condensate or regenerated vapour drains where intended, that water does not remain trapped in inaccessible low points, and that storage is closed, cleanable and suitable for the intended service.
5. **Plan water-quality controls before use.** For potable service, use the manufacturer's validated treatment configuration where applicable, competent water-safety assessment and the testing required by the relevant local authority or standard. Do not invent a generic filter/UV recipe.
6. **Verify at the point of use.** A clean tank does not prove the outlet is clean, and a good laboratory result from a prototype does not certify another installation. Sample and inspect the actual delivered-water path as required for the intended use.
7. **Set the maintenance record.** Log filters, cleaning, drainage problems, alarms, replacement parts, water tests and changing seasonal performance so deterioration can be detected instead of guessed.

A small condensation experiment follows the same physics but has a narrower purpose: measuring non-potable output from an intact dehumidifier. A supply system must also be assessed against demand, seasonal conditions, water-quality controls and long-term maintenance. The separate DIY atmospheric-water guide explains the small test.

<span id="where-output-and-quality-usually-go-wrong"></span>

## Troubleshooting and maintenance

Failures are easier to diagnose when they are tied to the place where water or energy moves.

| Symptom | First system question |
|---|---|
| Output falls in cooler or drier weather | Did temperature, humidity or dew point move outside the conditions behind the expected capacity? |
| Unit runs but produces little liquid | Is the cold surface actually below dew point, is frost/defrost limiting drainage, or is airflow restricted? |
| Energy use rises faster than water output | Are conditions unfavourable, heat rejection poor, filters blocked or controls causing inefficient cycling? |
| Water remains in pan or tubing | Is drainage sloped and open, or are there traps, blocked lines or inaccessible stagnant zones? |
| Odour, slime or recurring microbial result | Which wet surface, tank, drain or downstream component is allowing growth to return? |
| Chemical taste/odour or unexpected compounds | Is the intake exposed to airborne chemicals, or are water-contact materials/cleaners contributing? |
| Sorption output declines over cycles | Has the sorbent aged, become fouled, regenerated incompletely or lost effective heat/mass transfer? |

The useful repair question is rarely “Which final filter should I add?” If contamination or standing water begins upstream, treating only the outlet leaves the cause in place.

<span id="maintenance-is-part-of-production"></span>

### Maintain the water path

An AWG that cannot be cleaned or inspected is a weak water system even if its first-day output looks impressive.

Air filters influence airflow and coil cleanliness. Condensate pans and drains need to remain free-draining. Tanks need access for the maintenance specified by the system design. Treatment consumables have real replacement conditions. Sensors, pumps, fans and refrigeration components can fail in ways that change output before the user notices a dramatic alarm.

The correct interval is therefore model- and use-specific. A universal “change every X months” schedule would be false precision. The better practice is to follow the validated manufacturer/service schedule and use observed fouling, alarms, water-quality verification and performance records to detect conditions that need attention.

If the refrigerant circuit requires opening, charging or repair, that crosses out of normal water-system maintenance. Refrigerant handling and mains electrical work are regulated or qualification-dependent in many jurisdictions; use appropriately qualified service rather than treating the sealed cooling loop as an ordinary plumbing component.

<span id="a-1926-atmospheric-condenser--and-later-powered-and-sorption-routes"></span>

## From Knapen's condenser to modern systems

Atmospheric moisture collection is much older than modern machinery, so no single patent can reasonably be called the invention of “water from air.”

For the broad water-from-air lineage, Achille Knapen's Belgian priority filing of **24 November 1926** is an earlier direct documentary marker. His atmospheric condenser circulated ambient air through a structure, encouraged water vapour to condense on interior surfaces and collected the liquid in a tank below. That is a direct ambient-air-to-collected-water apparatus, although it is not the same engineering architecture as a modern refrigeration AWG.

Bernard Granville's U.S. filing of **20 July 1943** is a later milestone for the actively powered condensation branch: atmospheric air passes heat-conducting surfaces cooled below the dew point and the condensate drains away. Sorption-based harvesting has another development path; MIT's 2020 solar-powered prototype is useful as a modern research milestone, not as the origin of atmospheric water harvesting.
<span id="the-useful-question-is-not-can-it-make-water"></span>

## Can it meet the demand?

Most AWG technologies can make some water under some conditions. The engineering question is whether a particular system can make **enough** water, with **acceptable energy and maintenance**, while keeping the entire wet path appropriate for its intended use.

Following the chain makes that decision much easier:

**measure the air → choose the capture route → account for heat and energy → collect and drain reliably → protect/treat/store for the intended use → verify at the outlet → maintain the whole wet path**

That is the difference between a machine that happens to condense water and a water-supply system that can be trusted for a defined job.

## Sources

- [Google Patents — US1816592A Means to Recuperate the Atmospheric Moisture](https://patents.google.com/patent/US1816592A/en)
- [Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air](https://patents.google.com/patent/US2409624A/en)
- [U.S. EPA — Atmospheric Water Generation Technology: Technical Brief](https://www.epa.gov/sites/default/files/2019-11/documents/awg_technical_brief_final_05nov19.pdf)
- [U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality](https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997)
- [WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda](https://www.who.int/publications/i/item/9789240121225)
- [WHO — Guidelines for Drinking-water Quality: Small Water Supplies](https://www.who.int/publications/i/item/9789240088740)
- [MIT News — Solar-powered system extracts drinkable water from dry air](https://news.mit.edu/2020/solar-extracts-drinkable-water-1014)
- [Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems](https://doi.org/10.1016/j.rineng.2026.110278)
- [U.S. EPA — Section 608 Technician Certification](https://www.epa.gov/section608/section-608-technician-certification)
