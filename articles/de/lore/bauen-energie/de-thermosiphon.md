---
title: "Thermosiphon: Physik der Schwerkraftzirkulation und pumpenlose Solarthermie"
slug: "de-thermosiphon"
conceptId: "termo-sifon"
description: "Wissenschaftlicher Leitfaden zu Thermosiphonsystemen: Auftriebsdruckberechnung, hydraulische Strömungswiderstände, Verhinderung nächtlicher Rückzirkulation, Rohrdurchmesser, Dampfstagnation und Historie von Bonnemain bis Bailey."
excerpt: "Ein Thermosiphon treibt Flüssigkeiten allein durch den Dichteunterschied zwischen warmem und kaltem Wasser an. Erfahren Sie, warum dünne Rohre den Fluss abwürgen, wie nächtliches Auskühlen verhindert wird und wie ein stabiler Solarkreis gebaut wird."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1777
yearDisplay: "1777 — dokumentierter französischer Warmwasser-Heizapparat; kein universeller Ursprungsanspruch"
region: "Europe"
country: "France"
originDisplay: "Frankreich — Bonnemains Kontext für einen dokumentierten Apparat von 1777; kein Beweis, dass jeder Thermosiphon dort begann"
originBasis: "documented-context"
originCountries: ["France"]
tags: ["Bauen", "Energie", "Heizung", "Solarthermie", "Thermosiphon", "Ingenieurwesen", "Sicherheit"]
coverImage: "/images/de/lore/gradnja-energija/de-thermosiphon/cover.webp"
coverImageAlt: "Schematische Darstellung eines Thermosiphon-Heizsystems"
gallery: []
related: ["solarni-bojler"]
video:
  youtubeId: "5IRLVCJ1olA"
  title: "Thermosiphon-Heizung — Videodemonstration"
  description: "Verlinktes Video zu Thermosiphon-Wasserzirkulation; Ausrüstung, Betriebsbedingungen und Ergebnisse wurden nicht unabhängig überprüft. Schwerkraftzirkulation ist nicht eigensicher: Blockaden, falsche Ausdehnung und Druckabsicherung, heißes Wasser oder Dampf können gefährlich sein. Feste Brennstoffe bergen Abgasrisiken; dauerhafte Anlagen erfordern Fachplanung."
  url: "https://www.youtube.com/watch?v=5IRLVCJ1olA"
language: "de"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "Treccani — Riscaldamento"
    url: "https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/"
  - title: "Cnum — Bosc, Traité complet du chauffage et de la ventilation"
    url: "https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c"
  - title: "ASHRAE — Air Conditioning and Refrigeration Timeline"
    url: "https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline"
  - title: "Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
  - title: "Hawaii Energy — Solar Water Heating Program Handbook"
    url: "https://hawaiienergy.com/wp-content/uploads/solar-water-heating-handbook.pdf"
---

<aside class="article-warning" role="note">
**Kritische Sicherheits- und Hydraulikhinweise: Dampfüberdruck, Verbrühungsgefahren, nächtliche Rückzirkulation und Frostschäden:**
1. **Stagnation und Überdruck:** Solarabsorber können bei fehlender Abnahme stark überhitzen und Dampf bilden. Geschlossene Primärkreise benötigen nach Herstelleranleitung ausgelegte, temperatur- und mediengeeignete Sicherheitsventile, Ausdehnungsgefäße und sichere Ableitungen. **Sicherheitsventile im Solarkreis und Temperatur-/Druckventile am Trinkwasserspeicher erfüllen unterschiedliche Funktionen**; ein pauschaler Einstellwert von 6 bar oder 99 °C ist nicht zulässig. Sicherheitswege niemals absperren.
2. **Verbrühungsgefahr:** Hohe Speichertemperaturen können schwere Verbrennungen verursachen. Ein zugelassenes thermostatisches Mischventil, die Speichertemperatur und die Hygieneanforderungen müssen gemeinsam nach örtlichen Vorschriften geplant und geprüft werden; 45–50 °C ist kein universeller Speichertemperatur-Sollwert.
3. **Frostschutz und Trinkwassertrennung:** Nicht frostgeschützte Direktanlagen können einfrieren. Je nach Klima und System sind geeignete indirekte, Drainback- oder andere geprüfte Frostschutzlösungen nötig. Solarverträgliches, inhibiertes Propylenglykol nur in dafür freigegebenen Sekundärkreisen verwenden; Konzentration und Wärmetauscher-/Trinkwasserschutz nach Hersteller und Norm auswählen.
</aside>

Für den konkreten Fall der solaren Warmwasserbereitung mit erhöhtem Speicher und Überhitzungsschutz siehe [Solarthermie mit Thermosiphon](/de/matter/bauen-energie/de-solarthermie/). Dieser Artikel behandelt das allgemeinere Prinzip der Naturzirkulation.

Ein Thermosiphon ist ein passiver hydraulischer Kreislauf, der Flüssigkeiten völlig ohne Umwälzpumpe, Elektromotor oder externe Regelung zirkulieren lässt. Der Antrieb basiert ausschließlich auf **natürlicher Konvektion infolge der thermischen Dichteunterschiede zwischen warmen und kalten Flüssigkeitssäulen im Erdschwerefeld**.

Obwohl das System mechanisch simpel erscheint — es gibt weder Wellen, Motoren noch rotierende Dichtungen —, ist ein Thermosiphonkreislauf hydraulisch hochempfindlich. Der wirksame thermische Auftriebsdruck ist winzig (oft nur 50 bis 300 Pascal, was wenigen Millimetern Wassersäule entspricht). Werden Rohrquerschnitte, Gefälleverläufe, Höhendifferenzen oder Armaturenwiderstände falsch dimensioniert, kommt die Schwerkraftströmung vollständig zum Erliegen oder kehrt sich nachts fatalerweise um.

```
SCHEMA: SPEICHER ÜBER KOLLEKTOR
  [Gedämmter Speicher]
       ^ heißer Vorlauf    | kühler Rücklauf
       +---- [Kollektor] --+
Rohrwiderstand, Höhe und Schutz nach Hersteller
```

## Physik des thermischen Auftriebsdrucks und Reibungsbilanz

Der treibende Druckunterschied eines Thermosiphons ($\Delta P_{\text{Auftrieb}}$) entsteht durch die Integration der temperaturabhängigen Dichtedifferenz über die wirksame vertikale Höhe:

$$\Delta P_{\text{Auftrieb}} = \oint \rho(T) \cdot g \, dz \approx g \cdot \rho_0 \cdot \beta \cdot (T_{\text{warm}} - T_{\text{kalt}}) \cdot \Delta h$$

wobei:
- $g$ die Erdbeschleunigung bezeichnet ($9{,}81\text{ m/s}^2$),
- $\rho_0$ die Referenzdichte von Wasser ist ($\approx 1000\text{ kg/m}^3$),
- $\beta$ der thermische Raumausdehnungskoeffizient von Wasser ist ($\approx 3{,}5 \times 10^{-4}\text{ K}^{-1}$ bei ca. 50 °C Betriebstemperatur),
- $\Delta T = T_{\text{warm}} - T_{\text{kalt}}$ die Spreizung zwischen Kollektoraustritt und -eintritt darstellt ($^\circ\text{C}$),
- $\Delta h$ der vertikale Höhenunterschied zwischen dem thermischen Schwerpunkt des Kollektors und dem des Speichers ist ($\text{m}$).

### Warum dünne Rohrleitungen Schwerkraftkreise lahmlegen

In einer typischen Solaranlage mit $\Delta h = 1{,}2\text{ m}$ und einer Betriebstemperaturdifferenz von $\Delta T = 20\text{ K}$ ($T_{\text{warm}} = 60\,^\circ\text{C}$, $T_{\text{kalt}} = 40\,^\circ\text{C}$) ergibt sich:

$$\Delta P_{\text{Auftrieb}} \approx 9{,}81 \cdot 1000 \cdot (3{,}5 \times 10^{-4}) \cdot 20 \cdot 1{,}2 \approx 82{,}4\text{ Pa}$$

Der gesamte Förderdruck beträgt lediglich **82,4 Pa (rund 8,4 mm Wassersäule)**!

Dieser extrem geringe Druck muss sämtliche Rohrreibungsverluste und Einzelwiderstände der Armaturen überwinden (Darcy-Weisbach-Gleichung):

$$\Delta P_{\text{Auftrieb}} = \sum \left( f \frac{L}{D} \frac{\rho v^2}{2} \right) + \sum \left( \zeta \frac{\rho v^2}{2} \right)$$

1. **Rohrdimensionierung:** Der geringe Auftriebsdruck muss Rohr-, Wärmetauscher-, Armaturen- und Kollektorwiderstand übersteigen. Rohrdurchmesser und Werkstoff sind mit der gesamten Kennlinie und dem Hersteller zu bemessen; DN22/DN28 sind Beispiele, keine verpflichtenden Mindestgrößen.
2. **Armaturen und Sicherheitswege:** Durchflusswiderstand und Rückschlagventil müssen zur Schwerkraftzirkulation passen. Absperrungen dürfen erforderliche Ausdehnungs- und Überdruckschutzwege nicht blockieren; ein pauschales Verbot aller anderen Ventilbauarten ist falsch.
3. **Entlüftung und Leitungsführung:** Lufttaschen vermeiden und Entlüftung nach Systemhersteller planen. Eine universelle Steigung von 2–3 % oder ein automatischer Hochpunktentlüfter ist nicht für jedes solarthermische System sicher, insbesondere nicht unter Stagnationsdampf.

## Das Problem der nächtlichen Rückzirkulation (Inverser Thermosiphon)

Tagsüber erwärmt die Sonne das Wasser und treibt es in den höher gelegenen Speicher. Sobald jedoch die Sonne untergeht, wirkt der Solarkollektor als hocheffizienter Infrarotstrahler gegen den kalten Nachthimmel.

Das Wasser im Kollektor kühlt rapide ab, wird schwerer und sinkt nach unten. Ist das System konstruktiv unzureichend entkoppelt, setzt der gefürchtete **Rück-Thermosiphon** ein:
- Kaltes Wasser aus dem Kollektor fällt nach unten und strömt in den Speicherboden;
- Heißes Wasser aus dem oberen Speicherbereich wird nach oben in den Kollektor gesaugt;
- Die Solaranlage heizt nachts die Außenluft und vernichtet die am Tag gesammelte Sonnenwärme!

```
NACHTRÜCKSTRÖMUNG: SPEICHER -> KALTER KOLLEKTOR
Nur geprüfte Rückstromsperre/Rohrführung verwenden.
Kein allgemeiner 15-20-cm-Abtauchbogen.
```

### Technische Maßnahmen gegen Rückkühlung:
1. **Speicherhöhe:** Eine ausreichend hohe Lage des Speichers fördert die natürliche Zirkulation; die erforderliche Höhendifferenz ist konstruktionsabhängig. 300–600 mm über der Kollektoroberkante sind kein universeller Mindestwert und verhindern Rückströmung nicht garantiert.
2. **Rückzirkulation:** Rückfluss lässt sich durch vom Hersteller geprüfte Rohrführung, Wärmesperren oder geeignete Ventiltechnik reduzieren. Ein selbst gebauter 150–200-mm-Abtauchbogen im heißen Aufstieg kann auch die Tageszirkulation behindern; nicht pauschal vorschreiben.
3. **Rückschlagarmatur:** Nur nachgewiesen für thermosiphonische Niederdruckdifferenzen geeignete Armaturen einsetzen. Ein allgemeingültiger Öffnungsdruck unter 30 Pa und eine universelle Behauptung von 2.000–5.000 Pa für Federarmaturen sind nicht begründet.

## Schutz vor Überhitzung, Stagnation und Frost

Ein passiver Schwerkraftkreis arbeitet ohne elektronische Fühler. Daher müssen alle Betriebszustände baulich abgesichert werden:

1. **Stagnation:** Je nach Kollektor, Druck und Wärmeabnahme können hohe Temperaturen, Sieden und Druckanstieg auftreten. Die Anlage muss dafür geprüft und ausgelegt sein; nicht unter Druck öffnen oder selbst entlüften.
   - **Offene Systeme:** Ein offener Ausgleichs-/Entlüftungsweg erfordert sichere Dampfführung, Schutz gegen Verbrühung und passende Wasser-/Behälterauslegung. Dampf ist nicht automatisch harmlos.
   - **Geschlossene Systeme:** Solargeeignetes Ausdehnungsgefäß und Primärkreis-Sicherheitsventil nach Fluid, Stagnationsvolumen, Temperatur und zulässigem Bauteildruck dimensionieren; den Speicher separat schützen. Weder pauschal 10 % Gefäßgröße noch 6 bar als Sollwert verwenden.
2. **Frostsicherheit:**
   - **Direkte Systeme:** Ohne nachgewiesenen Frostschutz können Kollektoren und Leitungen beschädigt werden. Eignung nach Klima und Hersteller; nicht allein nach der Bezeichnung Tropen entscheiden.
   - **Indirekte Systeme:** Frostschutzmischung, tatsächliche Frostschutztemperatur, Pumpbarkeit, Wärmetauscher und Wartung nach der spezifischen Solarfluid-Deklaration festlegen; 35–40 % Propylenglykol garantiert nicht allgemein −25 °C.

## Störungsdiagnose und Fehlerbehebung

| Fehlerbild | Primäre Ursache | Technische Abhilfe |
| --- | --- | --- |
| **Kollektor heiß, Speicher kalt** | Mögliche Luftsperre, Verstopfung oder Fehlbemessung | Abkühlen lassen und durch Fachbetrieb prüfen; keine Entlüftung unter heißem Druck. |
| **Speicher kühlt über Nacht** | Rückzirkulation oder Wärmeverluste | Dämmung und Strömung fachlich prüfen; nur freigegebene Rückstromschutzlösung. |
| **Schläge oder Dampfaustritt** | Mögliche Stagnation/Überdruck | Abstand halten, nicht öffnen; Notdienst oder Feuerwehr einschalten. |
| **Frostschaden** | Frostschutz unzureichend | Nicht wieder unter Druck setzen, Fachbetrieb mit Reparatur und Prüfung beauftragen. |
| **Zu heißes Zapfwasser** | Verbrühschutz/Regelung fehlerhaft | Nutzung stoppen, zugelassenes Mischventil und Speichertemperatur prüfen lassen. |

## Historische Entwicklung: Von Bonnemain (1777) zu Bailey (1909)

Die Entwicklungsgeschichte der Thermosiphonsysteme verbindet frühe europäische Agrartechnik mit der Entstehung der modernen Solarindustrie:

Im Jahr **1777** konstruierte der französische Erfinder **Jean-Simon Bonnemain** bei Paris die erste dokumentierte geschlossene Warmwasserheizung nach dem Schwerkraftprinzip. Bonnemains Anlage diente der Beheizung von Brutschränken für Geflügel. Sein System besaß einen Kessel mit separatem Ausdehnungsgefäß und einen genialen Bimetall-Feuerungsregler; das Wasser zirkulierte geräuschlos allein durch thermischen Auftrieb.

In den 1820er und 1830er Jahren übertrugen Pioniere wie der Marquis de Chabannes das Prinzip auf die Gebäudeheizung mehrstöckiger Londoner und Pariser Spitäler und Gewächshäuser unter Verwendung dickwandiger Gussrohre.

Der entscheidende solare Durchbruch gelang in Kalifornien:
- **1891** patentierte Clarence Kemp den „Climax“-Solarkocher — schwarze Wassertanks in einem verglasten Kasten auf dem Dach. Nachts strahlte dieser Speicher jedoch seine gesamte Wärme wieder ab.
- **1909** löste der Ingenieur **William J. Bailey** dieses Problem mit seinem Patent für das **„Day and Night“-Solarsystem**. Baileys Geniestreich bestand darin, **Kollektor und Speicher baulich zu trennen**: Er montierte flache Kupferrohr-Kollektoren auf das sonnige Dach und platzierte einen hochgedämmten Speicher darüber im Dachboden.

Durch die Thermosiphon-Verbindung stieg das Heißwasser tagsüber selbsttätig in den Speicher, wo die starke Isolierung die Wärme bis zum nächsten Morgen verlustarm konservierte. Baileys Konzept bildet bis heute das weltweite Vorbild für Hunderte Millionen Thermosiphon-Solaranlagen im Mittelmeerraum, in Australien, Asien und Lateinamerika.

## Quellen

- [Treccani — Riscaldamento](https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/)
- [Cnum — Bosc, Traité complet du chauffage et de la ventilation](https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c)
- [ASHRAE — Air Conditioning and Refrigeration Timeline](https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline)
- [Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon](https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon)
- [U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems](https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf)
- [Solar Victoria — Section 5: Planning a solar hot water system](https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system)
