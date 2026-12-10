---
title: "Trombe Wall — Passive Solar Heating"
slug: "en-trombe-wall"
conceptId: "trombov-zid"
description: "An evidence-based technical guide to the Trombe wall: thermal lag physics, wall thickness calculations, nocturnal reverse-siphoning, and seasonal shading."
excerpt: "A Trombe wall stores solar energy in thermal mass and releases some of it later. Lag depends on the material, glazing, weather and losses; vent control and summer shading need a complete building design."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1881
yearDisplay: "1881 — Edward S. Morse's U.S. patent for a solar warming and ventilation device; not the date of the later Trombe-Michel form"
region: "North America"
country: "United States"
originBasis: "documented-context"
originCountries: ["United States"]
originDisplay: "United States · 1881 · documented Morse patent precursor; the later Trombe-Michel storage-wall development was associated with France"
originCanonical: true
tags: ["construction", "energy", "traditional methods", "natural materials", "building materials", "thermal comfort"]
coverImage: "/images/en/lore/gradnja-energija/en-trombe-wall/cover.webp"
coverImageAlt: "Trombe wall with glass barrier on the south facade"
gallery: []
related: []
video:
  youtubeId: "ssbFioLX_Os"
  title: "Trombe Wall — video demonstration"
  description: "Linked video about Trombe-wall passive solar heating; original footage, wall assembly, temperatures and heat-storage results have not been independently verified. Performance depends on glazing, thermal mass, orientation, insulation and seasonal shading. Altering structural walls, glazing or vents can cause overheating, leaks, smoke/fire and load problems; building-specific professional design is required."
  url: "https://www.youtube.com/watch?v=ssbFioLX_Os"
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-26T00:00:00.000Z"
featured: false
readTime: 8
sources:
  - title: "Edward S. Morse — U.S. Patent 246,626, Warming and ventilating apartments by the sun's rays (1881 precursor)"
    url: "https://patents.google.com/patent/US246626A/en"
  - title: "Canadian Centre for Architecture — In absence of... false starts (history of the French Trombe wall development)"
    url: "https://www.cca.qc.ca/en/articles/73106/in-absence-offalse-starts"
  - title: "U.S. Department of Energy — ZEB Technologies: Passive Design Techniques (thermal mass)"
    url: "https://www.energy.gov/cmei/buildings/zeb-technologies-passive-design-techniques"
  - title: "U.S. Department of Energy / Los Alamos National Laboratory — Sustainable Design Guide, Chapter 4 (Trombe wall and shading)"
    url: "https://www.energy.gov/sites/prod/files/2013/12/f5/sustainable_guide_ch4.pdf"
  - title: "ScienceDirect / Renewable and Sustainable Energy Reviews — A review on the application of Trombe wall system in buildings"
    url: "https://doi.org/10.1016/j.rser.2016.12.003"
  - title: "OSTI / NREL — Trombe Walls in Low-Energy Buildings: Practical Experiences; Preprint"
    url: "https://www.osti.gov/biblio/15009462"
  - title: "Whole Building Design Guide — Passive solar heating"
    url: "https://www.wbdg.org/resources/passive-solar-heating"
  - title: "Australian Government — YourHome, glazing U-value and solar heat gain"
    url: "https://www.yourhome.gov.au/passive-design/glazing"
---

<aside class="article-warning" role="note">
**Structural, thermal, and building envelope safety.** A Trombe wall is a heavy structural and thermal element that significantly impacts foundation loads, building airtightness, and moisture balance. Never cut penetrations through existing load-bearing walls or erect heavy glazed assemblies without engineering verification from a licensed structural and facade engineer. Deficient seasonal shading or improper glazing selection can induce severe summer overheating exceeding 45 °C (113 °F) and catastrophic thermal stress cracking in the glass.
</aside>

A Trombe wall is an **indirect-gain passive solar heating system**. Unlike direct solar gain—where unshaded sunlight floods living spaces through expansive windows, frequently causing daytime visual glare and excessive air temperature spikes—a Trombe wall interposes a high-density thermal storage mass between the exterior glazing and the occupied room.

The mass absorbs incident solar radiation throughout the day, dampens peak temperature swings, and conducts thermal energy inward to radiate gently into the living quarters during the coldest hours of the night.

The fundamental concept was patented in 1881 by American scientist and polymath Edward S. Morse (US Patent 246,626). It was later developed into its modern architectural form during the late 1950s and 1960s at Odeillo in the French Pyrenees by solar pioneer Félix Trombe and architect Jacques Michel, whose pioneering work popularized the system worldwide.

## Operating Physics: Thermal Phase Lag and Wave Propagation

The primary functional benefit of a Trombe wall rests on the physics of **thermal phase lag** ($\Delta t$)—the delayed transmission of a temperature wave through solid matter.

When shortwave solar radiation passes through the exterior glazing, it strikes the dark absorptive outer surface of the wall (engineered with an absorptance $\alpha \ge 0.85\text{--}0.95$). On a clear winter day, this solar-facing facade routinely reaches temperatures of 60 °C to 75 °C (140 °F to 167 °F). This concentrated heat conducts slowly inward toward the living space.

```
Cross-Section of a Trombe Wall System:
Low Winter Solar Angle
       │
       ▼
[Exterior Glazing] ──► Air Cavity (5–10 cm / 2–4 in) ──► [Dark Absorber Surface]
                                                                  │
                                                                  ▼ (Slow Conduction Through Dense Core)
[Wall mass e.g. 30–40 cm; not a universal optimum]
                                                                  │
                                                                  ▼ (Low-Temperature Radiant Heat at Night)
=> Actual indoor heat delivery depends on conditions, not a fixed 8–12 h
```

The rate of conductive heat wave propagation through the wall depends on the material's **thermal diffusivity** ($\alpha$):

$$\alpha = \frac{k}{\rho \cdot C_p}$$

where $k$ is thermal conductivity ($\text{W/(m}\cdot\text{K)}$), $\rho$ is density ($\text{kg/m}^3$), and $C_p$ is specific heat capacity ($\text{J/(kg}\cdot\text{K)}$).

For a 24-hour diurnal solar cycle, the time lag ($\Delta t$) across a wall of thickness $L$ is modeled by:

$$\Delta t \approx \frac{L}{2} \sqrt{\frac{T_0}{\pi \alpha}}$$

where $T_0 = 86,400\text{ seconds}$ (24 hours).

For reinforced concrete or high-density brick ($\alpha \approx 6.5\text{--}7.5 \times 10^{-7}\text{ m}^2/\text{s}$), each centimeter of thickness yields approximately 18 to 20 minutes of thermal delay (~45 minutes to 1 hour per inch).

| Wall Thickness (Poured Concrete / Dense Brick) | Expected Thermal Delay | Heat Delivery Window (for 13:00 Peak Sun) |
|---|---|---|
| **15–20 cm (illustrative)** | About 4–6 h in the assumed diffusion model | Not automatically too early for every room or climate |
| **30–40 cm (illustrative, not universally optimal)** | About 8–12 h for the assumed diffusivity | Not a guaranteed 21:00–01:00 heat-delivery window or indoor temperature |
| **Over 50 cm (illustrative)** | Longer lag and stronger damping | Overall heating benefit needs a whole-envelope energy analysis |

The 8–12-hour delay is an **idealized periodic-conduction example**, not a guaranteed indoor delivery time or surface temperature. Actual performance depends on thermal diffusivity, incident sun, glazing, losses and construction.

## Unvented Versus Vented Trombe Wall Architectures

Trombe wall assemblies fall into two primary mechanical categories:

### 1. Unvented Trombe Wall (Solid Radiant Mass)
The storage wall contains no air openings into the room. Heat transfers exclusively via solid-state conduction through the masonry, followed by low-temperature infrared radiation and room convection off the inner plaster face.
- **Limitation:** Heat flow occurs continuously and depends on conditions; the room does not necessarily wait eight hours for all warming.
- **Limitation:** Does not provide immediate daytime heating; the living space must wait 8+ hours for conductive breakthrough.

### 2. Vented Trombe Wall (Thermosiphonic Convective Loop)
The masonry incorporates horizontal vents at the top and bottom of the wall. Solar radiation rapidly heats the air within the narrow 5–10 cm (2–4 in) glazing cavity. As this air expands and becomes buoyant, it discharges into the upper room through the top vent, drawing cool floor-level room air through the bottom vent.
- **Benefit:** Vents may deliver heat sooner than the solid mass, but warming 45–60 minutes after sunrise is not guaranteed.

### The Nocturnal Reverse Thermosiphon Hazard

Vented Trombe walls suffer from a notorious failure mode: **nocturnal reverse thermosiphoning**.

On cold winter nights, the exterior glazing temperature drops steeply. The air within the cavity chills, increases in density, and sinks downward. If the upper and lower vents remain open, a reverse convection loop initiates: dense, freezing air spills out across the living room floor, while warm room air is pulled from the ceiling into the top vent, cooling against the freezing glass.

```
Uncontrolled Nocturnal Reverse Siphoning (Disastrous Heat Loss):
[Freezing Exterior Glazing] ◄── Warm Ceiling Air Drawn into Cavity via Upper Vent
       │
       ▼ (Air Chills and Sinks)
Dense Freezing Air Discharges across Floor via Lower Vent ──► Rapid Room Hypothermia
```

> **Reverse-flow prevention:** Where room-connected vents exist, use tested operable dampers or properly engineered backdraft protection. Improvised mylar flaps do not automatically satisfy fire, smoke, airtightness or maintenance requirements.

## Glazing Performance and Envelope Balance

Single glazing can cause substantial night losses, but it does not inevitably make every Trombe wall an annual net energy loser. Assess climate, solar gains, area, glazing and operation together.

Modern standards dictate:
- **Solar-appropriate insulated glazing:** Consider **both U-factor and solar heat gain coefficient (SHGC)**. Some low-e products reduce useful winter sunlight as well as losses; argon fill and U ≤1.2–1.4 are not universal requirements.
- **Movable Nocturnal Insulation:** Automated insulated roller shutters or thermal shades deployed over the glazing at sunset dramatically enhance net seasonal heat delivery.

## Summer Overheating and Solar Geometry

Without engineered seasonal shading, a south-facing Trombe wall turns living spaces into uninhabitable thermal traps during summer months.

1. **Seasonal shade:** Size overhangs for actual latitude, orientation, glazing geometry and shadows; no fixed overhang guarantees all-day shade for entire seasons.
2. **Summer exhaust:** Purpose-built exterior exhaust may remove heat, but safe cool replacement air is not automatic; check smoke/fire paths, rain, insects and outdoor temperatures.

## Systematic Troubleshooting Matrix

| Observed Symptom | Engineering Root Cause | Practical Corrective Action |
|---|---|---|
| **Freezing draft spreading across the floor at night** | Reverse thermosiphoning; cold cavity air sinking through open vents | Install lightweight mylar backdraft dampers on upper vents, or close insulated damper doors at sunset. |
| **Severe indoor overheating during midsummer** | Lack of architectural shading; uncontrolled solar radiation on glass | Retrofit exterior seasonal awnings or deciduous trellises; open top exterior exhaust vents to engage solar chimney mode. |
| **Room-facing wall stays cold at night** | Insufficient sun, glazing losses, wall properties, shading or thickness | Obtain a whole-wall thermal assessment; do not cut new vents into a load-bearing wall without structural and fire review. |
| **Cavity glass clouded with dirt, insects, and moisture** | Infiltration through unsealed frames and absence of maintenance access | Seal perimeter frames with EPDM gaskets and fine insect mesh; install hinged framing for periodic glass cleaning. |
| **Cracking of dark absorber coating and masonry mortar** | Extreme cyclic thermal expansion under cavity stagnation (>75 °C / 167 °F) | Apply high-temperature, flexible silicate-based masonry coatings; incorporate elastomeric expansion joints. |

## Conclusion

Trombe walls can provide useful passive heat when thermal mass, glazing, ventilation and seasonal shade are designed together. An illustrative 8–12-hour lag is not a promised nighttime comfort schedule.
