---
title: "Hydraulic Press — How Pressure Multiplies Force Without Creating Energy"
slug: "en-hydraulic-press"
conceptId: "hidraulicka-presa"
description: "Why a hydraulic press can turn a modest input force into a much larger pressing force, how Pascal's principle differs from Bramah's 1795 machine, why piston area rather than diameter sets the force ratio, where the missing movement goes, and what real high-pressure systems add to the ideal physics."
excerpt: "A hydraulic press can make 200 N at a small piston become about 5,000 N at a larger one in an ideal example. The force increase is real, but it is not free: the larger piston moves a much shorter distance. That trade-off links Pascal's fluid principle to Bramah's practical press."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: 1795
yearDisplay: "31 March 1795 — Joseph Bramah's British patent no. 2045 for a hydraulic power system; Pascal's earlier fluid principle is a separate seventeenth-century scientific foundation"
region: "Europe"
country: "United Kingdom"
originBasis: "documented-context"
originCanonical: true
originCountries: ["United Kingdom"]
originDisplay: "London, England, modern United Kingdom — Joseph Bramah's patent no. 2045, dated 31 March 1795, anchors the patented hydraulic-press context; it does not date Pascal's earlier principle or all hydraulic machinery"
tags: ["science", "hydraulics", "pressure", "Pascal's principle", "force multiplication", "fluid mechanics", "engineering safety"]
coverImage: "/images/en/lore/nauka-otkrica/en-hydraulic-press/cover.webp"
coverImageAlt: "Hydraulic press with two pistons, a fluid chamber and a force multiplier diagram"
gallery: []
related: ["arhimedov-poluzni-zakon", "barometar", "njukomenova-parna-masina"]
sources:
  - title: "OpenStax University Physics — Pascal's Principle and Hydraulics"
    url: "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics"
  - title: "Encyclopaedia Britannica — Pascal's principle"
    url: "https://www.britannica.com/science/Pascals-principle"
  - title: "Sheffield Museums — Bramah Press"
    url: "https://www.sheffieldmuseums.org.uk/whats-on/bramah-press/"
  - title: "Joseph Bramah — Patent list, including British patent no. 2045 of 31 March 1795"
    url: "https://en.wikisource.org/wiki/Author:Joseph_Bramah/Patents"
  - title: "Spear — Joseph Brahmah: Engineer, inventor and prolific patentee"
    url: "https://doi.org/10.1016/j.wpi.2015.01.007"
  - title: "Dictionary of National Biography — Henry Maudslay"
    url: "https://en.wikisource.org/wiki/Dictionary_of_National_Biography,_1885-1900/Maudslay,_Henry"
  - title: "Science Museum Group — Hydrostatic balance to demonstrate principle of hydraulic press by Joseph Bramah"
    url: "https://collection.sciencemuseumgroup.org.uk/objects/co61627/hydrostatic-balance-to-demonstrate-principle-of-hydraulic-press-by-joseph-bramah"
  - title: "OSHA — Hydraulic Presses"
    url: "https://www.osha.gov/etools/machine-guarding/presses/hydraulic"
  - title: "CCOHS — Hydraulic Lifts: General Information"
    url: "https://www.ccohs.ca/oshanswers/safety_haz/garages/hydraulic_general.html"
  - title: "UK HSE — Hydraulic injection injury (2014)"
    url: "https://www.hse.gov.uk/safetybulletins/hydraulic-injection-injury.htm"
language: "en"
dateCreated: "2026-06-21T00:00:00.000Z"
dateUpdated: "2026-09-19T00:00:00.000Z"
video:
  youtubeId: "MZ6GCH2nLy0"
  title: "Pascal's Principle, Hydraulic Lift System, Pascal's Law of Pressure, Fluid Mechanics Problems"
  description: "The Organic Chemistry Tutor's 2017 physics lesson works through Pascal's principle using an ideal hydraulic lift: piston areas, input and output forces, mechanical advantage and piston travel. It is a calculation tutorial, not a demonstration of operating an industrial hydraulic press. OpenStax explains the ideal model separately; OSHA documents the machine-guarding hazards and safeguards needed for real presses."
  url: "https://www.youtube.com/watch?v=MZ6GCH2nLy0"
featured: false
readTime: 14
---

Push down with 200 newtons on one piston. Get roughly 5,000 newtons at another. At first glance, a hydraulic press looks as if it has created force from nowhere. It has not. The machine does something subtler: it transmits a change in pressure through a confined liquid and applies that same pressure over a larger area. The output force becomes larger, but the larger piston must move a proportionally shorter distance.

That trade-off is the whole machine. It is also the link between two different historical achievements that are often compressed into one sentence: **Blaise Pascal helped establish the fluid principle. Joseph Bramah turned that principle into a patented practical press.**

## The surprising part is not pressure — it is area

Pressure is force spread over area: `P = F / A`. If a small piston applies a force to an enclosed liquid, it creates a pressure change in that liquid. Pascal's principle says that this **change in pressure** is transmitted through the enclosed fluid. In the simplest ideal hydraulic system, two pistons at the same height therefore satisfy:

`F₁ / A₁ = F₂ / A₂`. Rearrange that and the force ratio becomes: `F₂ / F₁ = A₂ / A₁`. So the press does not multiply pressure. It multiplies **force by applying the transmitted pressure over a larger area**. That wording matters. Saying “hydraulics multiply pressure” hides the mechanism.

### A 2 cm piston and a 10 cm piston make the idea visible

Take an idealized pair of circular pistons:

- small piston diameter: 2 cm;
- large piston diameter: 10 cm.

Area depends on the square of diameter: `A = πd² / 4`. The diameter ratio is 5:1, but the area ratio is: `5² = 25`. That means an ideal 200 N input can produce: `200 N × 25 = 5,000 N` at the larger piston. The pressure in this example is about 0.64 MPa. The dramatic increase from 200 N to 5,000 N is real.

But it is only half the calculation.

### Where the “missing” movement goes

Liquids are treated as nearly incompressible in the ideal model, so the volume displaced by one piston must appear at the other: `A₁ × d₁ ≈ A₂ × d₂`.

If the output area is 25 times larger, the output piston moves only about one twenty-fifth as far. So if the small piston moves 25 cm, the large piston moves roughly 1 cm.

Ideal work tells the same story: `F₁ × d₁ ≈ F₂ × d₂` The press trades distance for force. That is why it belongs conceptually beside the lever. A lever uses unequal arm lengths; a hydraulic press uses unequal piston areas. Neither creates energy.

### Diameter is the trap that causes bad intuition

People often compare piston diameters and expect force to grow by the same ratio. That is wrong because pressure acts over **area**, not diameter. Double the diameter and the area becomes four times larger. Triple the diameter and the area becomes nine times larger. A 10 cm piston does not have five times the area of a 2 cm piston.

It has twenty-five times the area. This square-law relationship is why a visually modest change in cylinder diameter can produce a surprisingly large change in theoretical force. It is also why guessing press capacity from appearance is unsafe.

**What exactly does the ideal law assume?** `F₁/A₁ = F₂/A₂` applies to a static idealization at comparable piston elevations, neglecting hydrostatic head differences and losses. In a real press, the load and piston geometry establish the **required working pressure**, while height differences, flow losses and seal friction modify measured values. Volume and work conservation in the elementary model do not promise an efficiency of 100% in a real machine. [1]

## Pascal's principle came before Bramah's press

The physics and the machine belong to different historical moments. Pascal's seventeenth-century work on hydrostatics established the principle that a change in pressure applied to an enclosed fluid is transmitted throughout that fluid. Modern textbooks call this Pascal's principle or Pascal's law. That did not automatically produce a useful industrial press. A practical press needed more than the equation:

- cylinders that could survive the load;
- pistons that fitted closely enough to control leakage;
- seals that worked as pressure increased;
- valves and passages that controlled fluid movement;
- a frame capable of carrying the reaction force;
- manufacturing accurate enough to keep the mechanism aligned.

The law explained what should be possible. Engineering had to make it stay sealed.

### Bramah's 1795 patent turned a principle into machinery

Joseph Bramah's British patent no. 2045 is dated **31 March 1795**. Its title describes methods for producing and applying a greater degree of power to mechanical apparatus. Sheffield Museums identifies the hydraulic press as Bramah's most famous invention, records the 1795 patent, and notes that a Bramah press was first in use at the Tower of London in 1806.

It is a patent-and-machine milestone in England. It is not the date Pascal discovered fluid pressure, and it is not a claim that hydraulic ideas began in Britain. The distinction makes the history stronger rather than weaker: one achievement is a physical principle, the other is a working industrial system.

### The seal was one of the hardest parts

High pressure exposes every imperfect joint. A press can have correct mathematics and still be useless if fluid escapes around the ram. Historical accounts connect Henry Maudslay, who worked for Bramah, with improvements to the press's sealing. The nineteenth-century *Dictionary of National Biography* attributes to Maudslay a self-tightening leather collar associated with the hydraulic press, while modern patent historian Brian Spear notes uncertainty over how the leading inventive credit should be divided between Bramah and Maudslay during development.

That is an important engineering lesson. The famous equation was not the whole invention. A seal that becomes more effective as pressure tries to force fluid past it can turn a promising principle into a practical machine.

**The sealing chronology matters:** Bramah's **1795 patent no. 2045** already showed a form of cup leather seal. The *Dictionary of National Biography*, quoting a later account by James Nasmyth, **credits Henry Maudslay with suggesting an improved self-tightening leather collar in place of the patented seal**. This separates what the patent documents from later testimony about a workshop refinement; it does not mean Maudslay alone invented the press. [6]

## What actually happens during a press cycle

A hydraulic press is a system, not simply two pistons connected by water. A typical cycle is:

1. A pump moves hydraulic fluid from a reservoir into the working side of a cylinder.
2. Fluid flow moves the ram toward the workpiece.
3. Once the ram meets resistance, pressure rises.
4. That pressure acting over the ram area creates the pressing force.
5. The frame carries the equal-and-opposite structural reaction.
6. Valves control whether pressure is held, released or redirected.
7. The ram returns when the circuit allows fluid to leave the working chamber.

The pump supplies **flow**. Resistance to that flow allows **pressure** to build. The cylinder converts that pressure into **force**. Confusing those three quantities is one of the quickest ways to misunderstand hydraulics.

### A pressure gauge does not directly read press force

A gauge normally reports fluid pressure. Force must still be calculated from pressure and effective piston area: `F ≈ P × A`. For example, 20 MPa acting on a piston with an effective area of 0.005 m² gives an ideal fluid force of: `20,000,000 Pa × 0.005 m² = 100,000 N`. That is about 100 kN before real-system effects are considered.

But a gauge reading does not certify the whole press. The frame, cylinder, fittings, hoses, platen, tooling and workpiece setup each have their own limits. A system can reach a pressure that one component cannot safely withstand. Rated capacity is therefore an engineering property of the complete machine, not a number inferred from one gauge and one bore diameter.

### Real presses lose part of the ideal advantage

The textbook equations describe an ideal hydraulic machine. Real systems add losses and elastic effects. These include:

- seal friction;
- bearing and guide friction;
- internal leakage;
- hose and cylinder expansion;
- fluid compressibility;
- trapped air;
- valve pressure drops;
- pump inefficiency;
- deformation of the frame and tooling.

Some losses reduce delivered force. Others mainly change motion, response or efficiency. A well-designed press accounts for them instead of pretending that the ideal area ratio is the same thing as guaranteed machine output.

## Air bubbles change the feel of the system

Liquid is used because it is far less compressible than gas under ordinary hydraulic conditions. If significant air is trapped in the circuit, part of the input motion first compresses the air instead of immediately moving the output piston. The system begins to feel springy. Response becomes less direct, stored elastic energy increases, and precise positioning becomes harder.

That is why bleeding air from hydraulic circuits matters. It also explains why replacing the liquid with compressed gas would change the character of the machine even though pressure could still be transmitted.

### The frame experiences the force too

When a ram pushes down on a workpiece with a large force, the rest of the machine must carry the corresponding reaction. The force does not disappear into the workpiece. It closes through the press frame. That means columns, pins, welds, crossheads, bed supports and platens are structural parts of the force path. An off-centre workpiece can add bending and side load to a machine designed primarily for axial compression. Tooling can eject fragments. A weak support can collapse even when the hydraulic cylinder itself remains below its rated pressure.

The hydraulic circuit creates force. The structure has to survive it.

## A low-pressure syringe test shows the principle safely

The force-distance trade-off can be studied without building a workshop press. Use two **needleless plastic syringes** of clearly different bore sizes, a short flexible tube and water.

1. Connect the syringes with the tube and fill the circuit with water.
2. Remove as much trapped air as practical.
3. Measure or compare the internal plunger diameters.
4. Push the smaller plunger by hand and observe the larger one.
5. Compare the approximate travel distances of the two plungers.
6. Repeat gently with the larger syringe as the input and notice how the force/travel relationship reverses.

<aside class="article-warning" role="note">

The larger plunger should move a shorter distance for a given displacement of the smaller one. This is a low-pressure teaching model, not a load-bearing press. Do not add needles, compressed gas, rigid pressure vessels, heavy loads or improvised clamps to turn it into something it was not designed to be.

</aside>

### Why a workshop press is a different category of object

<aside class="article-warning" role="note">

A hand-operated syringe model may develop only modest pressure and stores little energy. A workshop or industrial press can generate forces capable of crushing metal, ejecting tooling or releasing pressurized fluid through a tiny damaged opening. OSHA identifies the point of operation and nip points as major hydraulic-press hazards and requires appropriate safeguarding in workplace equipment. CCOHS also warns that hydraulic systems can remain pressurized after shutdown and that high-pressure fluid escaping through a pinhole can penetrate skin.

This is why a high-pressure press should be treated as **rated machinery**, not as a scaled-up classroom experiment. Use the manufacturer's load limits, guarding, inspection and depressurization procedures. Do not search for hydraulic leaks with a hand, and do not support a load solely on hydraulic pressure when the equipment requires mechanical support.

</aside>

**High-pressure fluid injection is a medical emergency.** A narrow jet escaping through a defective hose or fitting can penetrate skin even when the outside wound looks tiny. Suspected injection of hydraulic fluid beneath the skin requires **immediate emergency medical assessment**; do not wait for severe pain or swelling. Never locate a leak by touching it with a finger or bare hand. [10]

## Why hydraulic presses changed industrial work

A screw press or lever can also multiply force. Hydraulics offered a different advantage. Pressure could be transmitted through fluid passages, the force could be applied smoothly over a controlled stroke, and a relatively compact input mechanism could act on a very large ram. That made hydraulic presses useful for tasks such as:

- forming and drawing metal;
- pressing and fitting components;
- compacting materials;
- extracting liquids;
- moulding;
- testing;
- straightening;
- lifting and clamping in related hydraulic systems.

The underlying idea spread far beyond the press itself. Hydraulic jacks, brakes, lifts and heavy machinery all exploit the same relationship between pressure, area, force and displacement.

## What to remember

A hydraulic press does not create force from nothing. It transmits a change in pressure through a confined liquid and applies that pressure over a larger area. In the ideal model: `F₁ / A₁ = F₂ / A₂` and volume conservation gives: `A₁d₁ ≈ A₂d₂` So greater force means less travel. Pascal's principle explains the fluid physics. Bramah's 1795 patent marks the practical press in the historical record.

Seals, machining, valves and structure made the principle industrially useful. And the most important practical distinction remains simple: **the equation can predict an ideal force ratio; only a properly designed and rated machine can safely carry that force.**
