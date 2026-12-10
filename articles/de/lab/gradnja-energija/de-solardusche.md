---
slug: "de-solardusche"
conceptId: "solarni-tus"
title: "Solardusche — Physik, Thermik, Legionellen und hydrostatischer Druck"
description: "Funktionsweise einer mobilen Solardusche: Absorber-Wärmebilanz, hydrostatischer Druck, Strömungsdynamik, Verbrühschutz und mikrobiologische Legionellen-Prävention."
excerpt: "Eine Solardusche vereint Kollektor, Wärmespeicher und hydrostatische Druckhöhe. Erfahren Sie mehr über Erwärmungsphysik, Verbrühungsrisiken bei 60 °C, Legionella pneumophila und sichere Handhabung."
coverImage: "/images/de/lab/gradnja-energija/de-solardusche/cover.webp"
coverImageAlt: "Solardusche mit schwarzen Schläuchen auf einem Dach installiert"
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1977
yearDisplay: "1977 — deutsche Patentanmeldung für eine mobile Duscheinheit mit solar erwärmtem Wasser, Kollektorrohren, Verglasung und Heiß-/Kaltmischung; frühe dokumentierte Solardusche, nicht der Ursprung der Solarthermie"
region: "Europe"
country: "Germany"
originDisplay: "Deutschland — eine Patentanmeldung von 1977 dokumentiert eine mobile Dusche, die Duschwasser direkt mit Sonnenenergie erwärmt; tragbare Beutel und andere Outdoor-Formen folgen später"
originCountries: ["Germany"]
originBasis: "documented-context"
originCanonical: true
language: "de"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "JC0oKbPmpsQ"
  title: "Building a Homemade Solar Shower"
  description: "Verlinktes Video zu einer selbstgebauten solarbeheizten Dusche; Originalaufnahmen, Tankbauart und konkrete Schritte wurden nicht unabhängig geprüft. Gespeichertes Wasser kann überhitzen oder stagnieren und Verbrühungs- sowie Keimrisiken schaffen; Mischung, Wartung und Hygiene sind wichtig. Das Video bestätigt weder Druckfestigkeit noch Trinkwasser- oder Installationssicherheit."
  url: "https://www.youtube.com/watch?v=JC0oKbPmpsQ"
readTime: 11
tags: ["Bauen", "Energie", "Solarthermie", "Außendusche", "Camping", "Wassersicherheit"]
gallery: []
related: ["solarni-bojler", "solarni-kolektor-rast"]
sources:
  - title: "Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating"
    url: "https://patents.google.com/patent/DE2724513A1/en"
  - title: "FSEC/UCF — Showering in the Sun"
    url: "https://stars.library.ucf.edu/fsec/517/"
  - title: "U.S. Department of Energy — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "CDC — Public Health Strategies for Legionella Control"
    url: "https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html"
  - title: "CDC — How Legionella Spreads"
    url: "https://www.cdc.gov/legionella/causes/index.html"
  - title: "U.S. National Park Service — How to Maintain Personal Hygiene While Camping"
    url: "https://www.nps.gov/articles/hygienewhilecamping.htm"
  - title: "Kendrick et al. — Preventing Childhood Scalds Within the Home"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/"
---

<aside class="article-warning" role="note">
**Kritische Sicherheitswarnungen: Schwere Verbrühungen, Legionellen-Infektionen und mechanischer Absturz:**
1. **Verbrühung:** Wasser in einem Solarduschbeutel kann gefährlich heiß werden, doch **55–65 °C sind kein garantierter Temperaturbereich** für alle Modelle. Temperatur vor Hautkontakt messen und prüfen, besonders bei Kindern.
2. **Legionellenrisiko:** Warmes Stagnationswasser und Biofilm begünstigen Keime. Laut CDC wachsen Legionellen besonders bei **25–45 °C**, mit möglichem Wachstum um 20 °C; allein die Wassertemperatur beweist keine Kontamination.
3. **Hängende Last:** 20 L Wasser wiegen etwa 20 kg, 30 L etwa 30 kg, zuzüglich des Beutels. Nur geeignete, für die gefüllte Last ausreichend geprüfte Befestigungen verwenden; improvisierte Zeltstangen und schwache Äste meiden.
</aside>

Eine tragbare Solardusche gilt im Campingbereich oft als simpelste Ausrüstung: ein schwarzer Beutel, ein flexibler Schlauch und ein Duschkopf. Aus Sicht der Thermodynamik und Strömungsmechanik erfüllt dieser flexible Behälter jedoch drei anspruchsvolle, gekoppelte Funktionen:
1. **Solarer Flachkollektor:** Er absorbiert die solare Strahlung und wandelt elektromagnetische Energie in Wärme um.
2. **Sensibler Wärmespeicher:** Er speichert die eingetragene Wärmeenergie in der Wärmekapazität der Wassermasse.
3. **Hydrostatische Druckhöhe:** Durch den Höhenunterschied zwischen Wasserspiegel und Duschkopf erzeugt er den erforderlichen Fließdruck für eine pumpenlose Entnahme.

Das Verständnis dieser physikalischen Wirkzusammenhänge erklärt, warum ein Beutel an einem Tag nur ein lauwarmes Rinnsal liefert, an einem anderen jedoch gefährlich heißes Wasser abgibt.

## Thermodynamik der solaren Erwärmung: Die Wärmebilanz

Die Erwärmung der Wassermasse ($M$) im Beutel folgt der fundamentalen Gleichung für sensible Wärme:

$$Q = M \cdot C_p \cdot \Delta T$$

wobei:
- $M$ die Wassermasse ($\text{kg}$, wobei $1\text{ L} \approx 1\text{ kg}$),
- $C_p$ die spezifische Wärmekapazität von Wasser ($4186\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T$ der Temperaturanstieg ($T_{\text{Ende}} - T_{\text{Anfang}}$ in $\text{K}$ oder $^\circ\text{C}$) ist.

Um einen standardmäßigen 20-Liter-Beutel von anfänglichen $18\,^\circ\text{C}$ auf angenehme $42\,^\circ\text{C}$ zu erwärmen ($\Delta T = 24\,^\circ\text{C}$), wird folgende Wärmemenge benötigt:

$$Q = 20\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 24\text{ K} \approx 2{,}01 \times 10^6\text{ J} \approx 0{,}56\text{ kWh}$$

### Die Wärmestrombilanz
Die reale Erwärmungsgeschwindigkeit wird durch den Netto-Wärmestrom bestimmt:

$$\dot{Q}_{\text{netto}} = \dot{Q}_{\text{absorbiert}} - \dot{Q}_{\text{Konvektion}} - \dot{Q}_{\text{Strahlung}} - \dot{Q}_{\text{Leitung}}$$

1. **Solare Absorption ($\dot{Q}_{\text{absorbiert}} = I \cdot A \cdot \alpha$):**
   Die mit Rußpigmenten (Carbon Black) eingefärbte PVC- oder TPU-Folie weist einen Absorptionsgrad von $\alpha \ge 0{,}90$ auf. Ein flach liegender 20-L-Beutel besitzt eine Projektionsfläche von ca. $A \approx 0{,}25\text{ m}^2$. Bei wolkenlosem Sommerhimmel mit einer Bestrahlungsstärke von $I = 800\text{ W/m}^2$ treffen rund $180\text{ W}$ Strahlungsleistung auf die Oberfläche.
2. **Wärmeableitung in den Untergrund ($\dot{Q}_{\text{Leitung}} = k \cdot A \cdot \frac{\Delta T}{\Delta x}$):**
   Eine kalte oder feuchte Unterlage kann dem Duschbeutel Wärme entziehen. Eine geeignete isolierende Matte kann diesen Verlust verringern; eine konkrete Endtemperatur oder Aufheizzeit lässt sich daraus nicht allgemein vorhersagen, da Sonne, Wind, Wassermenge und Material mitwirken.
3. **Windbedingte Abkühlung:** Luftströmung verstärkt oft die Konvektion, aber **5 m/s führt nicht bei jeder Geometrie zu genau doppeltem Wärmeverlust**.

## Hydrostatik und schwerkraftgetriebene Strömung

Eine mobile Solardusche besitzt keine elektrische Druckpumpe. Der gesamte Fließdruck resultiert aus der hydrostatischen Wassersäule nach dem Torricelli-Prinzip:

$$\Delta P = \rho \cdot g \cdot \Delta h$$

wobei:
- $\rho \approx 1000\text{ kg/m}^3$ die Dichte des Wassers ist,
- $g = 9{,}81\text{ m/s}^2$ die Erdbeschleunigung ist,
- $\Delta h$ die vertikale Höhendifferenz zwischen Wasserspiegel im Beutel und Duschkopf ($\text{m}$) darstellt.

```
       [Aufhängepunkt (Traglast > 50 kg)]
                     |
               +-----------+
               |  BEUTEL   |  Wasserspiegel (h1)
               |  20 L     |
               +-----+-----+
                     |
                     |  Δh = Höhendifferenz (h1 - h2) ≈ 1,5–2,0 m
                     |  ΔP = ρ·g·Δh ≈ 0,15–0,20 bar
                     |
               +-----+-----+
               | DUSCHKOPF |  Düsenaustritt (h2)
               +-----------+
                     |
                     v  Wasserstrahl (Durchfluss abhängig von Höhe und Düse)
```

Befindet sich der Beutel $1{,}5\text{ m}$ über dem Duschkopf, beträgt der statische Vordruck:

$$\Delta P = 1000\text{ kg/m}^3 \cdot 9{,}81\text{ m/s}^2 \cdot 1{,}5\text{ m} \approx 14\,715\text{ Pa} \approx 0{,}15\text{ bar}$$

Im Vergleich dazu liefert eine Hauswasserleitung **2 bis 4 bar** (das 15- bis 30-Fache).

### Druckverluste und Strömungsabriss
Bei einem **beispielhaften Höhenunterschied von 1,5 m** ergibt sich idealisiert etwa **0,15 bar**; der reale Druck hängt von der Höhe ab und Strömungsverluste mindern den Durchfluss.
- **Schlauchdurchmesser:** Schläuche mit nur 6 mm Innendurchmesser erzeugen erhebliche Reibungsverluste. Schläuche mit 10 bis 12 mm lichter Weite verringern den Druckabfall drastisch.
- **Schlauchknicke:** Ein abgeknickter, durch Wärme erweichter Vinylschlauch erzeugt einen lokalen Verlustbeiwert ($K_{\text{Knick}} \gg 10$), der den Wasserfluss bei Schwerkraftbetrieb vollständig blockiert.
- **Duschkopf:** Einen für geringe Schwerkraftdrücke geeigneten Aufsatz wählen. Durchfluss hängt von Höhe, Schlauch, Armaturen und Restwasser ab; **2,5–3,5 L/min sind nicht allgemein garantiert**.

## Mikrobiologie: Legionellen und Hygiene bei Warmwasserstagnation

Die Annahme, dass Sonnenlicht im geschlossenen Beutel Keime abtötet, ist ein gefährlicher Trugschluss.

1. **Wachstumsbedingungen:** Legionellen können in warmem Wasser und Biofilmen wachsen. CDC nennt **25–45 °C** als günstigen Bereich und mögliches Wachstum schon um 20 °C; nicht jeder Beutel ist automatisch belastet.
2. **Übertragungswege:** Infektion ist durch Einatmen belasteter Aerosole oder Aspiration möglich. **Nicht jeder relevante Tropfen muss unter 5 µm** groß sein. Längere Zeit stehendes Wasser nicht versprühen.
3. **Hygiene- und Betriebsvorschriften:**
   - Befüllen Sie den Beutel ausschließlich mit einwandfreiem Trink- oder sauberem Brunnenwasser.
   - Benutztes warmes Wasser nicht über Nacht oder tagelang lagern. Geruch und Aussehen **beweisen weder das Vorhandensein noch die Abwesenheit von Legionellen**.
   - Nach der Verwendung Beutel, Schlauch und Brause entleeren und nach Herstellerangaben offen trocknen; nicht mit dem Mund in Wasseranschlüsse blasen.
   - Reinigen oder desinfizieren Sie Beutel, Schlauch und Brause nur mit den vom Hersteller für das Material zugelassenen Mitteln und der angegebenen Einwirkzeit. Keine pauschale Chlorbleich-Dosierung verwenden und Reinigungsmittel niemals mischen; bei nicht entfernbaren Belägen das Produkt ersetzen.

## Schritt-für-Schritt-Protokoll: Aufbau und sichere Nutzung

1. **Sichtprüfung vor dem Befüllen:** Kontrollieren Sie Schweißnähte, Haltegriffe, Einfülldichtungen und Schlauchkupplungen. Entsorgen Sie Beutel, deren Weichmacher durch UV-Strahlung verflüchtigt sind (klebrige, verfärbte oder brüchige Folie).
2. **Befüllen:** Sauberes Wasser verwenden und Füllgrenzen des Herstellers beachten; **85–90 % sind keine universelle Vorschrift**.
3. **Sonnenplatz:** Beutel sicher auf eine saubere, sonnenbeschienene Unterlage legen. Dämmmatten können Wärmeverluste mindern, sind aber **nicht immer erforderlich**.
4. **Ausrichtung:** Gegen die Sonne ausrichten und gegen Abrutschen sichern. Optimaler Winkel hängt von Ort und Jahreszeit ab; **20–30° mit 15–20 % Gewinn gelten nicht allgemein**.
5. **Temperaturkontrolle vor dem Aufhängen:** Kneten Sie den Beutel vorsichtig durch, um thermische Schichtung aufzulösen (heißes Wasser steigt nach oben, kaltes sinkt zum Auslass). Prüfen Sie die Temperatur mit einem Einstechthermometer. Liegt sie über 43 °C, füllen Sie kaltes Wasser nach oder kühlen Sie den Beutel im Schatten ab.
6. **Befestigung:** Geprüftes Gestell oder ausreichend tragfähigen Anker verwenden. **Baumäste nicht durch Anhängen des eigenen Körpergewichts prüfen**; keine schwere Last über dem Duschenden aufhängen.
7. **Sicheres Heben:** Schwere gefüllte Beutel nicht ohne geeignete Hebevorrichtung und geprüften Träger über Kopfhöhe bewegen. Niemals am Schlauch ziehen; gegebenenfalls ein kleineres Modell verwenden.
8. **Standplatz vorbereiten:** Legen Sie einen Lattenrost, eine Holzmatte oder sauberen Kies aus, um nicht im abfließenden Schlamm zu stehen.
9. **Abwasser:** Lokale Vorschriften beachten. Häufig empfiehlt der US National Park Service Duschen mit Seife mindestens **200 Fuß (etwa 61 m)** entfernt von Gewässern und Lagerplätzen. Biologisch abbaubare Seife gehört nicht in Bäche und Seen.
10. **Nach Gebrauch:** Beutel, Schlauch und Brause entleeren, nach Herstellerangaben reinigen und offen trocknen lassen. **Nicht mit dem Mund in den Trinkwasser-Schlauch blasen**; bei nicht entfernbaren Ablagerungen ersetzen.

## Fehlerdiagnose und Betriebsstörungen

| Problem | Ursache | Technische Lösung |
| --- | --- | --- |
| **Wasser bleibt lau** | Bewölkung, Wind, Lage und Wärmeverluste möglich | Sonneneinstrahlung und Unterlage prüfen, keine einzelne Ursache unterstellen |
| **Schwacher Wasserstrahl** | Höhe, Knick, Ventil oder Brause verengt | Bei abgestelltem Wasser prüfen; Beutel nicht auf unsichere Aufhängung höher setzen |
| **Temperatur wechselt plötzlich** | Mögliche Schichtung im Beutel | Wasser nach Vorgabe mischen, Auslasstemperatur messen, bei Hitze abbrechen |
| **Muffiger Geruch oder Schleim** | Mögliches Biofilmwachstum; Geruch identifiziert Legionellen nicht | Nicht verwenden; nur nach Herstelleranweisung desinfizieren oder Beutel ersetzen |
| **Aufhängeöse oder Griff reißt unter der Last aus** | UV-bedingte Versprödung des Kunststoffs kombiniert mit dynamischer Überlastung. | Keine Reparaturversuche; Beutel ersetzen; Ausrüstung bei Nichtgebrauch lichtgeschützt lagern. |

## Historische Entwicklung: Vom Mobilkollektor 1977 zum modernen Duschbeutel

Die deutsche Patentanmeldung **DE2724513A1 (1977)** dokumentiert eine frühe transportable solarbeheizte Dusche. Sie **beweist nicht die Erfindung der ersten Solardusche weltweit**.

Das deutsche Patent beschrieb eine transportable Duschstation mit sonnenbeheizten Kollektorrohren unter einer transparenten Abdeckung, deren entscheidende Neuerung eine **Mischarmatur zur Kaltwasserbeimischung** war. Die Entwickler erkannten früh das thermodynamische Kernproblem: Der Kollektor muss maximale Hitze sammeln, die Haut des Benutzers verträgt jedoch nur eng begrenzte physiologische Temperaturen.

In den 1980er Jahren ermöglichte die Weiterentwicklung flexibler, UV-beständiger Polymere die Konstruktion aufrollbarer Beutel. Ein chinesisches Gebrauchsmuster aus dem Jahr **1987** definierte die moderne Bauform des faltbaren Solarduschbeutels mit integriertem Schlauch. Umfassende Prüfungen des *Florida Solar Energy Center* (FSEC) im Jahr 2005 bestätigten, dass diese drucklosen Schwerkraftsysteme überraschend hohe thermische Wirkungsgrade erzielen, sofern Hygiene und Temperaturkontrolle strikt eingehalten werden.

## Quellen

- [Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating](https://patents.google.com/patent/DE2724513A1/en)
- [FSEC/UCF — Showering in the Sun](https://stars.library.ucf.edu/fsec/517/)
- [U.S. Department of Energy — Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
- [CDC — Public Health Strategies for Legionella Control](https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html)
- [CDC — How Legionella Spreads](https://www.cdc.gov/legionella/causes/index.html)
- [U.S. National Park Service — How to Maintain Personal Hygiene While Camping](https://www.nps.gov/articles/hygienewhilecamping.htm)
- [Kendrick et al. — Preventing Childhood Scalds Within the Home](https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/)
