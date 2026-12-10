---
title: "Archimedes und Pi — Wie 96 Seiten einen Kreis zwischen zwei Zahlen einschlossen"
slug: "de-archimedes-pi"
conceptId: "arhimedov-broj-pi"
description: "Archimedes behauptete nicht, dass Pi gleich 22/7 sei. In der Kreismessung schloss er das Verhältnis von Umfang zu Durchmesser zwischen 223/71 und 22/7 ein, indem er ein- und umbeschriebene Vielecke bis zu 96 Seiten verwendete."
excerpt: "Ein Kreis hat keine Ecken, also umgab Archimedes ihn mit Formen, die welche haben. Durch das Verdoppeln regelmäßiger Vielecke von 6 auf 96 Seiten verwandelte er einen gekrümmten Umfang in zwei strenge numerische Grenzen."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: -250
yearDisplay: "ca. 250 v. Chr. — übliche ungefähre Datierung für Archimedes' Kreismessung; das genaue Entstehungsdatum ist unsicher"
region: "Europe"
country: "Italy"
originBasis: "documented-context"
originCountries: ["Italy"]
originDisplay: "Syrakus, Sizilien, heutiges Italien — Kontext für Archimedes' Leben und mathematische Arbeit; Näherungen für Kreisverhältnisse gab es lange vor ihm, daher ist dies nicht der Ursprung von Pi."
originCanonical: false
tags: ["Wissenschaft", "Mathematik", "Geometrie", "Geschichte", "Messung", "Pi"]
coverImage: "/images/de/lore/nauka-otkrica/de-archimedes-pi/cover.webp"
coverImageAlt: "Geometrische Vielecke, die sich dem Kreisumfang annähern"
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
language: "de"
dateCreated: "2026-06-20T23:46:32.273Z"
dateUpdated: "2026-09-20T00:00:00.000Z"
video:
  youtubeId: "DLZMZ-CT7YU"
  title: "Pi berechnen: Archimedes' Methode"
  description: "Das bei OEIS unter mathematicsonline verlinkte Lehrvideo erläutert eine Näherung für Pi mit ein- und umbeschriebenen Polygonen: Ihre Umfänge liefern untere und obere Schranken. Es veranschaulicht das Archimedes zugeschriebene Prinzip, belegt aber nicht jeden Rechenschritt seines historischen Verfahrens."
  url: "https://www.youtube.com/watch?v=DLZMZ-CT7YU"
featured: false
readTime: 12
---

Archimedes schrieb nicht 3,14159265 auf. Er kannte weder Dezimalschreibweise noch moderne Trigonometrie, und das Zeichen π existierte in dieser Bedeutung noch nicht. Er tat etwas Interessanteres. Er nahm einen Kreis — eine Figur, deren gekrümmter Rand sich nur schwer direkt messen lässt — und legte ein regelmäßiges Vieleck hinein und ein zweites darum. Der innere Umfang musste zu kurz sein. Der äußere musste zu lang sein. Wenn sich beide berechnen ließen, konnte der wahre Kreisumfang nirgendwo anders liegen.

Als Archimedes bei Vielecken mit **96 Seiten** angekommen war, war die Lücke eng genug für das berühmte Ergebnis aus der *Kreismessung*:

[
223/71 < π < 22/7
]

oder in heutiger Schreibweise als gemischte Zahlen,

[
3 + 10/71 < π < 3 + 1/7.
]

Das entscheidende Wort lautet **zwischen**. Archimedes sagte nicht, dass π gleich 22/7 sei.

## Pi war schon lange vor Archimedes alt

Menschen rechneten seit vielen Jahrhunderten mit Kreisen, bevor Archimedes im 3. Jahrhundert v. Chr. in Syrakus lebte. Ägyptische und mesopotamische Mathematik bewahrt wesentlich ältere praktische Näherungen für Beziehungen zwischen Kreis, Durchmesser und Fläche. MacTutors Geschichte von π nennt zum Beispiel einen ägyptischen Wert von ungefähr 3,16 und die mesopotamische Näherung 25/8, also 3,125. Die Leistung der *Kreismessung* bestand daher weder darin, zu entdecken, dass Kreise ein charakteristisches Verhältnis besitzen, noch darin, π als Idee zu erfinden. Neu war die Art der Aussage.

Statt nur eine bequeme Zahl als brauchbare Näherung zu verwenden, konstruierte Archimedes eine **beweisbare Untergrenze und eine beweisbare Obergrenze**. Er musste den exakten Wert nicht kennen, um zu wissen, wo er nicht liegen konnte. Dieser Wechsel von einer praktischen Schätzung zu einem kontrollierten Intervall wirkt erstaunlich modern.

## Der Kreis saß zwischen zwei Umfängen fest

Man stelle sich ein regelmäßiges Sechseck vor, das in einen Kreis eingeschrieben ist. Seine sechs Ecken liegen auf dem Kreis, doch seine geraden Seiten schneiden die Bögen ab. Sein Umfang muss deshalb kürzer als der Kreisumfang sein.

Nun legt man um denselben Kreis ein regelmäßiges Sechseck, dessen Seiten den Kreis berühren. Dieser äußere Umfang muss länger sein.

Die Logik ist unmittelbar:

**Umfang des inneren Vielecks < Kreisumfang < Umfang des äußeren Vielecks**

Hat der Kreis den Durchmesser (d), dann liefert die Division der ganzen Ungleichung durch (d) eine Unter- und Obergrenze für das Verhältnis von Umfang zu Durchmesser — also für das, was wir heute π nennen. Mit nur sechs Seiten ist die Klammer noch sehr weit. In moderner Schreibweise ergibt das eingeschriebene Sechseck die Untergrenze 3, das umbeschriebene eine Obergrenze von etwa 3,4641. Doch Archimedes blieb nicht beim Sechseck stehen.

Er halbierte wiederholt die relevanten Winkel und verdoppelte damit faktisch die Seitenzahl:

**6 → 12 → 24 → 48 → 96**

Je kürzer die Seiten wurden, desto enger legten sich beide Vieleckumfänge an den Kreis. Der innere stieg zum Kreisumfang hinauf, der äußere sank auf ihn herab.

## Sechsundneunzig Seiten machten die Lücke erstaunlich klein

Mit moderner Trigonometrie — die Archimedes selbst nicht zur Verfügung stand — lässt sich der Effekt sehr klar darstellen:

| Seitenzahl | Untergrenze, eingeschrieben | Obergrenze, umbeschrieben |
|---:|---:|---:|
| 6 | 3,000000 | 3,464102 |
| 12 | 3,105829 | 3,215390 |
| 24 | 3,132629 | 3,159660 |
| 48 | 3,139350 | 3,146086 |
| 96 | 3,141032 | 3,142715 |

Der wahre Wert von π liegt ungefähr bei 3,141593. Diese Tabelle ist eine moderne Rekonstruktion und nicht Archimedes' Notation, doch sie zeigt die Geometrie hervorragend. Jede Verdopplung drückt die unbekannte Zahl enger zusammen. Die erhaltene griechische Rechnung druckt natürlich keine solchen Dezimalwerte aus. Archimedes arbeitete mit Verhältnissen, geometrischen Konstruktionen und rationalen Abschätzungen. Seine abschließenden Grenzen (223/71) und (22/7) sind etwas weiter als die mit heutiger Rechnung bestimmten idealen 96-Eck-Umfänge, weil auch die antike Rechnung Näherungen für Quadratwurzeln sicher kontrollieren musste.

Das ist kein Fehler der Methode. Es gehört zu ihrer Stärke.

## Die schwierigste Arbeit war nicht das Zeichnen der Vielecke

Ein Bild mit immer feineren Vielecken kann die Methode fast trivial erscheinen lassen: einfach mehr Seiten hinzufügen, bis die Form wie ein Kreis aussieht. Doch Ähnlichkeit ist kein Beweis, und ein 96-Eck zu zeichnen war nicht das eigentliche mathematische Problem. Archimedes musste berechnen, wie sich die Seitenlängen beim Verdoppeln der Seitenzahl verändern. Dabei tauchen immer wieder Quadratwurzeln auf. Er brauchte also verlässliche obere und untere Abschätzungen irrationaler Größen und zugleich die Geometrie, die ein Vieleck mit dem nächsten verknüpfte.

Die überlieferte Rechnung beginnt bekanntlich mit Schranken für (√3), darunter

[
265/153 < √3 < 1351/780.
]

Beide Schranken lassen sich durch Quadrieren ganzer Zahlen prüfen: `265² = 70225 < 70227 = 3 × 153²`, während `1351² = 1825201 > 1825200 = 3 × 780²` gilt. Daher liegt der erste Bruch sicher unter √3 und der zweite darüber, ohne die Dezimalentwicklung der Wurzel zu kennen.

Danach musste Archimedes in einer langen Kette von Rechnungen die Richtung jeder Ungleichung bewahren. Wäre eine Obergrenze versehentlich zu klein oder eine Untergrenze zu groß geworden, hätte die Beweiskette versagt: Eine Obergrenze muss sicher über der gesuchten Größe bleiben, eine Untergrenze darunter.

Deshalb ist die *Kreismessung* nicht bloß eine Übung im Näherungsrechnen. Sie ist eine Übung in **Fehlerkontrolle**.

## Warum 22/7 nicht „Archimedes' Wert für Pi“ ist

Der Bruch (22/7) ist so eng mit Archimedes verbunden, dass man häufig liest, er habe behauptet

[
π = 22/7.
]

Damit wird sein Ergebnis ins Gegenteil verkehrt.

Archimedes bewies

[
π < 22/7.
]

22/7 ist also eine **Obergrenze**, keine Gleichheit. Entsprechend ist (223/71) eine Untergrenze.

In Dezimalschreibweise:

- (223/71 ≈ 3,140845)
- (π ≈ 3,141593)
- (22/7 ≈ 3,142857)

Das gesamte Intervall ist nur etwa **0,002012** breit, ungefähr 0,064 % von π. Für eine Rechnung mit griechischer Geometrie, Verhältnissen und handkontrollierten Quadratwurzelabschätzungen ist das bemerkenswert eng.

Die Breite des Intervalls lässt sich **ohne Dezimalzahlen exakt** berechnen: `22/7 − 223/71 = (1562 − 1561)/497 = 1/497`. Die Zahl 0,002012 ist nur eine gerundete Dezimaldarstellung dieser exakten rationalen Differenz.

Archimedes' Methode ist daher viel anspruchsvoller als das Auswendiglernen von 22/7. Entscheidend ist nicht ein praktischer Bruch, sondern zu wissen, **auf welcher Seite der Wahrheit jeder Bruch liegt**.

## „Exhaustionsmethode“ ist eine nützliche Abkürzung — aber nicht die ganze Geschichte

Die π-Rechnung wird häufig einfach als „Exhaustionsmethode“ bezeichnet. Der Begriff ist weit verbreitet, kann aber eine wichtige Unterscheidung verdecken. Die erhaltene *Kreismessung* enthält nur drei Propositionen. In Proposition 1 beweist Archimedes eine Aussage über die **Fläche** des Kreises mit einem indirekten Grenzargument, das traditionell als Exhaustionsmethode bezeichnet wird. Proposition 3 enthält dagegen die berühmte **numerische Eingrenzung des Verhältnisses von Umfang zu Durchmesser** mit ein- und umbeschriebenen Vielecken bis zu 96 Seiten. Beides gehört zur breiteren griechischen Tradition, gekrümmte Größen mit polygonalen Figuren zu kontrollieren. Es handelt sich aber nicht um exakt dieselbe Prozedur.

Mathematikhistoriker weisen außerdem darauf hin, dass „Exhaustionsmethode“ eine spätere Bezeichnung ist und missverstanden werden kann, wenn sie suggeriert, Archimedes habe buchstäblich Stücke entfernt, bis nichts mehr übrig war. Der antike Flächenbeweis ist ein indirektes geometrisches Argument; die π-Rechnung ist dagegen eine Folge expliziter numerischer Schranken. Für das 96-Eck ist es daher präziser, von Archimedes' polygonaler Approximation oder Eingrenzung zu sprechen.

## Eine moderne Rekonstruktion zeigt die Idee, ohne antike Mathematik nachzuspielen

Die Grundlogik lässt sich mit Zirkel, Lineal und Taschenrechner nachvollziehen. Wichtig ist nur, moderne Rechenwege nicht als Archimedes' eigene Notation auszugeben.

Zeichnen Sie einen Kreis mit Radius 10 cm. Ein eingeschriebenes regelmäßiges Sechseck hat sechs Seiten von je 10 cm und damit einen Umfang von 60 cm. Der Kreisumfang muss größer als 60 cm sein. Da der Durchmesser 20 cm beträgt,

[
π > 60/20 = 3.
]

Eine moderne trigonometrische Rechnung liefert für das umbeschriebene Sechseck einen Umfang von ungefähr 69,282 cm. Also gilt

[
π < 69,282/20 ≈ 3,4641.
]

Das erste Intervall ist schlecht, aber garantiert. Wiederholt man das Verfahren mit 12, 24, 48 und 96 Seiten, schrumpft die Lücke rasch.

Die Übung soll nicht Archimedes' Originalrechnung imitieren. Sie zeigt die Struktur seines Gedankens: **eine schwer messbare gekrümmte Größe durch zwei leichter berechenbare geradlinige Größen ersetzen, die sich ihr von entgegengesetzten Seiten nähern**.

## Der erhaltene Text ist kürzer und merkwürdiger als die Legende

Die *Kreismessung* ist in der erhaltenen Form ein sehr kurzes Werk mit nur drei Propositionen. Die Mathematical Association of America weist in ihrer Darstellung von John Wallis' Ausgabe aus dem 17. Jahrhundert genau auf diese drei Ergebnisse hin: die Beziehung zwischen Kreisfläche und rechtwinkligem Dreieck, ein Flächenverhältnis und die obere und untere Grenze des Umfang-Durchmesser-Verhältnisses. Die Textüberlieferung macht die Sache jedoch komplizierter.

Forscher haben darauf hingewiesen, dass der erhaltene griechische Text möglicherweise nicht die vollständige ursprüngliche Fassung bewahrt. Spätere Autoren nennen archimedische Sätze zur Kreismessung, die in den drei erhaltenen Propositionen fehlen, und das Werk wanderte über Jahrhunderte durch Abschriften, Kommentare und Übersetzungen. Daher braucht es zwei Arten historischer Vorsicht. Die berühmten Schranken lassen sich sicher der archimedischen Texttradition zuordnen. Sehr viel vorsichtiger sollte man bei einem exakten „Publikationsdatum“, bei der Annahme einer ursprünglichen Reihenfolge oder bei der Behauptung sein, jeder Zwischenrechnungs-Schritt sei genau so erhalten, wie Archimedes ihn zuerst niederschrieb.

**Ca. 250 v. Chr.** ist deshalb am besten als ungefähre historische Markierung zu verstehen und nicht als das Jahr, in dem „Pi entdeckt wurde“.

## Warum diese Rechnung noch immer wichtig ist

Das offensichtliche Erbe ist numerisch: Archimedes fand hervorragende Schranken für π. Das tiefere Erbe ist methodisch. Er verwandelte ein schwer direkt messbares Objekt in ein Problem aus Größen, die berechnet und verglichen werden konnten. Er stellte sicher, dass die unbekannte Antwort zwischen zwei bekannten Antworten lag. Er kontrollierte die Richtung jeder Näherung. Und er blieb am Ende bei genau der Aussage, die seine Rechnung rechtfertigte — nicht bei einer stärkeren.

Dieses Muster reicht weit über Kreisgeometrie hinaus. Numerische Analysis, Intervallverfahren, Fehlerabschätzungen und rigorose Approximation beruhen auf derselben intellektuellen Disziplin: Ein Näherungswert wird sehr viel aussagekräftiger, wenn man sagen kann, **wie groß sein Fehler höchstens sein kann und auf welcher Seite des wahren Wertes er liegt**. Archimedes gab der Welt nicht die letzte Nachkommastelle von π.

Er gab ihr etwas Dauerhafteres: eine Methode, sich einer Zahl zu nähern, ohne eine Näherung als exakten Wert auszugeben.

## Quellen

- [Mathematical Association of America — Archimedes, as Translated by John Wallis](https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis)
- [MacTutor — Archimedes and π](https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/)
- [MacTutor — A history of Pi](https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/)
- [MacTutor — Archimedes biography](https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/)
- [University of Miami — Archimedes and Pi](https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf)
- [MAA Convergence — Gaussian Guesswork](https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf)
- [SCIAMVS — Measurement of the Circle in Arabic](https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf)
