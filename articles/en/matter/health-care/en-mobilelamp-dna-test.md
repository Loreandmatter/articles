---
title: "MobileLAMP DNA Testing"
slug: "en-mobilelamp-dna-test"
conceptId: "mobilelamp-dna-test"
description: "MobileLAMP is a $4.98 open-source, USB-powered isothermal incubator described in a 2026 PLOS ONE study. The heater can be reproduced and thermally checked; a valid diagnostic assay still requires its own controls, validation, quality system, and clinical context."
excerpt: "The striking part of MobileLAMP is not that molecular diagnosis suddenly costs five dollars. It is that one narrow piece of the system — stable portable incubation — was built for $4.98. The assay, sample, controls, contamination control, and interpretation remain separate problems."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "diagnostika"
year: 2026
region: "Europe"
country: null
originCountries: ["Ireland", "United Kingdom"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2026 — the MobileLAMP paper was published on 16 April 2026 by a research collaboration with author affiliations in Ireland and the United Kingdom; this is a MobileLAMP milestone, not the origin of LAMP itself"
originDisplay: "Ireland and the United Kingdom — documented affiliation context for the MobileLAMP research collaboration; no single exclusive invention country is inferred from affiliations alone"
tags: ["health", "care", "modern methods", "diagnostics", "DIY", "safety", "knowledge"]
coverImage: "/images/en/lab/zdravlje-nega/en-mobilelamp-dna-test/cover.webp"
coverImageAlt: "MobileLAMP DNA Testing"
gallery: []
sources:
  - title: "Notomi T, et al. Loop-mediated isothermal amplification of DNA. Nucleic Acids Res. 2000;28(12):E63."
    url: "https://pubmed.ncbi.nlm.nih.gov/10871386/"
  - title: "Mori Y, Notomi T. Loop-mediated isothermal amplification (LAMP): a rapid, accurate, and cost-effective diagnostic method for infectious diseases. J Infect Chemother. 2009;15(2):62-69."
    url: "https://pubmed.ncbi.nlm.nih.gov/19396514/"
  - title: "Bhupathi M, et al. MobileLAMP: A low-cost, portable incubation device for isothermal nucleic acid amplification. PLOS ONE. 2026;21(4):e0346874."
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874"
  - title: "WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis"
    url: "https://www.who.int/publications/i/item/9789240107984"
  - title: "WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection"
    url: "https://tbksp.who.int/en/node/3075"
  - title: "WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics"
    url: "https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics"
  - title: "WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0"
    url: "https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual"
language: "en"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UJE9SBMrh20"
  title: "Loop Mediated Isothermal Amplification (LAMP Protocol Explained)"
  description: "Related video titled Loop Mediated Isothermal Amplification (LAMP Protocol Explained). Original recording, presenter, method details and demonstration have not been independently verified. It introduces a laboratory amplification principle, not validation of the MobileLAMP research prototype as a home or clinical diagnostic. Sample quality, contamination controls, test performance and regulatory authorization require independent evidence."
  url: "https://www.youtube.com/watch?v=UJE9SBMrh20"
related: []
readTime: 12
howToHeading: "How to build and thermally commission the MobileLAMP hardware"
---


<aside class="article-warning" role="note"><strong>MobileLAMP is an incubation device, not a stand-alone medical test.</strong> The practical build below stops at hardware assembly and thermal commissioning with non-biological material. It does not instruct you to test human or animal samples, culture pathogens, prepare clinical specimens, design primers, mix diagnostic reagents, or interpret a colour change as a diagnosis. A real molecular test requires a validated target-specific assay, appropriate controls, contamination control, biosafety, quality assurance, trained personnel, and any required regulatory authorization. The heat block can also cause burns, and poor electrical assembly can overheat or fail.</aside>

The headline number is irresistible:

**$4.98.**

That is the component cost reported for the MobileLAMP prototype in a 2026 PLOS ONE paper. It is also the easiest number to misunderstand. The study did **not** show that a complete molecular diagnosis costs $4.98. It showed that one narrow part of a molecular-testing system — a portable device that keeps a small reaction tube near a chosen isothermal temperature — can be built from inexpensive parts for that reported bill of materials.

That distinction is the whole story. A heater can be cheap. A trustworthy diagnosis is a chain of hardware, assay chemistry, sample handling, controls, contamination management, quality assurance, interpretation, and validation.

MobileLAMP makes one link in that chain unusually accessible.

## A five-dollar incubator is not a five-dollar diagnostic test

Think of MobileLAMP as a very small controlled heat source.

Its job is to:
- hold one microtube;
- heat it in the temperature range commonly used by LAMP assays;
- monitor temperature with a thermistor;
- run from a 5 V USB source; and
- do this with simple, widely available components.

That is already valuable. Many molecular methods require expensive or bulky temperature-control equipment. LAMP is attractive partly because the amplification step can occur at one temperature rather than through the repeated temperature cycling used by PCR. But reducing the heater does not remove everything around it.

The $4.98 figure does **not** include the validated assay, reagents, sample preparation, positive and negative controls, contamination-control workflow, laboratory quality system, staff time, clinical validation, waste handling, or regulatory requirements.

So the useful reader question is not:

**“Can I build a five-dollar DNA test?”**

It is:

**“What exactly did the five-dollar hardware solve?”**

## What MobileLAMP actually solves

The 2026 MobileLAMP paper identifies a practical bottleneck: an isothermal assay still needs a device that can maintain a stable reaction temperature.

The authors designed an open-source incubator around off-the-shelf parts:
- W1209 temperature controller;
- its thermistor;
- 5 V USB input;
- a heater cartridge normally used in FDM 3D printers;
- an aluminium 3D-printer heat block;
- a 100-ohm load element used in the published power-bank arrangement;
- a 3 mm fastener; and
- **seven 3D-printed enclosure parts**.

The heat block holds **one reaction tube**. The prototype has **no heated lid**. Those two limitations matter because they reveal what the device is: an intentionally minimal incubator, not a fully integrated molecular analyzer.

The paper's complete bill of materials was **$4.98** under its stated costing assumptions.

## 2000 LAMP and 2026 MobileLAMP are different milestones

LAMP itself is not a 2026 invention. Notomi and colleagues described loop-mediated isothermal amplification in **2000**. Their original method used four specially designed primers that recognized six distinct regions of the target sequence, together with a strand-displacing DNA polymerase. The work came from researchers affiliated with Eiken Chemical and the University of Tokyo in Japan. MobileLAMP arrived much later.

The MobileLAMP paper was published on **16 April 2026**. Its authors list affiliations in Cork, Ireland, and at the University of Cambridge in the United Kingdom.

The documented historical metadata therefore records:
- **2026** for the exact MobileLAMP device;
- **Europe** as the research region;
- **Ireland and the United Kingdom** as the documented collaboration context.

That does not justify inventing one exclusive “country of invention” from author affiliations.

And it does not replace the earlier **2000 / Japan** milestone for the LAMP method itself.

## How LAMP works without the hype

PCR and LAMP both amplify nucleic-acid targets, but they solve the temperature problem differently. PCR repeatedly cycles through different temperatures. LAMP uses strand-displacement chemistry so amplification can proceed under isothermal conditions.

The original 2000 LAMP method used:
- a DNA polymerase with strand-displacement activity;
- four specially designed primers;
- recognition of six distinct target regions; and
- formation of stem-loop structures that support continued amplification.

Later LAMP designs can add loop primers or other assay-specific refinements.

The important point is not that “more primers automatically means higher specificity.”

**Specificity belongs to the complete, validated assay.**

Primer design, target choice, sample matrix, contamination, reaction chemistry, controls, and readout all matter. A heater cannot rescue a poorly designed assay.

## What the 2026 paper actually demonstrated

The MobileLAMP paper did more than test an empty heat block. It demonstrated colorimetric amplification using **synthetic targets** for SARS-CoV-2 and *Salmonella enterica* serovar Typhi. For the SARS-CoV-2 experiment, the paper tested **602, 6,022, and 60,221 copies/µL**, in duplicate, alongside a no-template control, and compared reactions incubated in MobileLAMP with reactions in a commercial thermocycler.

For the *S. Typhi* demonstration, the reported synthetic STY1607 target concentration was **60,221 copies/µL**. The experimental incubation lasted **60 minutes**. Those details define the evidence boundary.

They do **not** establish:
- clinical sensitivity in patients;
- clinical specificity;
- performance across real specimen types;
- a validated limit of detection at 602 copies/µL;
- equivalence to every thermocycler or every laboratory method; or
- a universal assay for SARS-CoV-2, typhoid, or other pathogens.

The paper showed that the hardware could support the specific reactions used in that experiment.

**The 602 copies/µL SARS-CoV-2 point was a tested experimental concentration, not a validated limit of detection (LOD).** Establishing an LOD requires a study designed for that purpose, with suitable replication and acceptance criteria near the detection boundary.

That is useful evidence — and much narrower than “five-dollar diagnostic device.”

## The hardware is deliberately simple

The device is split into electrical, mechanical, and printed parts. The W1209 is a no-code temperature-controller module with a display and thermistor. A heater cartridge sits in an aluminium block repurposed from an FDM 3D-printer extruder. The paper uses a 100-ohm component in the power arrangement because some battery banks shut off when current draw becomes too low. The enclosure uses **seven printed parts**, including pieces that position the block, controller, buttons, cover, and lid.

The published design has no custom PCB and does not require programming the temperature controller. That simplicity is a genuine contribution. But simplicity of hardware must not be confused with simplicity of molecular diagnosis.

## What the thermal numbers mean

The most convincing MobileLAMP measurements are thermal, because temperature control is the device's actual job.

At the reported 65 °C operating condition, an independent thermistor measurement found:
- **64.7 °C mean temperature**;
- **0.2 °C standard deviation**;
- measured over **one hour**;
- across **three repeats**.

For a 55 °C condition, the study reported:
- **54.57 °C mean**;
- **0.17 °C standard deviation**;
- again across three repeats.

The abstract summarizes the device as operating across a **55–65 °C** functional range typically used for LAMP. At the reported 65 °C operation, current draw was **365 mA at 5 V**. The paper calculates that a **10,000 mAh** power bank could therefore support roughly **27 hours** of operation at that load.

Treat that as a runtime calculation. It is not evidence for 27 valid diagnostic tests, because valid tests require much more than heater uptime.

## How to build and thermally commission the MobileLAMP hardware

1. **Start from the paper's released design revision.** Use its CAD files, bill of materials, and electrical schematic together. Do not reverse-engineer dimensions or wiring from a photograph.
2. **Inspect the printed and electrical parts before assembly.** Confirm that the seven enclosure pieces are not warped around the heat chamber or button openings and that the low-voltage components match the documented design.
3. **Install the thermistor in its designed position.** Its mechanical contact and placement matter because the controller acts on the temperature it sees, not directly on the liquid inside a future reaction tube.
4. **Seat the aluminium heat block and fit its printed cover.** The block must sit securely in the intended chamber without forcing or deforming the enclosure.
5. **Install and mechanically secure the heater cartridge.** Follow the published orientation and use the documented 3 mm retention point so the heater cannot slide out of the block during operation.
6. **Mount the W1209 and make only the documented 5 V connections.** Follow the paper's schematic. The published power-bank arrangement also uses a 100-ohm load element; do not improvise different mains-powered wiring or assume an unverified controller variant has the same terminals.
7. **Fit the buttons and close the enclosure.** Confirm that the controls move freely, wires are not pinched, and hot or conductive parts cannot shift into the printed shell.
8. **Power the hardware from a current-limited 5 V USB source first.** Before any portable battery, confirm that the display, thermistor response, and heater switching behave normally. Stop if wiring, connectors, or the enclosure overheat.
9. **Thermally commission it with a non-biological dummy tube.** Use a water-filled microtube and an independent reference thermometer or thermistor. Record the actual temperature over time at the intended test set-point instead of assuming the controller display equals the liquid temperature.
10. **Record stability and failure behavior before calling the hardware ready.** Note mean temperature, variation, overshoot, current draw, enclosure temperature, sensor retention, and what happens after power interruption. Recommission after changing the heater, thermistor position, enclosure, or power source.

This method deliberately stops before assay operation.

No patient specimen, infectious material, synthetic pathogen target, primer mixture, or clinical readout is required to answer the hardware question:

**Does this particular build hold temperature reliably?**

## The assay is the part the heater cannot validate

A molecular assay brings a second system on top of the incubator.

It must define:
- what target sequence is being detected;
- what specimen type is valid;
- how nucleic acid is extracted or made available;
- which primers and reagents are used;
- what positive and negative controls must do;
- what constitutes an invalid run;
- how contamination is prevented;
- what readout is accepted;
- how analytical performance was established; and
- for clinical use, how performance was validated in the intended population and setting.

MobileLAMP does not automatically inherit those properties from the word “LAMP.” The heater supplies temperature. The assay supplies biological meaning.

## A colour change is not a diagnosis

Colorimetric LAMP can make amplification visually obvious. That is useful. It can also make the result look deceptively simple.

In the MobileLAMP experiments, positive reactions changed from pink toward yellow because the specific reaction chemistry produced a pH-linked colour change during amplification. But “yellow” has meaning only inside a validated assay with valid controls and an acceptable run.

A colour change by itself does not tell you:
- whether the specimen was collected correctly;
- whether the target was present in a clinically relevant way;
- whether contamination entered the reaction;
- whether the assay cross-reacted;
- whether inhibition caused a false negative; or
- whether the result is appropriate for a medical decision.

The visible endpoint simplifies **readout**.

It does not eliminate **validation**.

## Why contamination changes the answer

LAMP can generate very large quantities of amplified nucleic acid. That is part of what makes the method sensitive. It is also why amplicon contamination matters.

A trace of previously amplified material carried into a new reaction can create a positive signal that did not come from the new sample. This is not a problem a more stable heater solves. Contamination control belongs to the laboratory workflow: physical separation, validated controls, appropriate handling, cleaning/decontamination procedures, and quality systems suited to the assay and setting.

For this reason, the practical section stops before turning the research paper's molecular protocol into a home recipe.

## TB-LAMP shows why product-specific validation matters

Tuberculosis is a useful reality check because WHO currently recognizes a specific LAMP-based product — not “any LAMP setup.” WHO's 2025 TB diagnostic framework places **Loopamp MTBC Detection Kit (TB-LAMP)** in the low-complexity manual NAAT class for TB detection. WHO's current TB Knowledge Sharing guidance is even more explicit: the Loopamp MTBC product is the product for which eligible data met the class performance criteria, and those conclusions should **not** be extrapolated to unrelated brand-specific tests.

That is exactly the distinction MobileLAMP readers need. A generic incubator that can hold a tube at temperature is not automatically a TB-LAMP test. The validated product, intended specimen, workflow, performance evidence, quality system, and regulatory context are separate.

## Malaria shows why sensitivity is not the whole clinical question

WHO also lists LAMP among nucleic-acid amplification methods used for malaria. These methods can detect low-density infections that microscopy or rapid diagnostic tests may miss. But WHO's current malaria page says NAAT use should be considered **for research purposes** until more evidence is available about the public-health impact of detecting and treating low-density infections.

That may seem counterintuitive. A more analytically sensitive test is not automatically the better routine clinical strategy in every context.

You still have to ask:
- what population is being tested;
- what a positive result changes;
- whether the method is reproducible;
- how quality is monitored; and
- what downstream action is supported by evidence.

WHO maintains an external quality-assurance scheme for malaria NAAT laboratories for precisely this reason.

The heater is one component of a much larger measurement system.

## Failure modes and maintenance

A MobileLAMP-style heater can drift or fail even if it worked well on day one.

Check:
- thermistor seating;
- heater-cartridge retention;
- USB connector and cable condition;
- loose electrical joints;
- deformation or heat damage in the printed enclosure;
- controller display versus an independent reference;
- current draw after power-source changes; and
- whether the block still reaches and holds the expected temperature profile.

A displayed set-point is not the same as a verified sample temperature.

Re-run thermal commissioning after:
- replacing the thermistor;
- moving the sensor;
- replacing the heater;
- changing the enclosure;
- changing controller revision; or
- changing the power arrangement.

Keep the hardware revision and thermal-test record with the device.

Otherwise two boxes that look identical can quietly behave differently.

<span id="mobilelamp-and-diy-tricorder-own-different-problems" aria-hidden="true"></span>

## MobileLAMP and DIY Tricorder serve different purposes

DIY Tricorder is a separate concept with a different measurement role.

The overlap ends at the fact that both contain sensors/electronics.

The **DIY Tricorder** article covers:
- multi-sensor environmental measurement;
- calibration and placement;
- data quality;
- uncertainty;
- failure-state display;
- wellness-versus-diagnostic interpretation.

The **MobileLAMP** article covers:
- isothermal incubation;
- the thermal hardware of one-tube LAMP workflows;
- assay-versus-incubator validation;
- contamination and molecular-quality boundaries;
- current WHO examples of target-specific LAMP use.

A tricorder can measure many physical signals without amplifying nucleic acids. MobileLAMP can support one molecular reaction tube without becoming a general health-sensing platform. Keeping those jobs separate preserves the distinction between the two concepts.

## What to remember

MobileLAMP is interesting because it removes cost and complexity from **one precise bottleneck**.

The 2026 paper documents an open-source heater with:
- **$4.98** reported component cost;
- **5 V USB** power;
- **seven printed parts**;
- **one-tube capacity**;
- **no heated lid**;
- **55–65 °C** demonstrated operating range;
- **64.7 °C ± 0.2 °C** one-hour characterization at the reported 65 °C condition; and
- **365 mA** current draw at that condition.

Those are hardware facts.

A diagnostic claim needs a second body of evidence: the assay, controls, sample type, contamination control, accuracy, quality system, intended population, and interpretation.

The most important distinction is also the simplest:

**A cheap incubator can make molecular testing equipment more accessible without making diagnostic validation optional.**

## Sources

- [Notomi et al. — Loop-mediated isothermal amplification of DNA](https://pubmed.ncbi.nlm.nih.gov/10871386/)
- [Mori and Notomi — LAMP as a diagnostic method](https://pubmed.ncbi.nlm.nih.gov/19396514/)
- [Bhupathi et al. — MobileLAMP: A low-cost, portable incubation device](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874)
- [WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis](https://www.who.int/publications/i/item/9789240107984)
- [WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection](https://tbksp.who.int/en/node/3075)
- [WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics](https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics)
- [WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0](https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual)
