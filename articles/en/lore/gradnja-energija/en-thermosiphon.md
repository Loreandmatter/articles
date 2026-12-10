---
title: "Thermosiphon: Buoyancy Physics and Pumpless Solar Water Heating"
slug: "en-thermosiphon"
conceptId: "termo-sifon"
description: "A scientific and practical engineering guide to thermosiphon loops: buoyancy pressure head calculations, hydraulic friction, preventing reverse nocturnal siphoning, pipe sizing, steam stagnation, and history from Bonnemain to Bailey."
excerpt: "A thermosiphon drives fluid circulation purely through the density difference between hot and cold water. Learn why small-diameter pipes choke flow, how to stop overnight tank cooling, and how to design a stable solar loop."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1777
yearDisplay: "1777 — documented French hot-water heating apparatus; not a universal origin claim"
region: "Europe"
country: "France"
originDisplay: "France — Bonnemain context for a documented 1777 apparatus; not proof that every thermosiphon began there"
originBasis: "documented-context"
originCountries: ["France"]
tags: ["construction", "energy", "heating", "solar water heating", "thermosiphon", "engineering", "safety"]
coverImage: "/images/en/lore/gradnja-energija/en-thermosiphon/cover.webp"
coverImageAlt: "Schematic diagram of a thermosiphon heating system"
gallery: []
related: ["solarni-bojler"]
video:
  youtubeId: "5IRLVCJ1olA"
  title: "Thermosiphon Heating — video demonstration"
  description: "Linked video about thermosiphon hot-water circulation; the original equipment, operating conditions and results have not been independently verified. Natural circulation is not fail-safe: blocked flow, incorrect expansion and pressure relief, hot water or steam can be dangerous. Fuel-fired sources also pose combustion risks; permanent systems require certified components and qualified design."
  url: "https://www.youtube.com/watch?v=5IRLVCJ1olA"
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "Treccani — Riscaldamento"
    url: "https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/"
  - title: "Cnum — Bosc, Traité complet du chauffage et de la ventilation"
    url: "https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c"
  - title: "ASHRAE — Air Conditioning and Refrigeration Timeline"
    url: "https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline"
  - title: "Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
  - title: "Hawaii Energy — Solar Water Heating Program Handbook"
    url: "https://hawaiienergy.com/wp-content/uploads/solar-water-heating-handbook.pdf"
---

<aside class="article-warning" role="note">
**Critical safety and hydraulic engineering warnings: steam overpressure, scalding burns, nocturnal reverse siphoning, and freezing risks:**
1. **Stagnation and pressure safety:** A solar collector can overheat and generate steam during low draw-off. Pressurized collector circuits require solar-compatible expansion capacity, pressure relief and safe discharge sized for the heat-transfer fluid, stagnation conditions and rated components. **Collector-loop pressure relief and domestic hot-water tank temperature/pressure protection are separate functions**; neither 6 bar nor 99 °C is a universal setting. Never isolate required relief or expansion paths.
2. **Scalding hazard:** Hot stored water can cause severe burns. Provide a suitable listed thermostatic mixing/tempering device and verify both domestic delivery temperatures and storage hygiene requirements under local rules; 45–50 °C is not a universal tank-storage setpoint.
3. **Freeze protection and potable-water separation:** Unprotected direct circulation may freeze. Select a manufacturer-approved indirect, drainback or other verified freeze-protection method for the local climate. Solar-rated inhibited propylene glycol is used only where the separate heat-transfer circuit and potable-water heat-exchanger arrangements permit it; concentration is product and site specific.
</aside>

For the specific case of solar hot-water circulation with an elevated storage tank and overheat protection, see [Solar Water Heater — Thermosiphon](/en/matter/building-energy/en-solar-water-heater-thermosiphon/). This article covers the more general natural-circulation principle.

A thermosiphon is an elegant passive hydraulic loop that circulates fluid continuously without a mechanical pump, electric motor, or external power source. Instead of mechanical impellers, fluid motion is driven by **natural convection governed by the temperature-dependent density differential between warm and cold fluid columns in Earth's gravitational field**.

While mechanically simple — featuring zero moving parts, bearings, or motorized seals that wear out — a thermosiphon loop is hydraulically sensitive. The motive buoyancy pressure is tiny (often between 50 and 300 Pascals, equivalent to mere millimeters of water column). If pipe diameters, vertical elevations, continuous slopes, and fitting flow resistances are not engineered correctly, circulation will choke to a complete standstill, or worse, reverse at night to radiate precious hot water back into the freezing night sky.

```
SCHEMATIC: TANK ABOVE COLLECTOR
  [Insulated storage]
       ^ hot supply       | cooler return
       +---- [Collector] -+
Height, resistance and relief require system design
```

## Physics of Motive Buoyancy Pressure and Hydraulic Resistance

The net driving pressure of a thermosiphon loop ($\Delta P_{\text{buoyancy}}$) is generated by integrating the density difference around the vertical height of the circuit:

$$\Delta P_{\text{buoyancy}} = \oint \rho(T) \cdot g \, dz \approx g \cdot \rho_0 \cdot \beta \cdot (T_{\text{hot}} - T_{\text{cold}}) \cdot \Delta h$$

where:
- $g$ is gravitational acceleration ($9.81\text{ m/s}^2$),
- $\rho_0$ is the reference density of water ($\approx 1000\text{ kg/m}^3$),
- $\beta$ is the volumetric thermal expansion coefficient of water ($\approx 3.5 \times 10^{-4}\text{ K}^{-1}$ at operating temperatures of 45 °C–60 °C),
- $\Delta T = T_{\text{hot}} - T_{\text{cold}}$ is the temperature difference across the collector ($^\circ\text{C}$),
- $\Delta h$ is the vertical elevation between the thermal center of the collector and the thermal center of the storage tank ($\text{m}$).

### Why Small-Diameter Pipes Paralyze a Thermosiphon

Consider a typical residential solar thermosiphon where $\Delta h = 1.2\text{ m}$ and the operational temperature differential across the absorber is $\Delta T = 20\text{ K}$ ($T_{\text{hot}} = 60\,^\circ\text{C}$, $T_{\text{cold}} = 40\,^\circ\text{C}$):

$$\Delta P_{\text{buoyancy}} \approx 9.81 \cdot 1000 \cdot (3.5 \times 10^{-4}) \cdot 20 \cdot 1.2 \approx 82.4\text{ Pa}$$

The entire motive force driving fluid movement is merely **82.4 Pa (0.012 psi, or roughly 8.4 mm of water head)**!

For fluid to flow, this minuscule driving head must overcome all frictional losses in the piping and localized dynamic resistances across fittings (governed by the Darcy-Weisbach equation):

$$\Delta P_{\text{buoyancy}} = \sum \left( f \frac{L}{D} \frac{\rho v^2}{2} \right) + \sum \left( K_L \frac{\rho v^2}{2} \right)$$

1. **Pipe sizing:** Available buoyancy must exceed pipe, heat-exchanger, collector and fitting pressure losses at the intended flow. Pipe sizes including 22/28 mm may be examples, not mandatory universal minimums; calculate the complete manufacturer's circuit.
2. **Valves and safety paths:** Choose low-loss components and any non-return device specifically rated for gravity-driven circulation. Never allow an isolating valve to defeat the required relief or expansion path; blanket claims that one valve type is always acceptable are unsafe.
3. **Slope and air management:** Avoid unintended air traps and follow the approved venting layout. No single 2–3% uphill slope or high-point automatic vent is safe for every solar circuit; air vents exposed to stagnation steam require special consideration.

## The Threat of Nocturnal Reverse Siphoning

During daylight hours, solar irradiance heats the collector and warm fluid rises into the storage cylinder. However, the moment the sun sets, the flat-plate collector transforms into an efficient infrared radiator, radiating heat directly into the cold night sky.

The fluid inside the collector chills, becomes denser, and sinks. If the loop is improperly configured, **reverse thermosiphoning** initiates:
- Heavy, cold fluid from the collector drops down the return line into the bottom of the tank;
- Hot water from the top of the tank is drawn upward into the collector;
- Throughout the night, the solar collector operates in reverse as an outdoor space heater, shedding all accumulated thermal energy to the atmosphere!

```
NIGHT REVERSE CIRCULATION: TANK -> COOL COLLECTOR
Use only validated low-loss prevention and pipe routing.
No universal 15-20 cm pipe dip.
```

### Engineering Protections Against Reverse Circulation:
1. **Tank elevation:** Positioning storage above the collector supports natural circulation, but required separation depends on thermal centers, piping and manufacturer approval. A 300–600 mm gap is not a universal minimum or guaranteed reverse-flow barrier.
2. **Reverse-flow control:** Select manufacturer-validated pipe routing, heat traps or suitable low-loss check arrangements. A generic 150–200 mm downward dip in the hot rising line can itself impair normal daytime circulation and is not a universal retrofit.
3. **Check valves:** Any check device must be tested for its opening pressure and flow resistance at the available thermosiphon head. Claims of universal 30 Pa and 2,000–5,000 Pa thresholds for entire valve families are unsupported.

## Thermal Stagnation, Pressure Management, and Freeze Protection

Because a passive solar loop operates without computerized sensors, mechanical safeguards must protect against extreme weather:

1. **Solar stagnation:** Temperature, boiling and steam formation depend on collector design, system pressure, weather and heat draw-off. Certified design must accommodate stagnation; never open or vent a hot pressurized loop yourself.
   - **Vented systems:** Open venting still needs safe steam discharge, scald protection, an appropriate supply and correct elevation; steam discharge is not intrinsically harmless.
   - **Pressurized circuits:** Size solar-compatible expansion vessels and collector-loop relief to the fluid, steam displacement, maximum component pressure and temperature. Separately protect the potable storage tank. A fixed 10% volume rule or 6-bar valve setting is not a generic engineering specification.
2. **Freeze Protection Schemes:**
   - **Direct circulation:** Collector water may freeze where not adequately protected; suitability follows actual site temperatures and validated freeze protection, not a simplistic tropical-only label.
   - **Indirect circulation:** Specify a solar-rated, inhibited heat-transfer fluid and the actual manufacturer-recommended dilution based on local freeze risk, viscosity, expansion, ageing and potable-water separation; 35–40% glycol is not a universal −25 °C guarantee.

## Troubleshooting and Failure Diagnostics

| Symptom | Primary Root Cause | Corrective Engineering Action |
| --- | --- | --- |
| **Hot collector, cool tank** | Air binding, blockage, or poor hydraulic design | Allow cooling and obtain a qualified inspection; never vent hot pressurized fluid yourself. |
| **Tank cools overnight** | Reverse flow or ordinary heat loss | Check insulation and flow direction professionally; install only approved low-loss protection. |
| **Banging or steam discharge** | Possible stagnation or overpressure | Stay clear; do not open; seek emergency qualified help and call fire services if necessary. |
| **Freeze-damaged tubes** | Inadequate freeze protection | Do not repressurize before professional repair and verification. |
| **Scalding tap water** | Faulty or absent tempering | Avoid use until approved mixing protection and storage hygiene are checked. |

## Historical Evolution: From Bonnemain (1777) to Bailey (1909)

The trajectory of thermosiphon technology connects early European agricultural innovations to the dawn of the American solar thermal industry:

In **1777**, French inventor **Jean-Simon Bonnemain** developed the first documented closed-loop hot-water thermosiphon apparatus near Paris. Bonnemain engineered the system to maintain a precise, steady temperature in chicken brooding facilities and egg incubators. His boiler featured a bimetallic expansion thermostat regulating air dampers, while hot water circulated continuously through lead pipes driven solely by thermal buoyancy.

In the 1820s and 1830s, French engineer the Marquis de Chabannes and British heating pioneers adapted gravity hot-water loops to heat multi-story conservatories, civic buildings, and hospitals in London and Paris using massive cast-iron pipe networks.

The solar breakthrough occurred in Southern California:
- In **1891**, Clarence Kemp patented the "Climax" solar water heater — black metal water tanks enclosed within a glazed wooden box on rooftops. However, because the storage tank was also the collector, all heat escaped into the atmosphere at night.
- In **1909**, engineer **William J. Bailey** revolutionized solar heating by patenting the **"Day and Night" solar system**. Bailey's insight was to **physically decouple the collector from the storage tank**: he placed a shallow, copper-tube flat-plate collector on the sunlit roof and mounted a heavily insulated hot water storage tank above it in the attic.

Connected by a thermosiphon loop, Bailey's design allowed hot water to rise into the attic tank during the day, where thick insulation preserved it hot overnight for morning use. Bailey's 1909 geometry remains the foundational architecture for hundreds of millions of thermosiphon solar water heaters operating across the Mediterranean, Australia, Latin America, and Asia today.

## Sources

- [Treccani — Riscaldamento](https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/)
- [Cnum — Bosc, Traité complet du chauffage et de la ventilation](https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c)
- [ASHRAE — Air Conditioning and Refrigeration Timeline](https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline)
- [Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon](https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon)
- [U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems](https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf)
- [Solar Victoria — Section 5: Planning a solar hot water system](https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system)
