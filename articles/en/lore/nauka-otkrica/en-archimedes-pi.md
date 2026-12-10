---
title: "Archimedes and Pi — How 96 Sides Trapped a Circle Between Two Numbers"
slug: "en-archimedes-pi"
conceptId: "arhimedov-broj-pi"
description: "Archimedes did not claim that pi equals 22/7. In Measurement of a Circle he trapped the circumference-to-diameter ratio between 223/71 and 22/7 by pushing inscribed and circumscribed polygons out to 96 sides."
excerpt: "A circle has no corners, so Archimedes surrounded it with shapes that did. By doubling regular polygons from 6 to 96 sides, he turned a curved circumference into a pair of rigorous numerical bounds."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: -250
yearDisplay: "c. 250 BCE — conventional approximate date for Archimedes' Measurement of a Circle; the exact composition date is uncertain"
region: "Europe"
country: "Italy"
originBasis: "documented-context"
originCountries: ["Italy"]
originDisplay: "Syracuse, Sicily, modern Italy — context for Archimedes' life and mathematical work; approximations to the circle ratio existed long before him, so this is not the origin of pi."
originCanonical: false
tags: ["science", "mathematics", "geometry", "history", "measurement", "pi"]
coverImage: "/images/en/lore/nauka-otkrica/en-archimedes-pi/cover.webp"
coverImageAlt: "Geometric polygons approaching the circumference of a circle"
gallery: []
related: ["arhimedov-poluzni-zakon", "arhimedov-zavrtanj", "arhimedova-kandza"]
sources:
  - title: "Mathematical Association of America — Archimedes, as Translated by John Wallis"
    url: "https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis"
  - title: "MacTutor — Archimedes and pi"
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/"
  - title: "MacTutor — A history of Pi"
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/"
  - title: "MacTutor — Archimedes biography"
    url: "https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/"
  - title: "University of Miami — Archimedes and Pi"
    url: "https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf"
  - title: "MAA Convergence — Gaussian Guesswork"
    url: "https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf"
  - title: "SCIAMVS — Measurement of the Circle in Arabic"
    url: "https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf"
language: "en"
dateCreated: "2026-06-20T23:46:32.273Z"
dateUpdated: "2026-09-20T00:00:00.000Z"
video:
  youtubeId: "DLZMZ-CT7YU"
  title: "How to Calculate Pi: Archimedes' Method"
  description: "The mathematics lesson linked by OEIS under mathematicsonline illustrates a way to approximate pi with polygons inscribed in and circumscribed around a circle: their perimeters give lower and upper bounds. It explains the principle associated with Archimedes, not verified evidence for every step of his original calculation."
  url: "https://www.youtube.com/watch?v=DLZMZ-CT7YU"
featured: false
readTime: 12
---

Archimedes did not write down 3.14159265. He did not have decimal notation, modern trigonometry, or the symbol π. What he did was more interesting. He took a circle — a shape whose curved boundary is awkward to measure directly — and placed one regular polygon inside it and another outside it. The inner perimeter had to be too short. The outer perimeter had to be too long. If both could be calculated, then the true circumference had nowhere else to go.

By the time Archimedes reached polygons with **96 sides**, the gap was narrow enough for the famous result preserved in *Measurement of a Circle*:

[
223/71 < π < 22/7
]

or, written today as mixed numbers,

[
3 + 10/71 < π < 3 + 1/7.
]

The important word is **between**. Archimedes did not say that π equals 22/7.

## Pi was ancient before Archimedes

People had been working with circles for many centuries before Archimedes lived in Syracuse in the third century BCE. Egyptian and Mesopotamian mathematics preserve much earlier practical approximations for the relation between a circle and its diameter or area. MacTutor's history of π notes, for example, values equivalent to roughly 3.16 in Egyptian work and 25/8, or 3.125, in Mesopotamian traditions. So the achievement in *Measurement of a Circle* was not the discovery that circles have a characteristic ratio, and it was not the invention of π as a concept. What changed was the kind of claim being made.

Instead of saying that one convenient number was a useful approximation, Archimedes constructed a **provable lower bound and a provable upper bound**. He did not need to know the exact value to know where it could not be. That shift — from a useful estimate to a controlled interval — is what makes the argument feel unexpectedly modern.

## The circle was trapped between two perimeters

Imagine a regular hexagon drawn inside a circle. Its six corners touch the circle, but its straight sides cut across the arcs. Its perimeter must therefore be shorter than the circumference.

Now draw a regular hexagon around the same circle, with each side tangent to it. That outer perimeter must be longer than the circumference.

The logic is immediate:

**inner polygon perimeter < circle circumference < outer polygon perimeter**

If the circle has diameter (d), dividing the entire inequality by (d) gives lower and upper bounds for the circumference-to-diameter ratio — what we now call π. With only six sides, the trap is wide. In modern notation, an inscribed regular hexagon gives a lower bound of 3, while the circumscribed hexagon gives an upper bound of about 3.4641. The clever part is that Archimedes did not stop there.

He repeatedly bisected the relevant angles, effectively doubling the number of polygon sides:

**6 → 12 → 24 → 48 → 96**

As the sides became shorter, both polygonal perimeters hugged the circle more closely. One climbed upward toward the circumference; the other descended toward it.

## Ninety-six sides made the gap surprisingly small

Using modern trigonometric notation — which Archimedes himself did not have — the effect is easy to see:

| Polygon sides | Inscribed bound | Circumscribed bound |
|---:|---:|---:|
| 6 | 3.000000 | 3.464102 |
| 12 | 3.105829 | 3.215390 |
| 24 | 3.132629 | 3.159660 |
| 48 | 3.139350 | 3.146086 |
| 96 | 3.141032 | 3.142715 |

The real π lies at about 3.141593. This table is a modern reconstruction, not Archimedes' notation, but it exposes the geometry beautifully. Every doubling squeezes the unknown number harder. The surviving Greek calculation does not simply print these decimal values. Archimedes worked with ratios, geometric constructions and rational estimates. His final stated bounds, (223/71) and (22/7), are slightly wider than the raw modern decimal perimeters of ideal 96-gons because the ancient calculation itself had to control square-root approximations without our numerical machinery.

That is not a weakness in the argument. It is part of the achievement.

## The hardest part was not drawing the polygons

A picture of nested polygons can make the method look almost trivial: add more sides and eventually the shape looks like a circle. But appearance is not proof, and drawing 96 sides is not the main mathematical difficulty. Archimedes had to calculate how the side lengths changed when the number of sides doubled. That repeatedly produced relationships involving square roots. He therefore needed reliable upper and lower estimates for irrational quantities as well as the geometry that connected one polygon to the next.

The surviving argument famously begins with bounds for (√3), including the inequality

[
265/153 < √3 < 1351/780.
]

Both inequalities can be checked by squaring whole numbers: `265² = 70225 < 70227 = 3 × 153²`, while `1351² = 1825201 > 1825200 = 3 × 780²`. Thus the first fraction lies strictly below √3 and the second strictly above it, without requiring its decimal expansion.

He then carried controlled inequalities through a sequence of calculations. A numerical estimate that was too generous in the wrong direction could destroy the proof, because an upper bound had to remain safely above the true quantity and a lower bound safely below it.

This is why *Measurement of a Circle* is not merely an exercise in approximation. It is an exercise in **error control**.

## Why 22/7 is not “Archimedes' value of π”

The fraction (22/7) is so closely associated with Archimedes that it is often presented as though he declared

[
π = 22/7.
]

That reverses the meaning of his result.

He proved that

[
π < 22/7.
]

The fraction is an **upper bound**, not an equality. Likewise, (223/71) is a lower bound.

In decimals:

- (223/71 ≈ 3.140845)
- (π ≈ 3.141593)
- (22/7 ≈ 3.142857)

The entire interval is only about **0.002012 wide**, roughly 0.064% of π. For a calculation carried out with Greek geometry, ratios and hand-controlled square roots, that is a remarkably tight trap.

The interval's width can also be checked **exactly, with no decimal approximation**: `22/7 − 223/71 = (1562 − 1561)/497 = 1/497`. The quoted 0.002012 is merely a rounded decimal representation of that exact rational difference.

Archimedes' method is therefore more sophisticated than memorizing 22/7. The point is not one convenient fraction; it is knowing which side of the truth each fraction lies on.

## “Method of exhaustion” is useful shorthand — but not the whole story

The π calculation is often described simply as “the method of exhaustion.” That phrase is common, but it can hide an important distinction. The surviving *Measurement of a Circle* contains only three propositions. In Proposition 1, Archimedes proves a result about the **area** of a circle using the kind of indirect limiting argument traditionally called the method of exhaustion. Proposition 3 is the famous **numerical bounding of circumference to diameter** using inscribed and circumscribed polygons up to 96 sides.

The two belong to the same broad Greek tradition of controlling curved magnitudes with polygonal figures, but they are not identical procedures. Modern historians also note that “method of exhaustion” is a later label and can be misleading if it suggests that Archimedes literally kept removing pieces until nothing remained. The ancient proof is an indirect geometric argument, while the π calculation is an explicit sequence of numerical bounds. So it is reasonable to describe the 96-gon construction as Archimedean polygonal approximation or bounding. That wording is both clearer and historically safer.

## A modern reconstruction shows the idea without pretending to be ancient mathematics

You can reproduce the logic with nothing more dangerous than a compass, ruler and calculator, but it helps to keep ancient and modern methods separate.

Draw a circle of radius 10 cm. An inscribed regular hexagon has six sides of 10 cm, so its perimeter is 60 cm. The circle's circumference must be greater than 60 cm. Since its diameter is 20 cm,

[
π > 60/20 = 3.
]

A modern trigonometric calculation for the circumscribed hexagon gives a perimeter of about 69.282 cm, so

[
π < 69.282/20 ≈ 3.4641.
]

That first interval is poor, but it is guaranteed. Repeating the construction with 12, 24, 48 and 96 sides narrows it rapidly.

What this demonstration should teach is not how Archimedes personally wrote every line of his proof. It shows the structural idea: **replace a difficult curved measurement with two easier straight-edged measurements that approach it from opposite directions**.

## The surviving text is shorter and stranger than the legend

*Measurement of a Circle* as it survives is a very short work of only three propositions. The MAA's discussion of John Wallis's seventeenth-century edition notes exactly those three surviving results: a relation between circle area and a right triangle, an area ratio, and the upper and lower circumference bounds.

But textual history complicates the picture. Scholars have argued that the surviving Greek text may not preserve the treatise in its original complete form. Later authors cite Archimedean results associated with circle measurement that are not present in the extant three propositions, and the transmission passed through centuries of copying, commentary and translation. That means two kinds of caution are needed at once.

We can confidently attribute the famous bounds to the Archimedean textual tradition. We should be more careful about reconstructing an exact publication date, assuming the surviving order is original, or pretending that every intermediate computational step is preserved exactly as Archimedes first wrote it. For that reason, **c. 250 BCE** is best treated as an approximate historical marker, not a dated event on which “π was discovered.”

## Why this calculation still matters

The obvious legacy is numerical: Archimedes produced excellent bounds for π. The deeper legacy is methodological. He turned an object that is difficult to measure directly into a problem about quantities that could be calculated and compared. He forced the unknown answer to remain between two known answers. He kept track of the direction of every approximation. And he stopped with a statement that said exactly what the calculation justified — no more.

That pattern survives far beyond circle geometry. Numerical analysis, interval methods, error estimates and rigorous approximation all depend on the same intellectual discipline: an approximate result becomes much more powerful when you can say **how wrong it could be and on which side of the truth it lies**. Archimedes did not give the world the last digit of π.

He gave it something more durable: a way to close in on a number without pretending that an approximation is exact.

## Sources

- [Mathematical Association of America — Archimedes, as Translated by John Wallis](https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis)
- [MacTutor — Archimedes and π](https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/)
- [MacTutor — A history of Pi](https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/)
- [MacTutor — Archimedes biography](https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/)
- [University of Miami — Archimedes and Pi](https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf)
- [MAA Convergence — Gaussian Guesswork](https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf)
- [SCIAMVS — Measurement of the Circle in Arabic](https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf)
