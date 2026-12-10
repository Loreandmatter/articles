---
title: "Solarer Luftkollektor: Strömungsthermodynamik, Absorbergeometrie und Sicherheit"
slug: "de-solar-luftwaermetauscher"
conceptId: "solarni-grejac-vazduha"
description: "Wie ein Solar-Luftkollektor Sonnenstrahlung in nutzbare Wärmeleistung umwandelt. Massenstromberechnung, Kollektoraerodynamik, Differenzregelung und Schutz vor Schadstoffausgasung."
excerpt: "Eine hohe Ausblastemperatur täuscht oft über eine geringe reale Wärmeleistung hinweg. Entdecken Sie die Wärmebilanzgleichung, die Vorzüge der Hinterströmung und Regeln für eine sichere Gebäudeintegration."
legacyCategory: "gradnja"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1881
yearDisplay: "1881 · Edward S. Morse patentiert in Salem, Massachusetts, einen verglasten wandmontierten Solar-Luftheizer"
region: "North America"
country: "United States"
originDisplay: "Salem, Massachusetts, Vereinigte Staaten · Edward S. Morses Patent von 1881 für einen verglasten wandmontierten Luftheizer · dokumentierter Meilenstein der solaren Lufterwärmung, keine Behauptung, Solarheizung habe dort begonnen"
originCountries: ["United States"]
originBasis: "research-context"
originCanonical: true
tags: ["Energie", "Heizung", "Solarthermie", "Lüftung", "Sicherheit"]
coverImage: "/images/de/lore/gradnja-energija/de-solar-luftwaermetauscher/cover.webp"
coverImageAlt: "Solarer Luftkollektor"
gallery: []
related: ["solarni-kolektor-rast", "pasivno-solarno-grejanje", "solarni-dimnjak", "solarni-bojler"]
howToHeading: "Schritt-für-Schritt: Bemessung, Bau und Montage"
sources:
  - title: "IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems"
    url: "https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf"
  - title: "U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays"
    url: "https://patents.google.com/patent/US246626A/en"
  - title: "DOE/NREL — Solar Ventilation Preheating"
    url: "https://www.nrel.gov/docs/fy99osti/26012.pdf"
  - title: "DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System"
    url: "https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf"
  - title: "IEA SHC Task 73 — Testing transpired air collectors"
    url: "https://pubs.iea-shc.org/article?NewsID=607"
  - title: "Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat"
    url: "https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm"
language: "de"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "VhhJt-ZzRwI"
  title: "DIY Solar Air Heater: Step-by-Step Building Guide"
  description: "Verlinktes Video zu solaren Luftkollektoren; Originalautor, Bauteile, Montage, gemessene Leistung und Sicherheit wurden nicht unabhängig geprüft. Hohe Ausblastemperaturen belegen keine hohe Wärmelieferung. Heiße Oberflächen, Stagnationsüberhitzung, Brandschutz, Feuchte und Raumluftqualität erfordern fachgerechte Planung."
  url: "https://www.youtube.com/watch?v=VhhJt-ZzRwI"
featured: false
readTime: 12
---

<aside class="article-warning" role="note">
**Kritische Sicherheitswarnungen für Raumluftqualität und Brandschutz:**
1. **Gefahr durch toxische Ausgasungen bei thermischer Stagnation:** Bei Lüfterausfall oder Stromausfall an einem sonnigen Wintertag klettert die Temperatur im geschlossenen Kollektorgehäuse rasch auf 130 °C bis über 160 °C (Stagnationsfall). Bei diesen Temperaturen zersetzen sich gewöhnliche Lacksprays, Styropor (EPS), Styrodur (XPS) und PU-Montageschäume unter Freisetzung krebserregender Styrol-, Benzol- und Formaldehyd-Dämpfe. Ist der Kollektor mit dem Wohnraum verbunden, werden diese Schadstoffe direkt in die Atemluft eingeblasen. Verwenden Sie zur Dämmung ausschließlich bindemittelfreie, alukaschierte Steinwolle hoher Rohdichte und beschichten Sie den Absorber mit eingebranntem Ofenlack, der vorab im Freien ausgeheizt wurde.
2. **Nächtliche Auskühlung und Schimmelrisiko:** Ohne eine dicht schließende Schwerkraft-Rückschlagklappe verkehrt sich die Strömung nachts um. Kalte Außenluft strömt ins Zimmer, während warme Raumluft an der gefrorenen Glasscheibe kondensiert und Schimmel in den Kanälen verursacht.
3. **Wanddurchdringungen und Brandschutz:** Wand- und Deckendurchbrüche müssen mit Stahlwickelfalzrohren und thermischen Brandschutzklappen (Schmelzlot 72 °C) versehen werden, um Brandübertragung über das Kanalsystem auszuschließen.
</aside>

Im Do-it-yourself-Bereich wird häufig eine Ausblastemperatur von 65 °C gefeiert, während das Zimmer trotz voller Sonne kühl bleibt. Die physikalisch entscheidende Größe wird dabei übersehen: der **Luftmassenstrom**.

Einen winzigen Luftstrom um 45 °C zu erwärmen, transportiert kaum nennenswerte Wärmeenergie im Vergleich zu einem fünffach größeren Volumenstrom, der um 15 °C angehoben wird. Bei extrem hohen Kollektortemperaturen steigen die Wärmeverluste über die Frontscheibe drastisch an, und der feuerungstechnische Wirkungsgrad stürzt ab.

Ein solarer Luftkollektor ist keine statische Wärmebox, sondern ein **erzwungener Konvektions-Wärmeübertrager**. Sein Erfolg bemisst sich an den gelieferten Kilowattstunden Nutzwärme, nicht am Spitzenwert auf dem Ausblastrhermometer.

## Thermodynamik der Wärmeübertragung: Leistung gegen Temperatur

Die nutzbare Wärmeleistung ($\dot{Q}_u$ in Watt), die ein solarer Luftkollektor an das Gebäude abgibt, folgt der Grundgleichung der sensiblen Wärmemenge:

$$\dot{Q}_u = \dot{m} \cdot C_p \cdot (T_{\text{aus}} - T_{\text{ein}}) = \rho \cdot \dot{V} \cdot C_p \cdot \Delta T$$

Dabei bedeuten:
- $\dot{m}$ — Massenstrom der Luft ($\text{kg/s}$),
- $\dot{V}$ — Volumenstrom der Luft ($\text{m}^3\text{/s}$),
- $\rho$ — Dichte der Luft (ca. $1{,}20\text{ kg/m}^3$ bei Normalbedingungen),
- $C_p$ — spezifische Wärmekapazität trockener Luft ($1005\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T = T_{\text{aus}} - T_{\text{ein}}$ — Temperaturerhöhung über den Kollektor ($\text{K}$ bzw. $^\circ\text{C}$).

### Betriebsregime im Vergleich (Kollektorfläche $2\text{ m}^2$)

| Betriebsregime | Volumenstrom ($\dot{V}$) | Ausblastemperatur ($T_{\text{aus}}$) | Temperaturhub ($\Delta T$) | Nutzbare Wärmeleistung ($\dot{Q}_u$) | Kollektorwirkungsgrad ($\eta$) |
| --- | --- | --- | --- | --- | --- |
| **Gedrosselter Fluss („Temperaturjagd“)** | $20\text{ m}^3\text{/h}$ ($0{,}0056\text{ m}^3\text{/s}$) | $65\,^\circ\text{C}$ | $45\,^\circ\text{C}$ | **$303\text{ W}$** | ~**19%** |
| **Optimaler Auslegungsluftstrom** | $120\text{ m}^3\text{/h}$ ($0{,}0333\text{ m}^3\text{/s}$) | $38\,^\circ\text{C}$ | $18\,^\circ\text{C}$ | **$724\text{ W}$** | ~**45%** |

Im zweiten Fall fühlt sich die Luft subjektiv „weniger heiß“ an, liefert dem Wohnraum jedoch jede Sekunde **die 2,4-fache Wärmemenge**.

Grund hierfür ist die Kollektorgleichung nach Hottel-Whillier-Bliss: Die thermischen Verluste über das Deckglas steigen proportional zur Temperaturdifferenz zwischen Absorberplatte und Umgebungsluft ($U_L \cdot [T_{\text{Absorber}} - T_{\text{Außen}}]$). Ein höherer Volumenstrom kühlt das Absorberblech aktiv, senkt die Glasverluste und hält die gewonnene Sonnenenergie im Nutzluftstrom.

Der ingenieurtechnische Richtwert für verglaste Luftkollektoren liegt bei **$35\text{ bis }65\text{ m}^3\text{/h}$ Luftdurchsatz pro Quadratmeter Kollektorfläche**.

## Interne Strömungskonzepte

Die Geometrie des Luftkanals bestimmt den hydraulischen Druckverlust und den Wärmeübergangskoeffizienten ($h_c$):

```
1. Vorderströmung (Front-Pass)
[ GLAS ] === Luft strömt direkt hier ===> [ ABSORBER ] [ DÄMMUNG ]

2. Hinterströmung (Back-Pass)
[ GLAS ] --- Ruhige Luftschicht --- [ ABSORBER ] === Luft strömt hier ===> [ DÄMMUNG ]

3. Matrix- / Transpirationsströmung (Through-Pass)
[ GLAS ] --- [ PERFORIERTER ABSORBER / GITTER ] ===> Luft zieht DURCH Blech ===> [ DÄMMUNG ]
```

1. **Vorderströmung (Front-Pass):** Die Luft wird zwischen Glasscheibe und Absorber hindurchgeleitet. Leicht zu bauen, aber thermisch ineffizient: Die warme Luft erwärmt das kalte Glas von innen, was enorme Transmissions- und Konvektionsverluste an die Außenluft nach sich zieht.
2. **Hinterströmung (Back-Pass):** Die Luft strömt ausschließlich auf der Rückseite des Absorbers, zwischen Blech und Rückwanddämmung. Der Raum zwischen Glas und Absorber bildet ein hermetisch geschlossenes, ruhendes Luftpolster, das wie eine Isolierverglasung wirkt und Frontverluste um 25–35 % senkt.
3. **Matrix- und Transpirationsströmung (Through-Pass):** Die Luft wird durch tausende feine Bohrungen in einem dunklen Aluminiumblech oder durch feinmaschige Edelstahlgewebe gesaugt. Der Durchtritt bricht laminare Grenzschichten auf, erzeugt Mikroturbulenzen und maximiert die wärmeübertragende Oberfläche.

### Der Mythos der „Bierdosen-Kollektoren“

In Bastlerforen sind Kollektoren aus aneinandergesteckten Getränkedosen legendär.
- **Die Realität:** Gestapelte Dosen erzeugen zwar Verwirbelung, besitzen jedoch einen gewaltigen Druckverlust ($\Delta P > 150\text{--}250\text{ Pa}$). Um ausreichende Luftmengen hindurchzublasen, sind laute, stromhungrige Radiallüfter nötig, die die Stromeinsparung zunichtemachen. Zudem reißen die hunderten mit Silikon verklebten Dosenfugen unter thermischer Dehnung unweigerlich auf.
- **Die ingenieurtechnische Lösung:** Perforierte Aluminiumbleche oder Streckmetallgitter bieten einen überlegenen Wärmeübergang bei Druckverlusten von unter 40 Pa. Sie lassen sich mit leisen, hocheffizienten 12V-DC-Lüftern energiesparend betreiben.

## Systemarchitekturen: Umluftbetrieb vs. Frischluft-Vorwärmung

Solar-Luftkollektoren bedienen zwei unterschiedliche Einsatzfelder:

| Kriterium | Umluft-Kollektor (Geschlossener Kreis) | Transpirations- / Frischluftkollektor (Offener Kreis) |
| --- | --- | --- |
| **Luftquelle** | Zieht Raumluft ($20\,^\circ\text{C}$) aus dem Wohnbereich an. | Zieht kalte Außenluft ($0\,^\circ\text{C}$) von außen an. |
| **Temperaturniveau** | Hohe Zulufttemperatur ($35\text{--}45\,^\circ\text{C}$); reiner Raumzuheizer. | Niedrigere Zulufttemperatur, aber extrem hoher Wirkungsgrad (65–75 %). |
| **Lufthygiene** | Wälzt verbrauchte Innenluft um; kein Frischlufteintrag. | Liefert hygienische Frischluft und entlastet das Hauptheizsystem enorm. |
| **Haupteinsatz** | Wochenendhäuser, Garagen, Werkstätten, Wohnraum-Zusatzheizung. | Gewerbehallen, Turnhallen, Schulen und landwirtschaftliche Bauten. |

## Automation: Differenzthermostat und Rückschlagklappen

Ein ungesteuerter Kollektor kühlt das Gebäude an trüben Wintertagen aus. Zwei Komponenten sind unverzichtbar:

1. **Differenztemperaturregler ($\Delta T$):** Ein einfacher Zeitschalter oder Raumthermostat genügt nicht. Die Regelung misst zwei Sensoren: Kollektortemperatur ($T_k$) und Raumtemperatur ($T_r$). Der Lüfter startet erst, wenn $T_k \ge T_r + 5\,^\circ\text{C}$. Fällt der Kollektor bei Wolkenzug auf $T_k \le T_r + 2\,^\circ\text{C}$, schaltet die Steuerung sofort ab, um kühle Zugluft zu verhindern.
2. **Schwerkraft-Rückschlagklappe:** An Ein- und Ausblasöffnung verhindern federleichte Klappen aus Aluminiumfolie oder Silikon, dass nachts gefrierende Schachtluft rückwärts in das Zimmer absinkt.
3. **Sommer-Bypass:** In den Sommermonaten muss der Kollektor vom Gebäude getrennt werden. Über eine Außenabluftklappe wird die heiße Luft thermisch ins Freie abgelüftet, um eine Überhitzung der Fassade zu vermeiden.

## Schritt-für-Schritt: Bemessung, Bau und Montage

1. **Kollektorfläche auslegen:** Als Faustregel für die solare Zuheizung gilt: $1\text{ m}^2$ Kollektorfläche auf $10\text{ bis }15\text{ m}^2$ gut gedämmte Wohnfläche.
2. **Standort und Ausrichtung:** Montage an einer unverschatteten Südfassade ($\pm 15^\circ$ Abweichung). Die senkrechte Wandmontage ($90^\circ$) ist für Heizluft ideal: Sie fängt die tiefstehende Wintersonne optimal ein und vermeidet sommerliche Überhitzung.
3. **Gehäusebau:** Stabiler Rahmen aus verzinktem Stahlblech, Aluminiumprofilen oder feuchtebeständigem Sperrholz mit Brandschutzanstrich (Korpustiefe 12–18 cm).
4. **Schadstofffreie Wärmedämmung:** Boden und Flanken mit 30–50 mm alukaschierter Steinwolle (Rohdichte $\ge 50\text{ kg/m}^3$) auskleiden. Styropor oder PU-Ortschaum sind streng verboten.
5. **Absorberblech fertigen:** 1 mm Aluminiumblech für Hinterströmung oder Streckmetallgitter für Matrixdurchströmung einsetzen. Entfetten und mit matt-schwarzem, hitzefestem Ofenlack (bis 600 °C) lackieren. Absorber vor Einbau 48 Stunden in der Sonne vollständig ausgasen lassen.
6. **Solarsicherheitsglas einsetzen:** 4 mm eisenarmes, thermisch vorgespanntes Einscheiben-Sicherheitsglas (ESG, Transmission $\ge 91\%$) verwenden. Ränder mit EPDM-Profilen temperaturfest bis 85 °C abdichten.
7. **Lüfter und Rohre montieren:** Brushless-Gleichstromlüfter (12V DC) mit langlebigen Kugellagern verwenden. Wanddurchbrüche mit Wickelfalzrohren (DN 125 oder DN 150) ausführen.
8. **Abdichtung:** Alle Gehäusefugen mit neutral vernetzendem Hochtemperatursilikon (bis 250 °C) abdichten.
9. **Differenzregelung verkabeln:** Temperaturfühler (PT1000/NTC) installieren und Schaltschwellen kalibrieren ($\Delta T_{\text{ein}} = 6\,^\circ\text{C}$, $\Delta T_{\text{aus}} = 2\,^\circ\text{C}$).
10. **Inbetriebnahme:** Strömungsgeschwindigkeit am Auslassgitter mit einem Anemometer messen. Lüfterdrehzahl so einstellen, dass mindestens $40\text{ m}^3\text{/h}$ Luft pro Quadratmeter Kollektor gefördert werden.

## Störungsdiagnose und Problemlösung

| Symptom | Ursache | Technische Lösung |
| --- | --- | --- |
| **Stechender Plastikgeruch strömt ins Zimmer** | Thermische Zersetzung von Schaumstoffdämmung oder frischem Lack. | Lüfter sofort abschalten. Gehäuse mit Steinwolle dämmen und Absorber mit ausgebranntem Ofenlack versehen. |
| **Nachts zieht eiskalte Luft aus dem Einblasgitter** | Schwerkraftklappe undicht oder verklemmt; Kaminzug verkehrt sich um. | Federleichte Klappe aus Alufolie erneuern oder motorisierte Absperrklappe nachrüsten. |
| **Kollektor glühend heiß ($>70\,^\circ\text{C}$), aber Zimmer erwärmt sich kaum** | Luftdurchsatz viel zu gering; Wärmeverluste über das Glas dominieren. | Lüfterdrehzahl erhöhen, Ansaugfilter reinigen und Rohrquerschnitte auf 125–150 mm erweitern. |
| **Lüfter bläst bei Schleierwolken kühle Luft ein** | Steuerung arbeitet mit Festthermostat statt Differenztemperaturregler. | Elektronischen $\Delta T$-Differenzregler nachrüsten (Abschaltschwelle $\Delta T \le 2\,^\circ\text{C}$). |
| **Kondenswasser beschlägt die Scheibeninnenseite** | Feuchte Raumluft entweicht im Stillstand in den Kollektor. | Kondensatöffnungen am Rahmenfuß freilegen und Randverbund mit EPDM nachdichten. |

## Historischer Kontext: Patent von Edward S. Morse (1881)

Die Wurzeln des modernen Solar-Luftkollektors reichen bis ins späte 19. Jahrhundert zurück. Der US-amerikanische Naturforscher und Erfinder **Edward Sylvester Morse aus Salem, Massachusetts**, erhielt 1881 das richtungsweisende US-Patent [US246626A](https://patents.google.com/patent/US246626A/en) unter dem Titel *„Warming and ventilating apartments by the sun's rays“* („Erwärmung und Lüftung von Wohnungen durch Sonnenstrahlen“).

Morse montierte flache, verglaste Holzkästen an die sonnige Südfassade seines Hauses. Hinter der Glasscheibe befand sich eine geschwärzte Eisenplatte. Über verstellbare Klappen an Ober- und Unterseite konnte das System zwischen Raumluft-Umluftheizung und solarer Frischluftlüftung umgeschaltet werden.

Das Solar Heating & Cooling Programme der Internationalen Energieagentur (IEA) würdigt Morses Erfindung offiziell als den weltweit ersten patentierten Solar-Luftheizer. Morses Konstruktion begründete die bis heute gültigen bauphysikalischen Prinzipien des wandmontierten Luftkollektors.

## Quellen

- [IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems](https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf)
- [U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays](https://patents.google.com/patent/US246626A/en)
- [DOE/NREL — Solar Ventilation Preheating](https://www.nrel.gov/docs/fy99osti/26012.pdf)
- [DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System](https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf)
- [IEA SHC Task 73 — Testing transpired air collectors](https://pubs.iea-shc.org/article?NewsID=607)
- [Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat](https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm)
