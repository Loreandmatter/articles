---
title: "MobileLAMP-DNA-Tests"
slug: "de-mobilelamp-dna-test"
conceptId: "mobilelamp-dna-test"
description: "MobileLAMP ist ein quelloffener, USB-betriebener Isotherm-Inkubator mit einer in der PLOS-ONE-Studie 2026 angegebenen Stückliste von 4,98 US-Dollar. Die Hardware lässt sich thermisch prüfen; ein gültiger Diagnosetest braucht weiterhin Assay-Validierung, Kontrollen, Qualitätssystem und klinischen Kontext."
excerpt: "Das Spannende ist nicht, dass Molekulardiagnostik plötzlich fünf Dollar kostet. Für 4,98 Dollar wurde nur ein enger Systemteil gebaut: stabile portable Inkubation. Assay, Probe, Kontrollen, Kontamination und Interpretation bleiben eigenständige Probleme."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "diagnostika"
year: 2026
region: "Europe"
country: null
originCountries: ["Ireland", "United Kingdom"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2026 — der MobileLAMP-Artikel erschien am 16. April 2026 mit Autoren-Affiliationen in Irland und dem Vereinigten Königreich; dies ist ein MobileLAMP-Meilenstein, nicht der Ursprung von LAMP selbst"
originDisplay: "Irland und Vereinigtes Königreich — dokumentierter Affiliationenkontext der MobileLAMP-Forschungszusammenarbeit; aus Affiliationen wird kein exklusives Erfinderland abgeleitet"
tags: ["Gesundheit", "Pflege", "moderne Methoden", "Diagnostik", "Selbermachen", "Sicherheit", "Wissen"]
coverImage: "/images/de/lab/zdravlje-nega/de-mobilelamp-dna-test/cover.webp"
coverImageAlt: "MobileLAMP-DNA-Test"
gallery: []

sources:
  - title: "Notomi T, et al. Loop-mediated isothermal amplification of DNA. Nucleic Acids Res. 2000;28(12):E63."
    url: "https://pubmed.ncbi.nlm.nih.gov/10871386/"
  - title: "Mori Y, Notomi T. Loop-mediated isothermal amplification (LAMP): a rapid, accurate, and cost-effective diagnostic method for infectious diseases. J Infect Chemother. 2009;15(2):62-69."
    url: "https://pubmed.ncbi.nlm.nih.gov/19396514/"
  - title: "Bhupathi M, et al. MobileLAMP: A low-cost, portable incubation device for isothermal nucleic acid amplification. PLOS ONE. 2026;21(4):e0346874."
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874"
  - title: "WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis"
    url: "https://www.who.int/publications/i/item/9789240107984"
  - title: "WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection"
    url: "https://tbksp.who.int/en/node/3075"
  - title: "WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics"
    url: "https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics"
  - title: "WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0"
    url: "https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual"
language: "de"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UJE9SBMrh20"
  title: "Loop Mediated Isothermal Amplification (LAMP Protocol Explained)"
  description: "Verknüpftes Video mit dem Titel Loop Mediated Isothermal Amplification (LAMP Protocol Explained). Originalaufnahme, Vortragende, Verfahrensdetails und Demonstration wurden nicht unabhängig geprüft. Es erläutert ein Laborverfahren zur Nukleinsäureamplifikation, validiert jedoch keinen MobileLAMP-Forschungsprototyp als Heim- oder klinischen Test. Probenqualität, Kontaminationskontrollen, Testleistung und Zulassung erfordern eigene Nachweise."
  url: "https://www.youtube.com/watch?v=UJE9SBMrh20"
related: []
readTime: 12
howToHeading: "Einen MobileLAMP-Aufbau bauen und thermisch in Betrieb nehmen"
---


<aside class="article-warning" role="note"><strong>MobileLAMP ist ein Inkubationsgerät, kein eigenständiger medizinischer Test.</strong> Der praktische Teil endet bei Hardwaremontage und thermischer Inbetriebnahme mit nicht-biologischem Material. Er beschreibt keine Untersuchung menschlicher oder tierischer Proben, keine Arbeit mit Krankheitserregern, keine klinische Probenvorbereitung, kein Primer-Design, keine diagnostische Reagenzienmischung und keine Interpretation eines Farbumschlags als Diagnose. Ein echter molekularer Test benötigt ein validiertes, auf eine bestimmte Zielsequenz ausgerichtetes Testverfahren (Assay), geeignete Kontrollen, Kontaminationskontrolle, Biosicherheit, Qualitätssicherung, geschultes Personal und gegebenenfalls regulatorische Zulassung. Der Heizblock kann Verbrennungen verursachen; fehlerhafte elektrische Montage kann überhitzen oder ausfallen.</aside>

Die Zahl, die sofort auffällt, ist:

**4,98 US-Dollar.**

So hoch war der im PLOS-ONE-Artikel von 2026 angegebene Komponentenpreis des MobileLAMP-Prototyps. Genau diese Zahl lässt sich aber leicht falsch verstehen. Die Studie zeigte nicht, dass eine vollständige molekulare Diagnose 4,98 Dollar kostet. Sie zeigte, dass ein enger Teil des Systems — ein tragbares Gerät, das ein kleines Reaktionsröhrchen nahe einer gewählten isothermen Temperatur hält — zu diesem angegebenen Stücklistenpreis gebaut werden kann.

Ein Heizgerät kann billig sein. Eine verlässliche Diagnose ist eine Kette aus Hardware, Assay-Chemie, Probe, Kontrollen, Kontaminationsmanagement, Qualitätssicherung, Interpretation und Validierung. MobileLAMP macht nur ein Glied dieser Kette ungewöhnlich zugänglich.

## Ein Fünf-Dollar-Inkubator ist kein Fünf-Dollar-Diagnosetest

MobileLAMP lässt sich am besten als sehr kleine kontrollierte Wärmequelle verstehen.

Seine Aufgabe ist:
- ein Mikroröhrchen zu halten;
- es im für LAMP typischen Temperaturbereich zu erwärmen;
- die Temperatur per Thermistor zu überwachen;
- mit 5 V USB zu laufen; und
- dies mit einfachen, weit verbreiteten Komponenten zu tun.

Das ist bereits nützlich. Viele molekulare Methoden benötigen teure oder sperrige Temperaturtechnik. LAMP ist unter anderem deshalb interessant, weil die Amplifikation bei einer Temperatur ablaufen kann, statt die wiederholten Temperaturzyklen der PCR zu benötigen. Der billige Heizer beseitigt aber nicht alles drumherum.

Die **4,98 US-Dollar** umfassen weder validierten Assay noch Reagenzien, Probenvorbereitung, Positiv-/Negativkontrollen, Kontaminationsworkflow, Laborqualitätssystem, Personalzeit, klinische Validierung, Abfallmanagement oder regulatorische Anforderungen.

Die richtige Frage lautet daher nicht:

**„Kann ich einen DNA-Test für fünf Dollar bauen?“**

Sondern:

**„Welches Problem hat die Fünf-Dollar-Hardware tatsächlich gelöst?“**

## Was MobileLAMP tatsächlich löst

Der Artikel von 2026 beschreibt einen praktischen Engpass: Auch ein isothermer Assay braucht ein Gerät, das die Reaktion stabil auf Temperatur hält.

Die Autoren kombinierten:
- W1209-Temperaturcontroller;
- Thermistor;
- 5-V-USB-Eingang;
- Heizpatrone aus dem FDM-3D-Druckerbereich;
- Aluminium-Heizblock;
- 100-Ohm-Lastkomponente in der veröffentlichten Powerbank-Anordnung;
- 3-mm-Befestigung; und
- **sieben 3D-gedruckte Gehäuseteile**.

Der Block nimmt **ein Reaktionsröhrchen** auf. Der Prototyp besitzt **keinen beheizten Deckel**. Diese beiden Grenzen zeigen gut, was das Gerät ist: ein bewusst minimalistischer Inkubator, kein integrierter molekularer Analysator.

## 2000 LAMP und 2026 MobileLAMP sind zwei verschiedene Meilensteine

LAMP selbst stammt nicht aus 2026. Notomi und Kollegen beschrieben die Methode **2000**. Die ursprüngliche Variante verwendete vier speziell entwickelte Primer, die sechs unterschiedliche Zielregionen erkannten, zusammen mit einer DNA-Polymerase mit Strangverdrängungsaktivität. Die Autoren waren mit Eiken Chemical und der University of Tokyo in Japan verbunden. MobileLAMP kam deutlich später.

Der MobileLAMP-Artikel erschien am **16. April 2026**. Die Autoren nennen Affiliationen in Cork, Irland, und an der University of Cambridge im Vereinigten Königreich. Für dieses konkrete Konzept werden deshalb **2026 / Europa / Irland + Vereinigtes Königreich** als dokumentierter Forschungskontext geführt, ohne aus Affiliationen ein exklusives Erfinderland abzuleiten.

## Wie LAMP funktioniert, ohne es zu überverkaufen

PCR und LAMP vervielfältigen Nukleinsäureziele, lösen das Temperaturproblem aber unterschiedlich. PCR arbeitet mit wiederholten Temperaturzyklen. LAMP nutzt Strangverdrängungschemie und kann daher isotherm amplifizieren.

Die Originalmethode von 2000 verwendete:
- eine strangverdrängende DNA-Polymerase;
- vier speziell entworfene Primer;
- Erkennung von sechs Zielregionen; und
- Stem-Loop-Strukturen, die weitere Amplifikation ermöglichen.

Spätere Varianten können Loop-Primer oder andere assay-spezifische Elemente ergänzen. Wichtig ist: **Mehr Primer bedeuten nicht automatisch höhere diagnostische Spezifität.** Spezifität gehört zum vollständig validierten Assay. Auswahl der Zielsequenz, Primerdesign, Probenmatrix, Kontamination, Chemie, Kontrollen und Ergebnisauswertung bestimmen das Ergebnis mit.

## Was die Studie von 2026 wirklich demonstrierte

Die Arbeit prüfte nicht nur einen leeren Heizblock. Sie demonstrierte kolorimetrische Amplifikation mit **synthetischen Zielsequenzen** von SARS-CoV-2 und *Salmonella enterica* Serovar Typhi. Für SARS-CoV-2 wurden **602, 6.022 und 60.221 Kopien/µL** jeweils in Duplikaten neben einer Kontrolle ohne Nukleinsäurevorlage getestet und mit Reaktionen in einem kommerziellen Thermocycler verglichen.

Für *S. Typhi* wurde eine synthetische STY1607-Zielsequenz mit **60.221 Kopien/µL** demonstriert. Die experimentelle Inkubation dauerte **60 Minuten**.

Das belegt nicht:
- klinische Sensitivität bei Patienten;
- klinische Spezifität;
- Leistung in realen Probentypen;
- eine validierte Nachweisgrenze von 602 Kopien/µL;
- Gleichwertigkeit mit jedem Thermocycler; oder
- einen universellen Test für SARS-CoV-2, Typhus oder andere Erreger.

Die Hardware unterstützte die konkreten Reaktionen dieses Experiments. Mehr sollte aus den Daten nicht gemacht werden.

Insbesondere waren **602 Kopien/µL ein getesteter experimenteller Punkt und keine validierte Nachweisgrenze (LOD)**. Eine LOD-Aussage erfordert ein dafür ausgelegtes Validierungsdesign mit Wiederholungen und definierten Akzeptanzkriterien; sie entsteht nicht dadurch, dass eine einzelne Konzentration im Versuch positiv war.

## Die Hardware ist absichtlich einfach

Der W1209 ist ein Temperaturregler mit Anzeige und Thermistor, der keine eigene Programmierung benötigt. Eine Heizpatrone sitzt in einem Aluminiumblock aus dem FDM-3D-Druckerbereich. Die veröffentlichte Powerbank-Konfiguration enthält eine 100-Ohm-Last, weil manche Powerbanks bei zu geringer Stromaufnahme abschalten. Das Gehäuse besteht aus **sieben gedruckten Teilen**. Das Design braucht keine kundenspezifische Leiterplatte und keine Programmierung des Temperaturcontrollers.

Das ist eine echte Stärke. Doch einfache Hardware bedeutet nicht einfache Molekulardiagnostik. Die Einfachheit spart Bauteile und Fertigungsschritte, nicht die Qualitätsarbeit rund um einen diagnostischen Assay. Ein Gerät ohne eigene Leiterplatte kann thermisch hervorragend sein und trotzdem keinerlei Aussage darüber liefern, ob Probenvorbereitung, Kontrollen oder klinische Interpretation stimmen.

## Was die Temperaturwerte bedeuten

Die stärksten MobileLAMP-Daten sind thermisch, weil Temperaturhaltung die eigentliche Aufgabe des Geräts ist.

Beim angegebenen 65-°C-Betrieb wurden mit unabhängiger Thermistormessung berichtet:
- **64,7 °C Mittelwert**;
- **0,2 °C Standardabweichung**;
- über **eine Stunde**;
- in **drei Wiederholungen**.

Für die 55-°C-Bedingung:
- **54,57 °C Mittelwert**;
- **0,17 °C Standardabweichung**;
- ebenfalls drei Wiederholungen.

Der Funktionsbereich wird als **55–65 °C** beschrieben. Bei 65 °C zog das Gerät **365 mA bei 5 V**. Die Autoren berechneten daraus für eine **10.000-mAh-Powerbank** ungefähr **27 Stunden** Laufzeit.

Die Rechnung beschreibt nur die elektrische Seite. Sie sagt nichts darüber aus, wie viele gültige Assay-Läufe möglich wären, weil Probenvorbereitung, Kontrollen, Reagenzien, ungültige Läufe, Reinigung und Interpretation außerhalb dieser Stromrechnung liegen. Das ist eine Laufzeitrechnung, kein Nachweis für 27 gültige Diagnosen. Ein 10.000-mAh-Akku liefert nach dieser einfachen Lastrechnung ungefähr diese Heizdauer; Reagenzien, Kontrollen, Probenvorbereitung, Ausfallzeiten und die Validität eines einzelnen Assays werden dadurch nicht beschrieben.

## Einen MobileLAMP-Aufbau bauen und thermisch in Betrieb nehmen

1. **Mit der veröffentlichten Designrevision beginnen.** CAD-Dateien, Stückliste und Schaltplan gemeinsam verwenden, nicht Maße aus Fotos ableiten.
2. **Druckteile und Elektronik vor dem Zusammenbau prüfen.** Die sieben Gehäuseteile dürfen am Heizraum oder an den Tasten nicht verzogen sein; die Niederspannungskomponenten müssen zur dokumentierten Revision passen.
3. **Thermistor an der vorgesehenen Position montieren.** Seine Lage beeinflusst, welche Temperatur der Controller tatsächlich „sieht“.
4. **Aluminiumblock einsetzen und gedruckte Abdeckung montieren.** Der Block muss stabil sitzen, ohne das Gehäuse zu verformen.
5. **Heizpatrone einführen und mechanisch sichern.** Die dokumentierte Ausrichtung und die 3-mm-Halterung verhindern, dass der Heizer aus dem Block rutscht.
6. **W1209 montieren und nur die dokumentierten 5-V-Verbindungen herstellen.** Schaltplan des Artikels verwenden. Die veröffentlichte Powerbank-Schaltung enthält die 100-Ohm-Last; keine improvisierte Netzspannungsverdrahtung und keine Annahmen über unbekannte Controller-Revisionen.
7. **Tasten einsetzen und Gehäuse schließen.** Leitungen nicht einklemmen; heiße oder leitende Teile dürfen sich nicht in die gedruckte Hülle verschieben können.
8. **Zuerst mit strombegrenzter 5-V-USB-Quelle testen.** Anzeige, Thermistorreaktion und geregeltes Erwärmen prüfen; bei überhitzten Leitungen, Steckern oder Gehäuse abschalten.
9. **Thermisch mit einem nicht-biologischen Dummy-Röhrchen prüfen.** Ein wassergefülltes Röhrchen und unabhängiges Referenzthermometer/-thermistor verwenden. Temperatur über Zeit aufzeichnen; Displaywert nicht automatisch mit Flüssigkeitstemperatur gleichsetzen.
10. **Stabilität und Fehlverhalten dokumentieren.** Mittelwert, Schwankung, Überschwingen, Strom, Gehäusetemperatur und Verhalten nach Stromunterbrechung festhalten. Nach Änderungen an Heizer, Thermistor, Gehäuse oder Stromquelle erneut prüfen.

Dieser praktische Ablauf endet bewusst vor dem Assay.

Die Hardwarefrage lautet nur:

**Hält dieser konkrete Aufbau die Temperatur reproduzierbar?**


Der berichtete Mittelwert beschreibt also die Temperaturregelung dieses Aufbaus. Er beantwortet nicht, ob ein bestimmter Assay bei dieser Temperatur analytisch oder klinisch geeignet ist. Besonders wichtig: Der Controller zeigt die Temperatur seines Sensors; erst eine unabhängige Messung mit geeigneter thermischer Last zeigt, wie sich der konkrete Aufbau tatsächlich verhält.

## Der Assay ist der Teil, den der Heizer nicht validiert

Ein molekularer Assay definiert zusätzlich:
- Zielsequenz;
- gültigen Probentyp;
- Proben-/Nukleinsäurevorbereitung;
- Primer und Reagenzien;
- positive und negative Kontrollen;
- Invaliditätskriterien;
- Kontaminationsschutz;
- akzeptierte Ergebnisauswertung;
- analytische Leistung; und
- für klinische Nutzung die Leistung in Zielpopulation und Setting.

Der Heizer liefert Temperatur.

Der Assay liefert biologische Bedeutung.

## Ein Farbumschlag ist keine Diagnose

Kolorimetrischer LAMP macht Amplifikation sichtbar. Im MobileLAMP-Experiment wechselten positive Reaktionen durch die pH-abhängige Chemie von Pink in Richtung Gelb. „Gelb“ hat aber nur innerhalb eines validierten Assays mit gültigen Kontrollen und gültigem Lauf Bedeutung.

Ein Farbumschlag verrät allein nicht, ob eine Probe korrekt entnommen wurde, Kontamination vorlag, Kreuzreaktion oder Inhibition auftrat oder das Resultat für eine medizinische Entscheidung geeignet ist. Der sichtbare Endpunkt vereinfacht **die Auswertung**, nicht **die Validierung**.

## Warum Kontamination die Antwort verändert

LAMP kann sehr große Mengen amplifizierter Nukleinsäure erzeugen. Schon Spuren eines früheren Amplifikats können dadurch in einer neuen Reaktion ein positives Signal verursachen. Eine bessere Temperaturstabilität löst dieses Problem nicht.

Kontaminationskontrolle gehört zum Laborworkflow: räumliche/organisatorische Trennung, geeignete Kontrollen, validierte Handhabung, Dekontamination und Qualitätssysteme passend zum Assay. Deshalb wird der molekulare Versuchsablauf der Studie hier nicht in ein Heimrezept umgeschrieben.

## TB-LAMP zeigt, warum Validierung produktspezifisch ist

WHO erkennt heute einen konkreten LAMP-basierten TB-Test an, nicht „beliebiges LAMP“. Im WHO-Diagnoserahmen 2025 liegt **Loopamp MTBC Detection Kit (TB-LAMP)** in der Klasse low-complexity manual NAAT. Die aktuelle WHO-TB-Wissensplattform sagt ausdrücklich, dass dieses Produkt die relevanten Klassenkriterien erfüllt und die Ergebnisse **nicht auf andere markenspezifische Tests extrapoliert werden dürfen**.

Ein generischer Inkubator mit passender Temperatur ist damit noch kein TB-LAMP-Test. Die WHO-Bewertung des Loopamp-MTBC-Produkts darf **nicht auf beliebige andere LAMP-Tests oder Inkubatoren extrapoliert werden**. Produkt, Probenart, Reagenzien, Kontrollen, Leistungsdaten und Anwendungskontext gehören zusammen.

## Malaria zeigt, dass analytische Empfindlichkeit nicht die ganze klinische Frage ist

WHO führt LAMP als eine Form von NAAT für Malaria auf. NAATs können Infektionen mit niedriger Parasitendichte erkennen, die Mikroskopie oder RDTs übersehen. Gleichzeitig sagt WHO aktuell, dass NAATs für den Nachweis von Infektionen mit niedriger Parasitendichte **für Forschungszwecke** erwogen werden sollen, bis mehr Evidenz zum Nutzen für die öffentliche Gesundheit vorliegt. Das zeigt: Ein empfindlicherer analytischer Test ist nicht automatisch die bessere Routineentscheidung.

Population, Reproduzierbarkeit, Qualität, Konsequenz eines positiven Resultats und nachfolgende Handlung bleiben entscheidend. WHO betreibt deshalb auch ein externes Qualitätssicherungsprogramm für Malaria-NAAT-Labore. WHO macht dieselbe Trennung auf Produktebene sichtbar: Die aktuelle TB-LAMP-Empfehlung betrifft den **Loopamp MTBC Detection Kit** in einer definierten LC-mNAAT-Klasse. Die WHO-Plattform warnt ausdrücklich davor, diese Evidenz auf andere markenspezifische Tests zu übertragen. Der Test liefert außerdem keine Rifampicin-Resistenzinformation, weshalb positive Befunde im WHO-Kontext weitere Resistenzdiagnostik brauchen.

## Ausfälle und Wartung

Prüfen Sie regelmäßig:
- Thermistorposition;
- Befestigung der Heizpatrone;
- USB-Kabel und Stecker;
- lockere Verbindungen;
- Hitzeschäden am Druckgehäuse;
- Display gegen unabhängige Referenz;
- Stromaufnahme nach Änderung der Stromquelle; und
- ob der Block weiterhin das erwartete Temperaturprofil hält.

Ein angezeigter Sollwert ist nicht automatisch eine verifizierte Probentemperatur. Thermistorposition, Kontakt zwischen Heizpatrone und Aluminiumblock, Umgebungstemperatur und die verwendete USB-Quelle können das reale Temperaturprofil verändern. Deshalb sollte eine mechanisch oder elektrisch veränderte Einheit erneut wie eine neue Hardwarekonfiguration charakterisiert werden, statt die alte Messkurve einfach weiterzuverwenden. Nach Änderungen an Thermistor, Heizer, Gehäuse, Controller-Revision oder Stromversorgung ist die thermische Inbetriebnahme zu wiederholen.

## MobileLAMP und DIY Tricorder lösen unterschiedliche Probleme

Der Artikel **DIY-Tricorder** behandelt die Messung mit mehreren Sensoren, Kalibrierung, Sensorposition, Datenqualität, Messunsicherheit und die Unterscheidung zwischen Wohlbefinden und diagnostischer Interpretation.

**MobileLAMP** behandelt isotherme Inkubation, den thermischen Hardwareteil eines LAMP-Workflows, die Unterscheidung zwischen Assay- und Inkubatorvalidierung, Kontamination und molekulare Qualitätsgrenzen.

Ein Tricorder misst viele physikalische Signale ohne Nukleinsäureamplifikation.

MobileLAMP kann eine molekulare Reaktion temperieren, ohne eine allgemeine Plattform zur Messung von Gesundheitsparametern zu sein.

## Das Wichtigste

Der 2026er MobileLAMP-Artikel dokumentiert:
- **4,98 US-Dollar** Komponentenpreis;
- **5 V USB**;
- **sieben Druckteile**;
- **ein Röhrchen**;
- **keinen beheizten Deckel**;
- **55–65 °C** Betriebsbereich;
- **64,7 °C ± 0,2 °C** über eine Stunde beim berichteten 65-°C-Betrieb; und
- **365 mA** Stromaufnahme dort.

Das sind Hardwaredaten.

Eine Diagnose braucht Assay, Kontrollen, Probentyp, Kontaminationskontrolle, Genauigkeitsnachweis, Qualitätssystem, Zielpopulation und Interpretation.

**Ein billiger Inkubator kann Molekulartest-Hardware zugänglicher machen, ohne diagnostische Validierung optional zu machen.**

## Quellen

- [Notomi et al. — Loop-mediated isothermal amplification of DNA](https://pubmed.ncbi.nlm.nih.gov/10871386/)
- [Mori and Notomi — LAMP as a diagnostic method](https://pubmed.ncbi.nlm.nih.gov/19396514/)
- [Bhupathi et al. — MobileLAMP: A low-cost, portable incubation device](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874)
- [WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis](https://www.who.int/publications/i/item/9789240107984)
- [WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection](https://tbksp.who.int/en/node/3075)
- [WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics](https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics)
- [WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0](https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual)