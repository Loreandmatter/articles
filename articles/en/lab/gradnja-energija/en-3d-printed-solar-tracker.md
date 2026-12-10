---
title: "3D Printed Solar Tracker"
slug: "en-3d-printed-solar-tracker"
conceptId: "3d-stampani-solarni-tracker"
description: "A small solar tracker uses a motorized mount and a controller to keep a photovoltaic panel better aligned with the sun. 3D-printed parts can be useful for a low-power prototype, but they do not replace a weather-rated structure or electrical design."
excerpt: "A practical introduction to small solar trackers: what the moving mount can improve, how a controller fits in, and why wind loads, wiring and measured site performance matter more than a headline percentage."
legacyCategory: "gradnja"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2015
yearDisplay: "2015 — documented 3D-printed research prototype for a solar-tracker platform at Nazarbayev University; not the invention date of solar tracking or 3D printing"
region: "Asia"
country: "Kazakhstan"
originDisplay: "Kazakhstan — documented Nazarbayev University 3D-printed solar-tracker research prototype reported at IEEE/SICE 2015 in Japan"
originBasis: "research-context"
originCountries: ["Kazakhstan"]
originCanonical: true
tags: ["construction", "energy", "modern methods", "DIY", "sustainability", "solar tracking", "safety"]
coverImage: "/images/en/lab/gradnja-energija/en-3d-printed-solar-tracker/cover.webp"
coverImageAlt: "3D Printed Solar Tracker"
gallery: []
sources:
  - title: "IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design"
    url: "https://tasbolat.com/assets/pdf/omarali2015.pdf"
  - title: "VIII CBENS — Printed Solar Tracker: An Open Source Project"
    url: "https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "NREL — PVWatts Calculator"
    url: "https://pvwatts.nlr.gov/"
  - title: "NREL — Solar Position and Intensity (SOLPOS)"
    url: "https://www.nlr.gov/grid/solar-resource/solpos"
  - title: "NREL — Bifacial PV Trackers: Weather Resilience Responses"
    url: "https://docs.nlr.gov/docs/fy24osti/85262.pdf"
language: "en"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "DKfOjN8vaLY"
  title: "How to Make a Dual-Axis Solar Tracker with Arduino"
  description: "Linked reference about a 3D-printed solar-tracking prototype; the original video, wiring, sensor arrangement, control code and measured output were not independently verified. Moving mounts can pinch or tip in wind, while illuminated PV modules generate DC electricity. A bench experiment is not proof of rooftop, battery or grid-connected safety or greater net energy yield."
  url: "https://www.youtube.com/watch?v=DKfOjN8vaLY"
featured: false
related: ["solarni-panel-diy"]
---


<aside class="article-warning" role="note"><strong>Safety:</strong> Keep a small experimental tracker on a stable test stand and separate it from building, battery, inverter and grid wiring. A moving mount can pinch, tip or be driven by wind, while an illuminated PV module can produce DC electricity. Permanent, roof-mounted or grid-connected systems need site-specific structural and electrical design.</aside>

A fixed photovoltaic panel accepts one geometric compromise: it faces a chosen direction and never moves. A tracker gives up that simplicity to keep the panel facing the sun more directly as the day changes. The useful question is therefore not whether tracking can collect more sunlight. It can. The useful question is whether the extra captured energy is worth the moving joints, controls, wind exposure, cable movement and maintenance needed to obtain it.

3D printing makes that trade easier to study because brackets, gears, sensor mounts and kinematic links can be changed quickly. It does not make the rest of the system disappear.

## A tracker trades angle error for mechanical complexity

Photovoltaic output begins with light reaching the module. When direct sunlight strikes a flat module at an increasingly oblique angle, less beam irradiance is intercepted per unit area. A tracker rotates the module so that its surface normal follows the sun more closely. One-axis mechanisms remove much of the daily east-west error with one controlled rotation; two-axis mechanisms can also change the second orientation angle, but add another joint, drive path and set of constraints.

The Department of Energy describes tracking as a way to increase energy from ground-mounted PV while also noting the added cost and maintenance compared with fixed structures. That is the correct system boundary for a small 3D-printed tracker too: the moving mechanism is useful only if its additional collection outweighs its own losses and complications.

A documented milestone for this specific combination appears in a 2015 IEEE/SICE paper from researchers at Nazarbayev University in Kazakhstan. Their experimental solar-tracker platform used a 3D-printed spherical parallel-manipulator prototype with solar and orientation sensors. The paper was presented at the 2015 symposium in Nagoya, Japan. It is a useful directly documented research-prototype marker, not a claim that solar tracking or 3D printing was invented there.

## Follow the energy and the motion

The machine is easier to understand as two linked paths.

The **energy path** is sunlight → photovoltaic module → DC electrical output → load, storage or power electronics. Tracking changes the first step by changing the incidence geometry. An active tracker then takes some energy back for its controller and actuators. The motor does not create solar energy; it uses energy and wears the mechanism to place the module where more useful irradiance may be available.

The **motion path** is controller → motor or actuator → transmission → rotating joint or axis → panel carrier. Every interface can alter the result. Gear backlash can make a commanded angle different from the real angle. Flex in a printed bracket can let wind move the panel even while the motor holds position. Poor balance increases required actuator torque. A cable routed across the wrong side of an axis can become the unintended travel stop.

Control can also follow different paths. A light-sensing system compares illumination and moves toward a better-aligned position. A calculated-position system uses time and location to estimate where the sun should be; NREL's SOLPOS is an example of the latter principle, calculating apparent solar position from date, time and location. Neither approach removes the need for mechanical limits and a known reference position.

## What the 3D-printed parts actually change

“3D-printed solar tracker” can sound as though the whole machine emerges from a printer. Real prototypes show something more interesting: additive manufacturing is most useful where geometry needs to be inexpensive to change.

The 2015 Nazarbayev University prototype used ABS for the printed mechanical part and combined it with three commercial servomotors, sensors, controllers and communication hardware. A 2020 open-source two-axis prototype presented at the Brazilian Congress of Solar Energy split the system even more visibly: 23 of its 67 parts were 3D printed, while 44 were commercial items such as motors, bearings, screws and nuts. Printing shaped the structure and transmission; it did not replace the bearings, actuators, electronics or PV module.

That distinction matters because each material is doing a different job. A printed polymer can make a light, complex bracket or gear quickly, but stiffness, layer orientation, temperature, long-term creep and outdoor exposure determine whether that shape remains accurate under load. A steel fastener carries concentrated clamp load differently from a printed thread. A bearing localizes rotation instead of asking two printed surfaces to rub against one another. A rigid base keeps the motion in the intended axis instead of turning motor torque into frame deflection.

For a bench prototype, those relationships are more important than choosing a fashionable filament. For a permanent outdoor tracker, a printed part should not be assumed weather- or load-rated simply because a small indoor version moved correctly.

## From a CAD mechanism to a controlled prototype

A useful build sequence begins with the movement the experiment is meant to study, not with a shopping list.

1. **Define the boundary.** Use a small module and an isolated low-voltage test setup. Decide whether the experiment is about one-axis geometry, two-axis control, sensor feedback or calculated solar position. Keep batteries, inverters, roofs and grid connection outside the prototype unless they are separately designed by qualified people.
2. **Lay out the load path.** In CAD, place the panel carrier, rotation axis, bearings or pivots, actuator attachment and mechanical travel limits. Put the rotating mass as close to balance as practical so the actuator is not continuously fighting a large gravity moment.
3. **Print and dry-fit the mechanism before adding the panel.** Check that shafts seat correctly, fasteners clamp real surfaces rather than crushing weak walls, gears mesh through the full travel and the structure can reach its intended positions without binding.
4. **Add the actuator and controller as separate subsystems.** The controller produces commands; the motor driver or servo electronics handle actuator power. First prove direction, reference position and travel limits with the mechanism unloaded.
5. **Mount the small panel and route the cable for motion.** The cable needs enough controlled slack for the full travel without wrapping around an axis or pulling on a connector. Move the system slowly through its complete range before automatic tracking is enabled.
6. **Commission the tracking logic, then measure it.** Confirm that a sensor-based controller moves toward, rather than away from, correct alignment, or that a time-and-location controller agrees with an independent solar-position reference. Only after the mechanism repeats its positions reliably is an energy comparison meaningful.

The 2020 open-source tracker followed the same broad architecture: a printed two-axis mechanism, commercial fasteners and bearings, separate stepper/servo actuation, a microcontroller and a control method based on calculated solar position. Its exact dimensions, motors and update intervals belong to that prototype; they are evidence of one implementation, not universal design values.

## Measure the gain at the system boundary

Instantaneous power is a tempting measurement because the number changes as soon as a panel turns. It is also easy to overinterpret. A tracker can show a higher wattage at one moment and still fail to deliver a worthwhile energy advantage over a day, season or year.

A fair comparison keeps the function and conditions aligned: use equivalent modules, comparable electrical loads or maximum-power-point control, the same measurement period and the same site. Record energy, not just a peak power reading. Note shading, clouds, downtime and any energy consumed by the tracking mechanism. If the two systems are measured on different days, changing weather can be larger than the effect being tested.

For larger-system estimates, NREL's current PVWatts separates array configurations and models production from site and system inputs rather than applying one universal “tracker gain.” That is why a percentage from a utility-scale one-axis array should not be pasted onto a desktop two-axis prototype. Latitude, direct versus diffuse irradiance, row shading, backtracking strategy (adjusting the angle to reduce shading between rows), temperature, stow time and mechanical availability all change the result.

A useful experiment therefore asks two questions at once: **How much additional electrical energy did the moving panel deliver?** and **What mechanical and electrical overhead was required to obtain it?**

## Wind, backlash and wiring set the practical limit

The sun moves slowly; weather does not. Once panel area grows, wind pressure can create a much larger and faster mechanical demand than normal tracking motion. Utility-scale trackers use defensive stow strategies for precisely this reason. NREL documents controllers that respond to wind or hail signals and move arrays to protective positions. A small printed prototype is not a scaled-down proof that the same structure is safe outdoors.

At prototype scale, the first warning signs are often more ordinary: a joint develops play, a gear skips, a bracket softens or creeps, the reference position drifts, a motor stalls, or a cable begins to twist. These failures matter because they change both pointing accuracy and load. Increasing motor current is not a cure for a binding mechanism; software recalibration is not a cure for a loose joint.

This is also where one axis can be more informative than two. With fewer moving interfaces, it is easier to see whether a performance change comes from tracking itself or from backlash, flex and control error. Add the second axis when the experiment needs it, not because two axes automatically make a better machine.

## When tracking is worth the extra mechanism

A 3D-printed tracker makes most sense as a small mechatronics platform: it turns solar geometry into visible motion, connects CAD to real load paths, and lets control logic be checked against measured PV output. It is particularly useful when the goal is to compare tracking strategies or iterate a mechanism quickly.

A fixed mount is often the stronger engineering choice when the available panel is small, diffuse light dominates, maintenance access is poor, wind exposure is high or the extra captured energy has little value. The absence of motors, moving cables and control logic is itself a performance feature: there is less to consume power, drift, jam or require service.

The useful lesson is therefore broader than “tracking produces more.” A solar tracker is a complete moving system. 3D printing can make its geometry accessible, but the real result comes from the interaction of sunlight, panel orientation, actuator work, structural stiffness, control accuracy, weather and time.

## Sources

- [IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design](https://tasbolat.com/assets/pdf/omarali2015.pdf)
- [VIII CBENS — Printed Solar Tracker: An Open Source Project](https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [NREL — PVWatts Calculator](https://pvwatts.nlr.gov/)
- [NREL — Solar Position and Intensity (SOLPOS)](https://www.nlr.gov/grid/solar-resource/solpos)
- [NREL — Bifacial PV Trackers: Weather Resilience Responses](https://docs.nlr.gov/docs/fy24osti/85262.pdf)
