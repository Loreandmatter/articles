---
title: "Solarherde: Bauarten, Ausrichtung und praktische Thermodynamik"
slug: "de-solarherd"
conceptId: "solarni-sporet-za-kuvanje"
howToHeading: "Schritt-für-Schritt-Protokoll: Kochen mit dem Solarherd"
description: "Solarherde wandeln direktes Sonnenlicht in Kochwärme um. Kasten-, Paneel- und Parabolkocher im Vergleich: Wärmebilanzen, ASAE S580.1 Kochleistung und Lebensmittelsicherheit."
excerpt: "Ein Solarherd ist ein offenes thermodynamisches System und keine Stoppuhr in der Sonne. Verstehen Sie optische Konzentrationsfaktoren, Gefahrenzonen bei Lebensmitteln und Wärmeverluste."
legacyCategory: "dom-svakodnevica"
era: "lore"
topic: "gradnja-energija"
subcategory: ""
year: 1767
yearDisplay: "1767 · dokumentierter Schweizer Kontext des Solarkochens"
region: "Europe"
country: "Switzerland"
originDisplay: "Schweiz · dokumentierter Kontext des Solarkochens"
originBasis: "documented-context"
originCountries: ["Switzerland"]
originCanonical: true
tags: ["Zuhause", "Alltag", "traditionelle Methoden", "Solarkochen", "Energie", "Sicherheit", "Nachhaltigkeit"]
coverImage: "/images/de/lore/gradnja-energija/de-solarherd/cover.webp"
coverImageAlt: "Solarherd zum Kochen"
gallery: []
video:
  youtubeId: "A18Dab6B1uY"
  title: "Solarherd zum Kochen — Video-Demonstration"
  description: "Das verlinkte Video veranschaulicht das Solarkochen, belegt jedoch weder Kerntemperaturen noch mikrobiologische Sicherheit. Leistung variiert je nach Sonnenstrahlung; verderbliche Lebensmittel erfordern Temperaturmessung und Lebensmittelsicherheitsrichtlinien."
  url: "https://www.youtube.com/watch?v=A18Dab6B1uY"
related: ["sunceva-pec", "solarni-kolektor-rast"]
sources:
  - title: "U.S. Department of Energy / EERE — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "University of Central Florida, Florida Solar Energy Center — Solar Cookers"
    url: "https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/"
  - title: "Solar Cookers International — Solar Cookers: How to Make, Use and Enjoy"
    url: "https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf"
  - title: "Evaluation of performance of household solar cookers — peer-reviewed comparative study"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/"
  - title: "USDA FSIS — Safe Minimum Internal Temperature Chart"
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart"
  - title: "CDC — Drinking Water Advisories: Boiling Water"
    url: "https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"
  - title: "FDA — Food Code (time-temperature safety and preformed toxins)"
    url: "https://www.fda.gov/media/110822/download"
language: "de"
dateCreated: "2026-06-23T23:21:51.800Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
---

<aside class="article-warning" role="note">
**Kritische Sicherheitswarnungen: Verbrennungen, Netzhautschäden und Lebensmittelhygiene:**
1. **Augengefahr durch Parabolkocher:** Konzentrierte Sonnenstrahlung und spiegelnde Reflexe können die Augen schwer schädigen. Niemals direkt in den Brennpunkt, auf die Sonne oder in helle Reflexionen blicken. UV400-Sonnenbrillen schützen vor UV-Strahlung, sind aber kein Nachweis ausreichenden Schutzes gegen konzentriertes sichtbares Licht und andere Strahlungsanteile. Den Reflektor beim Aufbauen oder Weggehen abdecken bzw. von der Sonne wegdrehen; andere Personen fernhalten.
2. **Gefahr von Spontanentzündung (Brandgefahr):** Der Brennpunkt eines Parabolspiegels erreicht Temperaturen von 300 °C bis über 400 °C. Trockenes Gras, Papier, Kleidung oder Holzstücke entzünden sich im Fokus innerhalb weniger Sekunden. Lassen Sie einen zur Sonne ausgerichteten Parabolkocher niemals unbeaufsichtigt. Drehen Sie den Spiegel beim Verlassen des Standorts sofort aus der Sonne oder decken Sie ihn ab.
3. **Lebensmittelsicherheit bei langsamer Erwärmung:** Verderbliche Speisen nicht über längere Zeit im Bereich von etwa 4–60 °C warmhalten. Krankheitserreger haben unterschiedliche Risiken: Vorgebildete Enterotoxine von *Staphylococcus aureus* können hitzebeständig sein, während Sporen von *Clostridium perfringens* das Erhitzen überstehen können. Späteres Aufkochen macht unsicher gelagerte Lebensmittel nicht zuverlässig wieder sicher. Mit einem Lebensmittelthermometer die passenden Kerntemperaturen kontrollieren (USDA FSIS: Geflügel 74 °C, Hackfleisch 71 °C, ganze Fleischstücke 63 °C mit 3 Minuten Ruhezeit). Bei unzureichender Sonneneinstrahlung sicher auf einem normalen Herd fertig garen, sofern die vorherige Zeit-Temperatur-Führung unbedenklich war.
</aside>

Ein Solarherd funktioniert nicht nach dem Prinzip einer Küchenuhr („zwei Stunden in die Sonne stellen“). Er ist ein offenes oder teilisoliertes **thermodynamisches System**, bei dem kontinuierlich ein Gleichgewicht zwischen solarer Wärmezufuhr und Verlusten an die Umwelt ausgehandelt wird.

Die fundamentale Wärmebilanzgleichung lautet:

$$\dot{Q}_{\text{Nutz}} = \dot{Q}_{\text{Absorbiert}} - \dot{Q}_{\text{Verlust}} = (I \cdot A_{\text{Öffnung}} \cdot \eta_0) - [U_L \cdot A_{\text{Kollektor}} \cdot (T_{\text{Topf}} - T_{\text{Umgebung}})]$$

wobei:
- $I$ die direkte solare Bestrahlungsstärke ($\text{W/m}^2$) ist,
- $A_{\text{Öffnung}}$ die wirksame Lichteintrittsfläche ($\text{m}^2$) beschreibt,
- $\eta_0$ der optische Wirkungsgrad ist (Glasdurchlässigkeit $\times$ Topfabsorption $\times$ Reflektorgrad),
- $U_L$ der Gesamtwärmeverlustkoeffizient durch Leitung, Strahlung und Windkonvektion ($\text{W/(m}^2\cdot\text{K)}$) ist,
- $T_{\text{Topf}} - T_{\text{Umgebung}}$ die Temperaturdifferenz zwischen Kochgefäß und Außenluft darstellt.

Erst wenn $\dot{Q}_{\text{Nutz}} > 0$ die Topfmasse nachhaltig über kocheffektive Temperaturschwellen hebt, beginnt der eigentliche Garprozess.

## Drei Grundbauarten: Kasten-, Paneel- und Parabolkocher

Obwohl alle Typen solare Strahlung nutzen, unterscheiden sich optisches Konzentrationsverhältnis ($C$), Arbeitstemperaturen und Handhabung grundlegend.

Das optische Konzentrationsverhältnis ist definiert als das Verhältnis von Aperturfläche zu Absorberfläche:

$$C = \frac{A_{\text{Öffnung}}}{A_{\text{Absorber}}}$$

```
     KASTENKOCHER                      PANEELKOCHER                   PARABOLKOCHER
 (Box Cooker, C ≈ 1–2)             (Panel Cooker, C ≈ 1–3)         (Parabol, C ≈ 20–100+)
    \    Verglasung   /               \   Ebene   /                       \            /
     \_______________/                 \ Reflektoren /                     \          /
     |     Topf      |                  \   Topf   /                        \   *    /  Brennpunkt
     +---------------+                   \________/                          \______/  T > 250 °C
  Isolierter Ofen (120–165 °C)       Topf im Beutel (90–120 °C)       Anbraten & Kochen
```

| Parameter | Kastenherd (Solarofen) | Paneelkocher | Parabolspiegelkocher |
| --- | --- | --- | --- |
| **Konzentrationsfaktor ($C$)** | 1 bis 2 | 1 bis 3 | 20 bis über 100 |
| **Betriebstemperaturen** | 110 °C bis 165 °C | 85 °C bis 125 °C | 180 °C bis 350 °C |
| **Primärer Wärmemechanismus** | Glashauseffekt + Wärmedämmung | Reflektiertes Licht + Hitzeschutzhülle | Optischer Punktbrennpunkt |
| **Gardynamik** | Schonend (Schmoren, Backen, Dünsten) | Langsam (Köcheln von Getreide, Pasterisieren) | Intensiv (Braten, scharfes Anbraten, Sieden) |
| **Nachführintervall** | Alle 60 bis 90 Minuten | Alle 30 bis 60 Minuten | Alle 10 bis 15 Minuten (kritisch) |
| **Windanfälligkeit** | Gering (stark gedämmte Gehäusewände) | Hoch (Wind kühlt Folienhülle rasch aus) | Mäßig (Wind kühlt freistehenden Topf im Fokus) |
| **Kulinarisches Spektrum** | Brot, Schmorbraten, Hülsenfrüchte | Reis, Linsen, Wasserpasteurisierung | Pfannengerichte, Frittieren, Schnellkochen |

### 1. Kastenkocher (Solaröfen)
Kastenkocher bestehen aus einem isolierten Gehäuse mit einfacher oder doppelter Glasabdeckung und verstellbaren Reflektordeckeln. Kurzwellige Sonnenstrahlung ($\lambda = 0{,}3\text{--}2{,}5\ \mu\text{m}$) dringt durch das Glas ein und trifft auf die mattschwarzen Töpfe und Bodenbleche. Diese strahlen Wärme als langwellige Infrarotstrahlung ($\lambda = 8\text{--}15\ \mu\text{m}$) ab. Da Fensterglas für diesen Spektralbereich nahezu undurchlässig ist ($> 95\%$ Absorption und Reflexion), entsteht eine Wärmefalle. Dämmstoffe aus Steinwolle oder Kork minimieren Wärmeleitungsverluste.

### 2. Paneelkocher
Paneelkocher nutzen ebene, reflektierende Flächen (meist faltbare Pappe mit hochglänzender Aluminiumkaschierung), die zusätzliches Licht auf einen zentralen dunklen Topf lenken. Da dem Paneelkocher gedämmte Wände fehlen, würde der Umgebungswind die Wärme sofort abführen. Der Topf wird daher in einen hitzebeständigen Polyester-Bratschlauch (PET) oder unter eine Glashaube gestellt, um eine thermische Mikro-Hülle zu schaffen.

### 3. Parabolkocher
Parabolkocher verwenden eine exakt rotationssymmetrisch gekrümmte Spiegelfläche ($y = x^2 / 4f$), die alle parallelen Lichtstrahlen in einem winzigen Brennpunkt bündelt. Mit Konzentrationsfaktoren weit über 20 bis 100 kocht ein Liter Wasser in 10 bis 15 Minuten, und Speiseöl erreicht Brat- und Frittiertemperaturen ($> 180\,^\circ\text{C}$). Da die Erde rotiert und die Sonne alle 4 Minuten um ein Grad wandert, wandert der Brennpunkt alle 10 bis 15 Minuten vom Topfboden ab und erfordert ständige manuelle Nachjustierung.

Für einen vertieften Blick auf einen **isolierten Kasten-Solarofen** lesen Sie [den eigenen Leitfaden zum Solarkocher](/de/lore/bauen-energie/de-solarkocher/). Hier werden Kasten-, Paneel- und Parabolsysteme hinsichtlich Wärmeübertragung und sicherem Betrieb verglichen.

## Messung der solaren Kochleistung (Norm ASAE S580.1)

Um Solarherde wissenschaftlich zu charakterisieren, definieren internationale Standards (ASAE S580.1 und ISO 19867-1) die standardisierte Kochleistung ($P_s$) über die Erwärmung einer definierten Wassermasse:

$$P = \frac{M_{\text{Wasser}} \cdot C_p \cdot (T_2 - T_1)}{\Delta t}$$

wobei:
- $M_{\text{Wasser}}$ die Masse des Testwassers ($\text{kg}$) ist,
- $C_p$ die spezifische Wärmekapazität von Wasser ($4186\text{ J/(kg}\cdot\text{K)}$) ist,
- $T_2 - T_1$ der Temperaturanstieg im Zeitintervall $\Delta t$ ($\text{s}$) ist.

Um Messwerte unabhängig von wechselnden Sonnenbedingungen vergleichbar zu machen, wird die ermittelte Leistung auf eine standardisierte Referenzeinstrahlung von $I_{\text{ref}} = 700\text{ W/m}^2$ normiert:

$$P_s = P \cdot \left(\frac{700\text{ W/m}^2}{I_{\text{gemessen}}}\right)$$

Ein hochwertiger Kastenofen erreicht 150 bis 250 W normierte Kochleistung, während ein 1,4-Meter-Parabolspiegel 600 bis über 1000 W direkte Kochleistung bereitstellt.

## Kochgeschirr-Physik und thermische Trägheit

Das Kochgefäß entscheidet über den thermischen Wirkungsgrad:
- **Oberflächenabsorption:** Das Geschirr muss außen zwingend mattschwarz sein ($\alpha \ge 0{,}92$). Glänzender Edelstahl oder blankes Aluminium reflektieren 70 % bis 85 % des Lichts. Verwenden Sie schwarzes Emaillegeschirr (Graniteware) oder mattschwarzen Guss.
- **Dampf- und Wärmeverluste:** Verdampfendes Wasser entzieht dem Topf $2260\text{ kJ/kg}$ an latenter Verdampfungswärme. Entweicht Dampf ungehindert, kühlt der Topf drastisch aus. Schwere, plan aufliegende Deckel sind unverzichtbar, damit kondensierender Dampf die Wärme ins Gargut zurückführt.
- **Topfmasse:** Massives Gusseisen benötigt erhebliche sensible Wärme, bevor es heiß wird. Bei begrenztem solarem Strahlungsfluss erwärmt sich dünnwandiger, schwarz emaillierter Stahl wesentlich schneller.

## Schritt-für-Schritt-Protokoll: Kochen mit dem Solarherd

1. **Strahlungsprüfung:** Kochen erfordert wolkenlosen Himmel mit scharfen Schlagschatten. Bei dünnen Schleierwolken sinkt die Direktstrahlung unter $400\text{ W/m}^2$, was kaum ausreicht, um Strahlungsverluste zu überwinden.
2. **Standortwahl und Windschutz:** Wählen Sie einen festen, ebenen Stellplatz im Windschatten. Achten Sie auf Schattenbildung durch Bäume und Dachkanten in den folgenden 3 bis 4 Stunden.
3. **Optische Ausrichtung:** Richten Sie das Gerät exakt auf die Sonne aus. Beim Kastenkocher muss der Seitenschatten verschwinden; beim Parabolkocher wird die Schattennadel mittig zentriert.
4. **Zutatenvorbereitung:** Schneiden Sie Zutaten in kleine, gleichmäßige Würfel (2–3 cm) für rasche Wärmeleitung ins Innere. Reduzieren Sie Flüssigkeitsmengen: Im geschlossenen Solarherd verdampft kaum Wasser.
5. **Topfbefüllung:** Geben Sie Speisen in den mattschwarzen Topf und schließen Sie den Deckel fest. Beim Paneelkocher schlüpfen Topf und Untersetzer in einen transparenten PET-Bratschlauch, der mit Luftpolster verschlossen wird.
6. **Zügiges Bestücken:** Öffnen Sie die Glasabdeckung des Solarofens nur kurz, setzen Sie den Topf auf das Gitter und schließen Sie die Klappe innerhalb von maximal 15 Sekunden. Längeres Öffnen vernichtet 20 °C bis 30 °C Ofentemperatur.
7. **Nachführungsrhythmus:**
   - Kastenofen: Azimut etwa alle 60 Minuten um ca. 15° nachführen.
   - Paneelkocher: Alle 45 Minuten ausrichten.
   - Parabolspiegel: Alle 10 bis 15 Minuten Azimut und Elevation nachjustieren.
8. **Kerntemperaturprüfung:** Prüfen Sie den Garzustand mit einem digitalen Einstichthermometer im Kern des dicksten Fleischstücks ($> 74\,^\circ\text{C}$ bei Geflügel, $> 71\,^\circ\text{C}$ bei Hackfleisch).
9. **Sicheres Entnehmen:** Drehen Sie Parabolspiegel vor dem Berühren des Kochers komplett aus der Sonne. Verwenden Sie dicke Ofenhandschuhe, da Töpfe und Glasränder über 120 °C bis 150 °C heiß sind.
10. **Trinkwasser sicher behandeln (optional):** Ein pauschales Verfahren mit 65 °C für fünf Minuten ist keine allgemeingültige Freigabe für unbekanntes Rohwasser. Wenn Trinkwasser mikrobiologisch unsicher ist, empfiehlt die CDC für klares Wasser sprudelndes Kochen für eine Minute (oberhalb von etwa 2.000 m Höhe drei Minuten). Erreicht der Solarkocher kein verlässlich messbares sprudelndes Kochen, zertifizieren Sie das Wasser nicht allein anhand einer geschätzten Temperatur; verwenden Sie eine validierte Alternative.

## Drei Testrezepte zur Leistungsüberprüfung

1. **Naturreis (Kastenofen):**
   - **Zutaten:** 200 g Naturreis, 350 ml Wasser, 1 TL Salz, 1 TL Öl.
   - **Verlauf:** Naturreis benötigt anhaltende Temperaturen über 85 °C zur Stärkeverkleisterung. Im isolierten Kastenofen quillt der Reis in 2,5 bis 3 Stunden perfekt auf, ohne am Topfboden anzubrennen.
2. **Roter Linseneintopf mit Wurzelgemüse (Paneelkocher):**
   - **Zutaten:** 150 g rote Linsen, 1 Karotte, 1 Zwiebel, 400 ml Gemüsebrühe.
   - **Verlauf:** Im PET-Schlauch erreicht der Topf im Paneelkocher 90 °C bis 95 °C. Nach 2 Stunden voller Sonne sind Linsen und Gemüse butterweich.
3. **Kurzgebratenes Gemüse mit Pilzen (Parabolspiegel):**
   - **Zutaten:** 300 g Pilze und Zucchini, 2 EL Pflanzenöl, Kräuter.
   - **Verlauf:** Die Bratpfanne kann im Brennpunkt sehr heiß werden; tatsächliche Aufheizzeiten hängen von Gerät, Sonne und Wind ab. Speisen nur unter ständiger Aufsicht braten. Nicht in Brennpunkt oder Reflexionen blicken und nicht auf UV400-Sonnenbrillen als ausreichenden Schutz vertrauen.

## Fehlerdiagnose und Betriebsstörungen

| Problem | Ursache | Abhilfe |
| --- | --- | --- |
| **Speise bleibt nach 2 Stunden lauwarm ($< 50\,^\circ\text{C}$)** | Windkühlung, Schleierbewölkung oder glänzender Topf reflektiert Sonnenlicht. | Mattschwarz emailliertes Kochgeschirr nutzen; Windschutz aufstellen; Topf in PET-Hitzeschlauch einbetten. |
| **Heizleistung bricht nach der ersten Stunde drastisch ein** | Die Sonne ist aus dem Einfallswinkel gewandert; Reflexionsverluste an Glas/Spiegel steigen stark an. | Herd dem Sonnenstand nachführen; Neigungswinkel und Ost-West-Achse rechtzeitig anpassen. |
| **Kastenscheibe beschlägt von innen mit Wassertropfen** | Undichter Topfdeckel; entweichender Wasserdampf kondensiert am kühleren Glas und schirmt Licht ab. | Topf mit schwerem, planem Deckel verwenden; Glasinnenfläche trockenwischen; Randdichtung prüfen. |
| **Parabolspiegel verbrennt Speise punktuell, Rest bleibt roh** | Topf sitzt exakt im scharfen Brennpunkt; Pfannenboden leitet Wärme zu träge weiter. | Brennpunkt leicht defokussieren (Topfhöhe um 1–2 cm verändern); Guss- oder dicken Sandwichboden nutzen; ständig rühren. |
| **Brot oder Kuchen im Solarofen bleibt innen feucht und teigig** | Zu große Teigmasse für das Ofenvolumen; Kerntemperatur hat 100 °C nicht überschritten. | Kleinere Laibe backen ($\le 400\text{ g}$); leeren Ofen vor dem Einschieben auf mindestens 130 °C vorheizen. |

## Historische Entwicklung: Von de Saussures Kasten zu modernen Systemen

Die systematische Erforschung der solaren Wärmekonzentration begann **1767 in Genf in der Schweiz**.

Der Schweizer Naturforscher **Horace-Bénédict de Saussure** konstruierte den ersten dokumentierten Sonnenwärmekasten (*hot box*) — ein System ineinandergeschachtelter, mit gepresstem Naturkork isolierter Kiefernholzkästen, die mit dreifachen Glasscheiben abgedeckt waren. De Saussure erreichte im Inneren eine Temperatur von **110 °C** und bewies, dass die reine Strahlungskraft der Sonne Wasser zum Sieden bringen und Nahrung garen kann.

Ein Jahrhundert später, zwischen **1869 und 1875**, entwickelte der französische Ingenieur **Augustin Mouchot** in Frankreich und Algerien die ersten industriellen Parabolspiegel. Gefördert von Kaiser Napoleon III. demonstrierte Mouchot das Backen von Brot, das Braten von Fleisch und den Antrieb kleiner Dampfmaschinen mittels solarer Bündelung.

Im 20. Jahrhundert verfeinerten Nichtregierungsorganisationen wie *Solar Cookers International* faltbare Paneel- und Kastenmodelle zu lebenswichtigen Technologien für holzarme und von Desertifikation bedrohte Regionen der Welt — ein direkter technischer Nachfahre der Genfer Versuche von 1767.

## Quellen

- [U.S. Department of Energy / EERE — *The History of Solar*](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [University of Central Florida, Florida Solar Energy Center — *Solar Cookers*](https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/)
- [Solar Cookers International — *Solar Cookers: How to Make, Use and Enjoy*](https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf)
- [*Evaluation of performance of household solar cookers* — peer-reviewed comparative study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/)
- [USDA FSIS — Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart)
- [CDC — Drinking Water Advisories: Boiling Water](https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html)
- [FDA — Food Code (time-temperature control and preformed toxins)](https://www.fda.gov/media/110822/download)
