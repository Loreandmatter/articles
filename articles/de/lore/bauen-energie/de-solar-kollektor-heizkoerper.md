---
slug: "de-solar-kollektor-heizkoerper"
conceptId: "solarni-kolektor-rast"
title: "Solarthermie-Kollektoren: Wirkungsgradkurven, Fluiddynamik und Sicherheit"
description: "Wie Flüssigkeits-Solarkollektoren Sonnenstrahlung in Nutzwärme umwandeln. ISO 9806 Wirkungsgradkurven, Flach- vs. Vakuumröhrenkollektoren, Stagnationsdruck und Heizkörper-Umbau."
excerpt: "Der Kollektor ist das Herzstück einer Solarthermieanlage. Erfahren Sie, wie optischer Wirkungsgrad und Verlustbeiwerte die Leistung bestimmen, warum Stagnationsdrücke gefährlich sind und wie man einen Absorber sicher prüft."
coverImage: "/images/de/lore/gradnja-energija/de-solar-kollektor-heizkoerper/cover.webp"
coverImageAlt: "Solarkollektor aus einem alten Plattenheizkörper auf einem Dach"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1908
yearDisplay: "1908 · William J. Baileys Kupferrohr-Kollektor im gedämmten Kasten, ein dokumentierter früher Meilenstein des modernen Flachkollektors"
region: "North America"
country: "United States"
originDisplay: "Vereinigte Staaten · Baileys Kollektor von 1908; frühere Wärmefallen existierten bereits, und vollständige Solarspeicher bilden eine eigene Linie"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
language: "de"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "4lL6K467rgI"
  title: "Solar Thermal Copper-Pipe Water Heater: Full DIY Build"
  description: "Verlinktes Video zu einem flachen Solarthermiekollektor; Kupferrohrmontage, Wasseranschluss, Druckprüfung und Heizleistung wurden nicht unabhängig überprüft. Ein druckloser Test am Boden ist keine sichere Trinkwarmwasseranlage. Stillstandsüberhitzung, Dampf, Verbrühung, Druck, Frost und Dachlasten erfordern fachkundige Planung und geprüfte Komponenten."
  url: "https://www.youtube.com/watch?v=4lL6K467rgI"
readTime: 12
tags: ["Energie", "Solarthermie", "Solarkollektoren", "Gebäudetechnik", "thermische Leistung"]
gallery: []
related: ["solarni-bojler", "solarni-grejac-vazduha", "solarni-panel-diy", "pasivno-solarno-grejanje"]
howToHeading: "Schritt-für-Schritt: Berechnung, Bau und Inbetriebnahme"
sources:
  - title: "U.S. Department of Energy — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "ICC-SRCC — Solar Thermal Standards"
    url: "https://solar-rating.org/standards-specs/standards/"
  - title: "ICC-SRCC — Understanding OG-100 Collector Ratings"
    url: "https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/"
  - title: "ICC-SRCC — Solar Thermal Product and Collector Types"
    url: "https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/"
  - title: "FSEC/UCF — Solar Certification"
    url: "https://energyresearch.ucf.edu/solar-certification/"
  - title: "IEA Solar Heating & Cooling — Solar Heat Worldwide"
    url: "https://www.iea-shc.org/publications-category?CategoryID=101"
  - title: "DOE Building Science Education — Thermosiphon Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
---

<aside class="article-warning" role="note">
**Kritische Sicherheitswarnungen für Überdruck, Heißdampf und Fluidchemie:**
1. **Explosionsartiger Überdruck und Verbrühungsgefahr bei Stagnation:** Fällt an einem sonnigen Sommertag die Umwälzpumpe aus oder kommt es zum Stromausfall, geht der Flüssigkeitskollektor in den Stagnationszustand über. Flachkollektoren erreichen dabei Innentemperaturen von 160 °C bis 200 °C, Vakuumröhren über 250 °C. Im geschlossenen Kreis verdampft das Fluid schlagartig zu Heißdampf unter Drücken von über 10–16 bar. Ohne ein solartaugliches Membran-Ausdehnungsgefäß (ausgelegt auf 100 % des Kollektorflüssigkeitsvolumens) und ein TÜV-geprüftes 6-bar-Sicherheitsventil kommt es zum Bersten der Rohrleitungen. Die Ausblaseleitung des Sicherheitsventils muss in starrem Metallrohr direkt in einen druckfesten Auffangbehälter geführt werden.
2. **Glykolzersetzung und Säurebildung:** Gewöhnliches Kfz-Kühlmittel ist giftig und zersetzt sich bei Solartemperaturen. Es darf ausschließlich ungiftiges Solar-Propylenglykol mit alkalischen Korrosionsinhibitoren und Puffern verwendet werden. Oberhalb von 170 °C zersetzt sich Glykol thermisch zu aggressiver Glykol- und Ameisensäure, die Kupfer- und Stahlrohre angreift. Der pH-Wert der Solarflüssigkeit muss jährlich gemessen werden ($\text{pH} \ge 7{,}5$).
3. **Galvanische Korrosion bei Plattenheizkörpern:** Werden Kupferrohre direkt mit einem gebrauchten Stahl-Plattenheizkörper verschraubt, entsteht ein starkes galvanisches Element. Das edlere Kupfer führt zu rapider Lochfraßkorrosion des dünnen 1,2-mm-Stahlblechs, wodurch der Heizkörper binnen 12 bis 24 Monaten durchrostet. Dielektrische Messing- oder Kunststoff-Trennverschraubungen sind zwingend erforderlich.
</aside>

Ein Solarthermiekollektor verfolgt ein klares physikalisches Ziel: Er soll das einfallende Sonnenlicht absorbieren und einen möglichst großen Teil dieser Strahlungsenergie als Nutzwärme an ein Trägerfluid (Wasser oder Propylenglykol-Gemisch) übertragen. Die Qualität eines Kollektors zeigt sich jedoch nicht daran, wie heiß sich die Scheibe im Stillstand anfühlt, sondern **bei welchem Temperaturniveau und unter welchen thermischen Verlusten er kontinuierlich Kilowattstunden liefert**.

Der Kollektor ist dabei lediglich das Erzeugerelement des Systems. Erst im Zusammenspiel mit Speicher, Solarpumpengruppe, Ausdehnungsgefäß und Verbrühschutz entsteht eine sichere Heizanlage.

## Die Wirkungsgradkurve nach ISO 9806 und SRCC OG-100

Aussagen wie „dieser Kollektor hat 80 % Wirkungsgrad“ sind ohne Angabe des Betriebspunkts technisch wertlos. Steigt die Temperatur des Wärmeträgermediums gegenüber der Außenluft an, wachsen die Konvektions- und Strahlungsverluste über das Deckglas und die Dämmung exponentiell an.

Nach den internationalen Prüfnormen ISO 9806, EN 12975 und ICC-SRCC OG-100 wird der momentane thermische Wirkungsgrad ($\eta$) über ein quadratisches Polynom der reduzierten Temperatur abgebildet:

$$\eta = \eta_0 - a_1 \cdot \frac{T_m - T_a}{G} - a_2 \cdot \frac{(T_m - T_a)^2}{G}$$

Hierbei bedeuten:
- $\eta_0$ — optischer Wirkungsgrad (Konversionswirkungsgrad ohne Wärmeverluste bei $T_m = T_a$), Produkt aus Absorptionsgrad und Transmissionsgrad ($\eta_0 = F' \cdot (\tau \alpha)$),
- $a_1$ — linearer Wärmeverlustbeiwert ($\text{W/(m}^2\cdot\text{K)}$), der Leitungs- und Konvektionsverluste zusammenfasst,
- $a_2$ — temperaturabhängiger quadratischer Verlustbeiwert ($\text{W/(m}^2\cdot\text{K}^2)$) für Strahlungsverluste,
- $T_m = \frac{T_{\text{ein}} + T_{\text{aus}}}{2}$ — mittlere Fluidtemperatur im Kollektor ($^\circ\text{C}$),
- $T_a$ — Umgebungslufttemperatur ($^\circ\text{C}$),
- $G$ — Globalstrahlung auf die Kollektorebene ($\text{W/m}^2$).

### Leistungsvergleich der vier Kollektorfamilien

| Kollektortyp | Optischer Wirkungsgrad ($\eta_0$) | Linearer Verlust ($a_1$) | Quadratischer Verlust ($a_2$) | Optimaler Einsatzbereich ($T_m - T_a$) | Typischer Einsatzzweck |
| --- | --- | --- | --- | --- | --- |
| **Unverglaster Kunststoffabsorber** | $0{,}85\text{--}0{,}90$ | $12{,}0\text{--}18{,}0$ | $0{,}050$ | $0\text{ bis }15\,^\circ\text{C}$ | Freibadbeheizung, Rohwasser-Vorwärmung |
| **Standard-Flachkollektor (Schwarzlack)** | $0{,}75\text{--}0{,}78$ | $4{,}5\text{--}6{,}0$ | $0{,}020$ | $20\text{ bis }45\,^\circ\text{C}$ | Trinkwassererwärmung im Sommer/Übergangszeit |
| **Selektiver Flachkollektor (TiNOX)** | $0{,}78\text{--}0{,}83$ | $3{,}2\text{--}4{,}0$ | $0{,}012$ | $30\text{ bis }65\,^\circ\text{C}$ | Ganzjährige Trinkwassererwärmung und Heizungsunterstützung |
| **Vakuumröhrenkollektor (Heat Pipe)** | $0{,}68\text{--}0{,}74$ | $1{,}2\text{--}1{,}8$ | $0{,}006$ | $50\text{ bis }110\,^\circ\text{C}$ | Kalte Winterklimate, Heizungsunterstützung, Prozesswärme |

Die Tabelle verdeutlicht: Unverglaste Schwimmbad-Absorber besitzen die höchste optische Anfangseffizienz ($\eta_0 \approx 88\%$), da kein Glas Reflexionsverluste erzeugt. Sobald das Wasser jedoch wärmer als die Luft wird, bricht der Wirkungsgrad durch fehlende Isolierung steil ein. Vakuumröhren weisen durch die Glaszylinder eine geringere optische Ausbeute auf, besitzen dank des Vakuums jedoch minimale Wärmeverluste ($a_1 \le 1{,}8$), was sie bei Minusgraden überlegen macht.

## Absorberphysik: Selektivbeschichtung versus Schwarzlack

Die Leistungsfähigkeit des Absorbers wird von zwei Strahlungseigenschaften dominiert:
1. **Solarer Absorptionsgrad ($\alpha$):** Fähigkeit, kurzwellige Solarstrahlung (0,3 bis 2,5 µm) aufzunehmen.
2. **Thermischer Emissionsgrad ($\epsilon$):** Neigung der heißen Oberfläche, langwellige Infrarotstrahlung (2,5 bis 25 µm) wieder an das Deckglas abzustrahlen.

- **Klassischer matter Schwarzlack:** Bietet eine gute Absorption ($\alpha \approx 0{,}90\text{--}0{,}93$), besitzt jedoch einen ebenso hohen Emissionsgrad ($\epsilon \approx 0{,}85\text{--}0{,}90$). Wird das Blech heiß, strahlt es enorme Wärmemengen an das Deckglas zurück, das die Energie an den Wind verliert.
- **Spektralselektive Schichten (z. B. TiNOX oder Schwarzer Chrom):** Im Vakuum aufgedampfte Cermet-Schichten erreichen $\alpha \ge 0{,}95$ bei einem Emissionsgrad von lediglich $\epsilon \le 0{,}05$. Sie wirken als thermische Einwegfalle: Licht wird absorbiert, Wärmestrahlung kann das Metall jedoch physikalisch kaum verlassen.

## Analyse des Umbaus alter Plattenheizkörper

In Selbstbaukreisen erfreut sich die Zweckentfremdung alter Flachheizkörper großer Beliebtheit:

### Technische Vorteile
- **Sehr große benetzte Fläche:** Das Wasser durchströmt integrierte Kanäle über die volle Fläche, was für exzellenten Wärmeübergang sorgt.
- **Hohe Druckfestigkeit:** Heizkörper sind werksseitig auf Prüfdrücke von 6 bis 10 bar ausgelegt.

### Konstruktive Mängel und Risiken
- **Sehr hoher Wasserinhalt (hohe thermische Trägheit):** Ein Standard-Heizkörper ($1000 \times 600\text{ mm}$, Typ 11) fasst 4 bis 7 Liter Wasser. Ein professioneller Kupfer-Harfenkollektor gleicher Fläche fasst unter 1,2 Liter. Durch das hohe Wassergewicht benötigt der Heizkörper an wechselhaften Tagen sehr lange zur Aufheizung und verliert viel Wärme, bevor Nutzwärme im Speicher ankommt.
- **Sauerstoffkorrosion im offenen System:** Heizkörper sind für geschlossene, sauerstofffreie Zentralheizungen gebaut. Wird frisches, sauerstoffreiches Leitungswasser durchgeleitet, rostet das 1,2 mm dünne Stahlblech binnen weniger Monate durch. **Ein Heizkörper darf ausschließlich in einem geschlossenen Primärkreis mit Solarfluid und Wärmetauscher betrieben werden.**
- **Statische Dachlast:** Ein gefüllter Stahlheizkörper wiegt 30 bis 45 kg pro Quadratmeter (ohne Gehäuse und Glas), was die Dachstatik erheblich beansprucht.

## Hydraulik: Verschaltung nach dem Tichelmann-Prinzip

Werden mehrere Kollektoren parallel verschaltet, wählt das Wasser den Weg des geringsten Widerstands. Der erste Kollektor wird überströmt, während der letzte verhungert und in Stagnation kocht.

Kollektorfelder müssen nach dem **Tichelmann-Prinzip (umgekehrter Rücklauf)** verrohrt werden:
- Die Summe aus Vorlauf- und Rücklauflänge ist für jeden Kollektor im Feld exakt gleich lang.
- Die Druckverluste gleichen sich hydraulisch von selbst aus, wodurch alle Kollektoren ohne Drosselventile gleichmäßig durchströmt werden.

Der spezifische Auslegungsvolumenstrom liegt bei **$30\text{ bis }50\text{ l/(h}\cdot\text{m}^2)$** für Standardanlagen (*High-Flow*) bzw. bei **$12\text{ bis }20\text{ l/(h}\cdot\text{m}^2)$** für Schichtspeicher-Ladung (*Low-Flow*).

## Schritt-für-Schritt: Berechnung, Bau und Inbetriebnahme

1. **Wärmebedarf ermitteln:** Für die Trinkwassererwärmung rechnet man als Auslegungsgröße mit $1{,}0\text{ bis }1{,}5\text{ m}^2$ Kollektorfläche pro im Haushalt lebender Person.
2. **Kollektorkasten anfertigen:** Rahmen aus stranggepressten Aluminiumprofilen oder verzinktem Stahlblech mit 80–100 mm Bautiefe und Alublech-Rückwand herstellen.
3. **Hochtemperatur-Dämmung einbauen:** Boden mit 40–50 mm bindemittelfreier, alukaschierter Steinwolle ($\ge 60\text{ kg/m}^3$) und Flanken mit 20 mm auskleiden (temperaturbeständig bis 250 °C).
4. **Absorberharfe montieren:** Kupferrohrharfe löten (8–10 mm Steigrohre im Abstand von 100 mm, hartverlötet in 22 mm Sammelrohre). Vollflächig mit Kupfer- oder Aluminium-Absorberblechen thermisch verbinden.
5. **Absorber beschichten:** Dünne Schicht mattschwarzen Ofenlack (hitzefest bis 600 °C) aufbringen und vor Scheibenmontage in der Sonne vollständig aushärten lassen.
6. **Solarglas montieren:** 3,2 oder 4 mm thermisch vorgespanntes Solarsicherheitsglas (Eisenarm, Transmission $\ge 91\%$) spannungsfrei in UV-beständige EPDM-Profile mit 4 mm Randluft einbetten.
7. **Kalt-Druckprüfung durchführen:** Rohrregister vor Verglasung mit Wasser auf das 1,5-Fache des Betriebsdrucks (mindestens 6 bar über 60 Minuten) abdrücken und alle Lötstellen prüfen.
8. **Kondensatöffnungen bohren:** An den tiefsten Gehäusepunkten mindestens zwei 5-mm-Öffnungen mit Edelstahl-Drahtgewebe gegen Insektenbefall anbringen.
9. **Sicherheitsgruppe und Ausdehnungsgefäß installieren:** Solar-Membranausdehnungsgefäß mit Vordruck ($P_0 = P_{\text{statisch}} + 0{,}3\text{ bar}$) und TÜV-geprüftes 6-bar-Sicherheitsventil einbinden. Entlüfter nach dem Befüllen absperren!
10. **Funktionsprüfung am Boden:** Kollektor vor der Dachmontage in einem offenen Kreis mit 12V-Pumpe auf dem Boden testen. Volumenstrom, Aufheizverhalten und Dichtigkeit unter Volllast dokumentieren.

## Störungsdiagnose und Problemlösung

| Symptom | Ursache | Technische Lösung |
| --- | --- | --- |
| **Sicherheitsventil bläst an sonnigen Mittagen Solarfluid ab** | Ausdehnungsgefäß zu klein, defekt oder Vordruck entwichen. | Gefäß prüfen und auf $P_0 = P_{\text{statisch}} + 0{,}3\text{ bar}$ nachfüllen; ggf. auf 100 % Kollektorinhalt vergrößern. |
| **Kollektor glühend heiß, aber Speicher bleibt kalt** | Luftpolster blockiert Kreislauf, oder Pumpe kavitiert in Dampfblase. | Anlage mit Spül- und Befüllstation blasenfrei spülen; Systemdruck auf 2,0–2,5 bar einstellen. |
| **Solarflüssigkeit verfärbt sich braunschwarz und riecht sauer** | Propylenglykol ist infolge wiederholter Stagnation thermisch gecrackt. | Gesamtanlage spülen und mit frischem, inhibiertem Solar-Propylenglykol neu befüllen. |
| **Lochfraß und Undichtigkeiten am gebrauchten Heizkörper** | Sauerstoffkorrosion durch Frischwasser oder galvanische Korrosion an Kupferfittings. | Heizkörper tauschen; zwingend dielektrische Messingtrennverschraubungen einbauen und nur geschlossenen Kreis betreiben. |
| **Scheibeninnenseite ist dauerhaft mit Kondenswasser beschlagen** | Verstopfte Gehäusebelüftung oder undichte Scheibendichtungen. | Kondensatablauföffnungen reinigen und EPDM-Gummidichtungen erneuern. |

## Historischer Kontext: William J. Baileys Kollektor von 1908

Die Nutzung der Sonnenwärme reicht bis zu den Experimenten von Horace-Bénédict de Saussure (**1767**) und dem ersten kommerziellen Solarspeicher von Clarence Kemp (*Climax*, **1891**) zurück. Kemps System litt jedoch unter einem gravierenden Konstruktionsfehler: Die schweren Wassertanks lagen direkt hinter Glas auf dem Dach und kühlten in kalten Nächten sofort wieder aus.

Der entscheidende Durchbruch gelang **1908 in Monrovia (Kalifornien)** dem Ingenieur **William J. Bailey**:
1. **Flacher, wasserarmer Solarkollektor:** Bailey trennte die Wärmegewinnung vom Speicher. Er baute flache, gedämmte Holzkästen mit Glasscheibe, in denen Kupferrohre auf eine Kupferplatte gelötet waren. Dieser leichte Kollektor enthielt nur minimale Wassermengen und heizte sich unmittelbar nach Sonnenaufgang auf.
2. **Separierter, wärmegedämmter Warmwasserspeicher:** Den Speicher installierte Bailey geschützt und dick gedämmt im Dachboden oberhalb des Kollektors. Das erwärmte Wasser stieg durch Thermosiphonwirkung in den Speicher auf und blieb dort bis zum nächsten Morgen heiß.

Unter dem Markennamen *Day and Night Solar Water Heater* begründete Baileys Erfindung von 1908 das Konstruktionsprinzip des modernen Flachkollektors mit Kupferharfe, das die weltweite Solarthermieindustrie bis heute maßgeblich prägt.

## Quellen

- [U.S. Department of Energy — The History of Solar](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [ICC-SRCC — Solar Thermal Standards (ICC 901/SRCC 100)](https://solar-rating.org/standards-specs/standards/)
- [ICC-SRCC — Understanding OG-100 Collector Ratings](https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/)
- [ICC-SRCC — Solar Thermal Product and Collector Types](https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/)
- [FSEC/UCF — Solar Certification](https://energyresearch.ucf.edu/solar-certification/)
- [IEA Solar Heating & Cooling — Solar Heat Worldwide](https://www.iea-shc.org/publications-category?CategoryID=101)
- [DOE Building Science Education — Thermosiphon Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
