---
title: "Windkraft aus Fahrradteilen — Potenziale, Grenzen und mechanische Realität"
slug: "de-windmuehle-fahrrad"
conceptId: "vetrenjaca-bicikl"
description: "Wie gebrauchte Fahrradteile für kleine Windkraft-Experimente genutzt werden können, welche Aufgaben die Elektrik erfüllen muss und warum Sicherheit eine Systemplanung erfordert."
excerpt: "Eine Windkraftanlage aus Fahrradteilen veranschaulicht die Umwandlung von Wind in Strom. Rotor, Mast, Generator, Speicher und Abschaltung müssen jedoch als abgestimmtes System funktionieren."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1975
yearDisplay: "1975 · Windturbine mit Fahrradspeichen-Geometrie in Boulder (Colorado) getestet; nicht der Beginn der Windkraft oder die erste Wiederverwendung von Teilen"
region: "North America"
country: "United States"
originDisplay: "Vereinigte Staaten · dokumentierter Test einer Speichenrad-Windturbine 1975 in Boulder, Colorado, im Rahmen der experimentellen Kleinwindanlagen der 1970er Jahre"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["Bauen", "Energie", "moderne Methoden", "Selbermachen", "Sicherheit"]
coverImage: "/images/de/lab/gradnja-energija/de-windmuehle-fahrrad/cover.webp"
coverImageAlt: "Kleine experimentelle Windturbine aus gebrauchten Fahrradteilen"
gallery: []
related: ["vetar-turbina-diy"]
sources:
  - title: "U.S. Department of Energy — Small Wind Guidebook"
    url: "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook"
  - title: "Shutter Precision — hub dynamo testing, wheel size and speed"
    url: "https://sp-dynamo.com/series9"
  - title: "NREL — Tutorial of Wind Turbine Control"
    url: "https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/"
  - title: "Engineering for Change — Piggott Axial Flux Alternator Wind Turbine"
    url: "https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/"
  - title: "Re-Alliance — Wind Mobiles for Phone Charging"
    url: "https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps"
  - title: "Virginia Tech — Application of Wind in Large-Scale Electric Power Production"
    url: "https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1"
  - title: "Colorado State University — Energy from the Wind annotated bibliography"
    url: "https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content"
  - title: "ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines"
    url: "https://www.osti.gov/servlets/purl/7315651/"
language: "de"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "TMhd3NPBtnU"
  title: "Build Your Own Vertical Wind Turbine with a Bicycle Rim"
  description: "Verlinktes Referenzvideo über eine experimentelle Windturbine aus Fahrradteilen; Filmmaterial, Flügelmaterialien, Montage und elektrische Leistung wurden nicht unabhängig geprüft. Ein Werkbanktest belegt keine Sturmsicherheit im Freien: Überdrehzahl, Flügelfehlbelastungen, Maststabilität und Bremsen erfordern ein Gesamtsystem."
  url: "https://www.youtube.com/watch?v=TMhd3NPBtnU"
featured: false
readTime: 10
---

<aside class="article-warning" role="note">
<strong>Mit einem abgeschirmten, stationären Kleinspannungs-Generatorversuch beginnen – nicht mit einem frei laufenden Fahrradrad im Freien.</strong> Felgen, Speichen und Naben besitzen keine Windradzulassung für wechselnden Schub, Sturm und Überdrehzahl. Rotor, Turm, Absturzbereich und Abschaltsystem benötigen separate Prüfung. Keine improvisierten Blätter ungeschützt außen betreiben oder drehende Teile über eine frei zugängliche Handbohrmaschine antreiben.
</aside>

Ein Fahrradrad erscheint auf den ersten Blick wie die ideale Basis für eine kleine Windturbine: eine leichte Aluminiumfelge, reibungsarme Kugellager, symmetrische Speichen und eine Nabe, die für tausende Straßenkilometer ausgelegt ist. Diese Ähnlichkeit ist bestechend, führt jedoch häufig zu gravierenden Fehlannahmen.

Ein altes Fahrrad liefert hervorragende Spenderteile für physikalische Laborexperimente, ersetzt jedoch keineswegs eine durchdachte Windkraftkonstruktion.

Dieser Unterschied wird schlagartig sichtbar, sobald der Generator mit einer elektrischen Last verbunden wird. Ein Rotor, der sich im Leerlauf bei einer leichten Brise von 3 m/s rasant dreht, bleibt augenblicklich stehen oder wird drastisch abgebremst, sobald eine Glühlampe, ein Widerstand oder eine Ladeschaltung angeschlossen wird. Der Wind hat sich dabei nicht verändert: Der Generator erzeugt nun ein elektromagnetisches Gegenmoment, da elektrische Leistung zwingend mechanisches Drehmoment an der Welle erfordert.

Diesen physikalischen Zusammenhang zu verstehen, ist der wichtigste Lerneffekt jedes Kleinwindprojekts.

<span id="warum-fahrradteile-tauschen-und-wo-sie-versagen"></span>

## Warum Fahrradteile täuschen (und wo sie mechanisch versagen)

Um zu verstehen, warum Fahrradkomponenten im Wind Probleme bereiten, muss man die Lastrichtungen betrachten, für die sie konstruiert wurden:

1. **Radial- und Axialkräfte:** Fahrradnaben tragen im Fahrbetrieb sowohl radiale als auch gewisse axiale Lasten, je nach Lagerbauart. Ein Windrad bringt dauernden Schub und Biegemomente ein, die darüber hinausgehen können. 9/10-mm-Achsen verbiegen nicht automatisch; tatsächliche Kräfte und Ermüdung nachweisen.
2. **Speichenbelastung:** Speichen arbeiten überwiegend unter Zug, können über Felge und Vorspannung aber auch Seitenlasten übertragen. Angebaute Rotorblätter können außerplanmäßige Wechselkräfte, Unwucht und Risse verursachen. **Speichenbruch und Flattern sind mögliche, keine zwangsläufigen Folgen nach bestimmter Zeit.**
3. **Gyroskopische Kräfte:** Beim Schwenken eines Rotors entsteht näherungsweise $\boldsymbol{\tau}=\boldsymbol{\Omega}_{yaw}\times\mathbf L$ mit $\mathbf L=I\boldsymbol{\omega}$ und maximalem Betrag $I\omega\Omega_{yaw}$ bei senkrechten Achsen. Folgen hängen von Geometrie und Lagerung ab; **kein garantiertes sofortiges Gabelversagen**.

| Fahrradkomponente | Experimentelle Rolle | Reale physikalische und mechanische Grenze |
| --- | --- | --- |
| **Felge und Speichen** | Rotorblattträger / Testgeometrie | Anfällig für Biegewechsellasten quer zur Radebene und Speichenbruch |
| **Nabe und Lager** | Geschützte Tischprüfung | Zulässige kombinierte Lasten sind typabhängig; Dauerschub/Biegung gesondert prüfen |
| **Gabel und Rahmenrohre** | Prüfstandshalterung oder Montage | Nicht ausgelegt für dynamische Torsionsmomente bei Gierbewegungen |
| **Dynamo (Nabe oder Seitenläufer)** | Niederspannungs-Wechselstromquelle | Zu geringe Spannung bei niedrigen Drehzahlen; hohe Reibung bei Seitenläufern |
| **Kette und Ritzel** | Demonstration von Übersetzung | Rückwirkendes Generatordrehmoment, Schutz der Kette und reale Reibung zählen; keine feste 5–15-%-Verlustzahl |

<span id="elektromagnetischer-widerstand-und-stillstand"></span>

## Elektromagnetischer Widerstand: Warum der belastete Rotor stoppt

Ein leer laufender Rotor kann unter Last deutlich langsamer werden, aber **nicht jedes Rad dreht bei 3 m/s schnell und nicht jedes Licht stoppt die Maschine sofort**. Das Verhalten bestimmt der Schnittpunkt aus Rotor- und Generatorkennlinien.

Beim vereinfachten Permanentmagnetgenerator gilt für geeignet definierte Größen $T_{em}\approx k_t I$. Das ist **kein allgemeines exaktes Gesetz für jede Hubdynamo-Wechselstromlast**.

$$\text{Mechanische Wellenleistung: } P_{mech} = T_{aero} \cdot \omega$$

Bei offenem Stromkreis ist äußerer Laststrom annähernd null, jedoch bestehen Eisen-, Lager- und Luftverluste. Mit elektrischer Last steigt Gegenmoment nach Lenz, die Maschine muss aber nicht automatisch blockieren.

Wenn Generatordrehmoment die Wind-Antriebskraft übersteigt, sinkt die Drehzahl oder Rotor hält an. **Aerodynamischer Strömungsabriss ist nicht zwangsläufig die Ursache**. Leistung nur bei gemessener Drehzahl, Spannung, Strom und definierter Last bewerten.

<span id="generatorauswahl-und-drehzahlproblematik"></span>

## Generatorauswahl: Nabendynamo versus Permanentmagnet-Gleichstrommotor

Die Anpassung der Rotordrehzahl an die elektromagnetischen Anforderungen des Generators entscheidet über den Erfolg:

### 1. Nabendynamo (z. B. Shimano Nexus)
Ein **Nabendynamo mit Nennwert 6 V / 3 W** ist für eine definierte Fahrrad-Beleuchtungslast und Modellprüfgeschwindigkeit ausgelegt, **nicht als konstante Spannungsquelle**. Bei ca. **0,71 m Reifendurchmesser** entsprechen **15–20 km/h ungefähr 112–149 Radumdrehungen pro Minute** ($n=60v/(\pi D)$), **nicht 180–220 U/min**. Ein SON 28 erreicht den Nennwert bei passender 28-Zoll-Bereifung ungefähr bei 16 km/h.
- **Windbetrieb:** Ein 1-m-Rotor bei 4 m/s hat **nicht stets 80–120 U/min unter Last**; Drehzahl und Ausgangsspannung hängen von Flügel, Schnelllaufzahl, Generator und elektrischer Last ab. **2–3 V AC sind keine allgemeine Dynamo-Prognose**.
- **Gleichrichtung und Ladeschutz:** Zwei leitende Siliziumdioden im Brückengleichrichter haben strom-/temperaturabhängige Spannungsabfälle; **1,2–1,4 V bedeuten nicht automatisch 33–50 % Energieverlust**. Leistung unter realer Last messen, geeigneten Spannungsregler und Überspannungsschutz nutzen. Keine Lithiumbatterie direkt anschließen.

### 2. Kettenübersetzung und Gleichstrommotoren
Für einen Permanentmagnet-DC-Motor als Generator sind **gemessene Spannungskonstante, Wicklungswiderstand und Last** entscheidend. 800–1.500 U/min oder Übersetzung 1:4 bis 1:10 sind keine universellen Vorgaben; Übersetzungen erhöhen Gegenmoment und benötigen Schutz.
- **Rückwirkendes Drehmoment:** Eine Übersetzung kann Generatorwiderstand und Rastmoment am Rotor vergrößern, doch **Anlauf von 3 auf über 8 m/s bei 1:6 folgt nicht zwangsläufig**. Maschine, Regelung und Reibung bestimmen es.
- Regen und Schmutz erhöhen Kettenverschleiß, aber eine ungeschützte Kette **zerreißt nicht automatisch Speichennippel**. Außenanlagen benötigen eine gesondert geprüfte Rotor- und Antriebsstruktur.

<span id="historischer-hintergrund-speichenradturbinen"></span>

## Historischer Hintergrund: Die Speichenrad-Turbinen der 1970er Jahre

Der Begriff „Bicycle-Wheel Wind Turbine“ taucht in den 1970er Jahren während der Energiekrisen in den USA auf, bezeichnete jedoch hochgradig durchdachte Ingenieurprojekte:

- **1974 Clyde-Turbine:** Von Forschern der Virginia Tech als frühe Anwendung eines verspannten Speichenrades zum Wasserpumpen analysiert.
- **1975 Tests in Boulder (Colorado):** J. Saylor und E. Stein untersuchten Speichenrad-Windturbinen, dokumentiert in der Bibliographie der Colorado State University.
Die historischen Speichen-Turbinen der 1970er waren **eigens konstruierte Maschinen**, keine gesicherten Nachweise früher Schrottradprojekte oder für die Eignung aller Fahrradräder.

Heutige Hilfsprojekte können Altmaterial und unterschiedliche Generatortypen verwenden; **nicht alle nutzen zwangsläufig eisenlose Piggott-Generatoren**.

<span id="fehlerdiagnose-und-matrix"></span>

## Systematische Fehlermatrix und Abhilfen

| Beobachteter Fehler | Ursache | Technische Lösung |
| --- | --- | --- |
| **Rotor wird unter Last langsam** | Generatormoment kann Windmoment übersteigen | Nur am geschützten Prüfstand mit passender Last prüfen; Blätter nicht draußen anschieben. |
| **Start erschwert** | Rastmoment, Reibung, Übersetzung und Last; keine feste 7–8-m/s-Grenze | Generator-Kennlinien geschützt messen, keine universelle Übersetzungsregel. |
| **Speichen werden locker oder brechen** | Ungeprüfte Ermüdung durch Rotorblätter | Beschädigtes Rad aussondern; Streben beweisen keine mechanische Rotorfreigabe. |
| **Achse/Lager beschädigt** | Schub, Ausrichtung und Biegung können Grenzwerte überschreiten | Test stoppen, Lagerung fachlich bemessen; ein anderes Fahrradlager ist keine Zulassung. |
| **Rotor läuft im Sturm durch** | Ungeprüfter Überdrehschutz | Fernbleiben, Fachhilfe rufen; **kein Kurzschluss am laufenden Rotor, kein Seilfang oder Mastklettern**. |

<span id="sicherer-werkbanktest"></span>

## Protokoll für den sicheren Werkbanktest

Bevor Flügel geschnitten oder Mastkonstruktionen geschweißt werden, muss der Generator auf der Werkbank charakterisiert werden:

1. **Geschützter Prüfstand:** Kleinen Niederspannungsgenerator fest montieren und alle rotierenden Teile schützen. Hände und Kleidung fernhalten.
2. **Kontrollierter Antrieb:** Nur passende, ausgerichtete, zugelassene und vollständig verkleidete Kupplung benutzen. **Kein Gummischlauch mit Schellen an offener Handbohrmaschine oder Drehbank.**
3. **Drehzahl:** Berührungslos bei Drehzahlen innerhalb der Gerätegrenzen messen; **100–800 U/min ist keine allgemeine sichere Versuchsreihe**.
4. **Prüflast:** Widerstand nach Spannung, Strom, Wärme und Sicherung bemessen. **12-V-/21-W-Lampe oder 10-Ω-/50-W-Widerstand sind keine universellen Lasten**; keine Batterie direkt anschließen.
5. **Leistungsmessung:** Für DC $P=VI$, für reinen AC-Widerstand mit Effektivwerten; **$VI$ ist für beliebige AC-Lasten nicht zwangsläufig Wirkleistung**. Bohrmaschinen-Geräusch beweist kein Drehmoment.
6. **Temperatur:** Hinter Schutzgitter berührungslos prüfen, bei Grenzwert abbrechen. **10 Minuten sind kein universeller Dauerlauftest**. Vor Berühren abschalten und abkühlen lassen.

Fahrradteile eignen sich hervorragend, um die elektromechanischen Zusammenhänge der Kleinwindkraft im Experiment greifbar zu machen. Das Kriterium für ein gelungenes Projekt ist nicht das Versprechen kostenloser Energie, sondern die exakte messtechnische Erkenntnis der physikalischen Belastungsgrenzen.

## Quellen

- [U.S. Department of Energy — Small Wind Guidebook](https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook)
- [NREL — Tutorial of Wind Turbine Control](https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/)
- [Engineering for Change — Piggott Axial Flux Alternator Wind Turbine](https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/)
- [Re-Alliance — Wind Mobiles for Phone Charging](https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps)
- [Virginia Tech — Application of Wind in Large-Scale Electric Power Production](https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1)
- [Colorado State University — Energy from the Wind annotated bibliography](https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content)
- [ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines](https://www.osti.gov/servlets/purl/7315651/)
