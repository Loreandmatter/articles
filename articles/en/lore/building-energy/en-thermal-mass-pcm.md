---
title: "PCM Thermal Mass: Latent-Heat Storage in Building Envelopes"
slug: "en-thermal-mass-pcm"
conceptId: "termalna-masa-pcm"
description: "A scientific and practical engineering guide to Phase Change Materials (PCM) in buildings: latent heat thermodynamics, the Stefan problem of thermal conductivity, paraffin vs salt hydrates, nocturnal regeneration, and fire safety."
excerpt: "PCM can store substantial latent heat across a useful temperature range, but installed performance depends on transition conditions, active PCM fraction, heat transfer and regeneration."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1946
yearDisplay: "1946 — Maria Telkes and the MIT solar-energy project test sodium sulfate (Glauber's salt) as latent-heat storage in a solar house in the United States; an early building-energy research milestone, not the invention of all phase-change materials"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "research-context"
originDisplay: "United States — MIT's 1946 solar-house experiment with Glauber's salt is used as the building-energy research marker; phase-change physics and thermal-storage development have a broader international history"
originCanonical: true
tags: ["construction", "energy", "phase change materials", "thermal mass", "thermal energy storage", "building envelope"]
coverImage: "/images/en/lore/gradnja-energija/en-thermal-mass-pcm/cover.webp"
coverImageAlt: "Illustration of thermal mass"
gallery: []
sources:
  - title: "U.S. Patent and Trademark Office — A Solar Life"
    url: "https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life"
  - title: "U.S. Department of Energy — Thermal Energy Storage"
    url: "https://www.energy.gov/cmei/buildings/thermal-energy-storage"
  - title: "U.S. Department of Energy — Multipurpose Latent Heat Storage System for Building Applications"
    url: "https://www.energy.gov/cmei/buildings/articles/multipurpose-latent-heat-storage-system-building-applications"
  - title: "U.S. Department of Energy — Novel Materials in Thermal Energy Storage for Buildings"
    url: "https://www.energy.gov/cmei/buildings/articles/thermal-energy-storage-webinar-series-novel-materials-thermal-energy"
  - title: "NIST — Phase Change Thermal Energy Storage and the Model Building Codes"
    url: "https://www.nist.gov/publications/phase-change-thermal-energy-storage-and-model-building-codes"
  - title: "Han & Lu — Phase Change Materials Integrated into Building Envelopes for Thermal Management"
    url: "https://doi.org/10.1016/j.jobe.2025.112063"
  - title: "Zhao et al. — Application Research and Effectiveness Analysis of Phase Change Materials in Building Envelope"
    url: "https://doi.org/10.1016/j.enbuild.2024.114923"
  - title: "MIT OpenCourseWare — Latent Heat"
    url: "https://ocw.mit.edu/courses/res-tll-004-stem-concept-videos-fall-2013/resources/latent-heat/"
  - title: "Phase Change Materials in Residential Buildings — peer-reviewed review"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12072427/"
  - title: "MIT Libraries — Dover Sun House"
    url: "https://libguides.mit.edu/c.php?g=175920&p=1160875"
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "jeKgmCOtifo"
  title: "Orange Climate - PCM in a Climate Ceiling"
  description: "Linked video about phase-change materials in a climate ceiling; the original manufacturer, installation, temperature measurements and results have not been independently verified. PCM stores and releases latent heat only within an appropriate temperature cycle; it does not replace insulation or cooling. Encapsulation, leakage, fire behaviour and product approval require qualified building design."
  url: "https://www.youtube.com/watch?v=jeKgmCOtifo"
readTime: 12
related: []
---

<aside class="article-warning" role="note">
**Critical safety and engineering warnings: organic paraffin flammability, liquid leakage hazards, and the "dead battery" failure mode:**
1. **Fire safety of paraffin-based PCMs:** Paraffins can add combustible fuel to a building assembly, especially if a container leaks or fails. Microencapsulation, ASTM E84 classification or any single reaction-to-fire result is not, on its own, proof that a whole wall/ceiling assembly is code-compliant. Use products and assemblies approved for the intended application; check system-level fire and smoke evidence and installation instructions.
2. **Incomplete regeneration between cycles:** PCM stores rather than destroys heat. To regain latent capacity it must shed enough energy to re-solidify during its actual operating cycle. Regeneration depends on solidification range, temperatures, heat transfer, duration and operating conditions; 3–5 °C of cooling and 4–6 air changes per hour are not universal requirements or guarantees.
3. **Strict prohibition on cutting or drilling macrocapsules:** Never puncture, cut, or drill into factory-sealed aluminum or polymer PCM cassettes. Liquid leakage inside wall cavities ruins fiberglass/mineral insulation, stains drywall, and can trigger electrochemical corrosion on metal framing.
</aside>

Conventional thermal mass — thick walls of cast concrete, stone masonry, or dense clay brick — dampens indoor temperature swings through **sensible heat storage**. As solar gains or internal occupants heat a room, the concrete warms up; as indoor air cools, the concrete releases its stored energy. However, sensible storage requires immense structural dead weight and demands indoor temperature fluctuations of 4 °C to 8 °C (7 °F to 14 °F) to store meaningful amounts of energy.

Phase-change materials (PCM) store heat as they melt and release it as they solidify. The transition may extend over a product-specific temperature interval rather than a universal 1–2 °C band with perfectly constant temperature. Useful building-level buffering depends on heat transfer, location, loading and regeneration.

```
          PHASE TRANSITION DYNAMICS AND LATENT ENERGY STORAGE

     Temperature (°C)
          ^
          |                        /  Liquid Phase (Sensible heating)
          |                       /   Cp,l ≈ 2.1 kJ/(kg·K)
    T2 ---+----------------------/
          |                     +-----------------------------+
          |                     | PHASE TRANSITION (Melting)  |
    Tm ---+---------------------+ Latent Heat of Fusion ΔHf   +--------
          |                     | 150–240 kJ/kg at Constant T |
          |                    /+-----------------------------+
    T1 ---+-------------------/
          |                  /  Solid Phase (Sensible heating)
          |                 /   Cp,s ≈ 1.8 kJ/(kg·K)
          +------------------------------------------------------------>
                                                        Thermal Energy Q
```

## Latent Heat Thermodynamics: PCM vs Concrete

The total thermal energy stored by a phase change material when heated from an initial temperature $T_1$ (below melting) to a final temperature $T_2$ (above melting) is defined by the sum of its sensible and latent enthalpy components:

$$Q = m \cdot \left[ \int_{T_1}^{T_m} C_{p,s}(T)\,dT + \Delta H_f + \int_{T_m}^{T_2} C_{p,l}(T)\,dT \right]$$

where:
- $m$ is the mass of the PCM ($\text{kg}$),
- $C_{p,s}$ and $C_{p,l}$ are the specific heat capacities in the solid and liquid states ($\text{kJ/(kg}\cdot\text{K)}$),
- $T_m$ is the nominal melting temperature ($^\circ\text{C}$),
- $\Delta H_f$ is the specific latent heat of fusion ($\text{kJ/kg}$, typically $150\text{--}240\text{ kJ/kg}$).

### Quantitative Comparison: Why PCM is 45 Times More Compact

Consider a standard interior residential comfort swing where indoor temperature is permitted to fluctuate by only **4 °C** (e.g., from 20 °C to 24 °C):
- **Reinforced Concrete:** $C_p \approx 1.0\text{ kJ/(kg}\cdot\text{K)}$. For a temperature rise of $\Delta T = 4\text{ K}$, one kilogram of concrete absorbs:
  $$Q_{\text{concrete}} = 1\text{ kg} \cdot 1.0\text{ kJ/(kg}\cdot\text{K)} \cdot 4\text{ K} = 4\text{ kJ}$$
- **Paraffin PCM ($T_m = 22\,^\circ\text{C}$, $\Delta H_f = 180\text{ kJ/kg}$):** Across that exact same 4 °C window, one kilogram of paraffin absorbs solid sensible heat ($2\text{ K} \cdot 1.8 = 3.6\text{ kJ}$), the complete latent heat of melting ($180\text{ kJ}$), and liquid sensible heat ($2\text{ K} \cdot 2.1 = 4.2\text{ kJ}$):
  $$Q_{\text{PCM}} = 3.6 + 180 + 4.2 = 187.8\text{ kJ}$$

In this **idealized one-kilogram comparison**, fully melting the specified pure paraffin PCM yields about **47 times** the stored energy of one kilogram of concrete warmed by 4 K. This is **not** a general building-product or thin-board equivalence: encapsulation mass, active PCM loading, accessible temperature range, heat transfer and building operation determine usable thermal buffering.

## The Thermal Conductivity Bottleneck: Stefan Problem and Heat Transfer Kinetics

While organic PCMs exhibit tremendous energy storage density, they suffer from a severe physical Achilles' heel: **extremely low thermal conductivity** ($k \approx 0.15\text{--}0.25\text{ W/(m}\cdot\text{K)}$ for paraffin, compared to $k \approx 1.5\text{ W/(m}\cdot\text{K)}$ for concrete).

As the surface of a PCM layer melts, the liquid layer acts as a thermal insulator, choking heat flow into the un-melted core. According to the Stefan problem of phase transition kinetics, the time required to melt a slab of thickness $L$ scales with the square of thickness:

$$t_{\text{melt}} \approx \frac{\rho \cdot \Delta H_f \cdot L^2}{2 \cdot k \cdot \Delta T}$$

A thick 50 mm paraffin layer can melt slowly because of limited conductivity, but no universal **15-hour** melting time follows from thickness alone. Temperature difference, boundary heat-transfer resistance, geometry, material properties and phase-change behavior must be specified before estimating a duration.

### Engineering Solutions to Accelerate Heat Transfer:
1. **Microencapsulation:** Enclosing the PCM inside 2 to 20 µm polymer capsules (melamine-formaldehyde or PMMA). The resulting high surface-area-to-volume ratio ($A/V$) reduces heat diffusion distances to mere micrometers, allowing near-instantaneous phase change.
2. **Expanded Natural Graphite (ENG) Matrices:** Compounding paraffin with porous exfoliated graphite raises bulk thermal conductivity from $0.2$ to over $3.0\text{--}5.0\text{ W/(m}\cdot\text{K)}$, enabling rapid thermal charging and discharging.
3. **Internal Aluminum Fins and Honeycombs:** Macrocapsules utilize internal metallic webs to conduct heat deep into the core.

## Materials Taxonomy: Organic Paraffins vs Inorganic Salt Hydrates

| Property | Organic PCMs (Paraffins & Bio-based Fatty Acids) | Inorganic PCMs (Salt Hydrates, e.g., Glauber's Salt) |
| --- | --- | --- |
| **Latent Heat of Fusion ($\Delta H_f$)** | $150\text{--}220\text{ kJ/kg}$ | **$180\text{--}280\text{ kJ/kg}$** (Higher volumetric density) |
| **Thermal Conductivity ($k$)** | Low ($0.15\text{--}0.25\text{ W/(m}\cdot\text{K)}$) | **Moderate ($0.5\text{--}1.0\text{ W/(m}\cdot\text{K)}$)** |
| **Volume Expansion upon Melting** | High (Up to 10–15% expansion) | Moderate (~5%) |
| **Cyclic Stability (Thousands of Cycles)** | **Excellent (Congruent melting)** | Prone to phase segregation without anti-settling agents |
| **Supercooling Tendency** | Minimal to none | **Severe ($5\text{--}15\,^\circ\text{C}$ without nucleators)** |
| **Fire Safety / Flammability** | **Combustible hydrocarbons** | **Non-combustible mineral salts** |
| **Corrosiveness to Metals** | Non-corrosive | **Aggressive corrosion toward mild steel and aluminum** |

## The Nocturnal Regeneration Mandate and the "Dead Battery" Effect

The most prevalent point of failure in real-world PCM installations is neglecting night cooling. A PCM functions exactly like an electrochemical battery: **it cannot discharge if it was never charged, and it cannot charge if it is already full**.

1. **Daytime heat absorption:** When the selected PCM reaches its transition range it may melt partly or fully and absorb latent heat. Reported reductions in peak indoor temperature, including 2–4 °C in some studies, are context-dependent outcomes, not guaranteed performance.
2. **Nocturnal Discharging (Regeneration):** To re-solidify before the next morning, the PCM must dump its stored heat into a cold sink. This requires:
   - **Passive night cooling:** Useful when outdoor air and exposed surfaces are cool enough to draw heat from the chosen PCM; a fixed 18 °C outside-air limit is not universally applicable.
   - **Active ventilation or cooling:** Select airflow, operating hours and controls for the actual PCM product, climate and building loads; 4–6 air changes per hour is not a universal mandatory specification.
3. **Incomplete discharge:** If a PCM remains mostly liquid after a warm night, less latent capacity is available the following day. The relevant condition is the actual material temperature and freezing curve, not a universal outdoor-air threshold of 22 °C; some sensible storage remains possible.

## Troubleshooting and Failure Diagnostics

| Symptom | Primary Root Cause | Corrective Engineering Action |
| --- | --- | --- |
| **PCM never melts during warm summer afternoons** | Transition temperature set too high for the local climate, or PCM installed on the cold exterior side of insulation. | Select a PCM with a lower melting point (e.g., 21 °C instead of 26 °C); relocate PCM to the conditioned interior side of insulation. |
| **Buffering declines on successive days** | The PCM may not fully re-solidify between warm periods. | Check actual freezing range, measured surface/air temperatures and heat rejection; design night ventilation or active cooling for the site rather than imposing a fixed temperature offset. |
| **Salt hydrate loses storage capacity over months** | Incongruent melting and phase segregation (anhydrous salt precipitates to the bottom and fails to rehydrate). | Replace medium with a rheologically thickened formulation incorporating bentonite clay or fumed silica. |
| **Oily stains on drywall surfaces or paraffin smell** | Puncture, thermal fatigue, or seam failure in macroencapsulated cassettes. | Retrofit with microencapsulated PCM embedded in gypsum matrix, or use pressure-tested seamless aluminum panels. |
| **Little heat released despite cooling** | Some salt hydrates can supercool or segregate, delaying crystallization. | Check manufacturer-certified material and operating limits; do not dose built-in systems with raw borax or other nucleating chemicals. |

## Historical Evolution: From Maria Telkes (1946) to Modern Architecture

The scientific foundation for building-integrated PCM thermal storage was established by Hungarian-American biophysicist **Dr. Maria Telkes** ("The Sun Queen") at the Massachusetts Institute of Technology (MIT) under the *Godfrey L. Cabot Solar Energy Research Project*.

In **1946**, Telkes began pioneering investigations into sodium sulfate decahydrate ($\text{Na}_2\text{SO}_4 \cdot 10\text{H}_2\text{O}$, Glauber's salt), recognizing that its melting temperature of **32.4 °C (90.3 °F)** and massive latent heat of fusion ($251\text{ kJ/kg}$) made it an ideal solar heat accumulator.

The **Dover Sun House** was built in Massachusetts in 1948 by Maria Telkes and architect Eleanor Raymond. Its solar-air system charged large containers of Glauber's salt; historical accounts vary around **20–21 tons**. It demonstrated an important concept but later faced phase-separation and reliability limitations. A claim of **ten guaranteed consecutive sunless days of heating** is not established by the cited historical evidence.

While the Dover project eventually exposed the engineering hurdles of inorganic salt hydrates — container corrosion, thermal stratification, and phase segregation — it formulated the central tenets of modern thermal energy storage: **a phase change material is only as viable as its encapsulation integrity and the kinetics of its charge/discharge cycle**.

Today, commercial PCM systems employ precision microcapsules and expanded graphite matrices integrated into acoustic ceiling tiles, raised floor plenums, and drywall, fulfilling Dr. Telkes's 1946 vision of zero-carbon, self-regulating architectural envelopes.

## Sources

- [U.S. Patent and Trademark Office — A Solar Life](https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life)
- [U.S. Department of Energy — Thermal Energy Storage](https://www.energy.gov/cmei/buildings/thermal-energy-storage)
- [U.S. Department of Energy — Multipurpose Latent Heat Storage System for Building Applications](https://www.energy.gov/cmei/buildings/articles/multipurpose-latent-heat-storage-system-building-applications)
- [U.S. Department of Energy — Novel Materials in Thermal Energy Storage for Buildings](https://www.energy.gov/cmei/buildings/articles/thermal-energy-storage-webinar-series-novel-materials-thermal-energy)
- [NIST — Phase Change Thermal Energy Storage and the Model Building Codes](https://www.nist.gov/publications/phase-change-thermal-energy-storage-and-model-building-codes)
- [Han & Lu — Phase Change Materials Integrated into Building Envelopes for Thermal Management](https://doi.org/10.1016/j.jobe.2025.112063)
- [Zhao et al. — Application Research and Effectiveness Analysis of Phase Change Materials in Building Envelope](https://doi.org/10.1016/j.enbuild.2024.114923)
- [MIT OpenCourseWare — Latent Heat](https://ocw.mit.edu/courses/res-tll-004-stem-concept-videos-fall-2013/resources/latent-heat/)
- [Phase Change Materials in Residential Buildings — review](https://pmc.ncbi.nlm.nih.gov/articles/PMC12072427/)
- [MIT Libraries — Dover Sun House](https://libguides.mit.edu/c.php?g=175920&p=1160875)
