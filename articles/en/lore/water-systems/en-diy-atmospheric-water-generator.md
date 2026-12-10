---
title: "DIY Atmospheric Water Generator — A Safe Condensation Test Rig"
slug: "en-diy-atmospheric-water-generator"
conceptId: "diy-generator-vode-iz-vazduha"
description: "Build a non-potable atmospheric-water test rig around an unmodified dehumidifier: follow the water from humid air to condensate, measure litres per kWh, diagnose low yield, and understand why collected water is not automatically safe to drink."
excerpt: "The useful DIY version is not a homemade refrigeration loop. It is a controlled condensation experiment: factory-sealed dehumidifier, clean drain path, measured output, measured energy, and a strict non-potable boundary."
legacyCategory: "voda"
era: "lore"
topic: "voda-sistemi"
subcategory: "water harvesting"
year: 1943
yearDisplay: "1943 — Bernard Granville files a U.S. patent for an apparatus that cools air below its dew point and drains the resulting condensate; an early documented powered atmospheric-water collector, not the origin of dew or all water-from-air methods"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "United States — Granville's 1943 filing is used as an early documented condensation-based atmospheric-water apparatus; passive dew, fog collection and later sorption systems have separate histories"
originCanonical: true
tags: ["water", "water systems", "atmospheric water", "DIY", "condensation", "dehumidifier", "water harvesting"]
coverImage: "/images/en/lore/voda-sistemi/en-diy-atmospheric-water-generator/cover.webp"
coverImageAlt: "Unmodified dehumidifier collects non-potable condensate for measurement; the collected water is not safe to drink."
gallery: []
sources:
  - title: "Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air"
    url: "https://patents.google.com/patent/US2409624A/en"
  - title: "U.S. EPA — Technical Brief: Atmospheric Water Generation Technology"
    url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XZDN.txt"
  - title: "U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality"
    url: "https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997"
  - title: "WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda"
    url: "https://www.who.int/publications/i/item/9789240121225"
  - title: "WHO — Guidelines for Drinking-water Quality: Small Water Supplies"
    url: "https://www.who.int/publications/i/item/9789240088740"
  - title: "ENERGY STAR — Dehumidifiers"
    url: "https://www.energystar.gov/products/dehumidifiers"
  - title: "Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems"
    url: "https://doi.org/10.1016/j.rineng.2026.110278"
  - title: "U.S. EPA — Section 608 Technician Certification"
    url: "https://www.epa.gov/section608/section-608-technician-certification"
language: "en"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-10-05T00:00:00.000Z"
featured: false
video:
  youtubeId: "ksOr7lX_RVU"
  title: "DIY Atmospheric Water Generator"
  description: "This linked video offers context for atmospheric condensation, but its exact footage, appliance and safety measures have not been independently verified for this review. Condensate from an improvised dehumidifier setup is not proven potable; it may collect microbes and chemicals. Treat this as a non-drinking-water experiment, and never open or modify refrigerant circuits or bypass electrical protections."
  url: "https://www.youtube.com/watch?v=ksOr7lX_RVU"
related: ["generatori-vode-iz-vazduha"]
readTime: 12
---


<aside class="article-warning" role="note">
<strong>This project is a non-potable condensation experiment, not a drinking-water build.</strong> Keep the dehumidifier or refrigeration appliance factory-sealed and use it exactly as its manufacturer allows. Do not open, cut, recharge or repurpose the refrigerant circuit, and do not defeat grounding, covers, float switches or other electrical protections. Atmospheric condensate is not sterile and can pick up airborne chemicals, metals, microorganisms and contamination from coils, pans, tubing or storage. Do not drink it, cook with it, use it for oral hygiene, put it in a humidifier/nebulizer or present it as potable based on appearance, a carbon filter or a UV lamp.
</aside>

A dehumidifier already does the interesting part: it turns moisture in the air into drops you can collect. This experiment follows those drops from the cold coil to a measuring container, then compares the water collected with the electricity used. The refrigeration system stays factory-sealed, and the collected water stays non-potable.

**ambient air → intake → cold evaporator surface → condensate pan → drain tube → measured container → disposal or separately approved non-potable use**

<span id="this-article-and-water-from-air-generators-do-different-jobs" aria-hidden="true"></span>

You need no homemade refrigeration loop to see how this works. An intact dehumidifier, an approved drain, a measuring container and an energy meter make a useful test rig. The broader article **Water from Air Generators** compares technologies and larger installations; here, the aim is to set up one small experiment and understand its results.

<span id="the-water-is-already-in-the-air--but-not-equally-everywhere" aria-hidden="true"></span>

To compare condensation with sorption and assess the entire supply-water path, use [Water from Air Generators](/en/lore/water-systems/en-water-from-air-generators/); this experiment measures the water and energy of an intact appliance and keeps its condensate non-potable.

## Condensation and climate

Relative humidity is not a direct measure of litres waiting to be collected. Warm air can contain more water vapour than cold air. The same relative humidity at two temperatures can therefore correspond to very different absolute amounts of moisture.

A condensation AWG has to do two things:
1. move enough humid air across a heat exchanger;
2. cool part of that air below its **dew point**.

Once the surface is below the dew point, some vapour changes phase into liquid water. That is the same physical event seen on a cold drink, an air-conditioning coil or a dehumidifier evaporator. But “condensation is possible” does not mean “useful water production is efficient.”

<h3 id="why-yield-falls-so-sharply-in-poor-conditions">Climate and yield</h3>

A DIY rig often seems impressive on a humid day and disappointing later. Several things can be happening at once.

### Less moisture is available

Dry air simply contains less water to recover.

### The coil has to work farther below room temperature

Lower dew point means the evaporator must reach a colder condition before condensation begins.

### Frost can become the bottleneck

If the cold surface falls below freezing, water may accumulate as ice rather than drain as liquid. The appliance may then stop or reverse part of the refrigeration cycle to defrost.

### Heat rejection raises the room temperature

A dehumidifier releases the removed latent heat plus its electrical input back into the room. In a closed room, that can raise air temperature and alter the next part of the test.

### The humidistat may cycle the machine

As the room dries, the unit can reduce compressor runtime. That is correct dehumidifier behaviour, but it means a “24-hour rated capacity” is not the same thing as what your room will continuously produce.

<span id="why-a-dehumidifier-is-the-right-diy-boundary" aria-hidden="true"></span>

## Parts and setup

A purpose-built refrigeration loop contains:
- compressor;
- refrigerant;
- evaporator;
- condenser;
- fans;
- electrical controls;
- pressure-rated tubing and joints;
- over-temperature and overload protection.

Rebuilding that system from salvaged parts is no longer a simple water project. A portable dehumidifier already packages the refrigeration and electrical hazards inside a tested appliance. Its intended job is to remove water from air.

The DIY work can therefore happen **outside** the sealed core:
- where the unit is placed;
- how condensate leaves its approved drain;
- how the collection container is arranged;
- how temperature and humidity are logged;
- how electricity and water volume are measured.

The sealed appliance handles refrigeration; the experiment makes its water and energy paths visible.

<h3 id="parts-for-a-non-potable-test-rig">Parts and materials</h3>

Use:
- an intact portable dehumidifier with its normal bucket or manufacturer-provided continuous-drain outlet;
- the manufacturer-specified drain hose or a compatible replacement;
- a clean, stable, covered measuring container;
- a room thermometer/hygrometer;
- a plug-in energy meter rated for the appliance and local mains supply;
- a measuring jug or scale for checking collected water;
- labels marking the condensate **NON-POTABLE**;
- a notebook or spreadsheet for time, temperature, relative humidity, water volume and energy.

Optional:
- a short transparent section of drain tubing, if compatible with the appliance, to make flow visible;
- a secondary tray under the collection container to catch spills.

Do not add:
- a homemade refrigerant loop;
- exposed Peltier wiring in the wet area;
- improvised UV treatment;
- drinking-water filters presented as proof of potability;
- an open reservoir intended for long storage.

<h3 id="compressor-versus-peltier-why-the-smaller-project-is-not-automatically-the-easier-one">Compressor or Peltier</h3>

Thermoelectric modules are attractive for DIY builds because they have no refrigerant circuit.

But the complete system still needs:
- a cold-side heat exchanger;
- a large hot-side heat sink;
- forced airflow;
- condensate management;
- electrical power;
- insulation against unwanted heat flow;
- control of condensation near wiring.

The 2026 technology reviews treat thermoelectric condensation as one atmospheric-water route, but they also emphasize energy efficiency and heat rejection as fundamental constraints. A small thermoelectric module alone tells you little about the performance of the complete collector. If the goal is to learn the water path and measure performance, the unmodified dehumidifier is the cleaner experiment.

<span id="build-the-water-path-not-a-new-refrigeration-circuit" aria-hidden="true"></span>

## Build the water path

### 1. Choose the test location

Use a clean indoor space where the dehumidifier is allowed to operate.

Keep it away from:
- paint, solvent or fuel vapours;
- combustion exhaust;
- heavy smoke;
- active sanding or dust generation;
- pesticide spraying;
- splash zones.

The air source matters because EPA research notes that airborne volatile organic compounds can dissolve into atmospheric condensate. Place the appliance with the clearances required by its manual so intake and heat rejection are not blocked.

### 2. Establish the normal drain route

Use either:
- the appliance's own removable condensate bucket; or
- its approved continuous-drain connection.

If continuous drainage is used, route the hose continuously downward where the appliance depends on gravity drainage. Avoid loops and high points that trap water. Do not drill a new drain hole into the appliance.

### 3. Add a measured collection container

Set the container below the drain outlet and where it cannot tip. Keep the opening as small and protected as practical while still allowing the hose to enter without creating a sealed pressure connection.

Label the container clearly:

**ATMOSPHERIC CONDENSATE — NON-POTABLE**

Do not place it where a child or another user could mistake it for drinking water.

### 4. Add environmental measurements

Record:
- indoor temperature;
- relative humidity;
- start time.

These values matter because the amount of water available and the cooling required both change with air conditions. A test at warm, humid conditions should not be compared directly with a test on a cool, dry day as though the machine alone changed.

### 5. Measure electricity

Connect the appliance only through a suitable, intact energy meter rated for its load and local supply. Do not use adapters or extension arrangements that conflict with the appliance instructions. Record the starting energy reading.

### 6. Run a fixed observation period

Let the dehumidifier operate normally. Do not bypass the humidistat, bucket-full switch, defrost control or fan logic.

Record:
- run time;
- temperature/RH at reasonable intervals;
- whether the compressor cycles;
- visible drainage;
- any frost or automatic defrost behaviour;
- final collected water volume;
- final energy reading.

### 7. Calculate your two most useful numbers

First:

**water yield = litres collected ÷ hours**

Second:

**measured water efficiency = litres collected ÷ kWh consumed**

ENERGY STAR uses the related concept of **Integrated Energy Factor (L/kWh)** for dehumidifiers under standardized test conditions. Your home measurement is not an ENERGY STAR test, but L/kWh is still a useful way to compare your own runs. Do not compare your room result directly with a certified IEF value without noting that temperature, humidity, duty cycle and test method differ.

### 8. End the test by draining and cleaning

Do not keep raw condensate sitting warm for repeated experiments. Empty the test container after the run and clean/dry the accessible condensate-contact parts according to the appliance and container instructions. EPA's AWG work found that atmospheric condensate is not sterile and that microbial growth can occur in plumbing and stored water.

<span id="what-the-numbers-tell-you" aria-hidden="true"></span>

## Measure and troubleshoot

Suppose one run produces more litres but also uses much more electricity. That is why **litres per day alone is a weak metric**.

A useful log keeps at least four columns together:

| Condition | Why it matters |
|---|---|
| Temperature | Changes how much vapour air can contain and the cooling load |
| Relative humidity | Changes moisture availability and dew point |
| Litres collected | Shows actual output |
| kWh consumed | Shows the energy cost of that output |

The 2026 atmospheric-water-harvesting review literature emphasizes the same system variables: climate, heat rejection, condenser design, drainage, frosting, controls and energy accounting all affect real performance.

<h3 id="a-diagnostic-table-for-disappointing-tests">Troubleshooting</h3>

| Symptom | Likely system question |
|---|---|
| No water at all | Is RH/temperature high enough for the appliance to reach dew point and run the compressor? |
| Water only appears intermittently | Is the humidistat cycling normally or is the unit defrosting? |
| Water collects in the internal bucket instead of the external container | Is the continuous-drain hose sloped and connected as specified? |
| Output falls during the same run | Is the room drying out or is frost/defrost limiting collection? |
| High litres/day but poor L/kWh | Are conditions humid but the appliance inefficient, short-cycling or rejecting heat poorly? |
| Odour or slime | Is water standing in the pan, tube or container between tests? |
| Leaking around the appliance | Stop the test; fix the approved drainage path before operating again |

The point is to diagnose the **path of water and energy**, not to “tune” the refrigerant circuit.

<span id="the-collected-water-is-not-distilled-water" aria-hidden="true"></span>

## Water quality and cleaning

Cooling vapour out of air is sometimes casually described as “distilling the air.” That is misleading. Distillation normally starts with water that is deliberately boiled and then condensed in a controlled vapour path.

An AWG pulls **large volumes of environmental air** across surfaces that may contain:
- dust;
- volatile chemicals;
- microbial material;
- corrosion products;
- residues from manufacture or cleaning;
- biofilm in wet drains and storage.

EPA's AWG evaluation found that condensate can be chemically high quality in many respects while still showing elevated heterotrophic bacterial counts. It explicitly concludes that atmospheric condensate is not sterile and should be adequately treated before potable use. That is why this DIY procedure stops at **non-potable measurement**.

<h3 id="why-a-carbon-filter-or-uv-lamp-does-not-close-the-drinking-water-gap">Filters and drinking-water limits</h3>

Different treatment technologies solve different problems. Activated carbon can reduce selected organic compounds, depending on the media, loading and contact time. UV can inactivate susceptible microorganisms only when dose, water clarity, lamp condition and hydraulic design are correct.

Neither one proves that:
- metals are controlled;
- every chemical is removed;
- downstream storage remains clean;
- the system complies with local drinking-water requirements.

WHO's current drinking-water guidance emphasizes preventive risk management, water safety planning and verification rather than assuming one treatment component makes an unknown source safe. For this experiment, keep the output non-potable throughout collection, measurement and disposal.

<h3 id="cleaning-is-part-of-the-water-path">Cleaning the system</h3>

The wet surfaces are not just plumbing accessories. They are part of the source.

The path should remain:
- visible where possible;
- drainable;
- accessible;
- free of persistent standing water;
- maintained according to the appliance instructions.

Look for:
- slime;
- odour;
- blocked drain;
- corroded pan or fasteners;
- dust accumulation on the coil/filter;
- leaks onto electrical or structural surfaces.

If the drain becomes dirty, cleaning only the final container does not restore the whole water path.

<span id="the-historical-marker-a-1943-powered-condensation-apparatus" aria-hidden="true"></span>

## History and related methods

The physics of dew is ancient, and people collected atmospheric moisture long before powered machines. For this specific condensation-based lineage, a useful documented marker is Bernard Granville's U.S. patent application filed in **1943** and later published as US2409624A in 1946.

The patent explicitly describes:
- forcing ambient air through heat-conducting passages;
- cooling those passages below the surrounding air's dew point;
- condensing water vapour;
- draining the condensate to a collection tank.

Its refrigeration method is historically dated and is not a template for a modern DIY build. What matters is the systems idea: **move air → cool below dew point → separate liquid water → drain it**. That is the same physical chain this safe test rig measures.

<h3 id="how-this-differs-from-fog-and-dew-harvesting">Fog, dew and sorption</h3>

A condensation AWG cools air or a surface below dew point using active equipment. A fog collector does not create condensation. It intercepts liquid droplets that already exist in fog and lets them coalesce on a mesh. Passive dew harvesting cools a surface radiatively and relies on weather conditions rather than a compressor. Sorption-based atmospheric water harvesting binds vapour in a material and later releases it during regeneration. All of them obtain water from the atmosphere, but the energy path, climate requirement and maintenance problem are different.

<span id="where-this-article-stops" aria-hidden="true"></span>

## Uses and limits

Use the rig to compare runs under different air conditions, observe drainage and find out how much electricity each litre costs. Keep the results alongside temperature and humidity: a productive humid afternoon says little about performance on a cool, dry day. This is a measurement exercise, not a source of drinking water. Once the run is over, empty the container and clean the accessible wet path before the next test.

### Conclusion

A useful DIY atmospheric-water project does not begin by cutting open an air conditioner. It begins by following the water.

**measure the air → use a sealed dehumidifier → route the condensate visibly → measure litres → measure kWh → compare conditions → clean the wet path → keep the output non-potable**

That turns “water from air” from a novelty into a measurable water-and-energy system — without pretending a homemade condensate collector is a certified drinking-water appliance.

## Sources

- [Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air](https://patents.google.com/patent/US2409624A/en)
- [U.S. EPA — Technical Brief: Atmospheric Water Generation Technology](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XZDN.txt)
- [U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality](https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997)
- [WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda](https://www.who.int/publications/i/item/9789240121225)
- [WHO — Guidelines for Drinking-water Quality: Small Water Supplies](https://www.who.int/publications/i/item/9789240088740)
- [ENERGY STAR — Dehumidifiers](https://www.energystar.gov/products/dehumidifiers)
- [Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems](https://doi.org/10.1016/j.rineng.2026.110278)
- [U.S. EPA — Section 608 Technician Certification](https://www.epa.gov/section608/section-608-technician-certification)
