---
slug: "en-solar-chimney"
conceptId: "solarni-dimnjak"
title: "Solar Chimney: Buoyancy Physics, Building Aerodynamics, and Passive Cooling"
description: "How a solar chimney uses solar heat to amplify natural stack ventilation. Fluid dynamics, the neutral pressure plane, backdraft prevention, and combustion safety."
excerpt: "A solar chimney uses solar-heated air and buoyancy to assist natural ventilation. Its real airflow and cooling effect depend on the building, weather, openings and system design."
coverImage: "/images/en/lore/gradnja-energija/en-solar-chimney/cover.webp"
coverImageAlt: "Solar chimney on a building roof"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1834
yearDisplay: "1834 CE · Tabatabaei House, Kashan"
region: "Asia"
country: "Iran"
originDisplay: "Kashan, Iran · earliest directly dated solar-chimney example in the cited sources; not an invention claim"
originCountries: ["Iran"]
originBasis: "documented-context"
originCanonical: true
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 12
tags: ["construction", "energy", "natural ventilation", "building materials", "thermal comfort", "safety"]
gallery: []
related: ["vetrohvat", "trombov-zid"]
howToHeading: "Step-by-Step: Dimensioning, Construction, and Commissioning"
video:
  youtubeId: "UpEZHhC5uHA"
  title: "Solar Chimney — video demonstration"
  description: "Linked video about solar-chimney ventilation; its original footage, measured airflow and cooling results have not been independently verified. Real performance depends on inlet and exhaust paths, weather, shaft geometry and controls. Building pressure changes can cause combustion-appliance backdrafting, smoke movement, moisture problems and unsafe roof or wall penetrations; permanent systems need qualified design."
  url: "https://www.youtube.com/watch?v=UpEZHhC5uHA"
sources:
  - title: "Solar chimney—A passive strategy for natural ventilation"
    author: "Rakesh Khanal and Chengwang Lei, Energy and Buildings"
    url: "https://doi.org/10.1016/j.enbuild.2011.03.035"
  - title: "Determining the influencing factors on the performance of solar chimney in buildings"
    author: "Long Shi et al., Renewable and Sustainable Energy Reviews"
    url: "https://doi.org/10.1016/j.rser.2018.02.033"
  - title: "Solar Chimney — Enhanced Stack Ventilation"
    author: "Oak Ridge National Laboratory"
    url: "https://www.ornl.gov/publication/solar-chimney-enhanced-stack-ventilation"
  - title: "Lessons from Sustainable and Vernacular Passive Cooling Strategies Used in Traditional Iranian Houses"
    author: "Journal of Sustainability Research"
    url: "https://doi.org/10.20900/jsr20210014"
  - title: "Tabatabaei House, Kashan (1834)"
    author: "Texas Tech University Libraries"
    url: "https://exhibits.lib.ttu.edu/s/haq/item/14156"
  - title: "U.S. EPA — Best Practices for Indoor Air Quality when Remodeling Your Home"
    url: "https://www.epa.gov/indoor-air-quality-iaq/best-practices-indoor-air-quality-when-remodeling-your-home"
  - title: "U.S. EPA — Indoor Air Quality and Changing Outdoor Environments"
    url: "https://www.epa.gov/indoor-air-quality-iaq/indoor-air-quality-and-changing-outdoor-environments"
---

<aside class="article-warning" role="note">
**Building-safety note:** A solar chimney can change pressure and airflow through a building. Where naturally drafted fuel-burning appliances are present, have the combined ventilation and appliance draft assessed and commissioned by a qualified professional; depressurization can cause combustion-product spillage under some conditions. Soil-gas entry, including radon, depends on the site, foundation openings and pressure balance; it cannot be inferred from the chimney alone. Follow local building and fire codes and project-specific design for shaft penetrations and fire-stopping. No single pressure threshold or damper temperature applies to every building.
</aside>

A solar chimney uses a sun-warmed vertical air channel to assist buoyancy-driven ventilation. Its effect depends on the air paths and pressure balance of the whole building, not only on the absorber temperature.

Air leaving a building must be replaced, but make-up air can enter through planned inlets or uncontrolled leaks. If the intended air path is inadequate, pressure changes may draw soil gas (including radon) through foundation openings or, in some buildings, contribute to backdrafting from naturally drafted combustion appliances. These are conditional risks, not inevitable effects of every solar chimney; the outcome depends on the building, openings, weather, appliances and operation. The diagram shows an intended route, not a guarantee:

$$\text{Planned Outdoor-Air Inlet} \longrightarrow \text{Occupied Zone} \longrightarrow \text{Transfer Path} \longrightarrow \text{Solar-Heated Shaft} \longrightarrow \text{Roof Outlet}$$

When appropriately designed, a solar chimney can assist natural ventilation and remove warm indoor air. It does not guarantee a particular air-change rate or lower cooling demand: performance varies with solar gain, indoor–outdoor temperature difference, wind, openings, shaft geometry and controls.

## Buoyancy Physics: How Solar Radiation Moves Air

The operating principle of a solar chimney rests on thermal buoyancy—the natural stack effect driven by density differences between warm and cool air. Solar radiation penetrates the high-transmittance glazing and strikes a dark absorber, heating the air column within the cavity via convection.

Under the ideal gas law, air density is inversely proportional to absolute temperature ($\rho \propto 1/T$). As the air inside the channel warms, it expands, becomes lighter than the surrounding outdoor air, and rises. This vertical column of lighter air creates a static pressure differential ($\Delta P$) between the base of the chimney and the ambient air:

$$\Delta P = g \cdot (\rho_o - \rho_i) \cdot H \approx \rho_0 \cdot g \cdot H \cdot \frac{T_i - T_o}{T_o}$$

Where:
- $g$ — acceleration due to gravity ($9.81\text{ m/s}^2$),
- $\rho_o$ and $\rho_i$ — density of ambient outdoor air and heated cavity air ($\text{kg/m}^3$),
- $H$ — effective vertical height of the chimney ($\text{m}$),
- $T_i$ and $T_o$ — absolute mean temperature inside the chimney and outside ($\text{K}$).

For the same average temperature difference and reference conditions, the ideal buoyancy pressure increases with vertical height. The 4 m versus 2 m comparison describes theoretical pressure under those assumptions; it does not mean the system will deliver twice the airflow.

A simplified estimate for flow through a single opening is:

$$Q = C_d \cdot A \cdot \sqrt{\frac{2 \cdot \Delta P}{\rho_0}}$$

Here, $C_d$ is the discharge coefficient, $A$ is the opening's effective free area, and $\rho_0$ is reference air density; $\Delta P$ is the pressure difference across that opening. The coefficient depends on opening geometry and flow conditions, so there is no universal value for every grille. This equation is not a whole-building flow prediction: a real system also has losses at its inlets, transfer paths, shaft and outlet, while wind and temperature distribution change the pressure balance. Use it to illustrate the principle, not by itself to size a ventilation system.

### Optimal Cavity Gap-to-Height Ratio

A common fabrication error in DIY and vernacular projects is constructing a cavity that is either too shallow or too deep:
- **Too Shallow (depth $< 10\text{ cm}$):** Wall shear stress and viscous drag choke the airflow. The hydrodynamic boundary layers from the absorber plate and the glazing merge, creating high pressure drop that stalls the draft.
- **Too Deep (depth $> 35\text{--}40\text{ cm}$):** Internal recirculation loops develop. Air warms along the hot absorber plate and rises, but cools along the inner face of the glazing and plunges back downward, establishing a closed eddy that severely degrades exhaust throughput.
- **The Ideal Engineering Window:** Empirical testing and CFD modeling establish that the ratio of channel depth to height ($W/H$) should sit between **$1:10$ and $1:15$**. For a 3-meter vertical shaft, an air cavity depth of 20 to 30 cm yields maximum volumetric flow.

## The Neutral Pressure Plane & Aerodynamic Wind Forces

The neutral pressure plane (NPP) is a useful idealization in stack-effect analysis: it is the height where indoor and outdoor static pressures are equal. In a real building, the pressure pattern and the NPP's position change with leakage and opening distribution, temperature, wind, exhaust fans and connected shafts. A solar chimney affects this pressure field; it does not reliably place the NPP at the roof or guarantee that every occupied room is under suction.

### Wind Interaction at the Roof Terminal

Wind pressure varies across a roof and can assist or oppose buoyancy-driven flow; under some conditions it can reverse the flow. The effect depends on wind direction and speed, roof shape, terminal location and the rest of the airflow path. A cowl may help when selected for the site, but no terminal guarantees suction in every wind condition. Its placement and type require project-specific design.



A prevalent misconception is that a solar chimney cools a house continuously around the clock. After sunset, the thermodynamic balance inverts:
1. **Reverse Thermosiphoning:** At night, the outer glazing radiates heat rapidly into the cold celestial sky, dropping below room temperature. The air column within the chimney chills, increases in density, and plunges downward under its own weight, pulling cold night air down from the roof into living quarters.
2. **Moisture Condensation:** As warm, humid indoor air meets cold evening glass, heavy condensation forms on the internal faces, leading to framing rot and microbial mold growth.

### Engineering Countermeasures
- **Lightweight Backdraft Dampers:** Install ultra-lightweight gravity flaps (made from 0.05 mm aluminum foil or silicone sheeting) at the room intake grille. These flaps open effortlessly under forward buoyant pressures as low as 1 Pa, but seal shut immediately when flow attempts to reverse.
- **Insulated Seasonal Dampers:** Equip the system with an insulated manual or motorized damper with airtight elastomeric perimeter seals to seal the shaft during cold nights and the winter heating season, preventing convective heat drain.

## Passive Cooling Integrations by Climate

A solar chimney does not create "cold" by itself—it only moves air. Drawing in 38 °C ambient air during a desert afternoon will increase convective heat transfer to occupants unless the intake air is pre-cooled.

Effective passive cooling pairs the solar chimney with dedicated heat sinks:

| Coupled System | Operating Mechanism | Climate Suitability & Notes |
| --- | --- | --- |
| **Earth-to-Air Heat Exchanger (Earth Tubes / Canadian Well)** | The solar chimney pulls fresh air through underground polyethylene ducts (buried 1.8–2.5 m deep). Soil temperature precools 38 °C intake air down to 21–24 °C before entering living spaces. | Requires continuous slope ($\ge 2\%$) for condensation drainage and antimicrobial pipe linings. |
| **Night-Purge Thermal Mass Cooling** | In dry climates with wide diurnal temperature swings ($\Delta T \ge 12\,^\circ\text{C}$), the chimney exhausts daytime heat at night, drawing cool night air across exposed interior concrete or stone slabs. | Most effective when nighttime ambient temperatures fall below 22 °C; requires exterior insulation on building walls. |
| **Direct Evaporative Courtyard Cooling** | Air is pulled across shaded water pools (*howz*) or porous terracotta vessels in an interior courtyard before entering rooms. | Highly effective in hot-arid regions; counterproductive in humid subtropical or tropical marine climates. |

## Step-by-Step: Dimensioning, Construction, and Commissioning

Follow this engineering sequence to size and commission a functional solar chimney:

1. **Calculate Required Ventilation Air Changes:** Determine target flow based on occupant load and space volume (typically $0.5$ to $1.5$ air changes per hour — ACH). For a $60\text{ m}^2$ apartment with a volume of $150\text{ m}^3$, the target flow is 75 to $225\text{ m}^3\text{/h}$ ($0.02\text{ to }0.06\text{ m}^3\text{/s}$).
2. **Site Orientation & Exposure:** Mount the absorber surface facing true South in the Northern Hemisphere (or true North in the Southern Hemisphere), within a $\pm 15^\circ$ azimuth window for optimal solar gain.
3. **Establish Stack Height & Inclination:** Vertical installations ($90^\circ$) maximize buoyant pressure head per linear meter of duct. Inclined roof chimneys ($45^\circ\text{--}60^\circ$) maximize solar intercept during peak summer solstice. Calculate $H$ strictly as the vertical elevation difference between bottom intake and top discharge.
4. **Select Absorber Material:** Use perforated black-anodized or high-temperature painted aluminum sheeting (1.0–1.5 mm thick). Perforations allow air to flow along both the front and rear faces of the sheet, doubling convective heat transfer area.
5. **Install High-Transmittance Glazing:** Use low-iron tempered solar safety glass (4–6 mm thick). Secure panels with high-temperature EPDM glazing profiles that accommodate thermal expansion up to 85 °C without losing airtightness.
6. **Balance Flow Apertures:** Ensure that the clear free area of room intake grilles and fresh-air inlets is at least equal to the cross-sectional area of the chimney shaft ($A_{\text{inlet}} \ge A_{\text{shaft}}$). Fit living room and bedroom doors with acoustic undercut grilles to preserve airflow paths.
7. **Specify backdraft and fire protection:** Have a qualified designer select any backdraft controls and fire-stopping required for the actual shaft route, appliances and local code. Do not assume one damper type or activation temperature suits every installation.
8. **Mount Roof Cowl & Pest Screens:** Terminate the exhaust above the roof ridge with an engineered aspirating H-cowl or wind cowl and a 304 stainless-steel mesh (2–3 mm wire spacing) to exclude birds, bats, and insects.
9. **Commission the airflow:** Have a qualified person assess airflow and pressure under representative operating conditions using appropriate methods. Smoke visualization, if suitable and safely performed, is qualitative; it does not establish an air-change rate or prove safety.
10. **Check combustion-appliance safety:** If naturally drafted fuel-burning appliances are present, a qualified technician should use the applicable appliance-specific draft and spillage procedure. There is no universal pressure limit; do not operate the system if combustion products spill until the cause is corrected.

## Diagnostic Troubleshooting Matrix

| Symptom | Root Cause | Engineering Solution |
| --- | --- | --- |
| **Combustion-product spillage or a CO alarm** | Pressure interaction or an appliance/vent fault may be creating an unsafe condition; the cause cannot be diagnosed from the symptom alone. | If a CO alarm sounds or occupants feel unwell, leave the building and contact emergency services. Stop the solar chimney when safe and have a qualified technician assess the appliance and airflow before restarting. |
| **Cold air flowing downward into rooms at night** | Reverse thermosiphoning caused by radiative cooling of chimney glazing to night sky. | Install or service the ultra-lightweight gravity backdraft flap; close the insulated nighttime seasonal damper. |
| **Chimney absorber is extremely hot, but rooms feel stagnant** | Severe hydraulic restriction: closed interior doors or undersized fresh-air intake vents. | Enlarge fresh-air intake grilles ($A \ge A_{\text{shaft}}$) and install door transfer louvers across rooms. |
| **Moisture condensation running down inside the glass** | Humid indoor air contacting cold glazing surfaces during cool morning hours. | Inspect bottom frame weeping channels for blockages; verify rear shaft insulation ($\text{R-value} \ge 2.5\text{ m}^2\text{K/W}$). |
| **Wind gusts cause sporadic downdrafts into living spaces** | Roof discharge outlet is located within a positive turbulent wind pressure zone. | Elevate the chimney terminal above the roof ridge boundary layer or install an engineered aspirating H-cowl. |

## Historical Context: Tabatabaei House, Kashan (1834 CE)

While passive ventilation traditions date back millennia through Persian windcatchers (*badgirs*) and Roman hypocaust conduits, the deliberate orientation and dark-surfaced heating of a vertical air shaft to accelerate buoyancy exhaust has a documented historical baseline in 19th-century Persian vernacular architecture.

Peer-reviewed studies on vernacular passive cooling in arid climates document the **Tabatabaei House in Kashan, Iran**, as a prime historical exemplar. There, builders integrated tall, solar-exposed brick channels to exhaust air from subterranean living spaces (*sardab*) and courtyard pools (*howz*), creating a constant evaporative cooling draft throughout scorching summer afternoons.

Archival documentation preserved by Texas Tech University Libraries dates the construction of the Tabatabaei House to **1834 CE**. This site provides a rigorously documented benchmark demonstrating how vernacular master masons balanced building aerodynamics, thermal mass, and solar buoyancy long before the advent of mechanical HVAC.

## Sources

- [Khanal & Lei — *Solar chimney—A passive strategy for natural ventilation*](https://doi.org/10.1016/j.enbuild.2011.03.035)
- [Shi et al. — *Determining the influencing factors on the performance of solar chimney in buildings*](https://doi.org/10.1016/j.rser.2018.02.033)
- [Oak Ridge National Laboratory — *Solar Chimney — Enhanced Stack Ventilation*](https://www.ornl.gov/publication/solar-chimney-enhanced-stack-ventilation)
- [*Journal of Sustainability Research* — Lessons from Sustainable and Vernacular Passive Cooling Strategies Used in Traditional Iranian Houses](https://doi.org/10.20900/jsr20210014)
- [Texas Tech University Libraries — Tabatabaei House, Kashan (1834)](https://exhibits.lib.ttu.edu/s/haq/item/14156)
- [U.S. EPA — Best Practices for Indoor Air Quality when Remodeling Your Home](https://www.epa.gov/indoor-air-quality-iaq/best-practices-indoor-air-quality-when-remodeling-your-home)
- [U.S. EPA — Indoor Air Quality and Changing Outdoor Environments](https://www.epa.gov/indoor-air-quality-iaq/indoor-air-quality-and-changing-outdoor-environments)
