---
title: "AutoFlush Automatic Toilet"
slug: "en-autoflush-automatic-toilet"
conceptId: "autoflush-automatsko-ispitiranje"
description: "A practical touchless toilet-flush retrofit using a PIR sensor, Arduino-compatible controller and servo, with a reversible linkage, state-based timing and targeted moisture/power safeguards."
excerpt: "The hard part of an automatic toilet flush is not moving the handle — it is knowing when the user is really finished. This retrofit starts with the toilet mechanism, then adds motion sensing, one-flush logic and a manual fallback."
legacyCategory: "dom"
era: "lab"
topic: "dom-svakodnevica"
subcategory: "kućni aparati"
year: 1965
region: "Asia"
country: "Japan"
originBasis: "documented-context"
originCountries: ["Japan"]
originCanonical: true
yearDisplay: "1965 — filing of a person-sensing automatic toilet-flushing apparatus by Minoru Teshima of Tokyo; earlier seat-operated automatic mechanisms existed"
originDisplay: "Japan — Tokyo inventor context for a documented person-sensing automatic flush system, used here as a touchless-sensor milestone rather than an exclusive invention claim"
tags: ["home", "everyday life", "modern methods", "safety", "DIY", "sustainability", "automatic flushing"]
coverImage: "/images/en/lab/dom-svakodnevica/en-autoflush-automatic-toilet/cover.webp"
coverImageAlt: "Servo motor mechanism mounted to a toilet flush handle connected to a wall-mounted PIR motion sensor for automatic flushing"
gallery: []
related: []
sources:
  - title: "Adafruit Learning System — PIR Motion Sensor"
    url: "https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor"
  - title: "Arduino Documentation — Servo Library"
    url: "https://docs.arduino.cc/libraries/servo/"
  - title: "Arduino Help Center — What power supply can I use with my Arduino board?"
    url: "https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board"
  - title: "Arduino Help Center — Troubleshoot servo motors"
    url: "https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors"
  - title: "Google Patents — US1249258A, Flushing Mechanism"
    url: "https://patents.google.com/patent/US1249258A/en"
  - title: "Google Patents — US2628363A, Automatic Toilet Flush Device"
    url: "https://patents.google.com/patent/US2628363A/en"
  - title: "Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets"
    url: "https://patents.google.com/patent/US3482268A/en"
  - title: "Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus"
    url: "https://patents.google.com/patent/US20120317709A1/en"
language: "en"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "4k899QWsJwI"
  title: "Arduino Automatic Toilet Flush"
  description: "Associated video about an Arduino-controlled toilet-flush prototype. The sensor type, flush sequence and wiring in the original recording have not been independently verified; the clip does not establish electrical safety in a wet area or replace protected low-voltage power and a manual override."
  url: "https://www.youtube.com/watch?v=4k899QWsJwI"
readTime: 10
howToHeading: "How to build a reversible AutoFlush retrofit"
---

<aside class="article-warning" role="note"><strong>Keep the wet side and the mains side separate.</strong> This retrofit should use low-voltage DC electronics near the toilet. Do not place an exposed mains adapter, mains wiring or an unrated electrical assembly inside the cistern or bathroom splash zone. Bench-test the circuit dry, disconnect power before mechanical work, use a moisture-resistant enclosure and follow local electrical/plumbing requirements.</aside>

A touchless flush sounds like one of those jobs that should take five minutes: point a motion sensor at the toilet, connect a servo to the handle and tell the controller to flush when the person leaves.

The handle is actually the easy part.

The annoying failures come from **timing and fit**. A PIR sensor can stop reporting motion while someone is still sitting still. A servo can pull farther than the toilet mechanism needs and buzz against its stop. An underpowered supply can make the controller reset exactly when the servo moves. And a clever retrofit stops being clever very quickly if a dead battery also removes the normal manual flush.

A useful AutoFlush therefore starts with a household rule: **the toilet must still work normally when the electronics are off.** Everything else is added around that.

## Start with the toilet, not the Arduino

Before choosing a servo angle or writing code, operate the toilet by hand with the tank lid removed and the power completely absent.

Watch what the existing flush control actually does.

Some toilets need a short lever movement. Others lift a chain or cable farther. A push-button top may use a vertical linkage. A concealed cistern or pneumatic button may be a poor candidate for a simple hobby-servo retrofit.

The first measurements are mechanical:

- which part moves when you flush;
- in which direction it moves;
- how far it must move before the flush reliably starts;
- whether the mechanism springs back by itself;
- how much free space exists for a bracket and linkage; and
- whether a new linkage can be added without blocking the original handle.

Do not design the servo to “pull as hard as possible.” Design it to reproduce only the movement the toilet already requires.

## PIR is a motion sensor, not a person detector

This distinction explains most premature-flush problems.

A passive infrared sensor reacts to **changes** in infrared energy across its sensing elements. Adafruit describes PIRs as motion detectors: a moving warm body produces the changing signal. Someone sitting almost perfectly still can therefore look very different from someone walking through the sensing field.

A simple rule such as "no motion detected → flush" can cause premature flushing. A PIR sensor detects changes associated with movement, so a seated person may produce no new motion event even while the toilet is occupied. Depending on the sensor's timing and retrigger settings, its output may eventually return to an inactive state. Absence of motion alone is therefore not reliable evidence that the user has left; premature flushing occurs when the controller incorrectly treats absent motion as proof of departure.

The better logic asks for a sequence of events. The controller first needs evidence that the toilet has probably been used. Only after that “used” state exists should a later quiet period be evaluated as potential departure. State tracking and inactivity timers significantly reduce false triggers, although software logic alone cannot guarantee true occupancy detection if a single PIR sensor is the only input. Where passive infrared alone proves inadequate in a particular room layout, an independent signal—such as a seat switch, distance sensor, or dedicated occupancy detector—provides a more dependable departure trigger.

The sensor placement matters too. Pointing a wide PIR field across a doorway can detect passers-by who never use the toilet. Pointing it too narrowly can miss the user's movement. The useful position is the one that sees enough activity around the actual toilet without turning the whole bathroom into the trigger zone.

## Build the logic around one complete visit

A dependable hobby version can be thought of as four states:

| State | What the controller is waiting for |
| --- | --- |
| Idle | credible activity near the toilet |
| In use | continued or repeated activity that confirms a real visit |
| Departure check | a tested quiet period after the visit |
| Lockout | servo finishes one flush and the system refuses another until it has reset |

The exact timings should be tested in the actual room; there is no universal number that works for every PIR module and bathroom layout.

The important part is the order. A random one-second gap in movement should not immediately become a flush. Likewise, a PIR that remains active for a while should not produce repeated flush commands. The software should create **one flush event per accepted visit**, then return to idle only after the actuator has completed its cycle.

## What you need

| Part | Job | Selection note |
| --- | --- | --- |
| Arduino-compatible controller | Reads the sensor and runs the state logic | Use a board whose supply requirements you can document |
| PIR motion sensor | Reports changes in infrared activity | Choose one with documented voltage and retrigger behavior |
| Hobby servo | Moves the existing flush control | Size it for the real linkage load and travel, not by guess |
| Regulated low-voltage DC supply | Powers the controller and actuator | Account for servo current demand |
| Moisture-resistant enclosure | Keeps electronics away from condensation and splashes | Cable entries need the same attention as the box |
| Bracket and removable linkage | Couples servo to the existing handle/chain | Preserve manual operation |
| Temporary test indicator | Lets you tune logic without actually flushing | LED or serial output is enough during setup |

The servo is usually the part that changes the power design. Arduino's guidance notes that motors and servos can require substantially more current than a basic controller alone. If the servo needs a separate supply, the control signal still needs a common electrical reference, so the grounds are connected while the positive supply is sized appropriately for each device.

## How to build a reversible AutoFlush retrofit

1. **Map the manual flush movement.** With power disconnected, operate the toilet several times and mark the minimum reliable travel of the handle, chain or button linkage. Confirm that the mechanism returns freely after release.
2. **Mock up the servo linkage without power.** Position the servo and an easily removable link so that its motion follows the normal flush direction. Make sure the original handle remains usable and the linkage cannot jam the lid, valve or shutoff.
3. **Bench-wire the electronics away from the bathroom.** Connect the PIR to a documented digital input, connect the servo signal to a supported output and verify the selected supply arrangement from the board/servo documentation before installing anything near plumbing.
4. **Test the servo supply under load.** Move the servo repeatedly on the bench. If the board resets, the servo chatters or movement becomes erratic, fix the power arrangement before continuing. Do not treat a capacitor as a substitute for an undersized supply.
5. **Implement visit-state logic.** Require plausible activity before entering an “in use” state. After that, wait for a tested quiet period before creating one flush command, then enter a lockout until the movement cycle and reset condition are complete.
6. **Tune the PIR without actuating the toilet.** Use an LED or serial messages to watch when the software thinks a visit starts and ends. Sit still, move normally, stand up, walk past the bathroom and re-enter. Adjust sensor direction, sensitivity/retrigger settings where available, and the software timing from those observations.
7. **Limit servo endpoints.** With the linkage disconnected or lightly coupled, increase travel only until the mechanism reliably reaches the flush point. Stop there. A servo that holds torque against a mechanical stop will buzz, draw current and wear the linkage.
8. **Install the low-voltage assembly in a protected location.** Keep electronics and connectors out of direct splash and condensation paths. Put them in a suitable enclosure and route the linkage so the tank lid can still be removed for service.
9. **Run failure tests before unattended use.** Check no-motion while seated, false activity nearby, repeated PIR pulses, servo stall, loss of power, controller reset and manual flushing with the electronics disabled. The manual control must remain usable.
10. **Inspect it like a household mechanism.** Recheck the bracket, linkage, cable routing, enclosure and power source periodically. A loose screw or shifted sensor can change behavior even when the software is unchanged.

This is deliberately a **mechanism-and-logic method**, not a single wiring diagram. Exact pin numbers, servo angles, delay seconds and torque requirements depend on the actual board, sensor, actuator and toilet.

## Troubleshooting the annoying failures

| Symptom | Likely cause | What to check first |
| --- | --- | --- |
| It flushes while someone is still seated | Quiet time is being mistaken for departure | Confirm that “in use” is latched and extend/tune the departure logic rather than relying on a single PIR LOW |
| It flushes when someone walks past | Sensor field covers the doorway or room too broadly | Re-aim/shield the sensor or require stronger visit-state evidence |
| It never flushes after use | Sensor never enters the expected state sequence | Watch raw PIR HIGH/LOW transitions with an indicator before changing servo code |
| It flushes more than once | No proper lockout or reset condition | Allow only one flush command per accepted visit |
| Servo buzzes at the end of travel | Commanded position pushes against a hard mechanical stop | Reduce endpoint travel or change linkage geometry |
| Controller resets when servo moves | Supply voltage/current droops under motor load | Check external servo supply, current capacity, wiring and common ground |
| Manual handle becomes stiff | Linkage is preloading or binding the mechanism | Reposition the bracket/link and restore free manual movement |

The table is more useful than one “magic delay” because the same visible failure can come from sensor placement, logic, power or mechanics.

## Keep the bathroom installation boring

The best installed version should look less exciting than the bench prototype.

Use low-voltage DC on the toilet side. Keep the mains adapter outside the cistern and away from splash exposure. Do not leave breadboards, exposed connectors or loose jumper wires as permanent bathroom hardware. Mount the servo so condensation cannot drip into it, unless the particular component is actually rated for that environment.

Also keep the retrofit reversible. A removable bracket and link make it much easier to service the toilet, replace the servo or abandon the automation without damaging the original mechanism.

A toilet is a household appliance you need even during a power failure. That is why manual flush is not an optional “backup feature”; it is part of the design requirement.

## Daily use is mostly about avoiding nuisance

Once the mechanical travel is correct, the real quality test is whether people stop noticing the system.

A good setup should:
- ignore ordinary traffic that does not represent toilet use;
- avoid flushing under a person who happens to sit still;
- flush once after a real visit;
- return to a ready state without servo buzzing;
- survive a controller or power failure without disabling the toilet; and
- remain easy to wipe around and inspect.

If the room layout makes PIR sensing unreliable, do not keep adding delays until the system becomes unpredictable. A different sensor strategy — for example, a distance, seat or dedicated occupancy sensor — may fit the room better. The prototype architecture matters less than reliable everyday behavior.

## Automatic flushing is older than Arduino

Automatic toilet flushing did not begin with microcontrollers.

A U.S. patent filed in **1915** described an after-flush mechanism controlled by pressure on the closet seat. Another automatic toilet flush device filed in **1950** used the user's sitting and rising movement to prepare and trigger the flush. These are mechanical predecessors rather than touchless sensor systems.

A closer ancestor of today's sensor flush appears in a patent filed in **1965** by **Minoru Teshima of Tokyo, Japan**. Its sensing apparatus detected the presence of a human body near the toilet seat and operated the flushing mechanism after the person moved away. The electronics were very different from a PIR-and-Arduino hobby build, but the control idea is strikingly familiar: detect the user, recognize departure, then flush.

Modern retrofit patents later combined external sensors with motorized actuation of existing manual toilets. The current DIY version belongs to that long retrofit lineage rather than representing a new toilet invention.

## What to remember

The useful part of AutoFlush is not the servo. It is the decision logic and the fact that the retrofit respects the toilet that is already there.

Measure the mechanism first. Treat PIR as motion evidence rather than guaranteed occupancy. Bench-test the power system. Allow one flush per accepted visit. Keep electronics low-voltage and protected from moisture. Most importantly, preserve the ordinary manual flush.

Do those things well and the prototype becomes what a practical home DIY project should be: a small convenience that quietly earns its place instead of creating a new household chore.

## Sources

- [Adafruit Learning System — PIR Motion Sensor](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor)
- [Arduino Documentation — Servo Library](https://docs.arduino.cc/libraries/servo/)
- [Arduino Help Center — What power supply can I use with my Arduino board?](https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board)
- [Arduino Help Center — Troubleshoot servo motors](https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors)
- [Google Patents — US1249258A, Flushing Mechanism](https://patents.google.com/patent/US1249258A/en)
- [Google Patents — US2628363A, Automatic Toilet Flush Device](https://patents.google.com/patent/US2628363A/en)
- [Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets](https://patents.google.com/patent/US3482268A/en)
- [Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus](https://patents.google.com/patent/US20120317709A1/en)
