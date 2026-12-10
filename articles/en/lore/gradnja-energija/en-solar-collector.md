---
slug: "en-solar-collector"
conceptId: "solarni-kolektor-rast"
title: "Solar Collectors: Efficiency Curves, Fluid Thermodynamics, and Safety"
description: "How liquid solar thermal collectors convert solar radiation into useful heat. ISO 9806 efficiency curves, flat-plate vs evacuated tubes, stagnation pressure, and radiator conversions."
excerpt: "The collector is the core component of a solar thermal system. Discover how optical efficiency and heat loss coefficients dictate performance, why stagnation pressures are hazardous, and how to safely commission an absorber."
coverImage: "/images/en/lore/gradnja-energija/en-solar-collector/cover.webp"
coverImageAlt: "Solar collector made from an old panel radiator installed on a roof"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1908
yearDisplay: "1908 · William J. Bailey's copper-coil collector in an insulated box, a documented early modern flat-plate-like solar-thermal collector milestone"
region: "North America"
country: "United States"
originDisplay: "United States · 1908 Bailey copper-coil collector milestone; earlier solar heat traps existed and complete solar-water-heating systems form a separate lineage"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "4lL6K467rgI"
  title: "Solar Thermal Copper-Pipe Water Heater: Full DIY Build"
  description: "Linked video about a flat-plate solar thermal collector; the original copper-pipe assembly, plumbing, pressure tests and heating results have not been independently verified. A ground-level unpressurised demonstration is not a safe domestic-hot-water installation. Stagnation, steam, scalding, pressure, freezing and roof loads require qualified design and certified components."
  url: "https://www.youtube.com/watch?v=4lL6K467rgI"
readTime: 12
tags: ["energy", "solar thermal", "solar collectors", "building services", "thermal performance"]
gallery: []
related: ["solarni-bojler", "solarni-grejac-vazduha", "solarni-panel-diy", "pasivno-solarno-grejanje"]
howToHeading: "Step-by-Step: Calculation, Fabrication, and Safe Commissioning"
sources:
  - title: "U.S. Department of Energy — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "ICC-SRCC — Solar Thermal Standards"
    url: "https://solar-rating.org/standards-specs/standards/"
  - title: "ICC-SRCC — Understanding OG-100 Collector Ratings"
    url: "https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/"
  - title: "ICC-SRCC — Solar Thermal Product and Collector Types"
    url: "https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/"
  - title: "FSEC/UCF — Solar Certification"
    url: "https://energyresearch.ucf.edu/solar-certification/"
  - title: "IEA Solar Heating & Cooling — Solar Heat Worldwide"
    url: "https://www.iea-shc.org/publications-category?CategoryID=101"
  - title: "DOE Building Science Education — Thermosiphon Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
---

<aside class="article-warning" role="note">
**Critical Life-Safety Warnings for Stagnation Steam, Pressure, and Fluid Chemistry:**
1. **Explosive Overpressure and Scalding Steam During Stagnation:** If a circulation pump fails or a grid outage occurs on a sunny summer afternoon, a liquid solar collector enters stagnation mode. Internal temperatures in flat-plate collectors reach 160 °C to 200 °C, while evacuated tube arrays exceed 250 °C. In a closed loop, the heat-transfer fluid instantly vaporizes into superheated steam at pressures exceeding 10–16 bar. Without a dedicated solar expansion vessel (sized to absorb 100% of the collector liquid volume) and an ASME-rated 6-bar safety relief valve, catastrophic hydraulic rupture will occur. Safety valve discharge lines must consist exclusively of rigid copper or steel pipe routed safely into a dedicated metal catchment container.
2. **Glycol Degradation and Acidic Corrosion:** Standard automotive ethylene glycol is strictly prohibited: it is highly toxic and breaks down under solar temperatures. Only non-toxic, solar-grade virgin propylene glycol with alkaline corrosion inhibitors and pH buffers should be used. Above 170 °C, propylene glycol undergoes pyrolysis, cracking into aggressive glycolic, glyoxylic, and formic acids that corrode copper and steel pipework. The pH of solar fluid must be tested annually ($\text{pH} \ge 7.5$).
3. **Galvanic Corrosion in Steel Radiator Conversions:** Coupling copper tubing directly to a salvaged mild steel panel radiator creates an intense galvanic cell. In an electrolytic fluid, the noble copper causes rapid sacrificial pitting of the thin 1.2 mm steel sheet, inducing pinhole leaks within 12 to 24 months. Dielectric brass or composite isolator unions are mandatory.
</aside>

A solar thermal collector has one primary engineering objective: to intercept incoming solar irradiance and transfer as much of that radiant energy as possible into a circulating heat-transfer fluid (water or an inhibited propylene glycol mixture). Yet the hallmark of a high-performance collector is not how scorching hot its glass feels to the hand, but **at what operating temperature and across what thermal losses it delivers net useful kilowatt-hours**.

The collector itself is merely a component within a broader thermal circuit. It harvests the heat; the storage cylinder, expansion vessel, hydraulic pump group, and thermostatic mixing valves deliver, store, and modulate that heat safely.

## Collector Efficiency Curves: ISO 9806 and SRCC OG-100 Standards

Claiming that a solar collector has an "80% efficiency" is physically meaningless without defining its operating regime. As the temperature of the heat-transfer fluid rises above ambient outdoor air, heat loss through the front glazing and casing insulation escalates sharply.

Under international testing standards (ISO 9806, EN 12975, and ICC-SRCC OG-100), the instantaneous thermal efficiency of a collector ($\eta$) is modeled using a quadratic polynomial of reduced temperature:

$$\eta = \eta_0 - a_1 \cdot \frac{T_m - T_a}{G} - a_2 \cdot \frac{(T_m - T_a)^2}{G}$$

Where:
- $\eta_0$ — zero-loss optical efficiency (efficiency when mean fluid temperature equals ambient temperature, $T_m = T_a$), defined as the product of the collector's heat removal factor and optical transmittance-absorptance product ($\eta_0 = F' \cdot (\tau \alpha)$),
- $a_1$ — first-order linear heat loss coefficient ($\text{W/(m}^2\cdot\text{K)}$), covering convective and conductive losses,
- $a_2$ — second-order quadratic heat loss coefficient ($\text{W/(m}^2\cdot\text{K}^2)$), capturing temperature-dependent radiative losses,
- $T_m = \frac{T_{\text{in}} + T_{\text{out}}}{2}$ — mean fluid temperature within the collector ($^\circ\text{C}$),
- $T_a$ — ambient outdoor air temperature ($^\circ\text{C}$),
- $G$ — total solar irradiance incident on the collector aperture plane ($\text{W/m}^2$).

### Comparative Performance Across Four Collector Families

| Collector Family | Optical Efficiency ($\eta_0$) | Linear Loss ($a_1$) | Quadratic Loss ($a_2$) | Optimal Operating Delta ($T_m - T_a$) | Typical Application |
| --- | --- | --- | --- | --- | --- |
| **Unglazed Polymer (Pool)** | $0.85\text{--}0.90$ | $12.0\text{--}18.0$ | $0.050$ | $0\text{ to }15\,^\circ\text{C}$ | Summer swimming pools, agricultural raw preheating |
| **Glazed Flat-Plate (Black Paint)** | $0.75\text{--}0.78$ | $4.5\text{--}6.0$ | $0.020$ | $20\text{ to }45\,^\circ\text{C}$ | Mild-climate domestic hot water |
| **Selective Glazed Flat-Plate (TiNOX)** | $0.78\text{--}0.83$ | $3.2\text{--}4.0$ | $0.012$ | $30\text{ to }65\,^\circ\text{C}$ | Year-round domestic hot water and space heating support |
| **Evacuated Tube Array (Heat Pipe)** | $0.68\text{--}0.74$ | $1.2\text{--}1.8$ | $0.006$ | $50\text{ to }110\,^\circ\text{C}$ | Sub-zero winter climates, industrial process heat |

The engineering implications are clear: unglazed polymer pool mats achieve the highest zero-loss efficiency ($\eta_0 \approx 88\%$) because they eliminate reflection losses from glass, but their steep heat-loss slope ($a_1 \approx 15$) causes efficiency to collapse if the water is significantly warmer than outdoor air. Conversely, evacuated tube collectors have lower optical efficiency due to cylindrical glass refraction, but their vacuum envelope eliminates conduction and convection losses, resulting in a nearly flat efficiency curve that excels in freezing weather.

## Absorber Surface Physics: Selective Coatings vs. Flat Black Paint

The thermodynamic effectiveness of an absorber depends on two distinct radiation properties:
1. **Solar Absorptance ($\alpha$):** The fraction of shortwave solar radiation (0.3 to 2.5 µm) absorbed by the surface.
2. **Thermal Emittance ($\epsilon$):** The fraction of longwave infrared thermal radiation (2.5 to 25 µm) re-radiated back to the glazing when the metal gets hot.

- **Non-Selective Matte Black Paint:** While inexpensive and exhibiting high solar absorptance ($\alpha \approx 0.90\text{--}0.93$), flat black stove paint has an equally high thermal emittance ($\epsilon \approx 0.85\text{--}0.90$). As soon as the metal warms, it radiates massive amounts of infrared energy directly into the glass, which conducts it to the outside air.
- **Spectrally Selective Coatings (e.g., TiNOX, Sunselect, or Black Chrome):** Applied via physical vapor deposition (PVD) in a vacuum chamber, these multi-layer ceramic-metal coatings achieve $\alpha \ge 0.95$ while depressing infrared emittance down to $\epsilon \le 0.05$. A selective surface behaves as a one-way energy trap: it absorbs solar photons but physically cannot radiate infrared heat back out, slashing collector losses by over 40%.

## Engineering Analysis of Salvaged Radiator Panels

A classic DIY endeavor is converting a discarded stamped-steel central heating panel radiator into a glazed solar collector:

### Engineering Advantages
- **Expansive Wetted Surface Area:** Radiator channels span the entire plate, ensuring intimate thermal contact between fluid and metal.
- **Pressure Containment:** Commercial steel radiators are factory proof-tested to 6–10 bar.

### Critical Limitations and Inherent Hazards
- **Excessive Fluid Inventory (High Thermal Mass):** A standard single-panel steel radiator ($1000 \times 600\text{ mm}$, Type 11) holds 4 to 7 liters of liquid. A commercial copper harp collector of identical area holds less than 1.2 liters. This large volume creates extreme thermal sluggishness: on partly cloudy days, the radiator expends virtually all harvested solar energy simply heating its own water inventory before delivering a single degree to the storage tank.
- **Rapid Dissolved-Oxygen Corrosion:** Domestic central heating radiators are engineered strictly for closed, de-aerated heating loops. If connected directly to fresh potable water containing dissolved oxygen, the 1.2 mm mild steel walls will rust through and develop pinhole leaks in a matter of months. **A steel radiator must only be operated in a closed, de-aerated primary circuit treated with corrosion inhibitors and an indirect heat exchanger coil.**
- **Structural Dead Weight:** A fluid-filled steel radiator weighs 30 to 45 kg per square meter (excluding glazing and chassis), imposing substantial dead loads on roof trusses.

## Fluid Hydraulics & The Reverse-Return (Tichelmann) Principle

When piping multiple liquid collectors in parallel, fluid naturally flows through the path of least resistance. The closest collector receives excessive flow, while the furthest collector stagnates, boils, and vaporizes.

Parallel collector arrays must be piped using the **reverse-return (Tichelmann) loop**:
- The total pipe run (supply length plus return length) is made identical for every collector in the bank.
- This balances friction losses across all parallel branches, ensuring uniform fluid velocity and preventing localized hot spots without needing delicate manual balancing valves.

The standard design flow rate for flat-plate liquid collectors is **$30\text{ to }50\text{ L/(h}\cdot\text{m}^2)$** for conventional high-flow loops, or **$12\text{ to }20\text{ L/(h}\cdot\text{m}^2)$** for low-flow stratified cylinder charging.

## Step-by-Step: Calculation, Fabrication, and Safe Commissioning

1. **Specify Target Thermal Load:** Determine the required daily energy and temperature rise. For domestic hot water (DHW), size $1.0\text{ to }1.5\text{ m}^2$ of collector aperture per occupant.
2. **Fabricate the Weatherproof Casing:** Construct an aluminum or galvanized steel enclosure with an overall depth of 80–100 mm. Form a rigid base plate from 0.8 mm aluminum sheet.
3. **Install Binder-Free High-Temperature Insulation:** Line the floor with 40–50 mm of high-density rockwool ($\ge 60\text{ kg/m}^3$) faced with aluminum foil, and line the sidewalls with 20 mm. The insulation must withstand 200 °C stagnation without outgassing.
4. **Assemble the Absorber Grid:** Construct a copper riser-and-header grid (8–10 mm riser tubes spaced 100 mm apart, brazed into 22 mm copper headers). Solder or clamp the tubes continuously to a copper or aluminum absorber plate. If repurposing a cleaned steel radiator, thoroughly flush out machining oils and rust sediment.
5. **Apply Absorber Coating:** Apply a specialized high-temperature solar coating ($\alpha \ge 0.94$). Avoid thick coats of regular enamel, which act as thermal insulators. Cure the absorber in the sun before final assembly.
6. **Glaze with Low-Iron Tempered Glass:** Install a 3.2 mm or 4.0 mm sheet of low-iron tempered solar glass (solar transmittance $\ge 91\%$). Mount using UV-stable EPDM rubber profiles, leaving 4 mm expansion gaps around the perimeter.
7. **Cold Hydrostatic Pressure Test:** Before mounting glazing, cap the headers and pressurize the fluid circuit with water to 1.5 times the operating limit (minimum 6 bar for 60 minutes). Inspect every brazed joint for weeping.
8. **Incorporate Condensation Weep Holes:** Drill at least two 5 mm weep holes at the lowest point of the frame, backed with fine bronze or stainless mesh to vent internal moisture while excluding insects.
9. **Fit Safety Group & Solar Expansion Vessel:** Install a solar-rated membrane expansion vessel precharged to $P_0 = P_{\text{static}} + 0.3\text{ bar}$, an ASME 6-bar safety relief valve, and an automatic air vent with an isolation ball valve (closed after air purging to prevent steam damage during stagnation).
10. **Ground-Level Testing:** Connect the completed collector to an open temporary ground-level test circuit with a 12V pump and bucket reservoir. Run under clear noon sun to verify flow rate, temperature rise, and thermal expansion relief prior to roof installation.

## Diagnostic Troubleshooting Matrix

| Symptom | Root Cause | Engineering Solution |
| --- | --- | --- |
| **Safety relief valve discharges glycol during midday sun** | Solar expansion vessel is undersized, waterlogged, or precharge pressure has bled off. | Test and repressurize expansion vessel air bladder ($P_0 = P_{\text{static}} + 0.3\text{ bar}$) or upgrade to a larger vessel sized for 100% collector volume. |
| **Collector is scorching hot, but cylinder water remains cold** | Air bubble trapped in piping blocking circulation, or pump is cavitating due to steam pocket. | Power-flush the primary circuit with a dedicated solar filling station pump; repressurize to 2.0–2.5 bar. |
| **Heat transfer fluid turns dark brown with an acidic smell (pH < 7)** | Propylene glycol has thermally degraded and cracked due to frequent unmitigated stagnation. | Drain and flush system with clean water; recharge with fresh buffered solar-grade propylene glycol. |
| **Pinhole leaks appear in salvaged steel radiator after 1–2 years** | Dissolved oxygen corrosion in an open loop or galvanic pitting from direct copper connections. | Replace damaged radiator; isolate copper/steel joints with dielectric brass unions and run strictly in closed loop. |
| **Heavy condensation and water droplets coat inner face of glass** | Blocked frame weep holes or failing perimeter EPDM seals allowing rainwater ingress. | Clear drainage slots at base of frame and replace degraded glazing gaskets with high-temperature EPDM. |

## Historical Context: William J. Bailey's 1908 Collector Breakthrough

Solar water heating dates back to Horace-Bénédict de Saussure's **1767** "hot box" experiments in Switzerland and Clarence Kemp's **1891** patented *Climax* solar water heater in Baltimore. Kemp's system, however, placed heavy metal water tanks directly inside an uninsulated glass box on the roof: during cool evenings, the stored water lost all its collected heat back to the cold night air.

The transformative conceptual leap occurred in **1908 in Monrovia, California**, when engineer **William J. Bailey** severed the collector from the storage cylinder:
1. **Low-Mass, Rapid-Response Solar Collector:** Bailey engineered a shallow, insulated wooden box covered with glass containing a grid of copper pipes soldered to a copper backing sheet. This lightweight collector contained very little water, allowing it to heat up within minutes of sunrise.
2. **Elevated, Heavily Insulated Water Cylinder:** Bailey relocated the water tank into the attic or roof gable above the collector, wrapping it in thick insulation and linking it via thermosiphon circulation pipes. Heated water rose into the tank by buoyancy, where it remained piping hot throughout the night.

Commercialized under the legendary *Day and Night Solar Water Heater* brand, Bailey's 1908 milestone established the architectural, hydraulic, and thermodynamic blueprint for modern glazed flat-plate solar collectors that continues to underpin the global solar thermal industry today.

## Sources

- [U.S. Department of Energy — The History of Solar](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [ICC-SRCC — Solar Thermal Standards (ICC 901/SRCC 100)](https://solar-rating.org/standards-specs/standards/)
- [ICC-SRCC — Understanding OG-100 Collector Ratings](https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/)
- [ICC-SRCC — Solar Thermal Product and Collector Types](https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/)
- [FSEC/UCF — Solar Certification](https://energyresearch.ucf.edu/solar-certification/)
- [IEA Solar Heating & Cooling — Solar Heat Worldwide](https://www.iea-shc.org/publications-category?CategoryID=101)
- [DOE Building Science Education — Thermosiphon Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
