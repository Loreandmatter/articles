---
title: "Thermosiphon Solar Water Heater: Circulation Physics, Sizing, and Safety"
slug: "en-solar-water-heater-thermosiphon"
conceptId: "solarni-bojler"
description: "How a thermosiphon solar water heater moves heat without pumps using buoyancy physics. Engineering sizing, anti-freeze closed loops, stagnation safety, and scalding prevention."
excerpt: "A thermosiphon solar water heater harnesses density-driven natural convection. Learn how vertical elevation geometry, thermostatic tempering valves, and stagnation mechanics govern safe domestic performance."
legacyCategory: "nauka-otkrica"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2003
yearDisplay: "2003 — documented NREL/PNNL context for solar water heating and thermosiphon systems; not an origin claim"
region: "North America"
country: "United States"
originDisplay: "United States — documented NREL/PNNL solar water heating context; thermosiphon systems possess an older international engineering history"
originBasis: "documented-context"
originCountries: ["United States"]
tags: ["science", "knowledge", "modern methods", "solar thermal", "thermosiphon", "energy", "safety"]
coverImage: "/images/en/lab/gradnja-energija/en-solar-water-heater-thermosiphon/cover.webp"
coverImageAlt: "Thermosiphon solar water heater"
gallery: []
related: ["termo-sifon"]
sources:
  - title: "DOE — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "DOE — Estimating Cost and Energy Efficiency of a Solar Water Heater"
    url: "https://www.energy.gov/cmei/systems/homeowners-guide-solar"
  - title: "FSEC (University of Central Florida) — Solar Water Heating System Types"
    url: "https://publications.energyresearch.ucf.edu/wp-content/uploads/2018/06/FSEC-EN-5-83.pdf"
  - title: "DOE — Solar Water Heating System Maintenance and Repair"
    url: "https://www.energy.gov/cmei/femp/equipment-operations-and-maintenance-summaries"
  - title: "PNNL Building America Solution Center — Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
language: "en"
dateCreated: "2026-06-23T23:22:55.349Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "eDj6TjqWfv8"
  title: "Working of an Evacuated Tube Solar Water Heater"
  description: "Linked video about evacuated tube solar collectors and thermosiphon circulation; the original recording, installation steps, and claimed results have not been independently verified. High temperatures, thermal expansion, high pressures, freezing risks, and structural roof loads require professional engineering evaluation."
  url: "https://www.youtube.com/watch?v=eDj6TjqWfv8"
featured: false
readTime: 11
howToHeading: "Practical protocol for safe thermosiphon installation"
---

<aside class="article-warning" role="note">
**Critical Solar Thermal Engineering and Life Safety Warnings:**
1. **Severe scalding burn hazard (water temperatures up to 90 °C / 195 °F):** On sunny summer days, solar collectors readily heat water far beyond safe domestic temperatures. Water at 60 °C causes third-degree burns within 5 seconds; at 68 °C, deep tissue scalding occurs in under 1 second. Installing a certified **thermostatic tempering/mixing valve (ASSE 1017)** at the tank hot water outlet is mandatory: it automatically blends incoming cold municipal water to cap hot water delivery to domestic fixtures at a safe 48–50 °C (120 °F).
2. **Pressure containment, stagnation, and boiling:** When hot water consumption stops (e.g., during summer vacation), solar collectors enter thermal stagnation: the fluid boils, generating high-pressure superheated steam. The system must feature a certified Temperature and Pressure Relief Valve (T&P valve, ASME rated to 99 °C / 210 °F and 10 bar / 150 psi) with an unobstructed, dedicated copper discharge line routed safely to a drain. Never plug, cap, or bypass a pressure relief line.
3. **Concentrated structural dead load:** A typical 300-liter (80-gallon) close-coupled roof thermosiphon system, including fluid, tank, collectors, and mounting hardware, weighs between **400 kg and 450 kg (880–1,000 lbs)**. A structural engineer or licensed builder must evaluate roof rafters and trusses for dead-load bearing capacity and wind-shear uplift resistance before installation.
</aside>

A thermosiphon solar water heater represents one of the most elegant applications of fluid thermodynamics in building science. It collects and stores hundreds of liters of domestic hot water using only radiant solar energy and gravity, entirely eliminating mechanical circulating pumps, electronic controllers, and electrical grid dependencies.

However, the apparent conceptual simplicity of a thermosiphon often fosters the dangerous misconception that it is a trivial weekend plumbing project. In reality, the buoyant convective pressure that circulates fluid through a passive thermosiphon loop is minuscule—often less than 200 Pascals (0.03 psi). A minor piping error, a flat horizontal run, or an undersized fitting can induce a vapor lock, halt thermal circulation completely, cause severe collector stagnation, or lead to catastrophic pipe rupture during winter freezing.

For the underlying buoyancy-driven circulation principle and its limitations beyond solar water heating, see [the thermosiphon guide](/en/lore/building-energy/en-thermosiphon/).

## The fluid mechanics of thermosiphon circulation

The thermosiphon mechanism operates on temperature-dependent fluid density differentials, governed in fluid mechanics by the **Boussinesq approximation**.

When incident solar irradiance strikes the selective absorber plate inside the collector, heat conducts into the fluid flowing within the copper riser tubes. As water heats, it expands and its specific mass density decreases:

$$\Delta \rho = \rho_{\text{cold}} - \rho_{\text{hot}} = \rho_0 \beta \Delta T$$

where $\beta$ is the volumetric thermal expansion coefficient of water ($\beta \approx 3.5 \times 10^{-4} \text{ K}^{-1}$ at 50 °C), and $\Delta T$ is the temperature differential across the collector.

The heated, less dense fluid in the collector rises naturally through the inclined supply pipe (*riser*), while colder, denser fluid from the base of the elevated storage tank sinks down through the return pipe (*downcomer*) to replace it.

The net driving buoyant pressure head ($\Delta P_{\text{buoyancy}}$) across the closed hydraulic circuit is directly proportional to the vertical distance ($\Delta H$) between the thermal center of the solar collector and the thermal center of the storage tank:

$$\Delta P_{\text{buoyancy}} = g \cdot \Delta \rho \cdot \Delta H = g \cdot \rho_0 \beta \Delta T \cdot \Delta H$$

For a typical operational temperature differential $\Delta T = 20 \text{ °C}$ ($36 \text{ °F}$) and a vertical elevation separation $\Delta H = 1.0 \text{ m}$ ($3.3 \text{ ft}$), the driving buoyant pressure is extraordinarily modest:

$$\Delta P_{\text{buoyancy}} \approx 9.81 \times 7 \times 1.0 \approx 70 \text{ Pa} \quad (0.7 \text{ mbar} \text{ or } 0.01 \text{ psi})$$

This small pressure differential establishes an immutable design rule: **total hydraulic frictional resistance ($h_f$) in the loop must not exceed this tiny driving head**. Consequently, thermosiphon circuits require:
- Generously sized piping (internal diameter $\ge 19\text{--}25\text{ mm}$ / 3/4" to 1" copper).
- Wide-radius swept 45° bends instead of restrictive 90° elbows.
- A strict continuous upward slope of at least **1:10 (10 cm rise per 1 meter of run, or 1.2 inches per foot)** along all connecting pipework to prevent air pockets that would immediately vapor-lock the circulation.

### Preventing nighttime reverse thermosiphoning
When the sun sets, the rooftop collector radiates heat toward the cold night sky. The fluid remaining in the collector cools rapidly, becoming denser than the fluid in the storage tank.
If the storage tank were situated at or below the level of the collector, this cold, dense fluid would sink into the tank while warm water from the tank climbed into the collector, cooling itself against the night air. By dawn, the entire thermal store would be depleted.

To prevent this reverse thermal siphoning:
- **The bottom of the storage tank must be elevated at least 300 mm (12 inches) above the top header of the solar collector**.
- When close-coupled roof aesthetics dictate a lower tank profile, installers must fit an ultra-low-resistance gravity swing check valve or a 300 mm inverted siphon thermal loop.

## Direct (open-loop) vs. indirect (closed-loop) architecture

Selecting the correct hydraulic architecture depends primarily on regional climate and winter frost risk:

| System Parameter | Direct System (Open Loop) | Indirect System (Closed Loop) |
|---|---|---|
| **Circulating Fluid** | Potable domestic water from municipal mains | Heat transfer fluid: 40/60 propylene glycol & water |
| **Heat Exchanger** | None; potable water circulates directly through collector | External double-wall jacket or internal immersed copper coil |
| **Freeze Protection** | None; water freezes at 0 °C (32 °F), rupturing copper tubes | Full protection down to -25 °C or -35 °C (-13 °F to -31 °F) |
| **Thermal Efficiency** | Higher (no heat transfer losses across a heat exchanger) | Slightly lower (5–10% thermal penalty across heat exchanger) |
| **Hard Water Scaling** | High risk; dissolved mineral scale clogs collector risers | Minimal in collector; closed loop contains distilled water |
| **Permitted Climate** | Strictly non-freezing tropical/equatorial regions | Temperate, continental, and sub-freezing winter zones |

In freezing climates, **direct open-loop systems are an engineering hazard**. A single overnight frost of -3 °C (26 °F) causes water inside the rigid copper absorber tubes to expand by 9% upon crystallization, bursting the header manifolds. For year-round temperate installations, a closed indirect loop charged with non-toxic, USP food-grade **propylene glycol** (never toxic automotive ethylene glycol) is strictly required.

## Thermal stratification and biological safety (*Legionella*)

Within a vertical hot water storage cylinder, hot water naturally gathers at the top due to buoyancy, while cold water settles at the base, creating a stable thermal boundary layer called the **thermocline**.

Preserving this thermal stratification maximizes overall thermodynamic efficiency:
1. Incoming cold replacement water from the city mains enters at the absolute bottom through a diffuser baffle to minimize turbulent mixing (maintaining a high Richardson number, $Ri \gg 1$).
2. The cold supply to the solar collector draws from the coldest bottom layer, maximizing the temperature delta ($\Delta T$) across the collector and maximizing buoyant circulation.
3. The domestic hot water supply draws exclusively from the highest, hottest stratum at the top of the vessel.

### *Legionella pneumophila* bacterial prevention
*Legionella* bacteria proliferate in warm stagnant water between **20 °C and 45 °C (68 °F to 113 °F)**, presenting severe pulmonary health risks (Legionnaires' disease) if inhaled as an aerosol during showering.

To eliminate bacterial colonization:
- On sunny days, solar thermal energy pasteurizes storage water naturally by heating the vessel above 60 °C (140 °F), which destroys *Legionella* within minutes.
- During extended overcast winter periods, an auxiliary electric immersion element or secondary gas boiler coil in the upper third of the cylinder must periodically boost the storage temperature to **60 °C (140 °F)** at least once weekly.

## Practical protocol for safe thermosiphon installation

A code-compliant installation follows a precise structural and mechanical sequence:

1. **Structural framing and collector mounting:** Secure the mounting rack directly into primary roof rafters using stainless steel lag bolts fitted with watertight EPDM rubber flashing boots. Tilt the collector facing true solar South (in the Northern Hemisphere) at an angle equal to local latitude + 10° to 15° to optimize winter solar gain.
2. **Elevating the storage cylinder:** Mount the horizontal or vertical tank onto the frame so that the lower tank port sits at least 30 cm (12 in) above the top collector header.
3. **Plumbing the thermosiphon loop:** Route heavy-gauge rigid copper tubing with a continuous upward incline toward the storage cylinder. Insulate all external runs using closed-cell EPDM synthetic rubber foam (e.g., Armaflex Solar) with a minimum 19 mm (3/4 in) wall thickness, rated to 150 °C (300 °F) and protected against UV degradation and bird damage.
4. **Installing the safety trim:**
   - Install a certified 6-bar pressure relief valve and backflow preventer on the cold municipal water inlet.
   - Mount an ASME-rated Temperature and Pressure Relief (T&P) valve (99 °C / 10 bar) on the upper tank tap.
   - Install an ASSE 1017 certified thermostatic tempering valve directly on the domestic hot supply port, locked to 48 °C (120 °F).
5. **Charging and purging the primary loop (indirect systems):** Using a manual charging pump, fill the closed loop with a 40% propylene glycol / 60% distilled water solution to a cold static pressure of 1.5–2.0 bar. Purge all entrapped air through the high-point solar air vent, then close the vent isolation cock.
6. **Hydrostatic pressure testing:** Subject the entire domestic and solar plumbing assembly to a hydrostatic pressure test at 1.5 times working pressure for 24 hours prior to applying thermal insulation.

## Troubleshooting thermosiphon system malfunctions

| Observable Symptom | Underlying Root Cause | Corrective Action |
|---|---|---|
| **Collector is scorching hot, but tank remains cold** | Air pocket / vapor lock in the riser line or insufficient upward pipe slope | Inspect pipe slope (must exceed 1:10); purge air thoroughly via high-point air vent |
| **Tank is hot at dusk, but completely cold by dawn** | Nighttime reverse thermosiphoning; tank is positioned too low relative to collector | Elevate tank 30–40 cm higher, or install a low-cracking-pressure gravity check valve |
| **Scalding hot water and steam sputtering from taps** | Missing or failed thermostatic tempering valve | Immediately install or replace ASSE 1017 tempering valve; avoid tap use until resolved |
| **T&P relief valve frequently discharges boiling water** | Solar stagnation during low consumption; expansion vessel has lost its pre-charge | Re-pressurize or replace expansion vessel diaphragm; shade collectors during vacations |
| **Burst copper absorber pipe following a cold night** | Direct open-loop system used in frost zone, or degraded glycol concentration in closed loop | Measure glycol freeze point with an optical refractometer (min -25 °C); replace ruptured collector |

## Engineering economics and long-term durability

In favorable solar climates, a properly engineered thermosiphon system offsets **65% to 80% of annual domestic water heating energy** for a four-person household, eliminating 2,000 to 3,000 kWh of electrical consumption per year.

Its greatest engineering merit compared to active pumped systems is robust mechanical simplicity: no circulation pump motor to burn out during a grid power failure, no electronic differential sensors to fail after lightning strikes, and zero parasitic power consumption. When buoyant thermosiphon physics, pipe hydraulics, and safety valves are meticulously matched, a passive thermosiphon solar water heater delivers decades of quiet, maintenance-free thermal performance.
