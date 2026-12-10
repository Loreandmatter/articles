---
title: "Bicycle-Part Wind Turbines — Capabilities, Pitfalls, and Mechanical Reality"
slug: "en-bicycle-windmill"
conceptId: "vetrenjaca-bicikl"
description: "How salvaged bicycle parts can be used to explore small wind generation, what the electrical system must manage, and why output and safety cannot be promised from a generic DIY design."
excerpt: "A bicycle-part wind turbine can demonstrate wind energy and support a small off-grid experiment, but the power is variable and the rotor, tower, battery, wiring, and protection must be designed as one safe system."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1975
yearDisplay: "1975 · bicycle-wheel wind turbine documented in testing at Boulder, Colorado; not the invention of wind power or the first reuse of bicycle parts"
region: "North America"
country: "United States"
originDisplay: "United States · documented 1975 bicycle-wheel wind-turbine test in Boulder, Colorado, within the broader 1970s experimental small-wind lineage"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construction", "energy", "modern methods", "DIY", "safety"]
coverImage: "/images/en/lab/gradnja-energija/en-bicycle-windmill/cover.webp"
coverImageAlt: "Small experimental wind turbine assembled from salvaged bicycle parts"
gallery: []
related: ["vetar-turbina-diy"]
sources:
  - title: "U.S. Department of Energy — Small Wind Guidebook"
    url: "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook"
  - title: "Shutter Precision — hub dynamo testing, wheel size and speed"
    url: "https://sp-dynamo.com/series9"
  - title: "NREL — Tutorial of Wind Turbine Control"
    url: "https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/"
  - title: "Engineering for Change — Piggott Axial Flux Alternator Wind Turbine"
    url: "https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/"
  - title: "Re-Alliance — Wind Mobiles for Phone Charging"
    url: "https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps"
  - title: "Virginia Tech — Application of Wind in Large-Scale Electric Power Production"
    url: "https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1"
  - title: "Colorado State University — Energy from the Wind annotated bibliography"
    url: "https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content"
  - title: "ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines"
    url: "https://www.osti.gov/servlets/purl/7315651/"
language: "en"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "TMhd3NPBtnU"
  title: "Build Your Own Vertical Wind Turbine with a Bicycle Rim"
  description: "Linked reference about an experimental wind turbine made from bicycle parts; the original footage, blade materials, assembly and electrical output were not independently checked. A bench generator test does not establish a safe outdoor turbine: overspeed, blade failure, tower stability, wiring protection and braking require an engineered system. No power or durability result is verified."
  url: "https://www.youtube.com/watch?v=TMhd3NPBtnU"
featured: false
readTime: 10
---

<aside class="article-warning" role="note">
<strong>Start with a guarded, low-voltage stationary generator demonstration, not a spinning outdoor bicycle-wheel rotor.</strong> Bicycle rims, spokes, hubs and forks have not been certified for the repeated wind-thrust, overspeed and fatigue loading of a turbine. An actual rotor, tower, runaway control, fall zone and electrical connection demand separate professional design and verification. Do not attach improvised blades to a bicycle wheel and leave it operating outdoors, and never couple unguarded rotating assemblies to a handheld drill.
</aside>

A bicycle wheel appears almost tailor-made for a small wind turbine: a lightweight aluminum rim, low-friction ball bearings, symmetrical spokes, and a hub proven to cover thousands of road kilometers. That visual resemblance is compelling, but it is also deeply deceptive.

A salvaged wheel provides useful donor parts for a laboratory experiment, but it does not constitute an engineered wind turbine.

That distinction becomes undeniable the instant a generator is connected to an electrical load. A rotor that spins at blinding speed under no-load conditions in a gentle 3 m/s breeze will suddenly crawl or stop dead the moment an incandescent bulb, resistor, or battery charger is switched into the circuit. The wind did not change at that moment: the generator asserted electromagnetic counter-torque because electrical output power must be paid for by mechanical torque at the rotating shaft.

Understanding this physical energy chain is the foundational lesson of any DIY wind experiment.

<span id="why-bicycle-parts-look-ideal-and-where-they-fail"></span>

## Why Bicycle Parts Look Ideal (and Where They Fail Mechanically)

To understand why bicycle hardware struggles under natural wind, one must examine the specific force vectors the components were engineered to endure:

1. **Radial and axial loads:** Bicycle hub bearings support combinations of radial and some axial loads during riding and cornering; their allowed load and stiffness depend on hub type. A wind rotor can impose **sustained aerodynamic axial thrust and bending moments** outside that specific hub's design envelope. A nominal 9/10-mm axle is not proof of instant bending or bearing seizure; calculate thrust, bearings, fatigue and mounting.
2. **Spoke and rim fatigue:** Bicycle spokes work primarily in tension, and the rim/spokes can resist some lateral forces, but attaching blades can introduce oscillating out-of-plane loads, imbalance and fatigue. **Loose nipples, spoke fractures and flutter are possible failure modes, not certainties with a universal failure time**. Ordinary wheels lack turbine blade-retention certification.
3. **Gyroscopic load when yawing:** Changing the axis of a spinning wheel produces a gyroscopic moment approximately $\boldsymbol{\tau}=\boldsymbol{\Omega}_{yaw}\times\mathbf{L}$, where $\mathbf{L}=I\boldsymbol{\omega}$ for a symmetric rotor. Its magnitude can reach $I\omega\Omega_{yaw}$ for perpendicular axes; real structural effects depend on orientation, moments, supports and yaw rate. **It does not imply inevitable immediate fork failure**.

| Donor Bicycle Part | Plausible Experimental Role | Real Mechanical & Physical Boundary |
| --- | --- | --- |
| **Rim and spokes** | Blade support ring or test geometry | Vulnerable to out-of-plane aerodynamic flutter and spoke fatigue shearing |
| **Hub and bearings** | Low-friction rotation on a guarded bench | Load capacity depends on hub model; wind thrust and bending must be verified, not assumed automatically fatal |
| **Fork and frame tubing** | Bench test bracket or mounting fixture | Not engineered to withstand violent dynamic yaw torsion atop a tall mast |
| **Dynamo (hub or bottle)** | Low-voltage AC test power source | Insufficient voltage at low wind RPM; high mechanical rolling drag in bottle dynamos |
| **Chain and sprockets** | Educational gearing demonstration | Reflected generator torque, speed ratio, chain guarding and actual friction matter; no universal 5–15% loss |

<span id="electromagnetic-drag-and-the-stall-paradox"></span>

## Electromagnetic Drag: Why the Loaded Rotor Freezes

The unloaded-spin effect is a useful illustration but **neither every free-running rotor turns rapidly at 3 m/s nor every rotor stops completely when a lamp is connected**. Whether speed falls depends on the aerodynamic torque-speed curve, generator impedance and actual load.

In a simplified permanent-magnet machine, opposing electromagnetic torque can be related to current by $T_{em}\approx k_t I$ with consistent units and current definition. This is a **motor/generator model**, not a universal equation for any AC hub dynamo with an arbitrary load and waveform.

$$\text{Mechanical Shaft Power: } P_{mech} = T_{aero} \cdot \omega$$

On open circuit, externally supplied **load current is approximately zero**, but iron, bearings, air drag and internal losses still oppose rotation. When a compatible load draws current, Lenz's law creates opposing generator torque; it may increase smoothly rather than instantly stall the rotor.

A rotor may slow or stall if generator demand exceeds aerodynamic torque at the operating speed, but it does **not necessarily enter aerodynamic stall or lose all lift**. Real output needs simultaneous voltage, current and rotational-speed measurements under a specified load, not an open-circuit voltage alone.

<span id="generator-selection-and-the-rpm-mismatch"></span>

## Generator Selection: Bicycle Dynamos versus Permanent Magnet Motors

Matching rotor operating speed (RPM) to generator electromagnetic characteristics is the core engineering challenge:

### 1. Hub Dynamos (e.g., Shimano Nexus, Sturmey-Archer)
A typical **hub dynamo rated 6 V / 3 W** is specified under a bicycle lighting load and at a test speed that depends on the model and wheel size; it is **not a fixed voltage source**. For a tire diameter of about **0.71 m**, cycling at **15–20 km/h corresponds to about 112–149 wheel rpm** ($n=60v/(\pi D)$), **not 180–220 rpm**. A SON 28, for example, reaches its rated output at roughly 16 km/h on a suitable 28-inch wheel.
- **Small-wind mismatch:** A 1-m wind rotor at 4 m/s has **no universally fixed loaded speed of 80–120 rpm**; it depends on its tip-speed ratio, loading and design. A given hub dynamo's terminal voltage at that speed also depends on connected impedance and model; **2–3 V AC is not a general prediction**.
- **Rectification and USB/battery safety:** A silicon bridge may conduct through two diodes, with voltage drops dependent on current and temperature; **1.2–1.4 V does not translate directly to a universal 33–50% energy loss**. Measure power before/after rectification with actual load, and use a rated voltage regulator and overvoltage protection. Never connect an unregulated dynamo directly to a lithium battery.

### 2. Overdrive Chain Drives and DC Motors
With a permanent-magnet DC motor used as generator, charging voltage requires a speed set by its **measured voltage constant, internal resistance, target load and losses**; 800–1,500 rpm and chain ratios 1:4–1:10 are **not universal requirements**. Gear trains add torque demand and guarding needs.
- **Reflected torque and cogging:** A speed-increasing drive raises generator resistance reflected to the rotor, but cogging, efficiency and wind cut-in depend on the specific machine and control. A rise from 3 to >8 m/s is **not** an inevitable consequence of a 1:6 drive.
- Outdoor chains can suffer wear, contamination, poor alignment and guarding hazards; they do **not necessarily cause spoke nipples to break**. Any wind deployment requires a separately qualified rotor and drive enclosure.

<span id="historical-context-the-1970s-bicycle-wheel-turbine"></span>

## Historical Context: The 1970s "Bicycle-Wheel" Turbine Lineage

The phrase "bicycle-wheel wind turbine" has an established pedigree in wind energy literature originating from the 1970s oil crises, but it is frequently misinterpreted:

- **1974 Clyde Turbine:** Documented by Virginia Tech researchers as an early wire-spoked rotor application for mechanical water lifting and modest power generation.
- **1975 Boulder, Colorado Testing:** J. Saylor and E. Stein evaluated a bicycle-wheel aerodynamic configuration in Boulder, recorded in Colorado State University's annotated wind bibliography.
Historical 1970s tension-spoke wind machines were purpose-designed turbines, **not automatically projects built from discarded bicycle wheels**. Documented examples do not prove the first-ever bicycle-component wind experiment or universal structural suitability.

Contemporary community/aid projects can use reused materials and different generator types. **They do not invariably use a coreless Piggott axial-flux alternator**; judge the actual design, available evidence and safe electrical output.

<span id="systematic-failure-matrix-and-diagnostics"></span>

## Systematic 5-Tier Failure Matrix and Diagnostics

| Observed Failure / Symptom | Physical Root Cause | Corrective Engineering Action |
| --- | --- | --- |
| **Rotor slows under electrical load** | Generator torque may exceed available aerodynamic torque at operating speed | Measure on a guarded bench with a properly matched resistive load; do not enlarge, push or modify spinning blades outdoors. |
| **Difficult startup** | Cogging, bearings, gearing and load interact; no fixed 7–8 m/s threshold | Compare measured start torque and generator curves on a protected rig; do not prescribe a fixed gearing ratio. |
| **Spokes loosen or fracture** | Unvalidated cyclic blade forces and wheel fatigue | Retire the damaged wheel from rotor experiments; adding braces is not proof of blade retention or structural safety. |
| **Hub bearing/axle damage** | Axial thrust, misalignment and bending may exceed design ratings | Stop testing, inspect and use a professionally sized test fixture; random replacement bearings are not certification. |
| **Runaway or blade shedding in a gust** | No tested overspeed or load-loss protection | Stay clear and call trained assistance; **do not try a live 3-phase short, hand catch, rope grab or tower climb**. |

<span id="safe-bench-testing-protocol"></span>

## Safe Bench Testing Protocol for Salvaged Generators

Before investing time into carving blades or fabricating tower mounts, characterize the donor generator on a workshop bench:

1. **Guarded fixture:** Mount a small, low-voltage generator in a properly restrained stationary test stand with a rated coupling guard. Secure the stand and maintain distance from rotating shafts; no loose clothing or hand contact.
2. **Controlled drive:** Use a properly aligned, rated and fully guarded motor-to-generator coupling within manufacturer speed limits. **Do not recommend a loose reinforced hose held by two clamps or an exposed handheld drill/lathe coupling**: it may slip, whip or eject parts.
3. **Choose measured speeds:** Use an appropriate non-contact tachometer at several speeds **within the rated device and guarded fixture range**. A fixed 100–800 rpm sequence is not a universal safe procedure.
4. **Safe electrical load:** Use an appropriate low-voltage resistive test load with verified resistance, power rating, overcurrent protection and heat shielding. A 12 V/21 W bulb or 10 Ω/50 W resistor is only a component example, **not automatically safe or correctly matched**. Do not attach batteries directly.
5. **Measure real power:** Log RMS AC voltage and current for a resistive AC load (or DC voltage/current after appropriate rectification); **$V\times I$ alone is apparent, not necessarily real AC power with reactive/nonlinear loads**. A 500 W drill's nameplate or motor sound does not measure shaft torque.
6. **Thermal stop criteria:** Observe casing temperature using a suitable non-contact sensor behind guarding and stop if outside manufacturer limits. **Ten minutes is not a universal endurance test.** Isolate and cool before inspection.

Testing bicycle components on the bench provides invaluable hands-on electrical and mechanical comprehension. The measure of success is not whether scrap parts power an entire household, but whether empirical testing reveals the real mechanical and electromagnetic boundaries governing wind energy conversion.

## Sources

- [U.S. Department of Energy — Small Wind Guidebook](https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook)
- [NREL — Tutorial of Wind Turbine Control](https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/)
- [Engineering for Change — Piggott Axial Flux Alternator Wind Turbine](https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/)
- [Re-Alliance — Wind Mobiles for Phone Charging](https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps)
- [Virginia Tech — Application of Wind in Large-Scale Electric Power Production](https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1)
- [Colorado State University — Energy from the Wind annotated bibliography](https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content)
- [ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines](https://www.osti.gov/servlets/purl/7315651/)
