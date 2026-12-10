---
title: "DIY-Tricorder"
slug: "de-diy-tricorder"
conceptId: "diy-tricorder"
description: "Ein DIY-Tricorder kann ein nützliches pädagogisches Multisensor-Instrument sein, wenn jeder Messwert mit Bedingungen und Unsicherheit behandelt wird – nicht als automatische Gesundheitsdiagnose."
excerpt: "Die schwierige Aufgabe ist nicht, möglichst viele Sensoren in ein Gehäuse zu packen. Entscheidend ist, welchen Zahlen man trauen darf, welche nur Trends zeigen, wann die Platzierung das Ergebnis verändert und wo ein Lerninstrument vor einer Gesundheitsentscheidung stoppen muss."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "environmental-monitoring"
year: 2007
region: "North America"
country: "Canada"
originCountries: ["Canada"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2007 — Peter Jansen dokumentiert den Beginn der Entwicklung des Science Tricorder Mark 1 im Frühjahr 2007 an der McMaster University in Hamilton, Ontario; dies ist ein dokumentierter Meilenstein des Tricorder Project, keine Behauptung über den ersten tricorder-inspirierten Eigenbau überhaupt"
originDisplay: "Kanada — dokumentierter Entwicklungskontext des Tricorder Project an der McMaster University, ohne einen allgemeinen Ursprung aller DIY-Tricorder zu behaupten"
tags: ["Gesundheit", "Sensoren", "moderne Methoden", "Selbermachen", "Sicherheit"]
coverImage: "/images/de/lab/zdravlje-nega/de-diy-tricorder/cover.webp"
coverImageAlt: "DIY-Tricorder"
gallery: []
related: []
sources:
  - title: "The Tricorder Project — About and Development History"
    url: "https://www.tricorderproject.org/about.html"
  - title: "The Tricorder Project — Science Tricorder Mark 2"
    url: "https://tricorderproject.org/tricorder-mark2.html"
  - title: "U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols"
    url: "https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols"
  - title: "U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors"
    url: "https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors"
  - title: "U.S. FDA — General Wellness: Policy for Low Risk Devices"
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices"
  - title: "U.S. FDA — Pulse Oximeter Basics"
    url: "https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics"
  - title: "Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist"
    url: "https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html"
  - title: "U.S. CPSC — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "de"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UQ0_3EDFNVc"
  title: "Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build"
  description: "Verknüpftes Video mit dem Titel Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build. Urheber, Aufnahme, Bauteile, Kalibrierung und Leistung wurden nicht unabhängig geprüft. Der Titel beschreibt ein vom Tricorder inspiriertes Maker-Projekt, keinen validierten medizinischen Scanner. Sensormesswerte erfordern gesonderte Kalibrierung und belegen weder klinische Genauigkeit noch Diagnosen oder Patientensicherheit."
  url: "https://www.youtube.com/watch?v=UQ0_3EDFNVc"
readTime: 11
howToHeading: "Einen pädagogischen Tricorder bauen und in Betrieb nehmen"
---


<aside class="article-warning" role="note"><strong>Dieser Aufbau ist ein pädagogisches Messprojekt und kein medizinisches, arbeitsmedizinisches, strahlenschutzbezogenes oder regulatorisches Instrument.</strong> Nutzen Sie ihn zum Lernen über Sensoren und zur Beobachtung von Umwelttrends. Verwenden Sie die Werte nicht zur Krankheitsdiagnose, Fieber-Screening, Entscheidung über medizinische Hilfe, Zertifizierung sicherer Luft oder Expositionsentscheidungen. Ein körpernaher Sensor braucht weiterhin die Validierung für den jeweiligen medizinischen Zweck. Für tragbare Stromversorgung verwenden Sie einen vollständigen geschützten Akkupack mit passendem Ladesystem, keine losen Lithium-Ionen-Zellen.</aside>

Am einfachsten ist es, einen DIY-Tricorder Zahlen anzeigen zu lassen. Schwieriger ist zu wissen, was diese Zahlen bedeuten. Fünf Sensoren können in wenigen Minuten fünf präzise wirkende Werte liefern. Einer erwärmt sich vielleicht im Gehäuse selbst, einer misst stehende Luft, einer liefert einen abgeleiteten Index statt einer direkten Messgröße, und einer wiederholt nach einem Kommunikationsfehler nur den letzten gültigen Wert.

Ein sinnvoller Tricorder sollte daher weniger wie eine Science-Fiction-Diagnosebox und mehr wie ein kleines Messlabor entwickelt werden. Die bessere Frage lautet nicht **„Wie viele Dinge kann ich messen?“** Sondern: **„Was muss stimmen, damit dieser Wert für meine beabsichtigte Entscheidung ausreichend belastbar ist?“**

## Der Bildschirm ist der einfache Teil

Ein tragbares Sensorsystem besitzt meist vier Schichten:

- Sensoren, die auf eine physikalische oder chemische Größe reagieren;
- einen Controller wie ein ESP32-Board;
- Firmware, die Werte umrechnet, kennzeichnet, speichert oder überträgt; und
- Anzeige oder Logger.

Für den Nutzer ist meist nur die letzte Schicht sichtbar. „23,4 °C“, „612 ppm“ oder „97%“ können mit derselben selbstbewussten Typografie erscheinen, obwohl Unsicherheit, Kalibrierung, Reaktionszeit und Bedeutung völlig verschieden sind. Die eigentliche Aufgabe ist deshalb nicht nur Elektronik.

Es geht um **Mess-Provenienz**: Woher stammt der Wert, unter welchen Bedingungen, welche Verarbeitung hat ihn verändert, wie alt ist er und wofür ist er gültig?

## 2007: ein dokumentierter Open-Science-Tricorder-Meilenstein

Ein universeller „erster DIY-Tricorder“ ist nicht belegt. Es gibt aber einen starken dokumentierten Bezugspunkt. Peter Jansen schreibt, dass er das Tricorder Project während seines weiterführenden Studiums im Bereich neuronaler Informationsverarbeitung und kognitiver Modellierung an der McMaster University in Hamilton, Ontario, Kanada gründete und die Entwicklung des Science Tricorder Mark 1 im **Frühjahr 2007** begann.

Damit ist **2007 / Kanada** ein belastbarer dokumentierter historischer Bezugspunkt. Das behauptet nicht, dass vorher niemand ein tricorder-inspiriertes Gerät gebaut hat. Wichtig ist der Projektgedanke: viele preiswerte Sensoren in einem tragbaren Instrument zusammenführen und normalerweise unsichtbare Phänomene wie Temperatur, Magnetismus und Druck anschaulich machen.

Der spätere Science Tricorder Mark 2 erweiterte diesen Ansatz.

## Zehn Sensoren sind noch keine zehn vertrauenswürdigen Messungen

Der Mark-2-Prototyp enthielt **zehn Sensormodalitäten** in den atmosphärischen, elektromagnetischen und räumlichen Gruppen. Die Breite ist beeindruckend. Ebenso lehrreich ist, dass die Projektdokumentation ungetestete Funktionen und Entwicklungsfehler ausdrücklich nennt. Genau das sollte ein heutiger Aufbau übernehmen.

Ein Modul kann eingebaut sein, ohne dass sein Datenkanal ebenso reif ist wie die anderen.

| Sensorklasse | Nützliche Lernfrage | Was die Antwort verfälschen kann |
| --- | --- | --- |
| Temperatur / Feuchte / Druck | Wie verändert sich dieser Raum über den Tag? | Eigenerwärmung, Gehäuseluft, Fenster/HVAC, Kondensation, Kalibrierung |
| Licht / Farbe | Wie ändert sich Beleuchtung zwischen Orten? | Spektrum, Winkel, Gehäuseöffnung, Sättigung |
| Partikel / Gas | Ändert sich ein Signal bei einer bekannten lokalen Quelle? | Querempfindlichkeit, Feuchte, Aufwärmzeit, Drift, Probenweg, Kalibrierung |
| Abstand / Nähe | Wie weit ist ein Ziel entfernt? | Material, Winkel, Reflexion, Sichtfeld, Störungen |
| Magnetisch / inertial | Wie ändern sich Feld oder Bewegung mit Position? | Elektronik in der Nähe, Offset, Ausrichtung, Hard-/Soft-Iron-Effekte |
| Infrarottemperatur | Wie ändert sich scheinbare Oberflächentemperatur? | Emissionsgrad, Abstand, Sichtfeld, Umgebung, Zielgröße |

Das Ziel ist nicht, Multisensorgeräte zu vermeiden.

Jeder Kanal sollte nur seine eigene Evidenz, Bedingungen und Unsicherheit tragen.

## Fünf Schritte zwischen Sensor und Gesundheitsentscheidung

Für Health & Care ist eine Trennung wichtiger als jede Teileliste.

Zwischen Sensor und medizinischer Schlussfolgerung liegen mindestens fünf Ebenen:

1. **Sensorsignal** — Registerwert, Spannung, Zählwert, Pulsfolge, Spektrum, Bild oder anderer Rohwert.
2. **Messung** — das Signal als Größe mit Einheit.
3. **Charakterisierte Messung** — Verhalten unter definierten Bedingungen gegen geeignete Referenz geprüft, mit Fehler, Drift, Bereich, Interferenzen und Reaktion.
4. **Interpretation** — was die Messung für die konkrete Frage bedeuten könnte.
5. **Klinische oder Sicherheitsentscheidung** — Handlung zu Krankheit, Therapie, Exposition oder Sicherheit.

Ein DIY-Tricorder kann auf Ebene 1 und 2 ausgezeichnet sein. Mit guter Prüfung können einige Kanäle für Lern- und Umweltzwecke auch Ebene 3 erreichen. Problematisch ist der Sprung direkt von einer plausiblen Displayzahl zu Ebene 5.

Mehr Sensoren oder Mittelwerte ersetzen die fehlende Validierung nicht.

## Was in einen pädagogischen Tricorder gehört

Ein sinnvoller erster Aufbau beantwortet Umweltfragen, die auch ohne klinische Validierung nützlich bleiben.

Mögliche Kanäle:
- Umgebungstemperatur und relative Feuchte;
- Luftdruck;
- Licht/Farbe;
- optional PM-Trends;
- optional Bewegung, Magnetfeld oder Abstand; und
- Display oder Logger.

Wichtiger als ein konkretes Bauteil ist seine Dokumentation.

Für jeden Sensor festhalten:
- tatsächlich gemessene physikalische Größe;
- Einheit;
- Bereich;
- digitaler oder analoger Anschluss;
- Stromversorgung;
- Aufwärm-/Stabilisierungsbedarf;
- bekannte Interferenzen;
- direkter Messwert oder abgeleiteter Herstellerindex; und
- Darstellung von ungültigen, gesättigten oder fehlenden Daten.

Wenn sich ein Ausgang nur über die Farbe eines Dashboard-Symbols erklären lässt, ist der Kanal noch nicht bereit für Entscheidungen.

## Warum die Platzierung die Antwort verändern kann

EPA weist bei Luftsensoren darauf hin, dass **der Standort Teil des Messsystems ist**. Freier Luftstrom ist wichtig. Ein Sensor neben einer lokalen Quelle beantwortet eine andere Frage als ein Sensor, der einen ganzen Raum oder ein Gebiet repräsentieren soll. Fenster, HVAC-Auslässe, Luftreiniger, Wände, Sonne und Wärme von Elektronik können Werte verändern. Dasselbe gilt im Handgerät.

Ein Temperatur-/Feuchtesensor direkt über einem warmen Prozessor misst teilweise das Gerät. Ein Partikeleinlass hinter einem dichten Ziergitter reagiert langsamer. Ein tief versenkter Lichtsensor sieht ein anderes Feld als das Auge. Deshalb kommt das Gehäuse **nach** einem erfolgreichen Funktionstest auf dem Labortisch. Ändert sich der Wert nach Einbau, sollte nicht sofort ein Software-Offset gesetzt werden.

Zuerst prüfen, ob das Gehäuse die Messbedingung verändert hat.

## Einen pädagogischen Tricorder bauen und in Betrieb nehmen

1. **Vor dem Einkauf eine nichtmedizinische Frage definieren.** Etwa: „Wie verändern sich Temperatur, Feuchte und PM2.5 in diesem Raum über einen Tag?“ So erhält jeder Kanal einen Zweck.
2. **Dokumentierten Controller und dokumentierte Sensoren wählen.** Spannung, Schnittstelle, Adresse, Bereich, Aufwärmverhalten, Interferenzen und Bedeutung aus Herstellerunterlagen prüfen.
3. **Eine Sensorkarte anlegen.** Für jeden Kanal Größe, Einheit, Bus/Pin/Adresse, Abtastintervall, Aufwärmphase, gültigen Bereich, Fehlerstatus und Referenzbedarf notieren.
4. **Zunächst per USB oder geeigneter Niederspannung testen.** Einen Sensor nach dem anderen in Betrieb nehmen, bevor Akku oder Gehäuse hinzukommen. Ein abgezogener Sensor muss sichtbar ausfallen.
5. **Rohwerte und Einheiten protokollieren, bevor interpretiert wird.** Sensoridentität, Zeitstempel, Firmware, Wert, Einheit und Status speichern. Noch keine „gut/schlecht/gesund“-Labels.
6. **Messungen wenn möglich gegen passende Referenz prüfen.** Bei Luftsensoren sind die gemeinsame Aufstellung mit einem Referenzinstrument und definierte Bedingungen besser als zwei zufällige Verbrauchergeräte. Bei einfacheren Kanälen mehrere Punkte im Zielbereich prüfen.
7. **Gehäuse integrieren, ohne die Messung zu zerstören.** Luft- und optische Wege erhalten, Wärmequellen von Umweltsensoren trennen und darauf achten, dass Gitter, Display oder Kabel den Sensorweg nicht blockieren.
8. **Datenqualität sichtbar machen.** Zustände wie Aufwärmphase, nicht kalibriert, veralteter Messwert, Sättigung, getrennte Verbindung, außerhalb des Messbereichs oder Referenzprüfung überfällig anzeigen. Eine Warnung ist besser als ein alter beruhigender Wert.
9. **Einen wiederholbaren Inbetriebnahmetest durchführen.** Mit finalem Gehäuse Referenzprüfungen wiederholen, Sensor-IDs, Platzierung, Firmware/Konfiguration und Grenzen dokumentieren und Reset, vollen Speicher, Netzverlust und Sensorausfall testen.
10. **Tragbare Stromversorgung zuletzt ergänzen.** Erst nach stabilem Kabelbetrieb einen vollständigen geschützten Akkupack mit passendem Ladegerät einsetzen. Gehäusetemperatur, Resets und Sensordrift erneut prüfen. Keine losen 18650-Zellen aus Packs verwenden.

Das Ergebnis ist nicht „medizinisch validiert“.

Für ein Lernprojekt ist etwas anderes wertvoll: ein Gerät, dessen Grenzen sichtbar und dessen Messungen reproduzierbar sind.

## Fehler müssen sichtbar sein

Eine gute Messoberfläche sollte manchmal bewusst keine Zahl anzeigen.

Beispiel:

**Schlechter Fehlerzustand:** Der PM-Sensor kommuniziert nicht mehr, aber „PM2.5 = 4 µg/m³“ bleibt stehen.

**Besser:** „PM2.5 — veralteter Messwert / Kommunikation verloren / letzte gültige Probe 14:32“.

Mögliche Zustände:
- Aufwärmphase;
- Sensor fehlt;
- veraltete Probe;
- Sättigung;
- außerhalb des Messbereichs;
- Kalibrier-/Referenzstatus unbekannt;
- Uhr nicht synchronisiert;
- Speicher voll;
- Akku schwach; und
- Algorithmus nicht verfügbar, weil ein Eingang fehlt.

Ein gesundheitsnahes Instrument sollte fehlende Evidenz nicht als beruhigende Sicherheit darstellen.

## Kalibrierung bedeutet nicht „Zahl passend machen“

Ein häufiger Hobbyansatz ist, einen DIY-Sensor neben ein anderes Gerät zu stellen und den Unterschied dauerhaft als Offset einzubauen. Ein Offset kann nützlich sein. Ein einzelner Gleichstand beweist aber keine Genauigkeit über Bereich, Umgebung und Zeit.

EPA betont für kostengünstige Luftsensoren definierte Leistungsmetriken, Feld-/Labortests, Referenzinstrumente und anwendungsbezogene Prüfung. Die Zielwerte gelten für **ergänzende und informative Überwachung außerhalb regulatorischer Entscheidungen**, nicht als Abkürzung zur regulatorischen Gleichwertigkeit. Auch eine im Freien ermittelte Korrektur muss nicht in Innenräumen funktionieren.

Ein Kalibrierprotokoll sollte deshalb enthalten:
- Referenz;
- Datum;
- Bedingungen;
- geprüften Bereich;
- Art der Korrektur;
- Firmware;
- Gehäuse-/Platzierungszustand; und
- Wiederholungszeitpunkt.

Nach Änderungen an Sensor, Firmware, Abtastung oder Gehäuse beschreibt die alte Charakterisierung möglicherweise nicht mehr dasselbe Instrument.

## Was sich ändert, wenn ein Sensor den Körper misst

Sobald ein Sensor auf den Körper gerichtet ist, wirkt seine Zahl medizinisch. Pulsoximetrie zeigt das gut. FDA erklärt, dass Messgenauigkeit unter anderem durch schlechte Durchblutung, Hautpigmentierung, Hautdicke, Hauttemperatur, aktuellen Tabakkonsum und Nagellack beeinflusst werden kann. FDA unterscheidet außerdem medizinische Pulsoximeter von General-Wellness- oder Sportprodukten, die nicht auf dieselbe Weise für klinische Entscheidungen bewertet wurden.

Darum gilt:

**Ein SpO2-Modul macht keinen medizinischen Tricorder.**

Dasselbe gilt für Hauttemperatur, EKG-ähnliche Signale, optische Herzfrequenz oder Bewertungen von Stress, Erholung oder Gesundheit.

Ein DIY-Projekt kann solche Signale zu Lernzwecken sichtbar machen, liefert damit aber keine Schwellenwerte für Diagnose, Therapie oder die Entscheidung, medizinische Hilfe zu suchen.

<span id="general-wellness-ist-keine-diagnose" aria-hidden="true"></span>

## Allgemeines Wohlbefinden ist keine Diagnose

In den USA unterscheidet die FDA in ihrer **Januar-2026**-Guidance zu General Wellness risikoarme Lifestyle-Funktionen von Funktionen, die zur Diagnose, Behandlung, Linderung, Prävention oder Therapie von Krankheiten bestimmt sind. Das ist US-Regulierung, keine globale Rechtsregel. Als Designgrenze ist sie dennoch hilfreich.

Vergleichen Sie:
- „Der Raum war heute Nachmittag wärmer und feuchter.“
- „Sie sind dehydriert.“

Das erste ist eine Umweltbeobachtung.

Das zweite ist eine Gesundheitsfolgerung, die diese Sensoren nicht belegt haben.

Ebenso:
- „optisches Pulssignal erkannt“ ≠ „Herzrhythmus normal“;
- „Oberflächentemperatur verändert“ ≠ „kein Fieber“;
- „Partikelsignal niedriger als gestern“ ≠ „Luft sicher“.

Gute Software bewahrt diese Unterschiede, statt sie in einer zusammengefassten Gesundheitsbewertung zu verstecken.

## Grenzen von Akku und Gehäuse

Ein tragbares Messgerät kann mechanisch ebenso scheitern wie statistisch.

CPSC warnt ausdrücklich vor losen 18650-Lithium-Ionen-Zellen, die aus Akkupacks getrennt wurden. Freiliegende Kontakte, fehlende Schutzschaltungen, Kurzschluss und falsches Laden können zu Überhitzung und unkontrollierter Selbsterhitzung führen.

Für einen tragbaren Tricorder:
- Entwicklung zunächst mit USB oder einem Labornetzteil;
- vollständigen geschützten Akkupack verwenden;
- passendes Ladegerät;
- Zugentlastung;
- Kontakte gegen Metallteile schützen;
- Akku nicht an warme Prozessoren/Regler pressen; und
- aufgeblähte, leckende, überhitzte, ungewöhnlich riechende oder beschädigte Packs nicht weiter verwenden.

Auch das Gehäuse beeinflusst Daten.

Wetterfestigkeit, IP-Schutz, Schlagfestigkeit, Hautkontakt, Entflammbarkeit und UV-Beständigkeit sind jeweils eigene Prüfbehauptungen. 3D-Druck qualifiziert das Gehäuse nicht automatisch dafür.

## Wartung und Daten-Provenienz

Ein Tricorder wird weniger vertrauenswürdig, wenn seine Geschichte verschwindet.

Führen Sie einen einfachen Geräte-Datensatz:
- Controller-/Board-Revision;
- Sensorhersteller und Teilenummer;
- Sensor-ID, falls vorhanden;
- Firmware-/Konfigurationsversion;
- Gehäuserevision;
- Datum des Referenzchecks;
- Platzierungsnotizen;
- bekannte ungültige Kanäle; und
- Austauschhistorie.

Exportierte Daten sollten später erklärbar bleiben. Eine CSV-Zeile nur mit „23,4“ ist schwach. „23,4 °C, Sensor X, Firmware Y, Ort Z, Status gültig, Gehäuse B, Zeitstempel, Referenzcheck-Datum“ ist deutlich nützlicher.

Wartung umfasst außerdem Reinigung nach Sensoranleitung, Steckverbinderkontrolle, erneute Referenzprüfung nach Änderungen und dokumentierten Drift statt stiller Korrektur alter Daten.

## DIY-Tricorder und MobileLAMP lösen verschiedene Probleme

MobileLAMP ist ein separates Konzept mit einem anderen technischen Schwerpunkt. Die technischen Aufgaben bleiben klar getrennt. Ein DIY-Tricorder ist eine **Multisensor-Messplattform**. Kernfragen sind Sensorik, Kalibrierung, Platzierung, Unsicherheit, Datenqualität und Interpretation.

MobileLAMP ist eine **Plattform zur Inkubation molekularer Assays**. Dort geht es um Nukleinsäureamplifikation, zielspezifische Assays, Kontaminationskontrolle, Kontrollen und diagnostische Validierung. Ein Temperatursensor macht den Tricorder nicht zum Molekulardiagnostikum. Ein LAMP-Heizblock wird nicht zur allgemeinen Umweltsensorplattform.

## Das Wichtigste

Ein sinnvoller DIY-Tricorder sollte Unsicherheit sichtbarer machen, nicht unsichtbarer.

Der beste Aufbau ist nicht zwingend der mit den meisten Sensor-Icons.

Besser ist ein Gerät, bei dem bekannt ist:
- was jeder Kanal misst;
- welche Bedingungen ihn beeinflussen;
- wie alt der Wert ist;
- welche Referenz verwendet wurde;
- wie ein Fehler aussieht; und
- welche Entscheidungen das Gerät **nicht** treffen darf.

Die dokumentierte Entwicklung des Tricorder Project liefert einen sinnvollen Anker in **2007, Kanada**.

Die wichtigste moderne Lehre ist einfacher:

**Ein Sensor kann Unsichtbares sichtbar machen, ohne dass die Interpretation dadurch automatisch wahr wird.**

## Quellen

- [The Tricorder Project — About and Development History](https://www.tricorderproject.org/about.html)
- [The Tricorder Project — Science Tricorder Mark 2](https://tricorderproject.org/tricorder-mark2.html)
- [U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols](https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols)
- [U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors](https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors)
- [U.S. FDA — General Wellness: Policy for Low Risk Devices](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices)
- [U.S. FDA — Pulse Oximeter Basics](https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics)
- [Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html)
- [U.S. CPSC — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
