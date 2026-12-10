---
title: "Analemmatic Sundial"
slug: "en-analemmatic-sundial"
conceptId: "analematski-suncani-sat"
description: "An analemmatic sundial is a horizontal sundial in which the user becomes the moving pointer. Standing on the marker for the date, the user reads approximate local solar time from the shadow on an ellipse."
excerpt: "An analemmatic sundial replaces a fixed pointer with the person using it. Stand on the marker for the date, and the shadow points to approximate local solar time on an elliptical hour scale."
legacyCategory: "nauka"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: 1640
yearDisplay: "1640 — Vaulezard's first published description of the analemmatic sundial; the Brou dial at Bourg-en-Bresse may be older, but its original early-16th-century date is not securely documented"
region: "Europe"
country: "France"
originBasis: "documented-context"
originCountries: ["France"]
originDisplay: "Paris, France — Vaulezard's documented 1640 publication provides the secure marker used here; Brou at Bourg-en-Bresse may be older, but its early chronology is disputed and the surviving layout was substantially rebuilt later."
originCanonical: false
tags: ["science", "knowledge", "traditional methods", "timekeeping", "astronomy"]
coverImage: "/images/en/lore/nauka-otkrica/en-analemmatic-sundial/cover.webp"
coverImageAlt: "Schematic representation of an analemmatic sundial with an elliptical hour scale and date positions on the longitudinal axis"
gallery: []
related: ["vodeni-sat-klepsidra", "astrolab", "mehanicke-sat"]
sources:
  - title: "Plus Maths (University of Cambridge) — Analemmatic Sundials: How to Build One and Why They Work"
    url: "https://plus.maths.org/analemmatic-sundials-how-build-one-and-why-they-work"
  - title: "British Sundial Society — Of Analemmas, Mean Time and the Analemmatic Sundial — Part 1"
    url: "https://sundialsoc.org.uk/bulletin_pdf/pages/1994-2/1994-2-4.pdf"
  - title: "Annals of Science — Les Cadrans Solaires Analemmatiques"
    url: "https://www.tandfonline.com/doi/abs/10.1080/00033790410001702292"
  - title: "Région Bourgogne-Franche-Comté — Cadran solaire (cadran analemmatique)"
    url: "https://patrimoine.bourgognefranchecomte.fr/dossiers-inventaire/cadran-solaire-cadran-analemmatique"
  - title: "Royal Museums Greenwich — Sundials"
    url: "https://www.rmg.co.uk/stories/time/sundials"
  - title: "NIST — Solar Time"
    url: "https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-s-so"
language: "en"
dateCreated: "2026-06-10T00:00:00.000Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "QYudi0YxmoU"
  title: "Making an Analemmatic Sundial"
  description: "Dallas County Conservation Board's 2020 video introduces making a parking-lot analemmatic sundial that uses a person's shadow to tell time, as stated by the original uploader. Separately, the British Sundial Society explains the date-dependent standing position and elliptical hour markers; the US Naval Observatory explains why solar time can differ from civil clock time. Specific construction steps have not been verified from full footage."
  url: "https://www.youtube.com/watch?v=QYudi0YxmoU"
featured: false
readTime: 12
---


<aside class="article-warning" role="note"><strong>Sun safety.</strong> An analemmatic sundial needs only the shadow on the ground. Never look directly at the Sun. Construction also depends on the site's true north–south direction, not simply the direction shown by an uncorrected magnetic compass.</aside>

An analemmatic sundial has one wonderfully strange feature: **the pointer is in the wrong place unless it moves during the year**.

On a conventional horizontal sundial, a fixed sloping gnomon is aligned with Earth's rotational axis. On an analemmatic dial, the gnomon is vertical. It therefore has to move north or south as the Sun's declination changes with the seasons. Make the dial large enough and the gnomon can be a person.

Stand at the correct date position, and your shadow crosses an ellipse of hour marks. The geometry turns the changing direction of the Sun into **local apparent solar time**.

That sounds simple, but the name creates a trap. The dial is called *analemmatic*, yet the familiar figure-eight curve now called an **analemma** is not what generates the ordinary hour ellipse. Understanding that distinction makes the whole instrument easier to read.

## The name is older than the figure-eight curve

Today, “analemma” usually means the asymmetric figure eight traced by the Sun when photographed at the same clock time on many days of the year. That curve records the combined effects of Earth's axial tilt and the non-uniform speed of Earth in its elliptical orbit.

Historically, however, the word had a broader mathematical meaning.

Fred Sawyer's history for the British Sundial Society traces *analemma* back to a graphical construction used to reduce a three-dimensional astronomical problem to a plane. Vitruvius referred to an analemma in ancient sundial theory, and Ptolemy later described a projection method in *De Analemmate*. Sawyer notes the irony that the modern figure-eight analemma has only rarely been part of the analemmatic sundial itself ([British Sundial Society](https://sundialsoc.org.uk/bulletin_pdf/pages/1994-2/1994-2-4.pdf)).

So three things must be kept separate:

- the **historical analemma** — a geometrical/projection procedure;
- the **analemmatic sundial** — a dial with an elliptical hour scale and a movable vertical gnomon;
- the **modern figure-eight analemma** — a graph of the Sun's apparent-time displacement through the year.

A figure-eight equation-of-time curve can be added to some sundials, but it is not the geometry that makes the ordinary analemmatic dial work.

## Why the hour marks form an ellipse

The mathematics begins with latitude.

Let the dial's east–west semi-axis be **M**: the distance from the centre to either the east or west end of the ellipse. Let the site's latitude be **φ**. The north–south semi-axis is then

**m = M × sin(φ)**

([Plus Maths](https://plus.maths.org/analemmatic-sundials-how-build-one-and-why-they-work)).

This immediately explains why the dial changes shape with location. At higher latitudes, sin(φ) is larger and the ellipse becomes rounder. Near the equator, sin(φ) approaches zero and the ellipse collapses toward a straight east–west line.

The hour marks come from the Sun's **hour angle**. Earth rotates 360° in approximately 24 hours, so one solar hour corresponds to **15°**. If **Θ** is the hour angle measured from solar noon, then an hour point has coordinates

**x = M × sin(Θ)**

**y = m × cos(Θ) = M × sin(φ) × cos(Θ)**

**Southern Hemisphere convention:** the form with a positive physical semi-minor axis and `y = m cos(Θ)` above assumes a northern latitude. If geographic latitude φ is signed (negative south of the equator), the physical semi-minor length is `m = M × |sin(φ)|`, while the signed hour-marker coordinate is `y = M × sin(φ) × cos(Θ)` with north positive. Thus the noon mark lies south of the centre in the Southern Hemisphere; the physical length of a semi-axis is never negative.

Noon has Θ = 0°; one hour after noon has Θ = 15°; one hour before noon has Θ = −15°.

This is the part of the instrument that answers the **time-of-day** question. The ellipse and its hour points do not need the modern figure-eight analemma.

## The date moves the gnomon, not the hour marks

The second part of the design answers a different question: **where should the vertical gnomon stand today?**

The Sun's declination changes through the year because Earth's rotational axis is tilted relative to its orbital plane. Around the equinoxes the declination is approximately 0°; around the solstices it reaches roughly +23.44° or −23.44°.

For an analemmatic dial, the vertical gnomon moves along the north–south axis. If **d** is the Sun's declination for the chosen date, the offset from the centre is

**Z = M × tan(d) × cos(φ)**

([Plus Maths](https://plus.maths.org/analemmatic-sundials-how-build-one-and-why-they-work)).

At an equinox, d = 0°, so Z = 0: the gnomon stands at the centre.

At other dates, the gnomon moves north or south. This movement is what compensates for the seasonal change in the Sun's path. It is why a person using a public dial must first find the correct date position before reading the shadow.

The distinction is worth making explicit:

**ellipse = hour geometry**

**north–south gnomon position = seasonal/date geometry**

**equation of time = later correction between apparent and mean solar time**

Those are three different jobs.

## Building the geometry from one chosen scale

A practical dial can be laid out without copying somebody else's dimensions, because almost every distance scales from the chosen value of **M**. The following sequence follows the University of Cambridge *Plus Maths* construction and describes an educational outdoor dial rather than precision survey work.

1. **Choose an open, level site.** The ellipse needs unobstructed sunlight over the hours you want to display.
2. **Establish true north–south and east–west axes.** Magnetic north is not automatically true north, and local magnetic declination changes with place and time.
3. **Choose the east–west semi-axis M.** The full east–west width will be 2M.
4. **Calculate the north–south semi-axis.** Use m = M × sin(φ) for the site's latitude.
5. **Lay out the ellipse.** A string-and-foci construction works; *Plus Maths* also describes a ruler method that can be convenient at large scale.
6. **Calculate the hour points.** For each desired solar hour, set Θ = 15° × hours from noon, then calculate x and y.
7. **Lay out the date line.** For each date or chosen interval, obtain the solar declination d and calculate Z = M × tan(d) × cos(φ).
8. **Test before fixing permanent markers.** Place a vertical gnomon at the correct date position and confirm that its shadow line crosses the expected hour marks on clear days.

For the Cambridge example at **51.3°N**, choosing M = 1 gives m ≈ 0.78 in the same unit. The same source gives a useful human-scale check: at local noon in Bath, a **1.8 m** person would cast a shadow of about **2.25 m** at the equinox and about **0.95 m** at the summer solstice. These are example values for that latitude and date, not universal design dimensions.

The important convention is that **M here is a semi-axis** — centre to east or west edge — even though some source prose calls it the “major axis.” Mixing semi-axis and full-axis definitions produces a twofold scale error.

## Your shadow is a line, not a clock hand

Once the dial is built, using it is simple.

Move to the mark corresponding to the date and stand upright. Your body acts as the vertical gnomon. The relevant reading is where the **shadow line intersects the hour ellipse**.

That wording matters. It is not necessary for the tip of every person's shadow to end exactly on an hour marker. People have different heights, and solar altitude changes. What matters geometrically is the direction of the shadow line from the correctly positioned vertical gnomon toward the ellipse. A human-scale dial must still be large enough for the shadow to reach the hour ring during the seasons and hours it is intended to display.

This also explains why the human version becomes awkward at some low latitudes and dates: when the Sun is high, a person's shadow can be very short. Near the equator, the ellipse itself degenerates toward a straight line because sin(φ) approaches zero.

A fixed vertical rod works by the same geometry. The “human sundial” is an interactive implementation of the movable gnomon, not a separate principle.

## What time does the dial actually show?

The raw reading is **local apparent solar time**.

Solar noon is the instant when the apparent Sun crosses the local meridian. A civil clock, however, is designed around mean time and a shared time-zone meridian. The two do not normally agree exactly.

Three effects should be separated.

First, **longitude**. Places east or west of a time zone's reference meridian experience local solar noon at a different civil-clock time. Royal Museums Greenwich gives the useful scale: **1° of longitude corresponds to about 4 minutes of solar time** ([Royal Museums Greenwich](https://www.rmg.co.uk/stories/time/sundials)).

Second, the **equation of time**. Earth's axial tilt and varying orbital speed make apparent solar time move ahead of or behind mean solar time through the year. NIST notes that the difference can approach **16 minutes** ([NIST](https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-s-so)).

Third, **civil rules** such as daylight-saving time. These depend on jurisdiction and date; there is no universal instruction to “add one hour.”

For a signed, reproducible correction define **E = apparent solar time − local mean solar time**, following the U.S. Naval Observatory's convention. With east longitudes positive, **standard zone time = sundial time − E + 4 min × (λ₀ − λ)**, where λ is the dial's longitude and λ₀ the zone's central meridian in degrees. Add a daylight-saving offset only where and when it applies. For example, at 18° E in a zone referenced to 15° E, with E = 0, solar noon at 12:00 corresponds to 11:48 standard time.

A well-designed public dial can provide a correction table or explanatory plaque. But the basic instrument should first be understood on its own terms: it tells local apparent solar time.

## Brou is famous — but 1530 is not a secure documentary date

The early history is less tidy than many summaries suggest.

A famous analemmatic dial stands at Brou in Bourg-en-Bresse, France. Regional heritage documentation describes it as **probably dating from the beginning of the 16th century**, and notes that Lalande later restored or reworked it in the 18th century ([Région Bourgogne-Franche-Comté](https://patrimoine.bourgognefranchecomte.fr/dossiers-inventaire/cadran-solaire-cadran-analemmatique)).

That is not the same as a securely documented construction date of 1530.

Specialist historian Fred Sawyer has pointed out that there is no written documentation proving the Brou dial existed from the beginning of the church complex; the earliest written mention he found is from **1708**. The dial was substantially remade by Jérôme Lalande in **1756–1757** and later renovated again. The surviving object therefore cannot simply be treated as untouched 16th-century fabric.

For a secure documentary marker, **1640** is stronger. A study in *Annals of Science* identifies the French mathematician **Vaulezard** as giving the first brief published presentation of the analemmatic sundial in 1640, followed by a fuller treatment in 1644 ([Annals of Science](https://www.tandfonline.com/doi/abs/10.1080/00033790410001702292)).

That does not prove nobody built such a dial earlier. It means the evidence has different levels:

**possible earlier physical tradition at Brou → secure printed description by Vaulezard in 1640 → later documented reconstructions and variants**

The distinction is more useful than forcing all three into a single “invention date.”

## A small instrument with three different ideas inside it

The analemmatic sundial is easy to enjoy as a park feature because the user literally steps inside the calculation. Its real interest, however, is the way several astronomical ideas are separated physically.

The ellipse encodes hour angle at a particular latitude. The movable gnomon encodes the seasonal change in solar declination. The shadow supplies a live observation of the Sun's direction. Corrections for the equation of time and longitude belong to the later task of comparing that solar reading with mean or civil time.

That separation is why the dial is such a useful teaching instrument. A phone can tell you the time more accurately, but it hides almost every step.

An analemmatic sundial exposes the model: **latitude changes the ellipse, date moves the gnomon, the Sun draws the shadow, and the intersection gives the hour**.

## Sources

- [Plus Maths (University of Cambridge) — Analemmatic Sundials: How to Build One and Why They Work](https://plus.maths.org/analemmatic-sundials-how-build-one-and-why-they-work)
- [British Sundial Society — Of Analemmas, Mean Time and the Analemmatic Sundial — Part 1](https://sundialsoc.org.uk/bulletin_pdf/pages/1994-2/1994-2-4.pdf)
- [Annals of Science — Les Cadrans Solaires Analemmatiques](https://www.tandfonline.com/doi/abs/10.1080/00033790410001702292)
- [Région Bourgogne-Franche-Comté — Cadran solaire (cadran analemmatique)](https://patrimoine.bourgognefranchecomte.fr/dossiers-inventaire/cadran-solaire-cadran-analemmatique)
- [Royal Museums Greenwich — Sundials](https://www.rmg.co.uk/stories/time/sundials)
- [NIST — Solar Time](https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-s-so)
