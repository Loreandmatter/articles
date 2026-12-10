---
title: "diyPresso-Kaffeemaschine"
slug: "de-diypresso-kaffeemaschine"
conceptId: "diypresso-masina-za-kafu"
description: "Was Sie bei einem diyPresso-Espressomaschinen-Kit tatsächlich montieren, warum die offizielle Reihenfolge zählt, woran saubere Arbeit zu erkennen ist und wo Open-Source-Experimente der aktuellen Sicherheitsdokumentation weichen müssen."
excerpt: "diyPresso ist weniger als Abkürzung zu billigem Espresso interessant als als Maschine, die man montiert, prüft und später versteht. Das Handwerk steckt in Ausrichtung, Führung, stufenweiser Montage und Kontrolle — nicht in Improvisation an Netzspannung oder Druck."
legacyCategory: "zanati"
era: "lab"
topic: "zanati-alati"
subcategory: "alati"
year: 2022
region: "Europe"
country: "Netherlands"
originBasis: "documented-context"
originCountries: ["Netherlands"]
originCanonical: true
yearDisplay: "2022 — Bernard Hulshof und Pieter Raat dokumentieren öffentlich den Start des diyPresso-Projekts im Oktober 2022 in den Niederlanden; dies ist ein Projektmeilenstein, nicht der Ursprung von Espressomaschinen oder DIY-Kaffeemaschinen"
originDisplay: "Niederlande — dokumentierter Kontext des Projektstarts von diyPresso, ohne einen allgemeinen Ursprung selbstgebauter Espressomaschinen zu behaupten"
tags: ["Handwerk", "Werkzeuge", "moderne Methoden", "Espressomaschinen", "Sicherheit", "Selbermachen", "Montage"]
coverImage: "/images/de/lab/zanati-alati/de-diypresso-kaffeemaschine/cover.webp"
coverImageAlt: "diyPresso-Kaffeemaschine"
language: "de"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "jITehdEHGqI"
  title: "Homemade Espresso Machine"
  description: "Verknüpftes Video mit dem Titel Homemade Espresso Machine. Urheber, Aufnahme, Bauteile, Steuerung, Betriebsdruck, Temperaturen und elektrische Schutzmaßnahmen wurden nicht unabhängig geprüft. Ein Maker-Projekt ist kein zertifiziertes Gerät oder vollständiger sicherer Bauplan. Heißwasser, Dampf, Druck, Netzspannung und Lebensmittelkontaktmaterialien erfordern eigene Sicherheitsnachweise."
  url: "https://www.youtube.com/watch?v=jITehdEHGqI"
readTime: 10
gallery: []
sources:
  - title: "diyPresso One — Assembly Manual V1.1.4"
    url: "https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf"
  - title: "diyPresso — official website"
    url: "https://www.diypresso.com/"
  - title: "diyPresso — Quick Installation & User Guide"
    url: "https://www.diypresso.com/quick-installation-and-user-guide/"
  - title: "diyPresso/diyPresso-One — GitHub repository"
    url: "https://github.com/diyPresso/diyPresso-One"
  - title: "diyPresso-One v2.0.0 — GitHub release"
    url: "https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0"
  - title: "KoffieTcacao — diyPresso Two gets steam pipe"
    url: "https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/"
  - title: "Pieter Raat — diyPresso project launch and October 2022 start"
    url: "https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI"
howToHeading: "Einen diyPresso One wie eine echte Montagearbeit angehen"
---


<aside class="article-warning" role="note"><strong>Dies ist eine netzbetriebene Maschine mit heißem Wasser und einem druckbeaufschlagten Hydraulikweg.</strong> Verwenden Sie für die genaue Kit-Revision die aktuelle offizielle Montage- und Benutzeranleitung. Improvisieren Sie nicht an der Netzverdrahtung, umgehen Sie keine Schutzteile, verändern Sie keine drucktragenden Komponenten und behandeln Sie Softwareschutz nicht als failsafe. Wenn Sie Elektro- oder Druckarbeiten nicht sicher prüfen können, lassen Sie die Maschine vor dem ersten Einschalten qualifiziert kontrollieren.</aside>

Das Interessante an diyPresso ist nicht, dass man rohes Kupfer erhält und daraus eine Espressomaschine von Grund auf fertigt.

Es ist fast das Gegenteil.

Die Präzisionsteile existieren bereits. Die eigentliche Arbeit besteht darin, Profile, Paneele, Hydraulik, Sensoren, Elektronik und Verbindungselemente in **eine präzise ausgerichtete Maschine zu verwandeln, deren mechanische, hydraulische und regelungstechnische Systeme exakt übereinstimmen**.

Darin liegt das Handwerk: Orientierung, Passung, Leitungsführung, Baufolge und Prüfung, bevor die nächste Baugruppe die vorherige verdeckt.

## Was Sie tatsächlich zusammenbauen

diyPresso One vereint Aluminiumprofilrahmen, Edelstahl- und Acrylbleche, E61-Hebelgruppe, **0,6-L-Kupferboiler**, ULKA-Vibrationspumpe, **1,5-L-Tank**, PT1000-Sensor, Arduino MKR1010, MAX31865-Interface, Wägezelle unter dem Tank und Solid-State-Schaltung samt Verdrahtung.

Die aktuelle One-Dokumentation nennt **230 V AC, 50 Hz**, **1300 W Leistungsaufnahme**, **18 kg** Maschinengewicht und eine Pumpe mit **1–16 bar bei empfohlenen maximal 10 bar**.

Das sind Daten des **One**.

Der spätere diyPresso Two ergänzt ein separates Dampfsystem und hat andere elektrische wie mechanische Daten. Das Mischen beider Modelle ist genau der Werkstattfehler, den dieser Artikel vermeiden soll.

## diyPresso One und Two sind nicht derselbe Aufbau

Der Two behält Selbstbau und offene Software bei, ergänzt jedoch das Milchschäumen.

Aktuelles Herstellermaterial nennt einen **1200-W-Thermoblock**, **2500 W Gesamtleistung** und **21 kg** Gewicht. KoffieTcacao dokumentierte die Vorstellung auf dem Amsterdam Coffee Festival im April 2026.

| Merkmal | diyPresso One | diyPresso Two |
| --- | --- | --- |
| Brühhitze | 0,6 L Kupferboiler | 0,6 L Kupferboiler |
| Dampf | Keine integrierte Dampflanze | 1200-W-Thermoblock + Lanze |
| Angegebene Gesamtleistung | 1300 W | 2500 W |
| Gewicht | 18 kg | 21 kg |
| Öffentliche Dokumentation | Manual One V1.1.4 verfügbar | Modellspezifische Unterlagen prüfen |

Übertragen Sie keine Zahlen, Verdrahtungsannahmen oder Abläufe von einem Modell auf das andere, nur weil sie sich optisch ähneln.

## Der offizielle Aufbau besteht aus sechs Arbeitsblöcken

Das Handbuch gliedert den One in sechs Abschnitte:

| Abschnitt | Schritte | Schätzung |
| --- | ---: | ---: |
| Rahmen | 30 | ~60 min |
| Elektronikpanel | 7 | ~20 min |
| Hardware | 11 | ~30 min |
| Frontpanel & Boiler | 13 | ~60 min |
| Elektronik | 11 | ~75 min |
| Seiten-/Deckbleche & Schale | 16 | ~45 min |

Die Summe beträgt rund **290 Minuten — 4 h 50 min**.

Die Website spricht von **rund 7 Stunden**. Beides sind Planungszahlen, keine Geschwindigkeitsziele. Das Handbuch summiert Soll-Zeiten; die größere Zahl lässt Raum zum Organisieren, Prüfen und Korrigieren.

**Machen Sie die Montage nicht zum Wettrennen.**

## Warum die Reihenfolge zählt

Der Rahmen kommt zuerst, weil jede spätere Ausrichtung auf ihm beruht.

Das Elektronikpanel wird montiert, solange der Zugang offen ist. Pumpe, Waage und interne Hardware kommen hinein, bevor Paneele den Zugriff einschränken. Boiler und Frontpanel folgen vor dem finalen Elektronik- und Gehäuseschluss.

Die Sequenz schafft natürliche Prüffenster.

Dieses Detail hat eine praktische Konsequenz: Jeder Bauabschnitt sollte sichtbar lassen, was noch überprüft werden muss. Wird ein Bereich zu früh geschlossen, wird eine fehlende Schraube, ein verklemmter Schlauch oder ein verkehrt montiertes Teil von einem leicht erkennbaren Fehler zu einer aufwendigen Demontage.

Behandeln Sie daher jeden Wechsel der Zugänglichkeit als Prüfpunkt. Bevor ein Paneel oder der Boiler einen Bereich verdeckt, vergleichen Sie ihn mit der Zeichnung und prüfen Sie, ob die Lage jedes Bauteils eindeutig stimmt.

Bevor der Boiler etwas verdeckt, kann der Rahmen geprüft werden. Bevor Kabel den hinteren Raum füllen, lässt sich die mechanische Führung sehen. Vor dem Schließen der Bleche lässt sich erkennen, ob Bauteile sauber fluchten oder nur durch das Gehäuse in Position gezwungen werden.

Das Handbuch enthält orientierungsabhängige Details wie Wägezellenrichtung, Boiler-/Panel-Ausrichtung und die vorgeschriebene Lage einzelner Elektronikteile. Ein asymmetrisches Teil kann montiert aussehen und trotzdem falsch herum sitzen.

## Einen diyPresso One wie eine echte Montagearbeit angehen

1. **Revision vor dem Öffnen der Beutel festlegen.** One-Kit, Handbuchstand, Quick Guide und vorgesehenen Firmware-Release abgleichen. Nicht nach alten Screenshots bauen.
2. **Inventur vor dem Verschrauben durchführen.** Profile, Paneele, Schrauben, Hydraulik, Elektronik und Werkzeug getrennt nach Abschnitten bereitstellen.
3. **Rahmen als Referenzgeometrie aufbauen.** Reihenfolge einhalten, Rechtwinkligkeit und Stabilität prüfen. Paneele später nicht zum Geraderichten eines schiefen Rahmens missbrauchen.
4. **Elektronikpanel mechanisch bestücken, solange der Zugang frei ist.** Komponenten in der vorgegebenen Ausrichtung fixieren, bevor der Bauraum enger wird.
5. **Interne Hardware sauber vormontieren.** Pumpe, Schläuche und Wägezelle verlegen, solange Anschlüsse gut sichtbar und erreichbar sind.
6. **Boiler und Frontpanel ausrichten.** Baugruppen montieren, Dichtflächen und mechanische Anschlüsse spannungsfrei setzen, bevor der Kessel fixiert wird.
7. **Netzverdrahtung als sicherheitskritische Arbeit behandeln.** Ausschließlich den Herstellerplan für die betreffende Revision verwenden, nichts improvisieren und Schutzfunktionen nicht umgehen. Schutzleiter und elektrische Sicherheit fachkundig prüfen lassen.
8. **Prüfung vor dem Schließen der Seitenbleche.** Alle Verbindungen, Schraubenanzüge und Schlauchwege kontrollieren; keine Baugruppe blind verdecken.
9. **Gehäusebleche und Abtropfschale montieren.** Passung prüfen; kein Blech darf interne Leitungen quetschen oder unter mechanischer Spannung stehen.
10. **Sichtprüfung ohne Netzspannung von der Inbetriebnahme trennen.** Bei gezogenem Stecker Stabilität, sichtbare Leitungswege und Schäden prüfen. Fachkundige elektrische Messungen sowie Druck- und Wärmeprüfungen müssen nach der aktuellen Herstelleranleitung erfolgen.

Diese zehn Schritte beschreiben Montagekontrollen, nicht Netzverdrahtung oder Inbetriebnahme. Ein erfolgreicher Firmware-Start beweist nicht die Sicherheit des Geräts.

## Woran gute Verarbeitung zu erkennen ist

Ein sauberer Aufbau zeigt Qualität, bevor er Espresso macht.

Der Rahmen steht stabil. Paneele fluchten, ohne einen schiefen Aufbau zusammenzuzwingen. Boiler und Gruppe sitzen in der vorgesehenen Lage. Kabel laufen durch vorgesehene Wege und Durchführungen, statt von Blech gequetscht zu werden. Schläuche haben Platz. Am Ende bleibt kein unerklärliches loses Teil.

Auch das offizielle Handbuch arbeitet mit Ausrichtung und Orientierung als Prüfkriterien. Vor dem Start soll kontrolliert werden, dass Schrauben befestigt sind, die Maschine stabil steht und keine Teile lose sind.

Die passende Handwerksregel lautet: **Der nächste Arbeitsschritt sollte keinen Fehler des vorherigen verstecken oder ausgleichen müssen.**

Gerade bei einem Kit mit vormontierten Präzisionsteilen ist das ein wichtiger Qualitätsmaßstab. Der handwerkliche Anteil liegt nicht darin, jede Komponente selbst herzustellen, sondern darin, die vorgegebene Geometrie Schicht für Schicht beizubehalten. Wenn ein späteres Teil nur passt, weil es ein anderes wegdrückt, wirkt die Montage vielleicht fertig, ist aber später kaum wartbar.

Ein sauberer Aufbau bleibt auch Monate später nachvollziehbar: Man erkennt sofort, welcher Schlauch wohin führt, warum ein Kabel dort verläuft und welche Orientierung gewählt wurde. Diese Lesbarkeit ist ein Kernbestandteil der Reparierbarkeit, keine bloße Ästhetik.

## Wo der Aufbau konzeptionell scheitert

| Beobachtung | Vor dem Weiterbauen prüfen |
| --- | --- |
| Paneel fluchtet nur unter Kraft | Rahmen und vorherige Ausrichtung erneut prüfen |
| Kabel/Schlauch muss stark verdrängt werden | Dokumentierten Weg und Orientierung prüfen |
| Asymmetrisches Teil passt in zwei Richtungen | Handbuchabbildung kontrollieren |
| Befestiger bleibt nach einem Abschnitt übrig | Teileliste vergleichen, bevor der Abschnitt verdeckt wird |
| Späterer Schritt passt nicht zur aktuellen Lage | Zuerst frühere Montage prüfen |
| Wunsch nach eigener Netz-/Druck-Modifikation beim ersten Aufbau | Zuerst dokumentierten Serienaufbau fertigstellen |

Open-Source-Projekte laden zum Experimentieren ein. Eine unbekannte mechanische oder elektrische Änderung gleichzeitig mit dem Erstaufbau zu commissionieren erschwert aber Fehlersuche und kann unsicher sein.

## Open Source bedeutet nicht failsafe

Das diyPresso-One-Repository macht die Steuerungssoftware sichtbar.

Das öffentliche diyPresso-Firmware-Repository steht unter **GPL-3.0**. Das am **12. November 2026** geprüfte neueste stabile Release ist **v2.0.0 (29. Oktober 2026)**, mit One/Two-Modellerkennung und Dampfunterstützung für Two. **Daraus folgt keine pauschale Flash-Empfehlung für jedes One-Gerät**: Kit-Revision, Kompatibilität, Sicherung der Einstellungen und gültige Inbetriebnahmeanleitung zuerst prüfen.

Dasselbe Repository nennt die Grenze ausdrücklich: Sanity Checks und Watchdogs bieten Schutz, **aber das System ist nicht failsafe**.

Open Source bedeutet, dass Logik inspiziert und verändert werden kann. Es bedeutet nicht, dass jede Änderung sicher ist, jeder Entwicklungsstand betriebsbereit ist oder Software Hardware-Schutz ersetzt.

Das Repo trennt den Entwicklungszweig main von getesteten Releases. Für Wartung ist das entscheidend: Wissen, ob man experimentiert oder einen bekannten Release betreibt.

Diese Trennung verbessert auch die Reproduzierbarkeit. Läuft eine Maschine mit einem bestimmten Release stabil, erlaubt das Festhalten dieser Version die Rückkehr zu einer bekannten Referenz, bevor man Fehler der Mechanik zuschreibt. Gleichzeitige Hard- und Softwareänderungen erschweren die Diagnose erheblich.

## Montagezeit ist Planung, kein Qualitätsziel

Die sechs Abschnittszeiten des Manual V1.1.4 ergeben etwa **4 Stunden 50 Minuten**; das allgemeine Produktmaterial nennt **rund 7 Stunden**.

Keiner der Werte ist ein Rekordziel.

Ein Erstaufbau kann länger dauern, weil ähnliche Schrauben sortiert, Orientierungen geprüft, Zeichnungen erneut gelesen oder frühere Ausrichtungen korrigiert werden.

Die bessere Frage lautet nicht „in sieben Stunden fertig?“, sondern: „Macht jeder abgeschlossene Abschnitt den nächsten leichter zu montieren und zu prüfen?“

Der Unterschied zwischen den 4 h 50 min der Nennblöcke und rund 7 Stunden im Übersichtsmaterial warnt davor, eine universelle Bauzeit anzunehmen. Beim Erstaufbau ist das genaue Prüfen zweier ähnlicher Schrauben oder das nochmalige Lesen einer Zeichnung saubere Arbeit, keine Verzögerung.

Geschwindigkeit hat nur dann einen Wert, wenn sie keine Kontrollpunkte überspringt.

## Reparierbarkeit beginnt beim Aufbau

Eine Maschine ist leichter zu reparieren, wenn man ihre Schichten vor dem Schließen kennengelernt hat.

Wer Pumpe, Schläuche, Temperatursensor-Interface und Steuerung selbst montiert hat, beginnt spätere Fehlersuche mit einer physischen Karte statt mit einem versiegelten schwarzen Kasten.

Das macht dennoch nicht jede Reparatur zur DIY-Arbeit.

Netzfehler, Drucklecks, beschädigte Schutzteile und unklare Komponenten im Heißwasserweg erfordern weiterhin passende Fachkenntnis. Montagewissen hilft, das Subsystem zu erkennen und ein Problem zu beschreiben; es qualifiziert nicht automatisch für Arbeiten am spannungsführenden Gerät.

Der praktische Vorteil entsteht, wenn die Maschine später geöffnet werden muss: Es existiert bereits eine mentale Karte der Schichten. Eigene Fotos des fertigen Aufbaus, die Kit-Revision und der Firmware-Release ergänzen — ersetzen aber nicht — das aktuelle Handbuch. Wird ein genehmigtes Teil getauscht, verhindert eine Dokumentation, dass künftige Reparaturen von falschen Annahmen ausgehen.

Kit-Revision, Firmware-Release, aktuelle Handbücher und Ersatzteiländerungen dokumentieren und nach dem Schließen Leitungsführung und Schutz wiederherstellen.

## Das Projekt beginnt 2022; der Two markiert eine spätere Verzweigung

Pieter Raat und Bernard Hulshof dokumentierten den Beginn von diyPresso öffentlich im **Oktober 2022** in den Niederlanden.

Das ist ein belegbarer Entstehungsmarker für **dieses Projekt**, nicht für DIY-Espresso insgesamt.

Später etablierte sich der One als Bausatz zum Selbstaufbau. Der Two wurde im **April 2026** auf dem Amsterdam Coffee Festival mit integriertem Dampf vorgestellt.

Die nützliche Geschichte ist die Entwicklung eines baubaren Espresso-Projekts hin zu einer breiteren Barista-Plattform unter Beibehaltung von Selbstbau und Open-Source-Software.

## Das Wichtigste

diyPresso ergibt am meisten Sinn als praktische Übung im Maschinenbau, nicht als bloße Abkürzung.

Die mitgelieferten Präzisionsteile ersparen es, Kessel, Brühgruppe oder Controller aus Rohmaterial anzufertigen. Dennoch bleibt echte Werkstattarbeit: Referenzgeometrie herstellen, Orientierung wahren, Leitungen sauber führen, schrittweise schließen und Montage von Commissioning trennen.

Verwenden Sie für den diyPresso One die **One**-Spezifikationen: **230 V AC / 1300 W / 18 kg**. Übertragen Sie nicht die 2500 W des Two.

Und wahren Sie die entscheidende Grenze: Offener Quellcode lädt zum Lernen ein, aber Netzspannung, Hitze und Druck werden nicht harmlos, nur weil der Code einsehbar ist.

## Quellen

- [diyPresso One — Assembly Manual V1.1.4](https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf)
- [diyPresso — official website](https://www.diypresso.com/)
- [diyPresso — Quick Installation & User Guide](https://www.diypresso.com/quick-installation-and-user-guide/)
- [diyPresso/diyPresso-One — GitHub repository](https://github.com/diyPresso/diyPresso-One)
- [diyPresso-One v2.0.0 — GitHub release](https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0)
- [KoffieTcacao — diyPresso Two gets steam pipe](https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/)
- [Pieter Raat — diyPresso project launch and October 2022 start](https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI)
