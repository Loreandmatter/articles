---
title: "Geothermal Probe — Ground-Source Heat Pumps and Their Limits"
slug: "en-geothermal-probe"
conceptId: "geotermalna-sonda"
description: "Ground-source heat pumps exchange heat with soil or groundwater through an engineered source loop. This guide explains boreholes, loads, COP versus seasonal performance, groundwater protection, commissioning, and what must be settled before drilling."
excerpt: "A ground-source heat-pump system is more than a buried loop: building load, geology, loop temperature, pumping energy, grout, controls and long-term ground balance all determine whether it works well."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1948
yearDisplay: "1948 · Commonwealth Building, Portland, documented early commercial groundwater-source heat-pump system; not the invention of the vertical borehole probe"
region: "North America"
country: "United States"
originDisplay: "United States · 1948 Portland groundwater-source heat-pump milestone in the broader modern ground-source heat-pump lineage"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construction", "energy", "ground-source heat pumps", "geothermal", "thermal comfort", "groundwater"]
coverImage: "/images/en/lab/gradnja-energija/en-geothermal-probe/cover.webp"
coverImageAlt: "Illustration of a geothermal probe"
gallery: []
sources:
  - title: "U.S. Department of Energy — Geothermal Heat Pumps"
    url: "https://www.energy.gov/hgeo/geothermal/geothermal-heat-pumps"
  - title: "U.S. Department of Energy — Consumer Guide to Geothermal Heat Pumps"
    url: "https://www.energy.gov/sites/default/files/2021-08/ES-Geothermal%20heat%20pumps_080221.pdf"
  - title: "ENERGY STAR — Geothermal Heat Pumps Key Product Criteria"
    url: "https://www.energystar.gov/products/geothermal_heat_pumps/key_product_criteria"
  - title: "ASHRAE Handbook — Ground-Source Heat Pumps and Geothermal Energy"
    url: "https://handbook.ashrae.org/Handbooks/A23/SI/A23_Ch35/a23_ch35_si.aspx"
  - title: "U.S. DOE FEMP — Purchasing Energy-Efficient Geothermal Heat Pumps"
    url: "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-geothermal-heat-pumps"
  - title: "U.S. EPA — Manual on Environmental Issues Related to Geothermal Heat Pump Systems"
    url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=7000040Q.TXT"
  - title: "ASME — Commonwealth Building Heat Pump"
    url: "https://www.asme.org/about-asme/engineering-history/landmarks/46-commonwealth-building-heat-pump"
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
featured: false
video:
  youtubeId: "SSwAhEdUITs"
  title: "Ground Loop Installation for a Ground-Source Heat Pump"
  description: "Linked reference on ground loops for a ground-source heat pump; the original recording, claimed publisher, installation details and results have not been independently verified. Drilling, aquifer isolation, borehole grouting, loop pressure testing and fluid selection require qualified site-specific design. The clip is not proof of safe groundwater protection or system efficiency."
  url: "https://www.youtube.com/watch?v=SSwAhEdUITs"
readTime: 13
related: ["zemljani-tuberi", "diy-hrv"]
---


<aside class="article-warning" role="note">
<strong>A geothermal borehole is not a DIY drilling project.</strong> A bore can intersect utilities, contaminated ground or multiple aquifers and can become a permanent pathway between them if it is badly sealed. Loop fusion, pressure testing, grout placement, heat-transfer fluid, refrigerant and mains electrical work require qualified design and installation. The practical method below stops at pre-drill feasibility and commissioning requirements.
</aside>

A ground-source heat pump starts with an appealing idea: instead of asking outdoor air to be the heat source on a freezing day or the heat sink during a heat wave, exchange heat with ground whose temperature changes much more slowly. The buried pipe is what makes that exchange possible.

But the pipe is not the system. A successful installation has to connect four things that behave on different timescales:

**building load → heat pump → ground loop → ground**

The building can demand heat minute by minute. The heat pump responds every operating cycle. Fluid temperatures in the loop move over hours and days. The ground around a bore field can remember an annual imbalance for years. That is why copying a bore depth from another project is weak engineering even when the hardware looks identical.

<span id="what-a-geothermal-probe-actually-does" class="article-fragment-alias" aria-hidden="true"></span>

## How a geothermal probe works

In a vertical closed-loop system, one or more boreholes contain sealed pipe loops carrying water or an approved water/antifreeze mixture. The heat pump does not normally pump hot geothermal water from deep underground. Instead, it raises or lowers the temperature level of heat exchanged through the loop.

In heating mode:

**ground → loop fluid → heat pump → building**

In cooling mode:

**building → heat pump → loop fluid → ground**

The same principle can use horizontal buried loops, submerged closed loops in a suitable water body, or an open-loop groundwater source. DOE groups these as ground-source or geothermal heat-pump systems, but their site risks and design constraints are different. A vertical borehole is attractive where land is limited because a large heat-exchange length can fit into a small surface area. The trade is drilling cost, geology and the need to seal the bore correctly.

<span id="do-not-confuse-three-different-underground-systems" class="article-fragment-alias" aria-hidden="true"></span>

### Three underground systems

| System | What goes underground? | What moves heat? | Main design issue |
| --- | --- | --- | --- |
| Vertical closed-loop GSHP | Sealed pipe with heat-transfer fluid | Heat pump + circulating fluid | bore field, grout, ground properties, loop temperature |
| Open-loop groundwater GSHP | Supply/discharge or reinjection wells | Groundwater + heat pump | water quantity/quality, aquifer protection, legal discharge |
| Earth tube / EATEX | Ventilation air | Air flowing through buried duct | condensate, radon, hygiene, fan pressure |

The distinction matters. An earth tube sends breathing air underground. A closed-loop geothermal probe does not: the building air or hydronic system exchanges heat with a sealed source loop. Likewise, an open-loop groundwater heat pump is not simply a vertical closed-loop probe without plastic pipe. Its permits, water chemistry, abstraction and discharge questions are different.

<span id="start-with-the-building-not-the-borehole" class="article-fragment-alias" aria-hidden="true"></span>

## Start with the building

A ground heat exchanger cannot be sized responsibly before the building's thermal demand is understood. The design needs at least:

- peak heating and cooling loads;
- expected annual and monthly energy demand;
- occupancy and operating schedule;
- domestic-hot-water contribution if the system provides it;
- supply temperatures required by radiators, fan coils, air handlers or radiant floors;
- envelope improvements that are planned before HVAC replacement.

This matters because the heat pump and the ground field interact. A lower building load can reduce both heat-pump capacity and ground-loop requirement. A distribution system that can heat the building at lower water temperatures can also make the heat pump's job easier. Oversizing the source field raises first cost; undersizing it can push loop temperatures toward limits that reduce capacity and efficiency.

The cheapest metre of borehole may be the metre you no longer need after fixing a large building load.

<span id="site-investigation-decides-what-can-be-designed" class="article-fragment-alias" aria-hidden="true"></span>

### Investigate the site

Before drilling, the project needs more than a map pin and a heating bill.

Useful site information includes:

- buried utilities and easements;
- access and working space for drilling equipment;
- geology and expected drilling conditions;
- groundwater level, aquifers and protected water sources;
- contaminated land or known subsurface hazards;
- local borehole, well, grout and setback rules;
- flood and surface-drainage conditions;
- neighbouring bore fields where thermal interaction could matter.

For larger or uncertain bore fields, field measurement of ground thermal properties can be justified. DOE/FEMP notes that thermal conductivity and ground-temperature stability are crucial inputs, and larger installations often measure those properties directly. A thermal-response test is therefore not a ritual to make a project look technical. It answers a practical question: **how readily does this particular ground move heat around a test bore under controlled conditions?**

<span id="the-ground-is-part-of-the-thermal-circuit" class="article-fragment-alias" aria-hidden="true"></span>

## The ground and the bore field

“Ground temperature” is only the beginning of a bore-field design. ASHRAE's ground-source design framework includes undisturbed ground temperature, thermal conductivity and diffusivity, borehole thermal resistance, building loads, loop-fluid temperatures and interference between adjacent bores.

The heat has to pass through a chain:

**fluid → pipe wall → grout/backfill → rock/soil → surrounding ground**

Every layer adds thermal resistance. That is why grout has two jobs. It helps seal the borehole against vertical water or contaminant movement, and it forms part of the thermal connection between the pipe and ground.

A material that is environmentally acceptable but thermally poor can force more bore length. A thermally attractive installation that creates an aquifer pathway is not acceptable either.

<span id="bore-length-is-not-a-single-peak-load-calculation" class="article-fragment-alias" aria-hidden="true"></span>

### Size for the long term

A bore field has to cope with short peaks, monthly loading and long-term annual heat balance. ASHRAE's design method separates short-term, monthly and annual thermal effects. That matters because the ground stores the history of what the building has done to it.

A strongly heating-dominated building can remove more heat over the year than it returns in summer. A strongly cooling-dominated building can do the opposite. In a dense field, neighbouring bores also influence one another. If annual imbalance persists, loop temperatures can drift over years.

That does not mean every system must have perfectly equal annual heating and cooling. It means long-term source temperature belongs in the design, especially for large or dense bore fields. Hybrid systems sometimes make sense precisely because one small piece of supplemental equipment can reduce the extreme seasonal burden that would otherwise require a much larger ground field.

<span id="the-temperature-that-matters-is-the-loop-temperature" class="article-fragment-alias" aria-hidden="true"></span>

### Check the loop temperature

Marketing often talks about “constant ground temperature.” The heat pump does not operate directly on an abstract annual ground average. It sees the temperature of fluid entering its source-side heat exchanger.

That entering-water temperature moves with:

- current load;
- recent operation;
- ground field size;
- soil/rock properties;
- bore interference;
- fluid flow;
- season;
- long-term heat imbalance.

As source temperature moves away from favourable conditions, heat-pump capacity and efficiency change. A useful design review therefore asks for an expected **operating range of entering and leaving source-fluid temperatures**, not only “the ground is about 12°C.”

<span id="cop-is-a-component-rating-not-an-electricity-bill" class="article-fragment-alias" aria-hidden="true"></span>

## Equipment COP and system performance

Heating coefficient of performance is conceptually simple:

**COP = useful heating output / electrical input**

A COP of 4 means four units of heat are delivered for each unit of electrical energy counted by that test boundary. The boundary is the important part.

ENERGY STAR geothermal ratings use standardized ISO test conditions for closed- and open-loop equipment. Those ratings are valuable for comparing units, but they are not automatically the seasonal COP of the installed property. The real system may also consume electricity in:

- ground-loop circulation pumps;
- building distribution pumps;
- air-handler fans;
- controls;
- crankcase or auxiliary heaters;
- backup resistance or boiler heat;
- domestic-hot-water auxiliaries.

ASHRAE shows explicitly how pumps and fans can lower system COP relative to equipment COP. So two statements can both be true:

**“This heat pump has a rated COP above 4.”**

and

**“The installed seasonal system performs materially below 4.”**

There is no contradiction if the boundaries are different.

<span id="pumping-power-can-erase-elegant-ground-loop-gains" class="article-fragment-alias" aria-hidden="true"></span>

### Account for pumping power

A ground loop with low thermal resistance is not automatically an efficient system if it requires excessive pumping. Pressure drop comes from pipe length and diameter, fittings, manifolds, heat exchangers, fluid viscosity and flow target. Antifreeze can change fluid properties as well.

The design therefore has to solve two competing needs:

**enough flow for heat transfer and heat-pump operation**

without

**unnecessary pumping energy**

This is another reason to avoid judging a system only by bore depth or heat-pump COP. The ground-loop circulator is part of the annual electricity story.

<span id="fluid-choice-is-an-environmental-decision-too" class="article-fragment-alias" aria-hidden="true"></span>

## Choose the fluid and seal the bore

Closed-loop systems commonly use water or water mixed with an antifreeze where freeze protection is required. The correct product and concentration depend on the equipment, climate, local environmental rules and design temperatures. “More antifreeze for safety” is not automatically better: concentration affects viscosity, pumping power and heat transfer, while some chemicals carry greater toxicity or groundwater concerns.

EPA's environmental guidance treats leakage of antifreeze solution as a groundwater issue and emphasizes proper installation, testing and decommissioning. For that reason this guide does not give a homemade fluid recipe or universal concentration.

The commissioning record should identify exactly what is in the loop.

<span id="a-borehole-is-also-a-groundwater-pathway-unless-it-is-sealed-properly" class="article-fragment-alias" aria-hidden="true"></span>

### Protect the aquifers

Drilling can intersect more than one water-bearing layer. An unsealed annulus can create a vertical path that did not exist before the bore was drilled, allowing surface contamination or water from one aquifer to reach another.

EPA guidance therefore treats grouting as both environmental protection and part of ground-heat-exchanger performance. This is why “fill the hole with whatever came out of it” is not a harmless shortcut. Grout material, placement method and local aquifer conditions matter.

The same lifecycle logic applies at abandonment: a bore or well that is no longer used still has to be closed so it does not remain a contaminant pathway.

<span id="a-practical-pre-drill-feasibility-review" class="article-fragment-alias" aria-hidden="true"></span>

## Review the project before drilling

The useful DIY work happens before drilling. Build a project brief that a qualified designer can verify or reject.

1. **Establish the building load first.** Record design heating/cooling loads and the monthly or annual energy profile after planned envelope work.
2. **Record delivery temperatures.** Note the water or air temperatures the existing/new distribution system needs at design conditions.
3. **Screen source configurations.** Compare vertical closed loop, horizontal loop, suitable pond/lake loop and legally viable groundwater open loop rather than assuming a borehole is mandatory.
4. **Map site constraints.** Utilities, easements, drilling access, geology, groundwater, contaminated land, flood/drainage, well setbacks and permit requirements belong on one plan.
5. **Require a preliminary source-side model.** The designer should show what ground properties, loads and bore-field assumptions are driving the proposal; larger or uncertain projects may justify field thermal testing.
6. **Ask for the loop-temperature envelope.** Record expected entering and leaving source-fluid temperatures at design and seasonal conditions.
7. **Separate rating from system performance.** Put rated COP/EER in one column and define which pumps, fans and backup heat will be included in the annual system metric.
8. **Check long-term ground balance.** Ask whether net annual extraction/rejection or bore interference is expected to move source temperatures over the project life.
9. **Compare alternatives on the same boundary.** Include an air-source heat pump, hybrid solution, district system or additional envelope work using the same energy-price and auxiliary-power assumptions.
10. **Define commissioning evidence before drilling.** Require bore/loop records, grout documentation, pressure tests, fluid identity/concentration, design and measured flow, entering/leaving water temperatures, electrical input, controls, alarms and baseline operating readings.

If a proposal cannot explain those ten items before the drill arrives, drilling deeper is not a substitute for design.

<span id="commissioning-turns-buried-work-into-an-accountable-system" class="article-fragment-alias" aria-hidden="true"></span>

## Keep commissioning records

Much of a geothermal installation disappears from view. That makes records unusually valuable.

The owner should receive enough information to know what was actually built: bore or trench layout, loop identifiers, fusion/joint records where applicable, pressure-test results, grout or backfill records, heat-transfer fluid, design flow, pump settings, commissioning temperatures, heat-pump model, controls and permits. These records matter when performance drifts years later.

A falling source-side flow can point toward pump, air-lock, valve or fouling problems. Abnormal pressure can suggest leakage or expansion issues. Source temperatures outside the expected range can point toward load changes, controls or the ground field itself. Without a baseline, “it does not heat as well as it used to” is much harder to diagnose.

<span id="when-a-ground-source-system-is-not-the-best-answer" class="article-fragment-alias" aria-hidden="true"></span>

## Compare the alternatives

Ground-source heat pumps can work in very cold and very warm climates; DOE treats them as a technology usable across climate zones. Suitability is still project-specific. A difficult drill site, small load, good modern air-source heat-pump options, expensive electricity upgrades, restricted groundwater rules or a short ownership horizon can change the economics.

The fair comparison is not:

**“ground-source COP versus air-source COP on a brochure.”**

It is:

**complete installed cost + seasonal electricity + maintenance + source-loop life + site risk + distribution changes + financing**

for systems that deliver the same comfort. Ground-source technology is strongest when the building, source field and long service life justify the additional underground infrastructure.

<span id="the-1948-portland-milestone-was-groundwater-source-not-a-modern-closed-loop-probe" class="article-fragment-alias" aria-hidden="true"></span>

### The Portland groundwater milestone

The Commonwealth Building in Portland is an important early ground-source heat-pump reference. ASME documents heat-pump heating and cooling beginning in 1948 and describes four condensing units supplied by water from two warm wells. In other words, this historic system belongs to the **groundwater/open-loop** branch of the family.

That makes 1948 a useful documented milestone for modern commercial ground-source heat pumps in the United States. It does **not** establish the invention date of the heat pump, the vertical closed-loop borehole probe, or all geothermal heating.

The distinction is worth keeping because today's word “geothermal” often collapses several very different technologies into one label.

## Sources

- [U.S. Department of Energy — Geothermal Heat Pumps](https://www.energy.gov/hgeo/geothermal/geothermal-heat-pumps)
- [U.S. Department of Energy — Consumer Guide to Geothermal Heat Pumps](https://www.energy.gov/sites/default/files/2021-08/ES-Geothermal%20heat%20pumps_080221.pdf)
- [ENERGY STAR — Geothermal Heat Pumps Key Product Criteria](https://www.energystar.gov/products/geothermal_heat_pumps/key_product_criteria)
- [ASHRAE Handbook — Ground-Source Heat Pumps and Geothermal Energy](https://handbook.ashrae.org/Handbooks/A23/SI/A23_Ch35/a23_ch35_si.aspx)
- [U.S. DOE FEMP — Purchasing Energy-Efficient Geothermal Heat Pumps](https://www.energy.gov/cmei/femp/purchasing-energy-efficient-geothermal-heat-pumps)
- [U.S. EPA — Manual on Environmental Issues Related to Geothermal Heat Pump Systems](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=7000040Q.TXT)
- [ASME — Commonwealth Building Heat Pump](https://www.asme.org/about-asme/engineering-history/landmarks/46-commonwealth-building-heat-pump)
