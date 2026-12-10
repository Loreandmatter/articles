---
title: "DIY-Solarpanel: Solarzellenphysik, Löten und elektrische Sicherheit"
slug: "de-solarpanel-diy"
conceptId: "solarni-panel-diy"
description: "Wie man ein kleines kristallines Silizium-PV-Modul aus Einzelzellen zusammenbaut. Ersatzschaltbild, Tabbing-Löten, Hot-Spot-Vermeidung, Einkapselung und I-U-Messung."
excerpt: "Eine rohe Solarzelle ist ein zerbrechlicher Halbleiter-Wafer. Entdecken Sie die Physik von Strängen, Lötmetallurgie, Bypass-Diodenschutz und die Grenzen zwischen DIY-Prototyp und zertifiziertem Dachmodul."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1954
yearDisplay: "1954 — Bell Laboratories demonstriert in den Vereinigten Staaten die erste praktische Silizium-Solarzelle; ein zentraler Meilenstein der kristallinen PV-Modullinie, nicht der Beginn jedes Photovoltaikgeräts"
region: "North America"
country: "United States"
originDisplay: "Vereinigte Staaten — die Bell-Labs-Demonstration einer praktischen Siliziumzelle von 1954 dient hier als historischer Marker; photovoltaischer Effekt und frühere PV-Geräte haben eine breitere internationale Geschichte"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["Bauen", "Energie", "Solar-PV", "Photovoltaikmodul", "DIY Solar"]
coverImage: "/images/de/lab/gradnja-energija/de-solarpanel-diy/cover.webp"
coverImageAlt: "Illustration eines Solarpanels"
gallery: []
sources:
  - title: "U.S. Department of Energy — Solar Photovoltaic Manufacturing Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics"
  - title: "U.S. Department of Energy — Solar Photovoltaic Cell Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics"
  - title: "IEC 61215-1:2021 — Terrestrial PV Module Design Qualification and Type Approval"
    url: "https://webstore.iec.ch/en/publication/61345"
  - title: "IEC 61730-1:2023 — Photovoltaic Module Safety Qualification"
    url: "https://webstore.iec.ch/en/publication/59803"
  - title: "NREL — Aging Gracefully: Extending the Lifetime of Solar Modules"
    url: "https://www.nlr.gov/news/detail/features/2022/aging-gracefully-how-nrel-is-extending-the-lifetime-of-solar-modules"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "APS — April 25, 1954: Bell Labs Demonstrates the First Practical Silicon Solar Cell"
    url: "https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell"
  - title: "IEA PVPS — Review of Failures of Photovoltaic Modules (2014)"
    url: "https://iea-pvps.org/wp-content/uploads/2020/01/IEA-PVPS_T13-01_2014_Review_of_Failures_of_Photovoltaic_Modules_Final.pdf"
language: "de"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "5Zy3ELxwdtE"
  title: "DIY Monocrystalline Solar Panel: Tabbing and Assembly"
  description: "Verlinktes Video zum Zusammenbau von Solarzellen zu einem kleinen PV-Modul; Originalaufnahmen, Autor und Schritte wurden nicht unabhängig geprüft. Löten, elektrische Fehler, Witterung und Brandgefahr erfordern Sicherheitsmaßnahmen. Das Video bestätigt keine Zertifizierung für Dachanlagen."
  url: "https://www.youtube.com/watch?v=5Zy3ELxwdtE"
readTime: 12
related: ["3d-stampani-solarni-tracker", "tesla-powerwall"]
---

<aside class="article-warning" role="note">
**Kritische Sicherheitswarnungen für Gleichstromlichtbögen (DC), Brand und Zersetzung:**
1. **Lebensgefahr durch stehende Gleichstrom-Lichtbögen (DC Arc Fault):** Im Gegensatz zu Wechselstrom (AC), der bei 50 Hz 100 Mal pro Sekunde den Nulldurchgang passiert und Lichtbögen löscht, brennt Gleichstrom (DC) aus Solarzellen als extrem stabiler Plasmalichtbogen weiter, sobald die Strangspannung 30–50 V überschreitet. Die Plasmatemperatur beträgt über 3.000 °C. Eine kalte Lötstelle, ein gerissener Wafer oder ein Wackelkontakt in der Anschlussdose entzünden unter Last sofort brennbare Untergründe oder Holzrahmen. Beschränken Sie DIY-Lernmodule strikt auf Schutzkleinspannung (unter 24 V DC).
2. **Zerstörung von Zellen durch ungeeignete Flussmittel:** Säurehaltige Lötfette aus dem Sanitärbereich oder aggressive Elektronikflussmittel sind streng verboten. Säurereste zersetzen die aufgedampften Silber-Leiterbahnen (Busbars) binnen weniger Wochen elektrochemisch. Verwenden Sie ausschließlich halogenfreies „No-Clean“-Kolophonium-Flussmittel (RMA). Die Löttemperatur muss exakt geregelt sein (320–340 °C): Zu hohe Hitze oder Kontaktzeiten über 2–3 Sekunden führen durch Thermoschock zum Bruch der 180 µm dünnen Siliziumkristalle.
3. **Vergilbung und Versagen von Bastler-Gießharzen:** Gießen Sie Solarzellen niemals in gewöhnliches Epoxidharz, Polyesterharz oder essigvernetzendes Bausilikon ein. Die Essigsäure zerfrisst die Metallisierung, während Epoxidharze ohne UV-Stabilisatoren unter Sonnenlicht binnen 6–12 Monaten braun und trüb werden. Verwenden Sie solarzertifizierte vernetzende EVA-Folien, POE-Elastomere oder optisches Zweikomponenten-Silikon (Sylgard 184).
</aside>

Eine einzelne kristalline Silizium-Solarzelle ist ein physikalisches Meisterwerk, aber mechanisch extrem empfindlich. Mit einer Dicke von lediglich 0,16 bis 0,18 mm zerbricht sie bei unvorsichtigem Fingerdruck und erzeugt unter voller Sonne eine Leerlaufspannung von gerade einmal 0,58 bis 0,62 V.

Um aus solchen Wafern eine praxisgerechte Stromquelle zu schaffen, müssen sie zu einem **Photovoltaikmodul (Panel)** verschaltet und geschützt werden. Der Bau eines kleinen DIY-Solarmoduls ist eine hervorragende ingenieurtechnische Lehrstunde in Halbleiterphysik, Lötmetallurgie und Werkstoffkunde. Sein Ziel ist nicht der Ersatz industrieller Dachanlagen, sondern das Verständnis der physikalischen Belastungsgrenzen.

## Photovoltaik-Physik: p-n-Übergang und das Ein-Dioden-Ersatzschaltbild

Eine Siliziumzelle nutzt den photovoltaischen Effekt an einem dotierten p-n-Übergang. Trifft ein Lichtquant (Photon) mit einer Energie größer als der Bandabstand von Silizium ($E_g \approx 1{,}12\text{ eV}$) auf das Kristallgitter, hebt es ein Elektron vom Valenzband ins Leitungsband. Es entsteht ein Elektron-Loch-Paar. Das elektrische Feld der Raumladungszone trennt diese Ladungsträger und treibt die Elektronen zum vorderen n-Kontakt und die Löcher zum hinteren p-Kontakt.

Das elektrische Verhalten einer realen Solarzelle unter Last wird durch das Ein-Dioden-Ersatzschaltbild präzise beschrieben:

$$I = I_{ph} - I_0 \cdot \left[ \exp\left(\frac{q \cdot (V + I \cdot R_s)}{n \cdot k \cdot T}\right) - 1 \right] - \frac{V + I \cdot R_s}{R_{sh}}$$

Hierbei sind:
- $I_{ph}$ — Photostrom, direkt proportional zur solaren Bestrahlungsstärke ($\text{A}$),
- $I_0$ — Dioden-Dunkelsättigungsstrom ($\text{A}$),
- $q$ — Elementarladung ($1{,}602 \times 10^{-19}\text{ C}$),
- $V$ und $I$ — Klemmenenspannung und Ausgangsstrom der Zelle,
- $R_s$ — Serienwiderstand aus Halbleitermaterial, Silber-Kontaktfingern und Lötstellen (muss minimiert werden, ideal $< 0{,}01\ \Omega$),
- $R_{sh}$ — Parallel- bzw. Shuntwiderstand aus Randleckströmen und Kristalldefekten (muss maximiert werden, ideal $> 1.000\ \Omega$),
- $n$ — Dioden-Idealitätsfaktor ($1{,}0\text{--}1{,}5$),
- $k$ — Boltzmann-Konstante ($1{,}381 \times 10^{-23}\text{ J/K}$),
- $T$ — absolute Sperrschichttemperatur ($\text{K}$).

### Die Bedeutung der Zell-Selektion im Strang

Werden Zellen in Reihe geschaltet, um die Nutzspannung zu erhöhen ($V_{\text{Strang}} = \sum V_i$), **fließt durch jede einzelne Zelle exakt derselbe Strom**.

Werden 35 Hochleistungszellen mit einem Nennstrom von $5{,}0\text{ A}$ mit einer einzigen beschädigten Zelle verlötet, die nur $3{,}5\text{ A}$ leiten kann, wird der gesamte Strang auf $3{,}5\text{ A}$ abgewürgt. Die schwächste Zelle wirkt wie eine Engstelle in einer Wasserleitung und vernichtet einen großen Teil der Modulleistung.

## Verschattungsphysik und Hot-Spot-Bildung

Die größte Gefahr für in Reihe geschaltete Zellen entsteht, wenn eine einzelne Zelle durch ein Blatt oder Vogelkot verschattet wird, während die restlichen Zellen in voller Sonne liegen:

1. **Sperrspannungspolung:** Die verschattete Zelle kann keinen Photostrom mehr erzeugen. Die unverschatteten Zellen drücken den Strangstrom jedoch weiter durch den Stromkreis. Dadurch kehrt sich die Polarität an der verschatteten Zelle um: Sie wird in Sperrrichtung gepolt und mutiert vom Stromerzeuger zum **reinen elektrischen Verbraucher**.
2. **Thermische Zerstörung:** Die gesamte von den gesunden Zellen erzeugte Leistung wird an dieser einen verschatteten Zelle in Wärme umgesetzt:

   $$P_{\text{Verlust}} = I_{\text{Strang}} \cdot |V_{\text{Sperr}}|$$

   Bei 36 Zellen kann die lokale Verlustleistung 15 bis 25 W auf wenigen Quadratzentimetern betragen. Die Temperatur schnellt auf **150 °C bis 200 °C** hoch. Dieser Effekt wird als **Hot-Spot** bezeichnet. Die Hitze schmilzt das Einbettungsmaterial, zerstört den Siliziumwafer und kann Brände auslösen.
3. **Schutz durch Bypass-Dioden:** Industriemodule überbrücken Zellgruppen von 18 bis 24 Zellen mit antiparallel geschalteten Schottky-Bypass-Dioden. Fällt eine Zelle in Sperrung, wird die Diode leitend und leitet den Strangstrom sicher um die verschattete Gruppe herum. Bei DIY-Modulen ist der Einbau von Bypass-Dioden in die Anschlussdose Pflicht.

## Lötmetallurgie: Tabbing und Stringing

Die elektrische Verbindung erfordert zwei Arbeitsgänge: *Tabbing* (Verlöten flacher Kupferbändchen auf den vorderen Busbars) und *Stringing* (Verbinden der Unterseite einer Zelle mit der Oberseite der Nachbarzelle):

```
Reihenschaltung (Stringing):
      [Vorderseite (-)]                           [Vorderseite (-)]
+-----------------------------+            +-----------------------------+
|          ZELLE 1            |            |          ZELLE 2            |
+-----------------------------+            +-----------------------------+
      [Rückseite (+)]                             [Rückseite (+)]
             \                                           \
              \==== Tabbing-Band von Unterseite 1 =======> auf Oberseite 2 gelötet
```

### Regeln für bruchfreies Löten
- **Tabbing-Band:** Verwenden Sie flaches Kupferband (Breite 1,6–2,0 mm, Dicke 0,15–0,20 mm), das mit einer homogenen Lötzinnschicht (60/40 Sn/Pb oder bleifreies Sn/Ag/Cu) vorbeschichtet ist. Runder Draht erzeugt punktförmige Druckbelastungen und spaltet die Wafer.
- **RMA-Flussmittel:** Tragen Sie mit einem Flussmittelstift eine hauchdünne Linie mild aktivierten Kolophonium-Flussmittels auf die Silber-Busbars auf. Vermeiden Sie übermäßigen Auftrag.
- **Löttechnik:** Die Lötspitze (Meißelform, 2–3 mm) bei 330 °C ohne Druck mit etwa 1 cm pro Sekunde über das Band ziehen. Das Zinn muss sofort glänzend verlaufen, ohne die 180 µm dünne Siliziumscheibe thermisch zu überlasten.

## Schichtaufbau und Einkapselung

Ein langlebiges Modul erfordert einen hermetisch dichten Verbundwerkstoff-Aufbau:

1. **Frontglas (3,2 mm):** Eisenarmes, thermisch vorgespanntes Solarsicherheitsglas mit prismatischer Oberflächenstruktur zur Lichtfallenbildung. Gewöhnliches Fensterglas enthält Eisenoxide (grüne Schnittkante), die bis zu 10 % des Lichts absorbieren.
2. **Obere Einkapselung (EVA / POE):** Ethylen-Vinylacetat-Folie (0,45 mm). Unter thermischer Vakuumlaminierung (bei 145–150 °C) vernetzt das Polymer vollständig glasklar und bettet die Zellen elastisch ein.
3. **Zellstrang.**
4. **Untere Einkapselung (EVA / POE).**
5. **Witterungsbeständige Rückseitenfolie (Backsheet):** Fluorpolymer-Laminat (Tedlar/PET/Tedlar) für elektrische Isolation bis 1.000 V und Wasserdampfschutz.
6. **Aluminiumrahmen und EPDM-Dichtung:** Schützt die Kanten vor Schlägen und ermöglicht mechanische Befestigung.

## Elektrische Charakterisierung: I-U-Kennlinie und Füllfaktor

Nach dem Bau wird das Modul unter Standard-Testbedingungen (STC: $1.000\text{ W/m}^2$, $25\,^\circ\text{C}$ Zelltemperatur, Spektrum AM 1,5) charakterisiert:

- **Leerlaufspannung ($V_{oc}$):** Spannung ohne Last ($I = 0$), ca. $0{,}58\text{--}0{,}64\text{ V}$ pro Zelle.
- **Kurzschlussstrom ($I_{sc}$):** Strom bei kurzgeschlossenen Klemmen ($V = 0$), proportional zur Fläche und Einstrahlung (typisch $30\text{--}38\text{ mA/cm}^2$).
- **Maximum Power Point (MPP):** Betriebspunkt ($V_{mp}, I_{mp}$), an dem das Produkt aus Spannung und Strom maximal ist: $P_{mp} = V_{mp} \cdot I_{mp}$.
- **Füllfaktor ($FF$):** Maß für die Güte der Halbleiterübergänge und geringe Innenwiderstände:

  $$FF = \frac{V_{mp} \cdot I_{mp}}{V_{oc} \cdot I_{sc}}$$

Gute Module erreichen $FF$-Werte von 0,75 bis 0,82. Werte unter 0,65 weisen auf hohe Serienwiderstände durch fehlerhafte Lötstellen hin.

## Schritt-für-Schritt: Bau eines Niederspannungs-Lernmoduls

Bauanleitung für ein sicheres 12-Zellen-Schutzkleinspannungsmodul (Nennspannung ca. 6 V, $V_{oc} \approx 7{,}2\text{ V}$):

1. **Zellen prüfen:** 12 identische monokristalline Zellen sichten und beschädigte Wafer aussortieren.
2. **Tabbing-Band ablängen:** Bändchen auf die doppelte Zellenlänge plus 5 mm zuschneiden.
3. **Vorderseite belöten:** Flussmittel auftragen und Tabbing-Band zügig bei 330 °C auf die vorderen Busbars löten.
4. **Strang bilden:** Zellen mit 2–3 mm Dehnungsabstand auflegen und Bändchen der Vorderseite mit der Rückseite der Folgezelle verlöten (2 Stränge à 6 Zellen).
5. **Elektrische Zwischenprüfung:** Strang im Sonnenlicht mit dem Multimeter prüfen ($V_{oc} \approx 3{,}6\text{ V}$).
6. **Querverbindungen verlöten:** Stränge mit breiterem Kupferband in Reihe schalten und Ausgangskabel anbringen.
7. **Glas und Verguss vorbereiten:** Solarglas mit Isopropanol reinigen. Als DIY-Ersatz für Vakuumlaminatoren optisches Zweikomponenten-Silikon (z. B. Sylgard 184) verwenden.
8. **Vergießen:** Silikon blasenfrei über die Zellen gießen und 24 Stunden bei Raumtemperatur aushärten lassen.
9. **Anschlussdose montieren:** UV-beständige Dose auf der Rückseite verkleben, Schottky-Bypass-Diode einlöten und Zugentlastungen montieren.
10. **I-U-Kennlinie aufnehmen:** Mit Lastwiderstand und Multimetern bei voller Sonne Strom und Spannung messen und die MPP-Leistung ermitteln.

## Störungsdiagnose und Problemlösung

| Symptom | Ursache | Technische Lösung |
| --- | --- | --- |
| **Leerlaufspannung normal, Strom bricht unter Last sofort ein** | Kalte Lötstelle oder gerissenes Tabbing-Band trennt sich bei thermischer Ausdehnung. | Modul unter Last mit Wärmebildkamera prüfen; fehlerhafte Lötstelle leuchtet als Überhitzungspunkt auf. |
| **Lokale Braunverfärbung und Schmelzen über einer Zelle (Hot-Spot)** | Zelle ist gerissen oder verschattet; arbeitet im Sperrbereich und verheizt Strangenergie. | Schottky-Bypass-Dioden nachrüsten; Verschattungen beseitigen oder beschädigten Strang tauschen. |
| **Einkapselung vergilbt nach Monaten braun** | Ungeeignetes Bastler-Epoxidharz ohne UV-Blocker oder essigvernetzendes Silikon verwendet. | Modul unbrauchbar. Künftige Aufbauten ausschließlich mit Solar-EVA oder optischem Silikon fertigen. |
| **Weiße Verfärbungen („Schneckenspuren“) an den Silberleitern** | Feuchtigkeit dringt ein und reagiert mit Silber zu Silbercarbonat-Nanopartikeln. | Kantenversiegelung und EPDM-Dichtungen erneuern; Modul trocken lagern. |
| **Modulstrom liegt 30–50 % unter den Nennwerten der Einzelzellen** | Schwache Zelle begrenzt den Strangstrom, oder Flussmittelreste erzeugen Übergangswiderstände. | Zellen vor dem Verlöten einzeln unter Last selektieren. |

## Historischer Kontext: Bell Laboratories und das Jahr 1954

Obwohl der photoelektrische Effekt bereits **1839** von Alexandre-Edmond Becquerel entdeckt und 1883 von Charles Fritts mit Selenexperimenten erforscht wurde, begann das Zeitalter der modernen Photovoltaik im Jahr **1954**.

In den **Bell Telephone Laboratories in New Jersey (USA)** gelang es dem Physiker **Gerald Pearson**, dem Chemiker **Calvin Fuller** und dem Ingenieur **Daryl Chapin**, durch gezielte Bordiffusion in n-dotiertem hochreinem Silizium den ersten praktischen p-n-Halbleiterübergang zu erzeugen.

Am **25. April 1954** präsentierten die Bell Labs ihre Silizium-Solarzelle mit einem für damalige Verhältnisse sensationellen Wirkungsgrad von rund **6 %** (später auf 11 % gesteigert). Erstmals reichte der Solarstrom aus, um reale elektronische Geräte wie Funksender und Kleinmotoren direkt mit Sonnenlicht zu betreiben.

Dieser Meilenstein schuf die technologische Basis für die kristalline Silizium-Photovoltaik, die heute den weltweiten Solarmarkt dominiert.

## Quellen

- [U.S. Department of Energy — Solar Photovoltaic Manufacturing Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics)
- [U.S. Department of Energy — Solar Photovoltaic Cell Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics)
- [IEC 61215-1:2021 — Terrestrial PV Module Design Qualification and Type Approval](https://webstore.iec.ch/en/publication/61345)
- [IEC 61730-1:2023 — Photovoltaic Module Safety Qualification](https://webstore.iec.ch/en/publication/59803)
- [NREL — Aging Gracefully: Extending the Lifetime of Solar Modules](https://www.nlr.gov/news/detail/features/2022/aging-gracefully-how-nrel-is-extending-the-lifetime-of-solar-modules)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [APS — April 25, 1954: Bell Labs Demonstrates the First Practical Silicon Solar Cell](https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell)
- [IEA PVPS — Review of Failures of Photovoltaic Modules (2014)](https://iea-pvps.org/wp-content/uploads/2020/01/IEA-PVPS_T13-01_2014_Review_of_Failures_of_Photovoltaic_Modules_Final.pdf)
