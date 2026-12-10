---
title: "Solarer Wassermonitor — autarke Tankfüllstandsmessung"
slug: "de-solarer-wassermonitor"
conceptId: "solarni-monitor-vode"
description: "So entsteht ein solarbetriebener Wasserstandsmonitor für entfernte Tanks oder Reservoirs: Sensor wählen, Referenz definieren, kalibrieren, Energiebedarf messen, veraltete Daten sichtbar machen und Monitoring von Pumpensteuerung trennen."
excerpt: "Ein guter Solarmonitor ist nicht nur ein Sensor an einer Batterie. Er verbindet Wasseroberfläche, Messung, Logger, Solarversorgung, Zeitstempel und Alarm — mit sichtbarer Kalibrierung und Fehlerzuständen."
legacyCategory: "voda"
era: "lab"
topic: "voda-sistemi"
subcategory: "monitoring"
year: 1996
yearDisplay: "1996 — eine NOAA-Pegelstation in Yaupon Beach, North Carolina, dokumentiert Solarpanel, Sutron-8200-Pegelgerät und angeschlossenen Wasserstandssensor; frühe direkt dokumentierte Feldinstallation, nicht Erfindung des solaren Wassermonitorings"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Vereinigte Staaten — NOAAs Yaupon-Beach-Aufzeichnung von 1996 dokumentiert direkt eine solarbetriebene Wasserstandsanlage; frühere Hydrometrie und solarbetriebene Umweltlogger existierten in anderen Kontexten"
originCanonical: true
tags: ["Wasser", "Wassersysteme", "Wasserstand", "Solarenergie", "Fernüberwachung", "Sensoren", "Datenlogger"]
coverImage: "/images/de/lab/voda-sistemi/de-solarer-wassermonitor/cover.webp"
coverImageAlt: "Solarer Wassermonitor"
gallery: []
sources:
  - title: "NOAA — Yaupon Beach Tide Station Note, 1996"
    url: "https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf"
  - title: "NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide"
    url: "https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf"
  - title: "NOAA — Guidance for Capturing Water Levels, 2025"
    url: "https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf"
  - title: "U.S. Geological Survey — How the USGS Monitors Water"
    url: "https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water"
  - title: "U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment"
    url: "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf"
  - title: "Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System"
    url: "https://www.sciencedirect.com/science/article/pii/S0920548922000113"
  - title: "U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "de"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
featured: false
video:
  youtubeId: "qbyozevxLK4"
  title: "I Built a Solar-Powered Water Tank Level Sensor"
  description: "Verlinktes Video zu einem solarbetriebenen Tankfüllstandmonitor; Originalaufnahmen, Bauteile und Messleistung wurden nicht unabhängig geprüft. Sensorwerte erfordern Kalibrierung und Wartung, Außenelektronik Wetterschutz und elektrische Sicherung. Eine Füllstandsanzeige bestätigt weder Trinkwasserqualität noch ausfallsicheren Überlaufschutz."
  url: "https://www.youtube.com/watch?v=qbyozevxLK4"
readTime: 12
related: []
---


<aside class="article-warning" role="note">
<strong>Dieser Monitor dient zur Beobachtung und für geprüfte Alarme, nicht als einziger Schutz gegen Überlauf, Trockenlauf von Pumpen oder den Ausfall einer Trinkwasserversorgung.</strong> Halten Sie den Aufbau niedervoltig, verwenden Sie einen geschützten Akkupack und einen kompatiblen Laderegler und bringen Sie Elektronik nur dann ins Wasser, wenn sie ausdrücklich für diese Installation zugelassen ist. Betreten Sie keinen Tank, keine Zisterne und keinen engen Raum zur Montage oder Wartung eines Sensors. Automatische Pumpen- oder Ventilsteuerung benötigt unabhängige Fail-safe-Schutzfunktionen und eine separate Auslegungsprüfung.
</aside>

Ein abgelegener Tank kann unbemerkt versagen.

Der Wasserstand sinkt, doch niemand sieht es. Ein Schwimmer klemmt. Die Funkverbindung fällt aus. Ein kleiner Akku entlädt sich drei bewölkte Tage lang. Das Dashboard zeigt weiterhin den Wert von gestern und sieht völlig normal aus.

Darum ist ein nützlicher solarer Wassermonitor nicht nur Sensor plus Panel.

Er ist eine Kette:

**Wasseroberfläche → Sensor → Rohwert → Referenz/Kalibrierung → Logger → Akku/Solarversorgung → lokaler Datensatz → Kommunikation → Zeitstempel/Status → menschliche Entscheidung**

Wenn ein Glied ausfällt, sollte der Monitor diesen Ausfall sichtbar machen, statt daraus einen glaubwürdigen Wasserstand zu erzeugen.

<span id="was-dieser-artikel-behandelt"></span>

## Was ein Wasserstandsmonitor leisten kann

Ein **netzunabhängiger Wasserstandsmonitor** liefert Messwerte und Statusinformationen.

Eine brauchbare Messkette umfasst:
- Niveau in Tank, Zisterne, Brunnen oder Reservoir messen;
- Auswahl zwischen berührungsloser, Druck- und mechanischer Messung;
- Rohdistanz oder Druck in einen sinnvollen Wasserstand umrechnen;
- Kalibrierung gegen eine physische Referenz;
- Logger mit Solar plus Akku versorgen;
- lokale Aufzeichnung und optionale Fernkommunikation;
- Zustände mit veralteten Daten, niedrigem Akkustand und Sensorfehlern;
- praktische Inbetriebnahme und Wartung.

Separate Systeme sind erforderlich für:
- Solarpumpen;
- Bewässerungssteuerung;
- Wasserqualitätssensorik;
- Trinkwasseraufbereitung;
- automatische Pumpenverdrahtung;
- Hochwasserschutz.

Ein Pegelmonitor kann diese Systeme informieren, ist aber nicht dasselbe System.

## Mit der Wasserfrage beginnen, nicht mit der Elektronik

Bevor Sie einen Sensor wählen, klären Sie, was Sie wirklich wissen müssen.

Bei einem Tank kann die nützliche Frage lauten:
- „Ist genug Wasser für morgen vorhanden?“
- „Hat der Tank aufgehört, sich zu füllen?“
- „Nähert sich der Pegel dem Überlauf?“
- „Wie schnell nimmt der Vorrat ab?“

Solche Fragen brauchen nicht immer Millimeterauflösung.

Bei Brunnen, Fluss oder Reservoir kann dagegen ein fester Bezugspunkt und eine nachvollziehbare Höhenlage der Wasseroberfläche erforderlich sein.

Diese Unterscheidung verändert Sensor, Installation und Kalibrierverfahren.

Eine Hobbyanzeige mit **63%** kann für einen Haustank nützlich und für hydrologische Aufzeichnungen trotzdem ungeeignet sein.

## Drei praktische Sensorfamilien

### Berührungslos: Ultraschall oder Akustik

Ein Sensor über dem Wasser misst die Distanz zur Oberfläche.

**Sinnvoll wenn:**
- der Tank eine freie vertikale Sicht-/Messstrecke bietet;
- Wasserkontakt unerwünscht ist;
- der Kopfraum von oben zugänglich ist.

**Achten Sie auf:**
- Kondensation auf der Sensorfläche;
- Schaum;
- Turbulenz;
- innere Streben oder Rohre;
- schmale Tanks mit unerwünschten Reflexionen;
- minimale/maximale Messdistanz;
- Temperatureinflüsse.

Praxisprojekte zeigen immer wieder, dass ein Sensor, der auf einer trockenen Werkbank stabil arbeitet, im feuchten Tankkopfraum unruhig werden kann. Das ist eine Designfrage zum Testen und sollte nicht später durch blindes Mitteln versteckt werden.

### Tauchbarer Druckaufnehmer

Ein Drucksensor nahe dem Boden schätzt die Wassertiefe aus dem hydrostatischen Druck.

**Sinnvoll wenn:**
- die Oberfläche von oben schwer messbar ist;
- Tank oder Brunnen tief ist;
- eine geschützte Unterwasserinstallation praktisch ist.

**Achten Sie auf:**
- belüftete gegenüber absoluten Sensoren und deren Kompensation;
- Kabelzug;
- Sediment;
- Verschmutzung;
- Drift;
- Materialverträglichkeit mit dem Wasser;
- atmosphärische Druckkorrektur, falls erforderlich.

### Schwimmer, Wellengeber oder Grenzschalter

Ein Schwimmer folgt dem Wasser mechanisch.

**Sinnvoll wenn:**
- ein einfaches Hoch-/Niedrig-Signal genügt;
- die Oberfläche ruhig ist und freie Bewegung möglich ist;
- mechanische Einfachheit wichtig ist.

**Achten Sie auf:**
- Schmutz;
- Klemmen;
- Verschleiß von Seil/Führung;
- mechanische Hindernisse.

Der „beste“ Sensor ist der, dessen Fehlerbilder zum tatsächlichen Tank passen.

## Der Referenzpunkt gehört zum Instrument

Ein Sensor-Rohwert ist noch kein brauchbarer Wasserstand.

Für einen Ultraschallsensor definieren Sie zwei physische Distanzen:

- **d_empty** = Distanz von der Sensorfläche bis zum niedrigsten nutzbaren Wasserstand;
- **d_full** = Distanz von der Sensorfläche bis zum höchsten nutzbaren Wasserstand.

Für die aktuell gemessene Distanz **d** kann ein einfacher geradwandiger Tank verwenden:

**fraction full = (d_empty − d) / (d_empty − d_full)**

danach:

**percent full = 100 × fraction full**

Begrenzen Sie erst nach einer Plausibilitätsprüfung auf 0–100%. Ein defekter Sensor mit absurdem Rohwert soll **FAULT** liefern, nicht „0%“.

Bei einem unregelmäßig geformten Tank ist Pegel nicht proportional zum Volumen. Verwenden Sie eine Herstellertabelle, eine gemessene Kalibrierkurve oder einen anderen verifizierten Zusammenhang.

## Einen Monitor bauen, der „ich weiß es nicht“ sagen kann

Jeder Datensatz sollte mehr als nur den Pegel enthalten.

Ein nützliches Paket enthält:
- Wasserstand oder Rohdistanz/-druck;
- Zeitstempel;
- Akkuspannung oder -status;
- Sensorstatus;
- Kommunikationsstatus;
- optional Panel-/Ladestatus;
- Firmware-/Gerätekennung bei mehreren Knoten.

Definieren Sie sichtbare Zustände:

| Zustand | Bedeutung |
|---|---|
| VALID | Messwert hat Bereichs- und Frischeprüfung bestanden |
| STALE | letzter guter Messwert ist älter als das erlaubte Intervall |
| SENSOR_FAULT | fehlender, unplausibler oder außerhalb des Bereichs liegender Sensorwert |
| LOW_BATTERY | Energiereserve liegt unter der gewählten Betriebsgrenze |
| COMMS_LOST | lokale Daten können existieren, Fernübertragung ist aber ausgefallen |

Das ist wichtig, denn **Stille ist kein Wasserstand**.

## Ein repräsentativer Niedervolt-Aufbau

Ein praktisches erstes System kann verwenden:

- einen standortgerechten Wasserstandssensor;
- stromsparenden Logger oder Mikrocontroller;
- lokalen nichtflüchtigen Speicher;
- optional Funk/LoRa/Mobilfunk;
- werkseitigen Solar-Laderegler passend zum Akku;
- geschützten wiederaufladbaren Akkupack;
- PV-Modul;
- Sicherung passend zu Niedervoltstromkreis und Leitungen;
- wetterfestes Gehäuse und Kabelverschraubungen;
- starre Sensorhalterung;
- unabhängige manuelle Wasserstandsprüfung.

Konzeptionell:

**Solarmodul → Laderegler → geschützter Akku → abgesicherter Niedervolt-Monitor**

und getrennt:

**Wasserstandssensor → Logger → lokaler Speicher → optionaler Funk**

Schließen Sie bei der ersten Inbetriebnahme keine Pumpe oder kein Ventil an.

## Den Energiebedarf messen, bevor Solar dimensioniert wird

Der häufigste Fehler ist, ein Panel nach Gefühl zu wählen.

Messen Sie stattdessen den Monitor.

Ein entfernter Knoten hat mehrere Betriebszustände:
- Schlaf;
- Sensor-Warm-up;
- Messung;
- lokale Speicherung;
- Funk-Senden;
- Funk-Empfang/Listen;
- Statusanzeige.

Der tägliche Energieverbrauch ist die Summe dieser Zustände.

Bei direkter Strommessung gilt:

**Energie (Wh) = Spannung × Strom (A) × Zeit (h)**

Für einen realen Aufbau ist ein Inline-DC-Energiezähler oft einfacher, als jeden Firmware-Zustand einzeln zu schätzen.

Dimensionieren Sie Akku und Panel anschließend nach:
- gemessener Tagesenergie;
- gewünschter Autonomie ohne Sonne;
- zulässiger Entladetiefe laut Akkuhersteller;
- Verlusten des Ladereglers;
- ungünstigsten relevanten saisonalen Solarbedingungen;
- Ladegrenzen bei niedriger Temperatur;
- Verschattung und Orientierung.

Es gibt keine universelle Antwort „5-W-Panel + 18650“.

USGS-Instrumentierung beschreibt professionelle 12-V-Logger, deren Wasserstandssensoren und Logger aus einem Akku versorgt werden, der solar nachgeladen wird. Das bestätigt die Architektur, nicht eine bestimmte Hobbygröße.

## Warum Kommunikation oft mehr Energie braucht als die Messung

Ein Pegelwert kann in Millisekunden oder Sekunden gemessen werden.

Funk kann den Energiebedarf dominieren, wenn er:
- dauerhaft verbunden bleibt;
- häufig erneut sendet;
- Mobilfunk bei schlechtem Signal nutzt;
- Wi-Fi wach hält;
- viel öfter überträgt als nötig.

Trennen Sie **Messintervall** und **Übertragungsintervall**.

Ein Monitor kann beispielsweise häufiger lokal loggen als senden. Der genaue Zeitplan sollte davon abhängen, wie schnell sich Wasser sinnvoll ändert und welche Folgen verzögerte Information hat.

Professionelle USGS-Systeme liefern ein brauchbares Muster: lokale Pegeldaten können in kurzen Intervallen gespeichert und Telemetriedaten seltener übertragen werden. Das ist ein Architekturprinzip, kein Universalplan für jeden Tank.

## Inbetriebnahme auf der Werkbank vor Dach oder Feld

### 1. Referenz festlegen

Messen Sie Sensorposition, niedrigsten und höchsten nutzbaren Wasserstand.

Dokumentieren Sie diese physisch — nicht nur in der Firmware.

### 2. Bekannte Punkte testen

Prüfen Sie mehrere bekannte Distanzen oder Wasserstände über den vorgesehenen Bereich.

Mindestens:
- nahe dem unteren Ende;
- etwa in der Mitte;
- nahe dem oberen Ende.

Notieren Sie:
- Referenzwert;
- Sensorwert;
- Differenz;
- Temperatur/Bedingungen, falls relevant.

### 3. Unmögliche Werte testen

Trennen oder blockieren Sie den Sensor.

Die Software muss **FAULT** erzeugen, nicht einen plausiblen Prozentwert.

### 4. Veraltete Daten testen

Unterbrechen Sie die Kommunikation, lassen Sie den Logger aber weiterlaufen.

Die Fernanzeige soll letzten Zeitstempel und Warnung vor veralteten Daten oder einem Kommunikationsausfall zeigen.

### 5. Niedrige Akkuspannung testen

Nutzen Sie einen sicheren Testmodus des Reglers oder eine kontrollierte Laborspannungsquelle, falls passend; entladen Sie den Akku nicht absichtlich zu tief.

Prüfen Sie, dass niedrige Spannung als Status sichtbar wird und Daten sicher erhalten bleiben.

### 6. Wiederanlauf testen

Stellen Sie Sensor, Versorgung und Kommunikation wieder her.

Das System soll sauber zu VALID zurückkehren und keine Lücken mit erfundenen Werten füllen.

## So installieren, dass das Wassersystem wartbar bleibt

Der Monitor darf Tankwartung nicht erschweren.

Für einen oben montierten berührungslosen Sensor:
- starre Halterung verwenden;
- Messweg frei halten;
- nach Möglichkeit nicht direkt über turbulentem Zulauf montieren;
- Sensorfläche von außen inspizierbar halten;
- Kabel mit Tropfschleifen verlegen, wo sinnvoll;
- Durchführungen abdichten, ohne Wasser im Gehäuse einzuschließen.

Für Drucksensoren:
- Kabel gegen Zug und Abrieb schützen;
- Sensor möglichst von starkem Sediment fernhalten;
- vorgeschriebene Entlüftungs-/Referenzanordnung erhalten;
- Herausziehen von außen ermöglichen, ohne in den engen Raum zu steigen.

NOAA- und USGS-Leitlinien behandeln Referenzkontrolle, Einbaugeometrie und unabhängige Kontrollen konsequent als Teil der Messung.

## Nach der Installation kalibrieren

Werkbankgenauigkeit ist keine Feldgenauigkeit.

Nach Einbau:
1. unabhängigen manuellen Pegel von einem wiederholbaren Bezugspunkt messen;
2. gleichzeitig Monitorwert notieren;
3. bei mehreren Wasserständen wiederholen;
4. Differenzen berechnen;
5. systematischen Offset, Nichtlinearität oder intermittierende Ausreißer untersuchen.

Wird der Sensor bewegt, die Tankgeometrie verändert, der Druckaufnehmer ersetzt oder Ablagerung entfernt, Kalibrierung erneut prüfen.

Ein Fernmonitor braucht ein Wartungsprotokoll wie das Wassersystem, das er beobachtet.

## Pegel ist nicht gleich Volumen

Ein vertikaler rechteckiger Tank kann nahezu linear zwischen Pegel und Volumen sein.

Ein liegender Zylinder, eine konische Zisterne oder ein unregelmäßiger Speicher ist es nicht.

Wenn das Dashboard Liter angibt, braucht es für genau diese Geometrie eine verifizierte Pegel-zu-Volumen-Beziehung.

Andernfalls zeigen Sie **Pegel** oder **Prozent des kalibrierten nutzbaren Bereichs**.

So vermeiden Sie falsche Präzision.

## Auch die Solarversorgung braucht ein Gesundheitssignal

Der Monitor kann Wasser korrekt messen, während die Stromversorgung langsam versagt.

Protokollieren Sie mindestens einen Energieindikator:
- Akkuspannung;
- Ladezustand, wenn zuverlässig verfügbar;
- Status des Ladereglers;
- Panel-Ladestrom, wenn nützlich.

Fragen Sie:
- Erholt sich der Akku nach Sonnenaufgang?
- Nimmt der nächtliche Spannungsabfall über Wochen zu?
- Verhindert Winterverschattung vollständiges Laden?
- Fällt der Funk zusammen mit niedriger Spannung aus?
- Hat neue Firmware den Verbrauch erhöht?

Das Solarsystem ist nicht „installieren und vergessen“.

## Akkuwahl: Pack statt loser Zellen

Für einen kleinen Fernmonitor verwenden Sie einen kompletten Akkupack für wiederaufladbare Geräte mit passender Schutzschaltung und einem Ladegerät/Laderegler, der zur Zellchemie passt.

Bauen Sie die Stromversorgung nicht um lose Consumer-18650-Zellen unbekannter Herkunft.

Die CPSC warnt, dass lose Lithium-Ionen-Zellen kurzschließen, überhitzen und in Thermal Runaway gehen können, insbesondere mit ungeeigneten Ladegeräten.

Auch Außentemperaturgrenzen sind relevant. Befolgen Sie Akku- und Ladereglerangaben zum Laden außerhalb des zulässigen Bereichs.

## Lokale Speicherung ist wichtiger als ein schickes Dashboard

Ein Fernsystem sollte möglichst weiter aufzeichnen, wenn das Netzwerk ausfällt.

Existiert jede Messung nur in der Cloud, bedeutet der Verlust von Wi-Fi, LoRa-Gateway, Mobilfunk oder Accountzugang auch Verlust der Wasserhistorie.

Robuster ist:

**Sensor → lokaler Zeitstempel-Datensatz → optionale Übertragung → Fernanzeige**

Dann kann die Fernansicht unterscheiden:
- keine neue Messung;
- Messung existiert lokal, wurde aber nicht übertragen;
- Sensor selbst ist ausgefallen.

Das ist ein wesentlich nützlicheres Fehlermodell.

## Alarm ist nicht Steuerung

Ein Alarm wie „Tank unter 20%“ ist Information.

Eine Pumpe zu starten ist Steuerung.

Das zweite System fügt hinzu:
- Relais-/Schützfehler;
- Trockenlaufrisiko;
- Überlaufrisiko;
- festsitzenden Sensor;
- verlorene Kommunikation;
- Pumpentakten;
- Netzspannung oder höhere Spannung;
- Folgen eines Softwareabsturzes.

Darum endet der technische Umfang bei Aufzeichnung und geprüften Alarmen.

Pumpen- oder Ventilsteuerung braucht unabhängige lokale Schutzfunktionen und eine Auslegung passend zu Pumpe, Versorgungsspannung und Schadensfolgen.

## Typische Fehlerbilder

| Beobachtung | Wahrscheinliche Frage |
|---|---|
| Pegel springt kurz | Reflexion, Kondensation, Turbulenz, Störung oder lockere Halterung? |
| Wert driftet langsam | Sensordrift, Druckreferenz, Ablagerung oder geänderte Montage? |
| Dashboard friert bei glaubwürdigem Wert ein | fehlt die Logik für Zeitstempel und die Erkennung veralteter Daten? |
| Akku erholt sich nie vollständig | Panelverschattung, Winterressource, gealterter Akku oder höherer Verbrauch? |
| Funk funktioniert nur an sonnigen Tagen | Energiereserve oder Spannungseinbruch beim Senden? |
| Tank zeigt 60%, Liter sind falsch | falsche Geometrieumrechnung? |
| Abgezogener Sensor meldet „voll“ | Fehlerbehandlung mappt fehlende Daten auf einen gültigen Wert? |

Ein guter Monitor wird um diese Fehlerzustände herum geplant, bevor man ihm vertraut.

## Warum 1996 der historische Marker ist

Wasserstandsmessung ist viel älter als Photovoltaik-Elektronik.

Für die spezielle Kombination **Wasserstandssensorik + entfernte Datentechnik + Solarladung** liefert NOAAs Yaupon-Beach-Gezeitenstationsnotiz ein sauber dokumentiertes Feldbeispiel.

Die Station wurde am **16. Mai 1996** installiert. Die Notiz nennt:
- Solarpanel;
- Sutron-8200-Gezeitenpegel;
- angeschlossenen Wasserstandssensor;
- entfernte Küstenmessstation.

NOAAs Akustikpegel-Handbuch von August 1998 dokumentiert die gleiche Systemfamilie später noch deutlicher: akustische Wasserstandsmessung, digitales Logging, GOES-Telemetrie, interner Akku und Solarladung für Fernbetrieb.

Das ist eine dokumentierte Betriebslinie, keine Erfindungsbehauptung.

<span id="wo-dieser-artikel-endet"></span>

## Überwachung und unabhängige Schutzfunktionen

Zuverlässige **solar versorgte Fernüberwachung von Wasserständen** erfordert:
- Sensorauswahl;
- Datum/Referenz;
- Kalibrierung;
- Pegel-/Volumenumrechnung;
- Solar-/Akkubudget;
- lokale Speicherung und Telemetrie;
- Zustände mit veralteten Daten oder Fehlern;
- Inbetriebnahme;
- Wartung;
- Grenze zu reiner Alarmierung ohne Steuerung.

Sie ersetzt nicht:
- Pumpensteuerungsdesign;
- Hochwasserschutztechnik;
- Trinkwasserbewertung;
- Wasserqualitätsinstrumentierung;
- Dimensionierung von Solarpumpen.

## Fazit

Ein zuverlässiger solarer Wassermonitor wird um **Messwahrheit und sichtbare Fehler** gebaut, nicht um das Dashboard.

Die praktische Kette lautet:

**Wasserfrage definieren → Sensor wählen → Referenz festlegen → bekannte Pegel auf der Werkbank testen → Energiebedarf messen → Solar-/Logger-System installieren → vor Ort kalibrieren → Zustände mit veralteten Daten oder Fehlern sichtbar machen → lokal loggen → warten und erneut prüfen**

Wenn der Monitor sowohl **„der Tank steht auf diesem Niveau“** als auch **„diesem Wert kann ich momentan nicht vertrauen“** klar sagen kann, erfüllt er seine eigentliche Aufgabe.

## Quellen

- [NOAA — Yaupon Beach Tide Station Note, 1996](https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf)
- [NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide](https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf)
- [NOAA — Guidance for Capturing Water Levels, 2025](https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf)
- [U.S. Geological Survey — How the USGS Monitors Water](https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water)
- [U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment](https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf)
- [Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System](https://www.sciencedirect.com/science/article/pii/S0920548922000113)
- [U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
