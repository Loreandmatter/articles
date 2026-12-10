---
title: "Automatische Bewässerung ohne Strom"
slug: "de-automatische-bewaesserung-ohne-strom"
conceptId: "automatsko-navodnjavanje-bez-struje"
description: "Ein selbsttätiger hydraulischer Widder kann Wasser ohne externen Motor fördern, ein Hochbehälter kann die Bewässerung per Schwerkraft speisen. Entscheidend sind Quellfluss, Fallhöhe, Förderhöhe, tatsächliche Widderleistung, Speicherpuffer und die klare Trennung zwischen rein hydromechanischem Betrieb und batteriegestützter Smart-Automation."
excerpt: "Der hydraulische Widder kann ohne externe Antriebsenergie arbeiten; ein Zigbee-Ventil nicht. Ein belastbares Off-Grid-System trennt Wasserförderung, Speicher, Zonenhydraulik und Bewässerungsplanung."
legacyCategory: "poljoprivreda"
era: "lore"
topic: "poljoprivreda"
subcategory: "navodnjavanje"
year: 1906
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
yearDisplay: "1906 — John Emery Lester reicht in Nebraska ein US-Patent für einen hydraulischen Widder ein, das die Nutzung in Bewässerungsanlagen ausdrücklich nennt; ein früher präziser bewässerungsspezifischer Kontext, nicht das Erfindungsdatum von Bewässerung oder hydraulischem Widder"
originDisplay: "Vereinigte Staaten — ein Patent aus Nebraska von 1906 dokumentiert einen wassergetriebenen hydraulischen Widder für Bewässerungszwecke; der selbsttätige Widder selbst ist älter und geht auf Joseph-Michel Montgolfiers französische Konstruktion von 1796 zurück"
originCanonical: true
tags: ["Automatisierung", "Bewässerung", "hydraulischer Widder", "Schwerkraftbewässerung", "Off-Grid", "Wasserspeicher", "Bewässerungsplanung"]
coverImage: "/images/de/lore/poljoprivreda/de-automatische-bewaesserung-ohne-strom/cover.webp"
coverImageAlt: "Diagramm eines hydraulischen Ram-Pumpen-Bewässerungssystems mit Speichertank und Zigbee-Ventilen"
gallery: []
sources:
  - title: "NC State Extension — Hydraulic Ram Pumps"
    url: "https://content.ces.ncsu.edu/hydraulic-ram-pumps"
  - title: "Clemson Extension — Homemade Hydraulic Ram Pump for Livestock Water"
    url: "https://lgpress.clemson.edu/publication/homemade-hydraulic-ram-pump-for-livestock-water/"
  - title: "Colorado State University Extension — Drip Irrigation for Home Gardens"
    url: "https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/"
  - title: "USDA ARS — Irrigation Scheduling"
    url: "https://www.ars.usda.gov/research/publications/publication/?seqNo115=193569"
  - title: "Google Patents — US868194A Hydraulic Ram"
    url: "https://patents.google.com/patent/US868194A/en"
  - title: "University of Houston — Hydraulic Ram"
    url: "https://engines.egr.uh.edu/episode/2116"
related: ["kap-po-kap-navodnjavanje-diy", "porone-navodnjavanje-glinene-kapsule"]
language: "de"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-23T00:00:00.000Z"
video:
  youtubeId: "mpOE3XfoT5U"
  title: "How to Build a Hydraulic Ram Pump"
  description: "Begleitendes Video zu einer hydraulischen Widderpumpe ohne Elektromotor; Rohrleitungen, Zulauf und Förderleistung wurden nicht unabhängig geprüft. Die Pumpe nutzt Fallhöhe und wiederholte Druckstöße: motorlos bedeutet weder drucklos noch energielos. Druckfeste geeignete Bauteile verwenden, vor Wartung absperren und druckentlasten, Wasserentnahmerechte und Überlauf prüfen und erhöhte Tanks für ihr gefülltes Gewicht sicher abstützen."
  url: "https://www.youtube.com/watch?v=mpOE3XfoT5U"
featured: false
readTime: 14
---


<aside class="article-warning" role="note">
<strong>Ein hydraulischer Widder hat keinen Motor, aber sehr wohl Druckstöße.</strong> Sein Arbeitszyklus erzeugt absichtlich wiederholten Wasserschlag. Rohre, Ventile und Fittings müssen für die tatsächlichen Betriebsdrücke geeignet sein; Herstellergrenzen sind einzuhalten. Vor Wartung absperren und drucklos machen. Ein erhöhter Wassertank ist zudem eine große statische Last: Fundament oder Tragwerk müssen für das gefüllte Gewicht sowie örtliche Wind-, Frost- und andere Lasten ausgelegt sein. Überlauf und Entwässerung kontrolliert führen und örtliche Regeln zur Wasserentnahme beachten.
</aside>

„Automatische Bewässerung ohne Strom“ klingt nach einer einzigen Technik. Tatsächlich liegen mehrere Systeme übereinander. Ein hydraulischer Widder kann Wasser ohne Elektromotor heben. Ein Hochbehälter kann Druck durch Schwerkraft erzeugen. Ein Batterieventil, Zigbee-Funk oder Hub verbraucht jedoch elektrische Energie.

Die sinnvollere Frage lautet daher nicht:

**Benutzt das System Strom?**

Sondern:

**Welcher Teil nutzt Wasser und Schwerkraft, welcher Teil braucht Batterien – und kann die gesamte Kette zur richtigen Zeit die richtige Wassermenge an die Kultur liefern?**

## „Ohne Strom“ kann drei Dinge bedeuten

| Architektur | Wasserförderung | Zonensteuerung | Präzise Beschreibung |
|---|---|---|---|
| Widder + Hochbehälter + manuelles/mechanisches Ventil | Fließendes Wasser / Wasserschlag | Manuell oder mechanisch | Keine externe Pumpenenergie; eventuell ohne Elektrizität |
| Widder + Hochbehälter + Batterietimer/-ventile | Fließendes Wasser / Wasserschlag | Batterieelektronik | Netzfreie Automation, **aber nicht ohne elektrische Energie** |
| Widder + Zigbee-Ventile + versorgter Hub | Fließendes Wasser / Wasserschlag | Batterien + Funk/Hub | Off-Grid- oder Smart-Bewässerung mit geringem Netzbedarf |

Die vorhandene Grafik entspricht am ehesten der dritten Variante.

Der hydraulische Widder ist die motorlose Pumpe. Die Elektronik ist eine separate Automationsschicht.

## Der Standort entscheidet, ob ein Widder überhaupt möglich ist

Ein Bach allein genügt nicht.

Benötigt werden:
- kontinuierlicher Quellfluss;
- nutzbare Fallhöhe von Quelle zur Pumpe;
- sichere Ableitung des abgeschlagenen Wassers;
- realistische Förderhöhe von Pumpe zu Tank;
- genügend Liefermenge, um den Speicher zwischen Bewässerungen wieder zu füllen.

NC State Extension nennt einen nutzbaren Höhenunterschied von mindestens etwa **0,91 m** bei kontinuierlicher Quelle. Der niedrigste Quellfluss liegt oft im Sommer – genau dann, wenn der Wasserbedarf am höchsten ist. Darum in der Trockenzeit messen.

## Der Widder tauscht Durchfluss und Fallhöhe gegen Förderhöhe

Wasser beschleunigt im Treibrohr und strömt zunächst durch das Stoßventil aus. Schließt es schnell, entsteht Wasserschlag. Ein Teil des Wassers passiert das Rückschlagventil in Luftkammer und Druckleitung. Danach fällt der Druck, das Stoßventil öffnet wieder und der Zyklus beginnt neu. NC State nennt ungefähr **20–100 Zyklen pro Minute**. Ein Motor ist nicht nötig.

Aber nur ein Teil des Quellwassers wird hochgefördert. Große Wassermenge bei kleiner Fallhöhe wird gegen kleinere Menge auf größerer Höhe getauscht.

## „80–90 % Verlust“ ist kein Naturgesetz

Oft heißt es, ein Widder „verschwendet 80–90 % des Wassers“.

Das kann für einzelne Anlagen ungefähr stimmen, ist aber keine feste Konstante.

NC State verwendet:

**Q = 1440 × E × S × F / L**

mit:
- **Q** = Fördermenge pro Tag;
- **E** = Anlagenwirkungsgrad;
- **S** = Quellfluss;
- **F** = Fallhöhe;
- **L** = Förderhöhe.

Im Beispiel:
- 20 gpm Quellfluss;
- 4 ft Fallhöhe;
- 24 ft Förderhöhe;
- E = 0,6.

Ergebnis:

**2.880 gal/Tag = 2 gpm**

Dort werden 10 % der Quellmenge gefördert.

Ändert sich das Verhältnis L/F, ändert sich auch dieser Anteil.

Die richtige Frage ist:

**Wie viel Wasser erreichen Tank und Feld bei meinem Quellfluss, meiner Fallhöhe und meiner Förderhöhe?**

Das am Stoßventil austretende Wasser ist zudem nicht chemisch verbraucht; ob es wirklich „verloren“ ist, hängt von der Ableitung am Standort ab.

## Vier Zahlen vor dem Kauf messen

1. **Trockenzeit-Quellfluss.** Mit dem realistischen Minimum rechnen.
2. **Vertikale Fallhöhe zur Pumpe.** Höhenunterschied messen, nicht Rohrlänge.
3. **Vertikale Förderhöhe zum Tank.** Von der Pumpe bis zum höchsten Lieferpunkt.
4. **Bedarf der Bewässerungszone.** Wassermenge pro Bewässerungsereignis bestimmen.

NC State empfiehlt als Ausgangspunkt ein Treibrohr von mindestens etwa **fünffacher Fallhöhe**. Ein großer Tank kann keine Quelle ersetzen, die ihn nicht nachfüllt. Eine größere Pumpe erzeugt keine Energie, die im Gefälle nicht vorhanden ist.

## Der Tank verbindet Pumpe und Kultur

Der Widder arbeitet am liebsten kontinuierlich, solange die Quelle reicht. Die Kultur möchte meist nicht kontinuierlich bewässert werden. Der Tank trennt diese Zeitmaßstäbe.

Beispiel:
- Widder: 2 L/min;
- Zone: 10 L/min;
- Laufzeit: 45 min.

Bedarf:

**10 × 45 = 450 L**

Widderzufluss währenddessen:

**2 × 45 = 90 L**

Der Tank liefert netto:

**450 − 90 = 360 L**

Noch ohne Reserve, unbrauchbares Restvolumen und Mindestwasserstand für ausreichenden Druck.

Darum ist eine pauschale Tankgröße keine Planung.

## Speicher aus dem Betriebszyklus dimensionieren

Für eine Zone:

**nutzbarer Speicher ≈ Zonenfluss × Laufzeit − Widderzufluss während der Laufzeit + Reserve**

Danach prüfen:
- Wie lange bis zur nächsten Zone?
- Welcher Mindestwasserstand ist für genügend Druck nötig?
- Wie verändert sich der Pflanzenbedarf im Jahresverlauf?
- Was passiert bei niedrigstem Sommerfluss?
- Wohin läuft Überwasser?

Der Tank wird aus der Wasserbilanz dimensioniert, nicht aus dem verfügbaren Platz.

## Höhe erzeugt Druck – oft weniger als erwartet

Nützliche Näherung:

**1 m Wassersäule ≈ 9,8 kPa ≈ 1,42 psi**

Liegt die Wasseroberfläche nur 2 m über dem Tropfer, stehen vor Reibungsverlusten nur etwa 2,8 psi zur Verfügung. Viele kommerzielle Tropfprodukte brauchen mehr. Colorado State University Extension weist darauf hin, dass druckabhängige Tropfer ihren Durchfluss mit dem Druck verändern und druckkompensierende Tropfer nur innerhalb ihres spezifizierten Bereichs korrekt arbeiten.

„Tropfbewässerung“ heißt nicht automatisch „funktioniert an jedem Schwerkrafttank“.

## Der Druck sinkt mit dem Tankniveau

Sinkt der Wasserspiegel während einer Bewässerung um 1 m, sinkt der verfügbare Druck ebenfalls ungefähr um 1 m Wassersäule.

Mögliche Folgen:
- anfangs stärkerer Fluss;
- später schwächerer Fluss;
- mehr Wasser an tiefen Punkten;
- weniger an langen Leitungsenden.

Vor dem Ausbau eine Testzone messen:
- erster Auslass;
- Mitte;
- letzter Auslass;
- hohe und tiefe Geländepunkte.

Eine App kann Hydraulik, die sie nicht misst, nicht korrigieren.

## Filtration hat zwei Aufgaben

**An der Quelle:** grobes Sieb schützt den Widder vor Ästen, Blättern und großem Schmutz.

**Vor feinen Tropfern:** feiner Filter schützt vor Sand, Sediment, Algen und Tankablagerungen.

Colorado State betont die Bedeutung von Filtration, besonders bei nicht kommunalem Wasser. Ein durch ein Sieb geschützter Widderzulauf bedeutet nicht automatisch tropfertaugliches Wasser. Auch der Tank selbst kann Sediment- und Algenquelle werden.

## Automatisierung weiß nicht, wann die Pflanze Wasser braucht

Automatisches Ventilöffnen ist nicht dasselbe wie gute Bewässerungsplanung.

USDA ARS beschreibt Bewässerungsplanung mit zwei Kernfragen:

**wann bewässern** und **wie viel anwenden**

Dafür können Bodenwasserbilanz, Feuchtemessung, Pflanzenzustand, Entwicklungsstadium, Wetter und Evapotranspiration genutzt werden.

Ein Timer weiß nur:

**Wann sollte das Ventil öffnen?**

Das ist Automation, aber keine agronomische Intelligenz.

## Zwei Architekturen sind sinnvoll

### 1. Rein hydromechanischer Kern

- kontinuierliche geeignete Quelle;
- hydraulischer Widder;
- Druckleitung;
- Hochbehälter;
- Schwerkraftverteilung passend zum Druck;
- manuelle oder dokumentierte mechanische Steuerung.

Das kann vollständig ohne Elektrizität auskommen.

Wer Zonen manuell öffnet, hat jedoch keine vollständig automatisierte Bewässerung.

### 2. Netzfreie Smart-Automation

Zum gleichen hydraulischen Kern kommen:
- Batteriewasserhähne/-ventile;
- Timer/Controller;
- optionaler Funk-Hub.

Das passt zur vorhandenen Illustration.

Es ist netzfrei, aber **nicht ohne elektrische Energie**.

## Vom Wasserursprung zur Pflanze bauen

1. **Quelle und Wasserrecht prüfen.** Entnahme und Ableitung müssen zulässig sein.
2. **Trockenzeitfluss messen.**
3. **Fallhöhe und Förderhöhe getrennt vermessen.**
4. **Widderleistung abschätzen.** NC-State-Gleichung oder Herstellerdaten konservativ nutzen.
5. **Pumpe und Treibrohr auswählen.** 5× Fallhöhe nur als Ausgangsregel.
6. **Tankhöhe aus dem erforderlichen Druck ableiten.**
7. **Speicher aus Bedarf versus Nachfüllung dimensionieren.**
8. **Verteilung für den tatsächlichen Niederdruck wählen.**
9. **Sieb, Überlauf und Bewässerungsfilter servicefreundlich installieren.**
10. **Steuerung wählen.** Mechanisch/manuell oder batteriebetrieben.
11. **Lecks, Überlauf, Pumpenzyklus und Tankfüllung vor Abhängigkeit der Kultur testen.**
12. **Reale Fördermenge messen.**
13. **Realen Zonenfluss an mehreren Punkten messen.**
14. **Bewässerungsplan aus Kultur und Boden ableiten.**
15. **Während der Saison Quelle, Filter, Bedarf, Frost und Batterien erneut prüfen.**

## Beispiel einer Systembilanz

Kleine Obstzone:
- Widderförderung: 4 L/min;
- Zonenbedarf: 12 L/min;
- Laufzeit: 60 min.

Zonenverbrauch:

**12 × 60 = 720 L**

Widderzufluss:

**4 × 60 = 240 L**

Netto aus dem Tank:

**480 L**

Sollen 200 L als Mindestreserve für Druck und Betrieb verbleiben, muss der nutzbare Anfangsvorrat mehr als:

**480 + 200 = 680 L**

betragen.

480 L bei 4 L/min nachzufüllen dauert:

**120 Minuten**

Die nächste gleich große Zone kann daher nicht automatisch sofort starten, sofern kein zusätzlicher Speicher vorhanden ist.

## Die gesamte Kette diagnostizieren

| Beobachtung | Wahrscheinliche Ebene | Zuerst prüfen |
|---|---|---|
| Widder läuft, Tank füllt langsam | Quelle/Pumpe | Quellfluss, Fallhöhe, Förderhöhe, Lecks, reale Leistung |
| Widder stoppt häufig | Quelle/Widder | Schmutz, wechselnder Fluss, Treibrohr, Ventil, Ablauf |
| Tank voll, letzte Tropfer schwach | Verteilung | Druck, Reibung, Leitungslänge, Zonengröße, Tropfertyp |
| Tank vor Ende leer | Speicherbilanz | Bedarf, Laufzeit, Zufluss, Reserve |
| Timer läuft, Boden zu nass | Agronomie | Wurzelzonenfeuchte, Regen, Kulturstadium, Laufzeit |
| Ventilbefehl ohne Wasser | Steuerung/Hydraulik | Batterie, Ventil, Tankstand, Filter |
| Häufige Verstopfung | Wasserqualität | Sediment, Algen, Filter, Spülung |
| Im Frühjahr gut, im Sommer schlecht | Saison | Trockenzeitfluss und höherer Pflanzenbedarf |

Die Kernfrage lautet:

**Ist Quelle, Pumpe, Speicher, Druck, Steuerung oder Bewässerungsplan ausgefallen?**

## Smart-Ventile müssen sicher ausfallen

Bei Batterieautomation entstehen neue Fehlerbilder.

Sinnvoll ist:
- leere Batterie führt nicht zu unkontrolliertem Dauerfluss;
- Ventilzustand nach Reset ist bekannt;
- manueller Betrieb für Wartung möglich;
- auf der Zulaufseite absperrbar;
- sicherer Überlauf, wenn der Widder weiterfüllt und Zonen geschlossen bleiben.

Keine pauschale Batterielebensdauer behaupten.

Sie hängt vom konkreten Ventil, Aktor, Funk, Temperatur und Schalthäufigkeit ab.

## Pumpenformel ist kein Bewässerungsplan

Die Hydraulikformel beschreibt das **Wasserangebot**. Sie beschreibt nicht den **Pflanzenbedarf**. Mehr Quellfluss bedeutet nicht, dass die Pflanzen mehr Wasser erhalten sollten.

Ein voller Tank ist ebenfalls kein Bewässerungsbefehl.

USDA-Scheduling verlangt eine Anpassung an Boden und Kultur:
- nach wirksamem Regen kürzen oder auslassen;
- saisonal anpassen;
- Wurzelzonenfeuchte prüfen;
- tatsächliche ausgebrachte Wassermenge regelmäßig messen.

Ein gutes Off-Grid-System kann lange Wasser bereitstellen, während das Ventil geschlossen bleibt.

## Unterschied zu anderen Low-Energy-Systemen

Diese Architektur löst einen bestimmten Fall:

**Wasser liegt tiefer, soll aber höher in einen Speicher oder zur Fläche gelangen.**

Liegt die Quelle bereits oberhalb des Feldes, ist ein Widder oft unnötig; reine Schwerkraft ist einfacher. Bei einzelnen Pflanzen mit langsamer unterirdischer Wasserabgabe lösen poröse Tonkapseln ein anderes Problem. Geht es primär um Tropfernetz, Filterung und Layout, ist das eigenständige Thema der Tropfbewässerung wichtiger.

Der Widder lohnt sich nur, wenn der Standort tatsächlich Fluss und Fallhöhe in nutzbare Förderhöhe umsetzen kann.

## Vom selbsttätigen Widder zur modernen Off-Grid-Steuerung

Der hydraulische Kern ist viel älter als moderne Ventile. Joseph-Michel Montgolfier entwickelte **1796 in Frankreich** einen selbsttätigen hydraulischen Widder. Die University of Houston beschreibt den entscheidenden Fortschritt: Der Zyklus lief automatisch allein aus der Energie bewegten Wassers. Ein explizit bewässerungsspezifischer Beleg folgt in den USA **1906**.

John Emery Lester aus Beatrice, Nebraska, meldete einen hydraulischen Widder zum Patent an und nannte ausdrücklich den Einsatz zum Heben von Wasser „as in irrigation works“. Darum ist **Nebraska, 1906** ein brauchbarer dokumentierter Beleg für die Anwendung bei der Bewässerung. Es ist nicht das Erfindungsdatum der Bewässerung, des hydraulischen Widders, der Tropfbewässerung oder drahtloser Automation.

## Gute Automation beginnt mit einer Wasserbilanz

Erfolg bedeutet nicht, dass der Widder klopft und das Smartphone ein Ventil öffnet.

Erfolg bedeutet:

**Die Quelle kann den Tank über Zeit nachfüllen, der Tank kann den Bewässerungsbedarf puffern, der vorhandene Druck kann die Verteilung betreiben und der Zeitplan passt zur Kultur.**

Die Kette lautet:

**Quelle → Fallhöhe → Widder → Förderhöhe → Speicher → Druck → Zone → Boden → Kultur**

Erst diese Kette funktionierend machen, dann automatisieren.

So wird „ohne Strom“ von einem Werbewort zu einer ehrlichen Energiebilanz.

## Quellen

- [NC State Extension — Hydraulic Ram Pumps](https://content.ces.ncsu.edu/hydraulic-ram-pumps)
- [Clemson Extension — Homemade Hydraulic Ram Pump for Livestock Water](https://lgpress.clemson.edu/publication/homemade-hydraulic-ram-pump-for-livestock-water/)
- [Colorado State University Extension — Drip Irrigation for Home Gardens](https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/)
- [USDA ARS — Irrigation Scheduling](https://www.ars.usda.gov/research/publications/publication/?seqNo115=193569)
- [Google Patents — US868194A Hydraulic Ram](https://patents.google.com/patent/US868194A/en)
- [University of Houston — Hydraulic Ram](https://engines.egr.uh.edu/episode/2116)
