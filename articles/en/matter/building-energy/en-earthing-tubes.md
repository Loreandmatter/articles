---
title: "Earth Tubes — Earth-to-Air Heat Exchangers with Design Limits"
slug: "en-earthing-tubes"
conceptId: "zemljani-tuberi"
description: "Earth tubes can preheat or precool ventilation air by exchanging heat with the ground, but soil conditions, moisture, radon, fan energy, drainage and service access determine whether the idea is worth excavating."
excerpt: "A practical guide to earth-to-air heat exchangers: how they actually temper ventilation air, what can go wrong underground, and how to reject a poor site before digging."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1965
yearDisplay: "1965 · documented Cornell / ASAE earth-air heat-exchanger research; a modern engineering milestone, not the invention of ground-assisted cooling"
region: "North America"
country: "United States"
originDisplay: "United States · documented 1965 Cornell and ASAE earth-air heat-exchanger research context"
originBasis: "research-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construction", "energy", "ventilation", "thermal comfort", "ground heat exchange", "indoor air quality"]
coverImage: "/images/en/lab/gradnja-energija/en-earthing-tubes/cover.webp"
coverImageAlt: "Underground air ducts (earth tubes) for passive climate control"
gallery: []
sources:
  - title: "Natural Resources Canada — Earth to Air Thermal Exchanger (EATEX): Design Principles and Concept Design Tool"
    url: "https://publications.gc.ca/collections/collection_2022/rncan-nrcan/M154-146-2021-eng.pdf"
  - title: "CMHC — Earth Tube Ventilation Systems: Applicability in the Canadian Climate"
    url: "https://assets.cmhc-schl.gc.ca/sf/project/archive/research_5/ca1_mh110_11e17_w.pdf"
  - title: "Cornell University — Agricultural and Biological Engineering Graduate Degrees"
    url: "https://ecommons.cornell.edu/bitstreams/95e2c333-dfc1-4875-9842-aec39e8f1e5e/download"
  - title: "Computers and Electronics in Agriculture — Design-oriented modelling of earth-air heat exchangers for livestock housing"
    url: "https://www.sciencedirect.com/science/article/abs/pii/S0168169918305842"
  - title: "U.S. EPA — How does radon get into your home?"
    url: "https://www.epa.gov/radon/how-does-radon-get-your-home"
  - title: "Building America Solution Center — Passive and Low-Energy Cooling"
    url: "https://basc.pnnl.gov/resource-guides/passive-and-low-energy-cooling"
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "MFKo2RdQLlk"
  title: "Earth Air Tunnel: How It Works"
  description: "Linked reference on earth-to-air heat-exchanger tubes; the original footage, spoken language and demonstrated results have not been independently verified. Buried ventilation ducts require site-specific control of drainage, condensation, radon, mould, soil contaminants and airflow. A temperature change alone does not prove safe indoor air or useful net heating and cooling."
  url: "https://www.youtube.com/watch?v=MFKo2RdQLlk"
featured: false
readTime: 12
related: ["diy-hrv", "geotermalna-sonda"]

---

<aside class="article-warning" role="note"><strong>An earth tube is a permanent ventilation-air path through buried ground, not a garden pipe with a fan attached.</strong> Water, radon, contaminated soil, insects, inaccessible mould, fan failure and poor drainage can all turn a thermal idea into an indoor-air-quality problem. The practical method below is a pre-excavation feasibility screen; excavation, trench safety, drainage, building penetrations and connection to occupied rooms need competent local design.</aside>

On a hot afternoon, the air one or two metres below the ground can be far less extreme than the air above it. In winter, the same soil can be warmer than a freezing outdoor intake.

That temperature lag makes earth tubes attractive: draw ventilation air through a buried duct and let the ground soften the peak before the air reaches the building.

The physics is real.

The difficult part is that the **air itself travels underground**.

That turns the buried duct into a heat exchanger, drainage system, possible soil-gas pathway, microbial habitat, pressure loss and maintenance problem at the same time. Once the trench is backfilled, every design mistake becomes harder to inspect and more expensive to repair.

So the useful question is not “Do earth tubes work?”

It is: **Does this site, climate, air path and maintenance plan justify putting part of the ventilation system underground?**

## Follow the complete air path

For the open-loop earth-tube arrangement covered here, the path is:

**outdoor intake → buried tube → filter/fan or air-handling system → bypass/control → building ventilation**

The ground surrounds the buried section and acts as a heat source or heat sink. When outdoor air is hotter than the soil, heat moves from air toward the ground. When outdoor air is colder, the direction reverses.

Natural Resources Canada describes this primarily as **preheating and precooling**. The earth tube normally reduces the temperature difference that the downstream ventilation or HVAC system must handle. It is not automatically a complete heating or cooling system.

That distinction matters because a dramatic outlet temperature does not tell you the useful thermal output by itself.

## The ground does not have one magic temperature

Earth temperature varies with depth, season, soil, moisture, surface cover and climate.

Near the surface, daily and seasonal weather strongly affects the ground. As depth increases, those swings become smaller and delayed. NRCan notes that beyond roughly two metres in the design literature it cites, ground temperature becomes comparatively stable and tends toward the site's annual mean air temperature.

But that is a design principle, not a universal burial-depth recipe.

Wet dense soil, dry sand, compacted fill, shaded ground and sun-baked pavement can behave differently. Groundwater and frost depth can also make a thermally attractive route a bad construction route.

The first useful input is therefore **local ground and site data**, not a pipe dimension copied from another project.

## Temperature change is not the same as useful heat transfer

Earth-tube discussions often emphasize the largest inlet-to-outlet temperature difference.

That can be misleading.

At low airflow, air spends longer in the tube and may leave much closer to ground temperature. At higher airflow, each parcel of air changes temperature less — but far more air is being moved.

A simple screening relationship is:

**Q_air ≈ ρ × c_p × V̇ × ΔT**

where:

- **Q_air** is the approximate thermal rate transferred to or from the air;
- **ρ** is air density;
- **c_p** is the specific heat of air;
- **V̇** is volumetric airflow;
- **ΔT** is the measured inlet-to-outlet temperature change.

The purpose of this equation is not to promise performance. It is to stop a common mistake: comparing earth tubes only by outlet temperature.

A system that changes 20 L/s of air by 10°C and one that changes 80 L/s by 3°C are doing very different jobs. Fan power, pressure drop and the building's actual ventilation requirement decide which operating point is useful.

## Airflow creates the central trade-off

NRCan's design guide makes the airflow trade-off explicit.

Higher velocity generally reduces the temperature change of the air because contact time is shorter. At the same time, the greater mass flow can increase the total heat transferred. Higher velocity can also increase turbulence and improve the local heat-transfer coefficient.

But the fan has to create that airflow.

Long tubes, small diameters, rough interiors, filters, bends, tees and headers all add pressure loss. More pressure loss means more fan work, more noise and potentially more difficult balancing with the rest of the ventilation system.

That means an earth tube is not “passive” in the sense of being energy-free. The ground heat exchange may be passive, but **moving useful quantities of air still has an electrical cost**.

## Water is the design problem you cannot hide underground

Cooling warm humid air can drive it below its dew point. Then water condenses on the tube wall.

NRCan's guidance is unusually direct on this point: ribbed internal surfaces can trap condensation even when the pipe is sloped, creating conditions for bacteria or mould. Smooth internal surfaces and controlled slope make drainage more defensible, but moisture still needs somewhere to go.

A useful drainage strategy has four properties:

- the low point is known;
- water cannot pond in a sag;
- the drain or collection point is accessible;
- the drainage path does not create a new soil-gas or sewer-gas connection.

If you cannot draw where every litre of condensate goes, the design is not ready for excavation.

This is also why “we will clean the pipe later” is weak reassurance. A buried air path can be tens of metres long. Service access has to be designed before backfill, not invented after an odour problem appears.

## Radon changes the pipe specification

Radon is not an abstract building-science footnote for an earth tube.

The U.S. EPA identifies soil as a major source of radon entry into buildings. NRCan goes one step further for EATEX systems: it warns against drainage slots or holes in buried air pipes where radon may be present because those openings can allow soil gas directly into the ventilation air.

Joints and penetrations matter for the same reason.

A drainage pipe that is excellent at admitting groundwater is exactly the wrong thing to use as a ventilation duct through radon-bearing soil.

Before thermal optimisation, the project therefore needs a soil-gas strategy:

**Is radon a local concern? Is the route through contaminated soil? Can the buried air path remain sealed for its service life? How will post-installation indoor air be checked?**

If those questions do not have credible answers, the safest earth-air exchanger may be the one that is not built.

## Intake placement matters before the air reaches the soil

The intake is the first component of the system.

NRCan's construction checklist calls for an elevated, weather-protected intake with screening, drainage and accessible filtration. It also needs distance from vehicle exhaust, combustion outlets and other contamination sources.

That sounds obvious until a site plan forces the intake beside a driveway, parking area, compost area, pesticide storage, flood path or exhaust termination.

Burying the downstream duct does not remove contamination collected at the inlet.

A thermal model can therefore be excellent while the air-quality design is unacceptable.

## A bypass is part of the system, not an optional extra

There will be hours when the buried path does not help.

If outdoor air is already comfortable, pushing it through a long restrictive tube may add fan energy for little thermal benefit. There may also be maintenance periods when the buried route should be isolated.

A bypass lets the ventilation system choose:

**earth tube when useful → direct outdoor path when not useful**

The control logic can be simple or integrated with a larger air-handling system, but the physical ability to bypass or isolate the buried section should exist before excavation.

Otherwise the building becomes dependent on a component that is difficult to repair.

## Earth tube versus HRV versus ground loop

Three technologies are easy to blur together.

| System | What moves through the ground? | Main job | Main risk/complexity |
| --- | --- | --- | --- |
| Earth tube / EATEX | Ventilation air | Preheat or precool incoming air | Underground air quality, condensate, radon, fan pressure |
| HRV | No ground loop required; two air streams meet in a core | Recover heat between exhaust and supply air | Balance, frost, filters, fan power |
| Ground-source heat pump / geothermal probe | Water or antifreeze in a closed ground loop | Move heat using a heat pump | Drilling/loop design, geology, pumps, refrigerant system |

A fourth option is a **brine-loop air preheater**: bury a liquid loop, then exchange that ground heat with ventilation air above ground. It adds pumps and another heat exchanger, but it avoids sending the building's fresh-air stream through a buried air duct.

That alternative deserves serious comparison when hygiene, radon or cleanability make a direct-air earth tube difficult.

## A pre-excavation feasibility screen

The most useful DIY contribution is not choosing a universal depth or tube diameter. It is deciding whether the concept survives a disciplined site screen before money is buried with the pipe.

1. **Define the job.** Write down whether the goal is summer precooling, winter preheating or both, and what ventilation airflow the building actually needs.
2. **Collect climate and ground information.** Use local seasonal temperature and humidity data, available soil-temperature information, soil type, groundwater level, flood history and frost conditions.
3. **Screen contamination first.** Check local radon relevance, known contaminated ground, nearby garages, flues, roads, waste or pesticide sources and the possible intake locations.
4. **Draw the complete air path.** Include intake, buried section, low point, drainage, filter, fan, bypass and the downstream HRV or air-handling unit if present.
5. **Reject any route that cannot drain and stay sealed.** Show the slope concept, every low point, how joints remain gas/water tight and how serviceable components remain accessible.
6. **Estimate the thermal order of magnitude.** For a candidate airflow and realistic temperature change, use **Q_air ≈ ρ × c_p × V̇ × ΔT**. Record it as a screening estimate, not a guaranteed output.
7. **Add the fan penalty.** Long runs, filters, bends and small passages raise pressure loss. Estimate fan requirements before claiming an energy benefit.
8. **Compare alternatives.** Price and evaluate a conventional HRV, a brine-loop preheater, shading/night ventilation, a heat pump, or simply doing nothing to the intake air.
9. **Provide bypass and isolation.** The buried route must be avoidable when outdoor conditions are favourable or the tube needs inspection.
10. **Define commissioning before construction.** Decide how airflow, inlet/outlet temperature and humidity, drainage, filters, fan operation and radon/IAQ will be checked after installation.

If the project cannot pass this paper exercise, excavation will not make the physics or hygiene better.

## Why copying another project's dimensions is weak engineering

Tube length, diameter and depth work together with soil, flow and climate.

A deeper tube can see a more stable ground temperature but costs more to excavate and may encounter groundwater. A longer tube provides more contact area but also more pressure loss and material cost. A smaller diameter changes air velocity and heat transfer but increases resistance. Parallel tubes alter both flow distribution and the amount of soil available around each run.

NRCan's 2021 guide exists largely because those variables interact strongly enough that a single “best earth tube” geometry is not meaningful.

That is why no universal 30-metre tube, two-metre burial depth or one preferred diameter is prescribed here. Those numbers may be right somewhere and wrong on the next site.

## What Canadian field experience adds to the theory

A 2011 Canada Mortgage and Housing Corporation review examined more than 45 publications and identified close to 30 Canadian residential earth-tube installations.

Its conclusion was not that earth tubes never work. It was more useful than that.

The report found that they can provide benefits in the right climate and application, but they are subtle systems. Controls, indoor air quality and the thermal memory of the ground matter; poorly designed systems may disappoint or be decommissioned, and fixing a buried system after backfill is difficult.

For the Canadian residential cases and literature it reviewed, CMHC also found that the economics were rarely favourable and that adding earth tubes in series with HRVs often offered little additional benefit.

That is a **2011 Canadian finding**, not a universal law. But it is exactly the kind of evidence that should be considered before spending money on excavation for a small theoretical gain.

## The modern engineering lineage is older than the current sustainability trend

Earth-assisted cooling has much older vernacular precedents, but the modern ducted engineering literature can be anchored more precisely.

Cornell University's Agricultural and Biological Engineering records list a 1965 M.S. thesis by Thomas Allan Koehler titled *Summer Performance Capabilities Of An Earth-Air Heat Exchanger*, supervised by N.R. Scott. Later technical literature also cites the 1965 Scott, Parsons and Koehler ASAE paper *Analysis and Performance of an Earth-Air Heat Exchanger*.

That makes **1965 in the United States** a defensible documented modern research milestone.

It is not the invention date of using cool ground, underground spaces or wind-driven ventilation. It simply gives the modern earth-air heat-exchanger concept a source-backed engineering anchor instead of attaching a precise date and country to a broader architectural tradition.

## When another system is the better answer

Choose another approach when the site cannot provide a hygienic, drainable and serviceable buried air path.

A conventional HRV may recover ventilation heat with all serviceable parts above ground. A brine-loop preheater can use the ground without passing supply air through soil-level ductwork. A heat pump can deliver much larger active heating and cooling capacity. Shading, night ventilation and envelope improvements may reduce cooling demand without excavation.

An earth tube earns its place when it solves a measured ventilation-air problem **better than those alternatives on that site**.

The soil is free. The trench, pipe, fan energy, drainage, controls, inspection and risk are not.

## Sources

- [Natural Resources Canada — Earth to Air Thermal Exchanger (EATEX): Design Principles and Concept Design Tool](https://publications.gc.ca/collections/collection_2022/rncan-nrcan/M154-146-2021-eng.pdf)
- [CMHC — Earth Tube Ventilation Systems: Applicability in the Canadian Climate](https://assets.cmhc-schl.gc.ca/sf/project/archive/research_5/ca1_mh110_11e17_w.pdf)
- [Cornell University — Agricultural and Biological Engineering Graduate Degrees](https://ecommons.cornell.edu/bitstreams/95e2c333-dfc1-4875-9842-aec39e8f1e5e/download)
- [Computers and Electronics in Agriculture — Design-oriented modelling of earth-air heat exchangers for livestock housing](https://www.sciencedirect.com/science/article/abs/pii/S0168169918305842)
- [U.S. EPA — How does radon get into your home?](https://www.epa.gov/radon/how-does-radon-get-your-home)
- [Building America Solution Center — Passive and Low-Energy Cooling](https://basc.pnnl.gov/resource-guides/passive-and-low-energy-cooling)
