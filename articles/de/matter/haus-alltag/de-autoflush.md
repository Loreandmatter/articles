---
title: "AutoFlush — automatische Spülung"
slug: "de-autoflush"
conceptId: "autoflush-automatsko-ispitiranje"
description: "Ein praktischer berührungsloser Toiletten-Retrofit mit PIR-Sensor, Arduino-kompatiblem Controller und Servo, reversibler Mechanik, zustandsbasierter Logik und gezielten Schutzmaßnahmen für Feuchtigkeit und Stromversorgung."
excerpt: "Die schwierige Aufgabe einer automatischen Spülung ist nicht der Hebel, sondern zu erkennen, wann der Benutzer wirklich fertig ist. Dieser Retrofit beginnt beim Toilettenmechanismus und ergänzt danach Bewegungserkennung, Einmal-Spül-Logik und manuelle Rückfallebene."
legacyCategory: "dom"
era: "lab"
topic: "dom-svakodnevica"
subcategory: "kućni aparati"
year: 1965
region: "Asia"
country: "Japan"
originBasis: "documented-context"
originCountries: ["Japan"]
originCanonical: true
yearDisplay: "1965 — Patentanmeldung eines personenerkennenden automatischen Toilettenspülsystems von Minoru Teshima aus Tokio; ältere sitzbetätigte automatische Mechanismen existierten bereits"
originDisplay: "Japan — Tokio als dokumentierter Kontext eines personenerkennenden automatischen Spülsystems, hier als Meilenstein berührungsloser Sensorik und nicht als exklusiver Erfindungsanspruch"
tags: ["Haus", "Alltag", "moderne Methoden", "Selbermachen", "Nachhaltigkeit", "automatische Spülung", "Sicherheit"]
coverImage: "/images/de/lab/dom-svakodnevica/de-autoflush/cover.webp"
coverImageAlt: "An den Toilettenspülhebel montierter Servomotor-Mechanismus, verbunden mit einem wandmontierten PIR-Bewegungssensor zur automatischen Spülung"
gallery: []
related: []
sources:
  - title: "Adafruit Learning System — PIR Motion Sensor"
    url: "https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor"
  - title: "Arduino Documentation — Servo Library"
    url: "https://docs.arduino.cc/libraries/servo/"
  - title: "Arduino Help Center — What power supply can I use with my Arduino board?"
    url: "https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board"
  - title: "Arduino Help Center — Troubleshoot servo motors"
    url: "https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors"
  - title: "Google Patents — US1249258A, Flushing Mechanism"
    url: "https://patents.google.com/patent/US1249258A/en"
  - title: "Google Patents — US2628363A, Automatic Toilet Flush Device"
    url: "https://patents.google.com/patent/US2628363A/en"
  - title: "Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets"
    url: "https://patents.google.com/patent/US3482268A/en"
  - title: "Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus"
    url: "https://patents.google.com/patent/US20120317709A1/en"
language: "de"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "4k899QWsJwI"
  title: "Arduino Automatic Toilet Flush"
  description: "Begleitvideo zu einem Arduino-gesteuerten Prototyp für die automatische Toilettenspülung. Sensortyp, Auslösefolge und Verdrahtung im Original sind nicht unabhängig geprüft; der Clip belegt keine elektrische Sicherheit in Feuchträumen und ersetzt weder geschützte Kleinspannung noch eine manuelle Bedienmöglichkeit."
  url: "https://www.youtube.com/watch?v=4k899QWsJwI"
readTime: 10
howToHeading: "Einen reversiblen AutoFlush-Retrofit bauen"
---

<aside class="article-warning" role="note"><strong>Nassbereich und Netzspannung getrennt halten.</strong> In Toilettennähe sollte dieser Retrofit nur mit Niederspannungs-Gleichstromelektronik arbeiten. Kein offenes Netzteil, keine freiliegende Netzverkabelung und keine ungeeignete elektrische Baugruppe in Spülkasten oder Spritzbereich platzieren. Die Schaltung zuerst trocken auf dem Tisch testen, vor mechanischen Arbeiten spannungsfrei schalten, ein feuchtigkeitsbeständiges Gehäuse verwenden und lokale Elektro- und Sanitärregeln beachten.</aside>

Eine berührungslose Spülung klingt nach einer Fünf-Minuten-Aufgabe: Bewegungssensor auf die Toilette richten, Servo an den Hebel hängen und dem Controller sagen, nach dem Weggehen zu spülen.

Der Hebel ist tatsächlich der einfache Teil.

Die lästigen Fehler entstehen durch **Timing und Mechanik**. Ein PIR kann keine Bewegung mehr melden, obwohl jemand noch still sitzt. Ein Servo kann weiter ziehen als nötig und gegen den Anschlag brummen. Eine zu schwache Versorgung kann den Controller genau dann neu starten, wenn der Servo anläuft. Und ein cleverer Retrofit ist plötzlich nicht mehr clever, wenn eine leere Batterie auch die normale Handspülung lahmlegt.

Ein sinnvoller AutoFlush beginnt deshalb mit einer Haushaltsregel: **Die Toilette muss auch bei ausgeschalteter Elektronik normal funktionieren.** Alles Weitere wird darum herum gebaut.

## Mit der Toilette anfangen, nicht mit dem Arduino

Bevor Sie einen Servowinkel festlegen oder Code schreiben, betätigen Sie die Spülung von Hand, bei abgenommenem Spülkastendeckel und vollständig abgeschalteter Stromversorgung.

Beobachten Sie, was die vorhandene Spülbetätigung tatsächlich tut.

Manche Toiletten benötigen nur einen kurzen Hebelweg. Andere heben Kette oder Seil deutlich weiter. Ein Druckknopf auf dem Deckel kann eine vertikale Mechanik besitzen. Ein Unterputzspülkasten oder pneumatischer Taster kann für einen einfachen Hobbyservo-Retrofit ungeeignet sein.

Die ersten Messungen sind mechanisch:

- welches Teil sich beim Spülen bewegt;
- in welche Richtung;
- welcher Weg nötig ist, damit die Spülung zuverlässig beginnt;
- ob die Mechanik selbstständig zurückkehrt;
- wie viel Platz für Halter und Verbindung vorhanden ist; und
- ob die neue Verbindung eingebaut werden kann, ohne die Handbetätigung zu blockieren.

Der Servo soll nicht „so stark wie möglich“ ziehen. Er soll nur die Bewegung nachbilden, die die Toilette ohnehin benötigt.

## PIR erkennt Bewegung, nicht zuverlässig eine anwesende Person

Diese Unterscheidung erklärt die meisten vorzeitigen Spülungen.

Ein passiver Infrarotsensor reagiert auf **Änderungen** der Infrarotenergie zwischen seinen Sensorelementen. Adafruit beschreibt PIRs als Bewegungssensoren: Ein warmer Körper in Bewegung erzeugt die relevante Signaländerung. Eine fast reglos sitzende Person kann daher für den Sensor sehr anders aussehen als jemand, der durch sein Sichtfeld läuft.

Eine einfache Regel wie „keine Bewegung erkannt → spülen“ kann zu vorzeitigen Auslösungen führen. Ein PIR-Sensor reagiert auf Veränderungen durch Bewegung; eine ruhig sitzende Person erzeugt daher oft keine neuen Bewegungsimpulse mehr, obwohl sie weiterhin anwesend ist. Je nach eingestellter Signaldauer und Retrigger-Konfiguration des Moduls kehrt der Sensorausgang nach einiger Zeit in den Ruhezustand zurück. Das bloße Ausbleiben von Bewegung ist daher kein verlässlicher Beweis dafür, dass der Benutzer den Raum verlassen hat. Eine vorzeitige Spülung entsteht genau dann, wenn die Steuerung fehlende Bewegung fälschlich als Verlassen des Toilettenbereichs interpretiert.

Besser ist eine Ereignisfolge. Der Controller braucht zuerst genügend Hinweise darauf, dass die Toilette wahrscheinlich wirklich benutzt wird. Erst nachdem dieser Zustand „in Benutzung“ erreicht wurde, darf eine spätere Ruhephase als möglicher Weggang gewertet werden. Zustandslogik und Inaktivitäts-Timer verringern Fehlauslösungen deutlich, garantieren jedoch keine lückenlose Anwesenheitserkennung, wenn ein einzelner PIR der einzige Messgeber bleibt. Wo die reine PIR-Erfassung im Raum an Grenzen stößt, liefert ein unabhängiges Signal — etwa ein Sitzsensor oder ein dedizierter Präsenzmelder — eine zuverlässigere Grundlage für das Auslösen nach dem Verlassen.

Auch die Sensorposition ist entscheidend. Ein breites PIR-Feld auf die Badezimmertür kann Passanten erfassen, die die Toilette gar nicht benutzen. Ein zu enges Feld kann relevante Bewegung verpassen. Gut ist eine Position, die Aktivität am eigentlichen Toilettenplatz erkennt, ohne das gesamte Bad zur Triggerzone zu machen.

## Die Logik um einen vollständigen Besuch bauen

Eine robuste Hobbylösung lässt sich in vier Zustände zerlegen:

| Zustand | Worauf der Controller wartet |
| --- | --- |
| Idle | glaubwürdige Aktivität an der Toilette |
| In Benutzung | weitere oder wiederholte Aktivität, die einen echten Besuch bestätigt |
| Weggang prüfen | eine getestete Ruhephase nach der Benutzung |
| Sperre | der Servo beendet genau eine Spülung und neue Befehle werden bis zum Reset ignoriert |

Die genauen Zeiten müssen im konkreten Raum getestet werden; es gibt keinen universellen Wert für jedes PIR-Modul und jede Badgeometrie.

Wichtig ist die Reihenfolge. Eine zufällige Bewegungspause von einer Sekunde darf nicht sofort zur Spülung werden. Ebenso darf ein länger aktiver PIR keine Serie von Spülungen erzeugen. Die Software soll **eine Spülung pro akzeptiertem Besuch** erzeugen und erst nach abgeschlossenem Stellweg und Resetbedingung in den Leerlauf zurückkehren.

## Was Sie brauchen

| Teil | Aufgabe | Auswahlhinweis |
| --- | --- | --- |
| Arduino-kompatibler Controller | Liest den Sensor und führt die Zustandslogik aus | Board mit dokumentierten Versorgungsvorgaben wählen |
| PIR-Bewegungssensor | Meldet Änderungen der IR-Aktivität | Modul mit dokumentierter Spannung und Retrigger-Verhalten verwenden |
| Hobbyservo | Bewegt die vorhandene Spülbetätigung | Nach realer Last und notwendigem Weg dimensionieren |
| Geregelte Niederspannungs-DC-Versorgung | Versorgt Controller und Aktuator | Servo-Strombedarf berücksichtigen |
| Feuchtigkeitsbeständiges Gehäuse | Schützt Elektronik vor Kondensat und Spritzern | Kabeleinführungen sind genauso wichtig wie das Gehäuse selbst |
| Halter und lösbare Verbindung | Koppeln Servo an Hebel/Kette | Handspülung muss erhalten bleiben |
| Temporäre Testanzeige | Erlaubt Abstimmung ohne echte Spülung | LED oder serielle Ausgabe genügt |

Der Servo verändert meist die Stromversorgungsplanung. Arduino weist darauf hin, dass Motoren und Servos deutlich mehr Strom benötigen können als ein Controller allein. Wird der Servo separat versorgt, brauchen Steuersignal und Controller trotzdem eine gemeinsame Referenz: Die Masseleitungen werden verbunden, während die positive Versorgung passend zum jeweiligen Gerät ausgelegt wird.

## Einen reversiblen AutoFlush-Retrofit bauen

1. **Den manuellen Spülweg erfassen.** Bei ausgeschalteter Stromversorgung die Toilette mehrfach betätigen und den kleinsten zuverlässigen Weg von Hebel, Kette oder Tasterverbindung markieren. Sicherstellen, dass die Mechanik frei zurückkehrt.
2. **Servoverbindung stromlos probeweise montieren.** Servo und leicht lösbare Verbindung so positionieren, dass sie der normalen Spülrichtung folgen. Der Originalhebel muss weiter funktionieren; die neue Verbindung darf Deckel, Ventil oder Absperrung nicht blockieren.
3. **Elektronik trocken auf dem Tisch verdrahten.** PIR an einen dokumentierten Digitaleingang, Servosignal an einen geeigneten Ausgang anschließen und die Versorgung anhand der Board-/Servo-Dokumentation prüfen, bevor irgendetwas in Wassernähe montiert wird.
4. **Servoversorgung unter Last testen.** Servo auf dem Tisch wiederholt bewegen. Bei Controller-Reset, Zittern oder unregelmäßiger Bewegung zuerst die Versorgung korrigieren. Ein Kondensator ersetzt keine zu schwache Stromquelle.
5. **Besuchslogik implementieren.** Zuerst glaubwürdige Aktivität verlangen, um „in Benutzung“ zu setzen. Danach auf eine getestete Ruhephase warten, genau einen Spülbefehl erzeugen und sperren, bis Bewegung und Reset abgeschlossen sind.
6. **PIR abstimmen, ohne die Toilette zu betätigen.** Mit LED oder seriellen Meldungen beobachten, wann die Software einen Besuch beginnt und beendet. Still sitzen, normal bewegen, aufstehen, am Bad vorbeigehen und erneut eintreten. Danach Sensorposition, vorhandene Empfindlichkeits-/Retrigger-Einstellungen und Zeitlogik anpassen.
7. **Servo-Endpunkte begrenzen.** Mit gelöster oder nur leicht gekoppelter Verbindung den Weg nur so weit erhöhen, bis die Spülung zuverlässig ausgelöst wird. Dort stoppen. Ein Servo, der gegen einen harten Anschlag drückt, brummt, zieht Strom und verschleißt die Verbindung.
8. **Niederspannungsbaugruppe geschützt installieren.** Elektronik und Steckverbinder aus direkten Spritz- und Kondensatwegen halten, in geeignetes Gehäuse setzen und die Mechanik so führen, dass der Spülkastendeckel für Wartung weiterhin abnehmbar ist.
9. **Fehlerfälle vor unbeaufsichtigtem Betrieb testen.** Still sitzende Person, Fehltrigger in der Nähe, wiederholte PIR-Pulse, Servoblockade, Stromausfall, Controller-Reset und Handspülung bei ausgeschalteter Elektronik prüfen. Die manuelle Betätigung muss funktionieren.
10. **Wie eine Haushaltsmechanik warten.** Halter, Verbindung, Kabelweg, Gehäuse und Stromquelle regelmäßig kontrollieren. Eine gelockerte Schraube oder ein verrutschter Sensor kann das Verhalten verändern, obwohl die Software unverändert ist.

Das ist bewusst eine **Mechanik-und-Logik-Methode**, keine universelle Verdrahtungszeichnung. Pinbelegung, Servowinkel, Verzögerungssekunden und erforderliches Drehmoment hängen von Board, Sensor, Aktuator und Toilette ab.

## Die lästigen Fehler beheben

| Symptom | Wahrscheinliche Ursache | Zuerst prüfen |
| --- | --- | --- |
| Spült, obwohl jemand noch sitzt | Ruhephase wird fälschlich als Weggang gewertet | Prüfen, ob „in Benutzung“ gespeichert bleibt; Wegganglogik abstimmen statt nur einen PIR-LOW zu verwenden |
| Spült bei Vorbeigehen | Sensorfeld erfasst Tür oder zu viel Raum | Sensor neu ausrichten/abschirmen oder stärkere Besuchsbestätigung verlangen |
| Spült nach Benutzung nie | Sensor durchläuft die erwartete Zustandsfolge nicht | Rohes PIR HIGH/LOW mit Anzeige beobachten, bevor Servocode geändert wird |
| Spült mehrfach | Fehlende Sperre oder Resetbedingung | Nur einen Spülbefehl pro akzeptiertem Besuch zulassen |
| Servo brummt am Endpunkt | Sollposition drückt gegen mechanischen Anschlag | Endweg reduzieren oder Geometrie der Verbindung ändern |
| Controller startet beim Servo neu | Versorgung bricht unter Motorlast ein | Separate Servoversorgung, Stromkapazität, Verdrahtung und gemeinsame Masse prüfen |
| Handhebel wird schwergängig | Verbindung spannt oder verklemmt die Mechanik | Halter/Verbindung neu positionieren und freien Handweg herstellen |

Diese Diagnose ist hilfreicher als eine „magische Verzögerung“, weil derselbe sichtbare Fehler vom Sensor, der Logik, der Versorgung oder der Mechanik kommen kann.

## Die Badezimmerinstallation darf ruhig langweilig sein

Die beste installierte Version sollte weniger spektakulär aussehen als der Versuchsaufbau.

Auf Toilettenseite Niederspannungs-DC verwenden. Netzteil außerhalb von Spülkasten und Spritzbereich halten. Breadboard, offene Steckverbinder und lose Jumperkabel gehören nicht in eine dauerhafte Badezimmerinstallation. Den Servo so montieren, dass kein Kondenswasser darauf tropft, sofern das konkrete Bauteil dafür nicht ausdrücklich geeignet ist.

Der Retrofit sollte außerdem reversibel bleiben. Ein lösbarer Halter und eine lösbare Verbindung erleichtern Wartung, Servotausch oder vollständigen Rückbau ohne Schaden an der Originalmechanik.

Eine Toilette muss auch bei Stromausfall funktionieren. Deshalb ist die Handspülung keine optionale „Backup-Funktion“, sondern eine grundlegende Konstruktionsanforderung.

## Im Alltag zählt vor allem, dass das System nicht nervt

Wenn der mechanische Weg stimmt, besteht die eigentliche Qualitätsprüfung darin, dass die Bewohner das System kaum noch bemerken.

Ein guter Aufbau sollte:
- normales Vorbeigehen ignorieren;
- nicht unter einer still sitzenden Person spülen;
- nach einem echten Besuch genau einmal spülen;
- ohne Servobrummen in den Bereitschaftszustand zurückkehren;
- Controller-Reset oder Stromausfall überstehen, ohne die Toilette zu blockieren; und
- leicht zu reinigen und zu kontrollieren bleiben.

Wenn die Raumgeometrie für PIR grundsätzlich ungeeignet ist, sollten Sie nicht immer längere Verzögerungen hinzufügen, bis das Verhalten unberechenbar wird. Ein anderer Sensoransatz — etwa Abstand, Sitz oder echte Anwesenheit — kann zum Raum besser passen. Entscheidend ist nicht die Architektur des Prototyps, sondern zuverlässiges Alltagsverhalten.

## Automatische Spülung ist älter als Arduino

Automatische Toilettenspülung begann nicht mit Mikrocontrollern.

Eine US-Patentanmeldung von **1915** beschrieb einen Nachspülmechanismus, der vom Druck auf den Toilettensitz gesteuert wurde. Ein weiterer automatischer Spülmechanismus von **1950** nutzte Sitzen und Aufstehen des Benutzers zur Vorbereitung und Auslösung der Spülung. Das sind mechanische Vorläufer, keine berührungslosen Sensorsysteme.

Ein deutlich näherer Vorläufer heutiger Sensorlösungen findet sich in einem Patent, das **1965** von **Minoru Teshima aus Tokio, Japan**, angemeldet wurde. Die Anlage erkannte die Anwesenheit eines menschlichen Körpers am Toilettensitz und löste nach dem Weggehen die Spülung aus. Die Elektronik war ganz anders als bei einem heutigen PIR-Arduino-Aufbau, doch die Kontrollidee wirkt vertraut: Benutzer erkennen, Weggang erkennen, dann spülen.

Spätere Retrofit-Patente verbanden externe Sensoren mit motorischen Aktuatoren für vorhandene manuelle Toiletten. Die heutige DIY-Lösung gehört zu dieser langen Retrofit-Linie und stellt keine neue Toilettenerfindung dar.

## Das Wichtigste

Der wichtigste Teil von AutoFlush ist nicht der Servo. Es ist die Entscheidungslogik und die Tatsache, dass der Retrofit die vorhandene Toilette respektiert.

Mechanik zuerst messen. PIR als Bewegungsnachweis, nicht als garantierte Anwesenheit behandeln. Versorgung trocken testen. Pro akzeptiertem Besuch nur eine Spülung zulassen. Elektronik mit Niederspannung und Feuchtigkeitsschutz betreiben. Vor allem: die normale Handspülung erhalten.

Dann wird aus dem Prototyp das, was ein gutes praktisches Projekt für Haus und Alltag sein sollte: eine kleine Bequemlichkeit, die unauffällig ihren Platz verdient, statt eine neue Hausarbeit zu erzeugen.

## Quellen

- [Adafruit Learning System — PIR Motion Sensor](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor)
- [Arduino Documentation — Servo Library](https://docs.arduino.cc/libraries/servo/)
- [Arduino Help Center — What power supply can I use with my Arduino board?](https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board)
- [Arduino Help Center — Troubleshoot servo motors](https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors)
- [Google Patents — US1249258A, Flushing Mechanism](https://patents.google.com/patent/US1249258A/en)
- [Google Patents — US2628363A, Automatic Toilet Flush Device](https://patents.google.com/patent/US2628363A/en)
- [Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets](https://patents.google.com/patent/US3482268A/en)
- [Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus](https://patents.google.com/patent/US20120317709A1/en)
