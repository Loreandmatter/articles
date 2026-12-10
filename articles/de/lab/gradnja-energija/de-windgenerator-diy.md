---
title: "Windgenerator DIY — kleine Turbine aus Abfallmaterialien"
slug: "de-windgenerator-diy"
conceptId: "vetar-turbina-diy"
description: "Wissenschaftliche Physik von Kleinwindkraftanlagen, kubisches Leistungsgesetz, Betz-Limit, Schnelllaufzahl, Überdrehzahlschutz und Turmbau."
excerpt: "Die Windleistung wächst mit der dritten Potenz der Windgeschwindigkeit, was den Standort entscheidend macht. Meistern Sie Rotor-Aerodynamik, Betz-Gesetz, dynamische Bremsen und warum Dachanlagen selten rentabel sind."
legacyCategory: "energija"
era: lab
topic: "gradnja-energija"
subcategory: "energija"
year: 1976
yearDisplay: "1976 — Rocky Flats wurde als US-Test- und Forschungszentrum für Small Wind Energy Conversion Systems ausgewählt; nicht das Erfindungsjahr der Windturbine"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "research-context"
originDisplay: "Vereinigte Staaten — dokumentierter moderner Forschungskontext für kleine Windenergiesysteme in Rocky Flats; Windenergie und kleine Turbinen entwickelten sich international lange vor und nach diesem Meilenstein"
originCanonical: true
tags: ["Bauen", "Energie", "moderne Methoden", "Selbermachen", "Nachhaltigkeit", "Sicherheit"]
coverImage: "/images/de/lab/gradnja-energija/de-windgenerator-diy/cover.webp"
coverImageAlt: "Illustration eines Windgenerators"
gallery: []
related: ["vetrenjaca-bicikl", "solarni-panel-diy"]
language: "de"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "Gs3y-6CKT0E"
  title: "Small Wind Turbine: Success or Failure? Avoid These Mistakes"
  description: "Ein Video über Kleinwindkraftanlagen. Stromertrag hängt von Standortressourcen, Rotor-Aerodynamik und Regelsystemen ab; Sturmsicherung, Fundamentstatik und Blitzschutz erfordern fachgerechte Planung."
  url: "https://www.youtube.com/watch?v=Gs3y-6CKT0E"
featured: false
readTime: 11
sources:
  - title: "U.S. Department of Energy — Rocky Flats: A Proud Legacy, A New Beginning"
    url: "https://www.energy.gov/sites/prod/files/2020/06/f76/Rocky%20Flats%20History.pdf"
  - title: "U.S. Department of Energy — Small Wind Guidebook"
    url: "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook"
  - title: "NREL — National Wind Technology Center, ERDA/Rocky Flats history"
    url: "https://research-hub.nlr.gov/en/publications/national-wind-technology-center/"
  - title: "U.S. Department of Energy — Frequently Asked Questions on Small Distributed Wind Systems"
    url: "https://www.energy.gov/cmei/systems/frequently-asked-questions-small-distributed-wind-systems"
  - title: "IEC — IEC 61400-2:2013, Small Wind Turbines"
    url: "https://webstore.iec.ch/en/publication/5433"
  - title: "ICC-SWCC — Standards for Small Wind Turbines"
    url: "https://smallwindcertification.org/resources/standards/"
  - title: "ICC-SWCC — Certified Small Turbines and Comparable Ratings"
    url: "https://smallwindcertification.org/certified-small-turbines/"
  - title: "ICC-SWCC — Consumer FAQs and Certification Scope"
    url: "https://smallwindcertification.org/resources/faqs/"
---

<aside class="article-warning" role="note">
**Kleinwindrotoren und Masten können bei Böen, Ermüdung, Blitzschlag und Reglerfehlern lebensgefährlich versagen.** Abgerissene Blätter und kippende Masten gefährden Menschen. Dachmontage hat oft Turbulenz- und Schwingungsprobleme, ist aber nicht ohne Standortprüfung pauschal zu bewerten. Überdrehschutz, Abschaltung, Erdung, Statik und Genehmigungen müssen als Gesamtsystem nachgewiesen werden. Niemals einem unkontrolliert laufenden Rotor nähern.
</aside>

Selbstgebaute Kleinwindanlagen können wegen Turbulenz wenig Ertrag haben oder bei unzureichender Bemessung versagen, aber weder Nullertrag noch Sturmschaden sind unvermeidlich. Entscheidend sind geprüfter Rotor, Generator, Regelung, Mast und eine gemessene Windverteilung.

Der Grund liegt in der Physik der Fluiddynamik: Luft ist ein Medium mit geringer Dichte, und Windenergie ist extrem diffus sowie mathematisch kompromisslos. Eine funktionierende Kleinwindanlage ist kein umgedrehter Elektromotor, sondern ein hochbeanspruchtes aero-mechanisch-elektrisches System.

## Physik der Windenergie: Das kubische Leistungsgesetz und Betz-Limit

Anders als bei Photovoltaikanlagen, deren Ertrag linear mit der Sonneneinstrahlung wächst, folgt die im Windstrom enthaltene kinetische Leistung einem strengen **kubischen Geschwindigkeitsgesetz**:

$$P_{Wind} = \frac{1}{2} \rho A v^3$$

Hierbei ist $\rho$ die Luftdichte ($\approx 1,225\text{ kg/m}^3$ auf Meereshöhe bei $15\ ^\circ\text{C}$), $A$ die vom Rotor überstrichene Kreisfläche ($A = \pi R^2$) und $v$ die Windgeschwindigkeit in $\text{m/s}$.

### 1. Die Auswirkung der dritten Potenz ($v^3$)
Bei gleicher Luftdichte und Rotorfläche führt eine Verdopplung der **momentanen Windgeschwindigkeit zur achtfachen verfügbaren Windleistung**. Von 6 auf 4 m/s sinkt diese momentane Leistung um etwa 70 %. Daraus folgt **nicht automatisch ein achtfacher Jahresertrag**: Windverteilung, Leistungskurve sowie Ein-/Abschaltgeschwindigkeiten entscheiden.
Ein geschützter Standort kann viel weniger Jahresenergie liefern als ein freier Standort, doch 3–3,5 oder 6 m/s Jahresmittel bedeuten nicht automatisch Null- oder Spitzenerträge. Windverteilung in Nabenhöhe, Turbulenz und validierte Leistungskurve prüfen.

### 2. Das Betz-Limit ($C_p \le 59,3\%$)
1919 bewies der deutsche Physiker Albert Betz, dass kein Rotor dem Wind 100 % der Bewegungsenergie entziehen kann. Müsste die Luft ihre gesamte Energie abgeben, bliebe sie hinter dem Rotor bewegungslos stehen ($v_2 = 0$), was einen Rückstau erzeugen und das Nachströmen frischer Luft blockieren würde. Der theoretisch maximal erreichbare Leistungsbeiwert beträgt:

$$C_{p,max} = \frac{16}{27} \approx 0,593\quad (59,3\%)$$

Die Betz-Grenze $C_p\leq16/27$ begrenzt **aerodynamische Rotorleistung**, nicht den gesamten elektrischen Wirkungsgrad. Tatsächliche $C_p$-Werte hängen von Profil, Schnelllaufzahl und Betriebspunkt ab; Generator, Umrichter und Kabel erzeugen weitere Verluste. 0,25–0,38 oder 15–25 % sind **keine universellen Messwerte**.

| Turbinentyp | Rotordurchmesser ($D$) | Generatorbauart | Reales Rotor-$C_p$ | Jahresertrag (standortabhängig) | Typischer Einsatzbereich |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mikro-DIY-Turbine (Restteile)** | $1,0\text{--}1,5\text{ m}$ | Schrittmotor oder Kfz-Lichtmaschine | 0,15 – 0,22 | Standortabhängig: Windverteilung und geprüfte Leistungskurve nötig | Lerneffekte, kleine 12V-Batterie |
| **Axialfluss-PMG (Hugh-Piggott-Bauart)** | $1,8\text{--}3,0\text{ m}$ | Doppelrotor eisenlos mit Neodymmagneten | 0,28 – 0,35 | Standortabhängig: Windverteilung und geprüfte Leistungskurve nötig | Berghütten, autarke Inselsysteme |
| **Zertifizierte Kleinanlage (SWCC)** | $3,5\text{--}6,0\text{ m}$ | Direkt angetriebener PM-Synchrongenerator | 0,35 – 0,42 | Standortabhängig: Windverteilung und geprüfte Leistungskurve nötig | Landwirtschaft, Netzeinspeisung |
| **Urbane Dachturbine** | $0,8\text{--}1,2\text{ m}$ | Integrierter Kleingenerator | 0,10 – 0,18 | Standortabhängig: Windverteilung und geprüfte Leistungskurve nötig | Kaum wirtschaftlich wegen Wirbelzone |

**Zur Tabelle:** Rotorgrößen und Bauarten sind Beispiele, keine garantierten Leistungen. Jahres-kWh folgen nicht allein aus 5 m/s Durchschnitt oder Rotordurchmesser. Messdaten und geprüfte Hersteller-Leistungskurven verwenden.

## Rotor-Aerodynamik: Die Schnelllaufzahl (TSR)

Moderne Windkraftflügel arbeiten nicht nach dem Widerstandsprinzip, sondern erzeugen wie Tragflächen aerodynamischen **Auftrieb**. Die bestimmende Auslegungsgröße ist die **Schnelllaufzahl** (TSR oder $\lambda$):

$$\lambda = \frac{v_{Spitze}}{v_{Wind}} = \frac{\omega \cdot R}{v_{Wind}}$$

- **Niedrige Schnelllaufzahl ($\lambda \approx 1\text{--}2$):** Typisch für vielblättrige Western-Windräder zum Wasserpumpen (12–18 Blechflügel). Sie liefern ein enormes Anlaufdrehmoment zum Heben der Pumpenstange aus dem Stillstand, drehen aber extrem langsam und haben einen niedrigen $C_p$. Für Stromerzeugung sind sie ungeeignet.
- **Hohe Schnelllaufzahl ($\lambda \approx 5\text{--}7$):** Weltweiter Standard für 3-flüglige Stromrotoren. Mit präzisen Strömungsprofilen (z. B. NACA 4412) bewegen sich die Blattspitzen 5- bis 7-mal schneller als der Wind. Bei $10\text{ m/s}$ Wind fegen die Flügelspitzen mit $50\text{ bis }70\text{ m/s}$ ($180\text{--}250\text{ km/h}$) durch die Luft. Diese hohe Drehzahl erlaubt den Direktantrieb des Generators ohne anfälliges Getriebe.

## Überdrehzahlschutz: Das Überleben bei Orkan

Überdrehzahl erhöht Blatt- und Mastbeanspruchung; Fliehkraft hängt vom Quadrat der Drehzahl ab, Schub in erster Näherung vom Quadrat der Windgeschwindigkeit. **Watt ist eine Leistungseinheit, keine Kraft in Newton.** Mehr als 15 kW verfügbarer Windleistung bei Sturm sind keine „15 kW Kraft“. Benötigt werden bemessene Lastannahmen und geprüfte Abschaltfunktionen.

Vier bewährte Sicherungssysteme existieren:

1. **Passives Ausweichen (Furling):** Manche bewährten Systeme schwenken den Rotor mit versetzter Achse und gelenktem Leitwerk aus dem Starkwind. Die Wirkung hängt von Konstruktion und Prüfungen ab; **keine Furling-Variante ist automatisch universell ausfallsicher**.
2. **Elektrische Bremse/Phasenkurzschluss:** Ein geeigneter Permanentmagnetgenerator kann unter kontrollierten Bedingungen durch Phasenkurzschluss oder Bremswiderstand verzögert werden. **Ein Kurzschluss garantiert kein Stillsetzen** und kann Wicklung und Rotor überlasten. Niemals einen freien Sturmrotor durch improvisierten Live-Kurzschluss bremsen.
3. **Umleitung in Lastwiderstand:** Bei manchen Batteriesystemen verhindert ein passender Diversionsregler mit ausreichend belastbarem Lastwiderstand schädliche Ladezustände. Andere zertifizierte Konzepte nutzen andere Regelung. **Offener Stromkreis ist nicht für jedes System gleich gefährlich, und ein Lastwiderstand ist kein universeller Überdrehschutz.** Fehlerfälle müssen geprüft werden.
4. **Mechanische Bremse:** Falls vorgesehen, muss sie für kinetische Energie, Lastfälle und sichere Betätigung konstruiert sein. **Im Sturm weder Rotor noch Mast für Handbremsversuche betreten oder berühren.**

## Atmosphärische Grenzschicht und die 9-Meter-Regel

Der häufigste Aufstellungsfehler ist die Montage auf Gebäudedächern. Durch Bodenreibung, Bäume und Häuser bildet sich eine stark verwirbelte bodennahe Grenzschicht mit extremer Windschere.

> **DOE-Faustregel zur Standortwahl, keine IEC-61400-2-Vorgabe:**
> DOE empfiehlt als Orientierung etwa **9 m Abstand der untersten Blattspitze über Hindernissen** und nennt an verschiedenen Stellen **90 m** bzw. **150 m** Umfeld. Kein allgemeines Gesetz; Bauwerk, Turbulenz, Leitungen und lokale Regeln gesondert planen.

Dächer können Turbulenzen und Schwingungen auf das Gebäude übertragen, aber pauschale 25–40 % Ertragsverlust und absolute Verbote sind nicht belegt. Wind, Tragwerk und Schall fachlich prüfen; auch freistehende Masten brauchen Statik.

## Elektrische Auslegung: Axialfluss-Generatoren

Typische Fehlentscheidungen im Selbstbau:
- **Kfz-Lichtmaschinen:** Kfz-Lichtmaschinen mit Erregerwicklung benötigen Strom und oft hohe Drehzahl. **Erregerstrom und Ladebeginn hängen vom Modell ab**, nicht immer 2–4 A und 2.000–5.000 U/min.
- **Axialfluss-Permanentmagnetgenerator:** Eisenlose Axialflussmaschinen können Rastmoment reduzieren, garantieren aber **weder Nullreibung noch Anlauf bei 2,5–3 m/s**; Lager, Rotor, Wind und Regler sind entscheidend.

Der dreiphasige Wechselstrom wird über ein Erdkabel zum Fußpunkt geführt, dort gleichgerichtet und über einen Spezialregler mit Lastabwurf dem Speicher zugeführt.

## Historische Entwicklung: Von Brush bis Rocky Flats

Die Kleinwindenergie blickt auf wegweisende Pionierleistungen zurück:
- **Charles F. Brush (1888, Cleveland, USA):** Baute die erste automatisch betriebene Windturbine zur Stromerzeugung. Ein 17-Meter-Rotor aus 144 Zedernholzlamellen trieb einen 12-kW-Dynamo, der 408 Akkumulatorenzellen im Villenkeller speiste.
- **Poul la Cour (1891, Askov, Dänemark):** Wegbereiter der aerodynamischen Rotorblätter. Er wies im Windkanal nach, dass schlanke Flügel mit aerodynamischem Auftrieb weit effizienter arbeiten als vielblättrige Widerstandsräder.
- **Jacobs Wind Electric (1930er-Jahre, USA):** Stellte über 30.000 dreiflüglige Windgeneratoren mit Fliehkraftregler her, die abgelegene Farmen vor der Elektrifizierung versorgten.
- **Rocky Flats (1976):** Die **ERDA** begann **1976** in Rocky Flats mit Rockwell das Kleinwind-Forschungsprogramm. Das **DOE nahm erst 1977 die Arbeit auf**; IEC 61400-2 entstand später.

## 5-Stufen-Fehlerdiagnose und Störungsbeseitigung

| Schadensbild / Symptom | Ursache | Falsche Reaktion | Fachgerechte Behebung |
| :--- | :--- | :--- | :--- |
| **1. Rotor fails to start** | Rastmoment (*Cogging*) des Generators zu hoch oder Blattanstellwinkel zu flach. | Anschieben des Rotors von Hand. | Berührungsfrei diagnostizieren, nur Prüfstand |
| **2. Stator overheating** | Überlastbetrieb bei Starkwind ohne Lastabwurf; zu dünner Kupferlackdraht. | Weiterlaufenlassen unter Maximallast. | Abstand halten, freigegebenes Fernstoppen und Fachservice |
| **3. Tower vibration** | Unwucht der Rotorblätter (Gewicht oder Profilierung); lose Abspannseile. | Wahlloses Nachspannen einzelner Seile. | Gefahrenbereich sperren; erst nach Stillstand fachlich prüfen |
| **4. Unstable tail** | Mast steht zu tief in Baumturbulenz; Hebelarm der Windfahne zu kurz. | Festschweißen der Windfahne. | Standort und Furling-Geometrie fachlich prüfen |
| **5. Runaway rotor** | Reglerdefekt; Leitungsunterbrechung zur Batterie bei Sturm. | Versuch, drehende Blätter mit Seilen zu fangen. | Absperren und Notdienst rufen; kein Live-Kurzschluss im Sturm |

## Checkliste vor dem Projektstart

1. **Windressource:** Windstatistik und geprüfte Leistungskurve mit Kosten vergleichen; **4,5 m/s ist keine feste Wirtschaftlichkeitsgrenze**.
2. **Fallzone:** Abstände für Mastfall, Blattwurf, Eis und Leitungen nach Standort ermitteln; **110 % Masthöhe ist kein universeller Schutzradius**.
3. **Geprüftes Stoppen:** Verhalten bei Starkwind, Lastverlust und Reglerfehlern prüfen; **Furling und Kurzschluss ergeben nicht automatisch zwei unabhängige sichere Stopps**.
4. **Erdung und Blitzschutz:** Erdung, Potentialausgleich und Blitzschutz nach örtlichen Regeln; **unter 10 Ohm allein reicht nicht als Sicherheitsnachweis**.
