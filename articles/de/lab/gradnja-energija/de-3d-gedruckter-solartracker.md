---
title: "3D-gedruckter Solartracker"
slug: "de-3d-gedruckter-solartracker"
conceptId: "3d-stampani-solarni-tracker"
description: "Ein kleiner Solartracker verwendet eine motorisierte Halterung und eine Steuerung, um ein Photovoltaikmodul besser auf die Sonne auszurichten. 3D-gedruckte Teile können für einen Schwachstrom-Prototyp nützlich sein, ersetzen jedoch keine witterungsbeständige Struktur oder elektrische Auslegung."
excerpt: "Eine praktische Einführung in kleine Solartracker: Was die bewegliche Halterung verbessern kann, wie eine Steuerung hineinpasst und warum Windlasten, Verkabelung und gemessene Vor-Ort-Leistung wichtiger sind als ein Prozentwert in der Überschrift."
legacyCategory: "gradnja"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2015
yearDisplay: "2015 — dokumentierter 3D-gedruckter Forschungsprototyp einer Solartracker-Plattform an der Nazarbayev University; nicht das Erfindungsjahr der Solarnachführung oder des 3D-Drucks"
region: "Asia"
country: "Kazakhstan"
originDisplay: "Kasachstan — dokumentierter 3D-gedruckter Solartracker-Forschungsprototyp der Nazarbayev University, 2015 auf dem IEEE/SICE-Symposium in Japan vorgestellt"
originBasis: "research-context"
originCountries: ["Kazakhstan"]
originCanonical: true
tags: ["Bauen", "Energie", "moderne Methoden", "Selbermachen", "Nachhaltigkeit", "Solarnachführung", "Sicherheit"]
coverImage: "/images/de/lab/gradnja-energija/de-3d-gedruckter-solartracker/cover.webp"
coverImageAlt: "3D-gedruckter Solartracker"
gallery: []
sources:
  - title: "IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design"
    url: "https://tasbolat.com/assets/pdf/omarali2015.pdf"
  - title: "VIII CBENS — Printed Solar Tracker: An Open Source Project"
    url: "https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "NREL — PVWatts Calculator"
    url: "https://pvwatts.nlr.gov/"
  - title: "NREL — Solar Position and Intensity (SOLPOS)"
    url: "https://www.nlr.gov/grid/solar-resource/solpos"
  - title: "NREL — Bifacial PV Trackers: Weather Resilience Responses"
    url: "https://docs.nlr.gov/docs/fy24osti/85262.pdf"
language: "de"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "DKfOjN8vaLY"
  title: "How to Make a Dual-Axis Solar Tracker with Arduino"
  description: "Verlinktes Video zu einem 3D-gedruckten Solartracker-Prototyp; Originalaufnahmen, Verkabelung, Sensorik, Steuerungscode und Ertragsmessungen wurden nicht unabhängig geprüft. Bewegliche Halterungen können quetschen oder bei Wind kippen; beleuchtete PV-Module erzeugen Gleichspannung. Ein Tischversuch belegt weder eine sichere Dach- oder Netzanlage noch einen höheren Nettoenergieertrag."
  url: "https://www.youtube.com/watch?v=DKfOjN8vaLY"
featured: false
related: ["solarni-panel-diy"]
---


<aside class="article-warning" role="note"><strong>Sicherheit:</strong> Betreiben Sie einen kleinen Versuchs-Tracker auf einem stabilen Prüfstand und getrennt von Gebäude-, Batterie-, Wechselrichter- und Netzverkabelung. Eine bewegliche Halterung kann klemmen, kippen oder vom Wind angetrieben werden; ein beleuchtetes PV-Modul kann gleichzeitig Gleichstrom erzeugen. Dauerhafte, dachmontierte oder netzgekoppelte Systeme benötigen eine standortbezogene statische und elektrische Auslegung.</aside>

Ein fest montiertes Photovoltaikmodul akzeptiert einen geometrischen Kompromiss: Es zeigt in eine gewählte Richtung und bewegt sich nicht. Ein Tracker gibt diese Einfachheit auf, um das Modul im Tagesverlauf möglichst direkt auf die Sonne auszurichten. Die entscheidende Frage lautet daher nicht, ob Nachführung mehr Sonnenlicht einfangen kann. Das kann sie. Entscheidend ist, ob die zusätzlich gewonnene Energie die beweglichen Gelenke, die Regelung, die Windangriffsfläche, die bewegten Kabel und den Wartungsaufwand rechtfertigt.

3D-Druck macht diesen Zielkonflikt leichter untersuchbar, weil Halter, Zahnräder, Sensoraufnahmen und kinematische Glieder schnell geändert werden können. Die übrigen Aufgaben des Systems verschwinden dadurch jedoch nicht.

## Weniger Winkelfehler bedeutet mehr Mechanik

Photovoltaische Erzeugung beginnt mit dem Licht, das das Modul erreicht. Trifft direkte Sonnenstrahlung immer schräger auf eine ebene Modulfläche, wird pro Flächeneinheit weniger direkte Strahlung eingefangen. Ein Tracker dreht das Modul so, dass seine Flächennormale der Sonne besser folgt. Ein Einachssystem beseitigt mit einer kontrollierten Drehung einen großen Teil des täglichen Ost-West-Fehlers. Zwei Achsen können auch die zweite Orientierung verändern, bringen aber ein weiteres Gelenk, einen zusätzlichen Antrieb und neue Randbedingungen mit sich.

Das U.S. Department of Energy beschreibt Nachführung als Möglichkeit, bei bodenmontierter Photovoltaik mehr Energie zu gewinnen, weist aber zugleich auf höhere Anfangskosten und mehr Wartung gegenüber festen Tragstrukturen hin. Auch bei einem kleinen 3D-gedruckten Tracker ist das die richtige Systemgrenze: Die Bewegung lohnt sich nur, wenn der zusätzliche Ertrag ihre eigenen Verluste und ihre zusätzliche Komplexität überwiegt.

Ein direkt dokumentierter Meilenstein für diese konkrete Kombination findet sich in einer IEEE/SICE-Arbeit von 2015, deren Autoren an der Nazarbayev University in Kasachstan tätig waren. Die experimentelle Solartracker-Plattform nutzte einen 3D-gedruckten Prototyp eines sphärischen Parallelmanipulators sowie Sonnen- und Orientierungssensoren. Vorgestellt wurde die Arbeit 2015 in Nagoya, Japan. Das ist ein belastbarer Marker für einen dokumentierten Forschungsprototyp, nicht die Behauptung, Solarnachführung oder 3D-Druck seien dort erfunden worden.

## Energiefluss und Bewegungsfluss gehören zusammen

Die Maschine lässt sich am besten als zwei gekoppelte Pfade verstehen.

Der **Energiepfad** lautet Sonnenlicht → PV-Modul → elektrische Gleichstromleistung → Verbraucher, Speicher oder Leistungselektronik. Die Nachführung verändert den ersten Schritt, indem sie die Einfallsgeometrie verändert. Ein aktiver Tracker benötigt seinerseits Energie für Steuerung und Aktuatoren. Der Motor erzeugt keine Solarenergie; er verbraucht Energie und beansprucht dabei die Mechanik, um das Modul in eine günstigere Lage zu bringen.

Der **Bewegungspfad** lautet Steuerung → Motor oder Aktuator → Übertragung → Drehgelenk oder Achse → Modulträger. Jede Schnittstelle kann das Ergebnis verändern. Getriebespiel kann dazu führen, dass der reale Winkel vom Sollwinkel abweicht. Ein nachgiebiger Druckhalter kann dem Wind erlauben, das Modul trotz haltendem Motor zu verdrehen. Schlechte Auswuchtung erhöht das erforderliche Drehmoment. Ein ungünstig über eine Achse geführtes Kabel kann unbeabsichtigt zum Endanschlag werden.

Auch die Regelung kann unterschiedlich arbeiten. Ein lichtsensitiver Ansatz vergleicht Beleuchtungswerte und bewegt sich in Richtung besserer Ausrichtung. Ein berechneter Ansatz nutzt Zeit und Ort, um die Sonnenposition zu bestimmen; NRELs SOLPOS ist ein Beispiel dafür und berechnet die scheinbare Sonnenposition aus Datum, Uhrzeit und Standort. Keiner der beiden Ansätze ersetzt mechanische Grenzen und eine bekannte Referenzposition.

## Was die gedruckten Teile tatsächlich verändern

„3D-gedruckter Solartracker“ klingt leicht so, als käme die gesamte Maschine aus dem Drucker. Dokumentierte Prototypen zeigen etwas Interessanteres: Additive Fertigung ist besonders wertvoll dort, wo Geometrie schnell und kostengünstig verändert werden soll.

Der Prototyp der Nazarbayev University von 2015 verwendete ABS für den gedruckten mechanischen Teil und kombinierte ihn mit drei kommerziellen Servomotoren, Sensoren, Steuerungen und Kommunikationshardware. Ein 2020 auf dem brasilianischen Solarenergiekongress vorgestellter zweiachsiger Open-Source-Prototyp machte die Aufteilung noch deutlicher: 23 seiner insgesamt 67 Teile waren 3D-gedruckt, 44 waren handelsübliche Komponenten wie Motoren, Lager, Schrauben und Muttern. Der Druck bestimmte Struktur und Übertragung, ersetzte aber weder Lager noch Aktuatoren, Elektronik oder PV-Modul.

Diese Aufgabenteilung ist technisch entscheidend. Ein gedruckter Polymerwerkstoff kann schnell einen leichten, geometrisch komplexen Halter oder ein Zahnrad bilden; ob die Form unter Last erhalten bleibt, hängt jedoch von Steifigkeit, Schichtorientierung, Temperatur, Kriechen und Umgebungsbeanspruchung ab. Eine Stahlschraube leitet konzentrierte Klemmkräfte anders ein als ein gedrucktes Gewinde. Ein Lager führt die Rotation, statt zwei Druckflächen gegeneinander reiben zu lassen. Eine steife Basis sorgt dafür, dass Motordrehmoment zu gewünschter Bewegung und nicht zu Rahmenverformung wird.

Für einen Prüfstandsprototyp sind diese Zusammenhänge wichtiger als die Wahl eines gerade beliebten Filaments. Bei einem dauerhaften Außensystem darf aus einem funktionierenden kleinen Innenraumversuch keine Wetter- oder Lasttauglichkeit eines gedruckten Teils abgeleitet werden.

## Vom CAD-Mechanismus zum kontrollierten Prototyp

Ein sinnvoller Aufbau beginnt mit der Bewegung, die untersucht werden soll, nicht mit einer Einkaufsliste.

1. **Systemgrenze festlegen.** Verwenden Sie ein kleines Modul und einen isolierten Niederspannungsversuch. Legen Sie fest, ob Einachsgeometrie, Zweiachsregelung, Sensorrückführung oder berechnete Sonnenposition untersucht werden soll. Batterien, Wechselrichter, Dach und Netzanschluss bleiben außerhalb des Prototyps, sofern sie nicht separat fachgerecht ausgelegt werden.
2. **Lastpfad in CAD anlegen.** Positionieren Sie Modulträger, Drehachse, Lager oder Gelenke, Aktuatoraufnahme und mechanische Wegbegrenzungen. Die bewegte Masse sollte, soweit konstruktiv sinnvoll, nahe an der Balance liegen, damit der Antrieb nicht ständig gegen ein großes Gravitationsmoment arbeiten muss.
3. **Mechanik drucken und trocken montieren, bevor das Modul hinzukommt.** Prüfen Sie Wellenpassungen, tragfähige Klemmflächen, Zahneingriff über den gesamten Weg und freie Bewegung ohne Klemmen.
4. **Aktuator und Steuerung als getrennte Teilsysteme ergänzen.** Die Steuerung liefert Befehle; Motor- oder Servoelektronik stellt die Aktuatorleistung bereit. Richtung, Referenzposition und Weggrenzen werden zuerst unbelastet geprüft.
5. **Kleines Modul montieren und Kabel für Bewegung führen.** Das Kabel braucht ausreichend kontrollierte Reserve für den gesamten Weg, ohne sich um die Achse zu wickeln oder an Steckern zu ziehen. Bewegen Sie das System langsam durch den vollständigen Bereich, bevor automatische Nachführung aktiv wird.
6. **Nachführlogik in Betrieb nehmen und anschließend messen.** Prüfen Sie, ob ein Sensorsystem tatsächlich zur besseren Ausrichtung fährt oder ob ein zeit- und ortsbasiertes System mit einer unabhängigen Sonnenpositionsreferenz übereinstimmt. Ein Energievergleich wird erst sinnvoll, wenn die Mechanik Positionen reproduzierbar erreicht.

Der Open-Source-Prototyp von 2020 folgt derselben Grundarchitektur: gedruckte Zweiachsmechanik, handelsübliche Befestiger und Lager, getrennte Schrittmotor-/Servoantriebe, Mikrocontroller und eine Regelung aus berechneter Sonnenposition. Seine konkreten Abmessungen, Motoren und Aktualisierungsintervalle gehören zu genau diesem Prototyp und sind keine allgemeinen Auslegungswerte.

## Den Gewinn an der Grenze des Gesamtsystems messen

Momentanleistung ist verlockend, weil sich die Anzeige unmittelbar nach einer Drehung ändern kann. Sie lässt sich aber leicht überbewerten. Ein Tracker kann zu einem Zeitpunkt mehr Watt liefern und über Tag, Saison oder Jahr trotzdem keinen ausreichend großen Energiegewinn erzielen.

Ein fairer Vergleich hält Funktion und Bedingungen gleich: vergleichbare Module, vergleichbare elektrische Last oder MPP-Regelung, derselbe Messzeitraum und derselbe Standort. Entscheidend ist Energie, nicht nur Spitzenleistung. Verschattung, Bewölkung, Stillstandszeiten und der Eigenverbrauch der Nachführung gehören zur Beobachtung. Werden zwei Systeme an unterschiedlichen Tagen gemessen, kann der Wetterunterschied größer sein als der untersuchte Tracking-Effekt.

Für größere Systeme trennt die aktuelle NREL-PVWatts-Anwendung unterschiedliche Array-Konfigurationen und modelliert die Erzeugung aus Standort- und Systemdaten, anstatt einen universellen „Tracker-Zuschlag“ zu verwenden. Ein Prozentwert einer großen Einachsanlage lässt sich deshalb nicht auf einen kleinen Zweiachsprototyp übertragen. Breitengrad, direkter und diffuser Strahlungsanteil, Reihenverschattung, Backtracking (Winkelanpassung zur Verringerung der Verschattung zwischen Reihen), Temperatur, Zeit in Schutzstellung und mechanische Verfügbarkeit beeinflussen das Ergebnis.

Ein guter Versuch beantwortet daher zwei Fragen gleichzeitig: **Wie viel zusätzliche elektrische Energie lieferte das bewegte Modul?** und **welcher mechanische und elektrische Mehraufwand war dafür nötig?**

## Wind, Spiel und Kabel bestimmen die praktische Grenze

Die Sonne bewegt sich langsam; Wetter kann sich schnell ändern. Mit wachsender Modulfläche kann Winddruck viel größere und schnellere mechanische Lasten erzeugen als die normale Nachführbewegung. Große Tracker nutzen deshalb Schutz- beziehungsweise Stow-Strategien. NREL dokumentiert Steuerungen, die Wind- oder Hagelsignale aufnehmen und Arrays in Schutzpositionen fahren. Ein kleiner gedruckter Prototyp ist kein verkleinertes Sicherheitsmodell für eine Außenanlage.

Im Prototypmaßstab zeigen sich Grenzen oft unspektakulär: Ein Gelenk bekommt Spiel, ein Zahnrad springt, ein Halter wird weich oder kriecht, die Referenzposition driftet, ein Motor blockiert oder ein Kabel verdreht sich. Solche Fehler verändern Ausrichtung und Last zugleich. Mehr Motorstrom heilt keine klemmende Mechanik; Software-Neukalibrierung repariert kein loses Gelenk.

Gerade deshalb kann eine Achse für einen Versuch aufschlussreicher sein als zwei. Mit weniger beweglichen Schnittstellen lässt sich besser erkennen, ob eine Leistungsänderung von der Nachführung selbst oder von Spiel, Verformung und Regelfehlern stammt. Die zweite Achse sollte hinzukommen, wenn die Fragestellung sie braucht, nicht weil zwei Achsen automatisch die bessere Maschine ergeben.

## Wann der zusätzliche Mechanismus sinnvoll ist

Ein 3D-gedruckter Tracker eignet sich besonders als kleine Mechatronikplattform: Er macht Sonnengeometrie als Bewegung sichtbar, verbindet CAD mit realen Lastpfaden und erlaubt, Regelstrategien gegen gemessene PV-Leistung zu prüfen. Besonders nützlich ist er zum Vergleich von Nachführstrategien oder zum schnellen Iterieren einer Mechanik.

Eine feste Halterung ist häufig die stärkere technische Wahl, wenn das Modul klein ist, diffuser Strahlungsanteil dominiert, Wartungszugang schlecht ist, die Windbeanspruchung hoch ist oder der zusätzliche Energieertrag wenig Wert hat. Das Fehlen von Motoren, bewegten Kabeln und Regelungslogik ist selbst eine Leistungseigenschaft: Weniger kann Strom verbrauchen, driften, klemmen oder Wartung verlangen.

Die Kernaussage lautet daher nicht einfach „Nachführung liefert mehr“. Ein Solartracker ist ein vollständiges bewegtes System. 3D-Druck macht seine Geometrie zugänglicher; das reale Ergebnis entsteht aus Sonnenlicht, Modulorientierung, Aktuatorarbeit, Struktursteifigkeit, Regelgenauigkeit, Wetter und Zeit.

## Quellen

- [IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design](https://tasbolat.com/assets/pdf/omarali2015.pdf)
- [VIII CBENS — Printed Solar Tracker: An Open Source Project](https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [NREL — PVWatts Calculator](https://pvwatts.nlr.gov/)
- [NREL — Solar Position and Intensity (SOLPOS)](https://www.nlr.gov/grid/solar-resource/solpos)
- [NREL — Bifacial PV Trackers: Weather Resilience Responses](https://docs.nlr.gov/docs/fy24osti/85262.pdf)
