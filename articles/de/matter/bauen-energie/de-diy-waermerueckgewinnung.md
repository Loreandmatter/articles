---
title: "DIY-Wärmerückgewinnungsgerät (HRV)"
slug: "de-diy-waermerueckgewinnung"
conceptId: "diy-hrv"
description: "Ein HRV tauscht Wärme zwischen getrennten Abluft- und Außenluftströmen aus. Dieser Leitfaden erklärt das Prinzip, einen sicheren Niederspannungs-Prüfaufbau, Messung, Wartung und die Grenzen einer DIY-Lüftung."
excerpt: "Das Prinzip der Wärmerückgewinnung am Tisch prüfen, ohne ein ungeprüftes DIY-Gerät als Wohnraumlüftung auszugeben."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "ventilacija"
year: 1977
yearDisplay: "1977 · handgebauter Luft-Luft-Wärmetauscher im Saskatchewan Conservation House in Regina; ein früher Wohnraum-HRV-Meilenstein, nicht die Erfindung der Wärmerückgewinnung"
region: "North America"
country: "Canada"
originDisplay: "Kanada · Wohnraumkontext der Wärmerückgewinnung im Saskatchewan Conservation House von 1977, gefolgt von kanadischer HRV-Entwicklung und Normung"
originBasis: "documented-context"
originCountries: ["Canada"]
originCanonical: true
tags: ["Bauen", "Energie", "Lüftung", "Wärmekomfort", "Selbermachen", "Sicherheit"]
coverImage: "/images/de/lab/gradnja-energija/de-diy-waermerueckgewinnung/cover.webp"
coverImageAlt: "Illustration eines HRV-Geräts"
gallery: []
sources:
  - title: "CMHC — Three Decades of Innovation in Housing Technology: 1966–1996"
    url: "https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf"
  - title: "Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing"
    url: "https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards"
  - title: "Natural Resources Canada — Energy and heat recovery ventilators"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators"
  - title: "Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications"
  - title: "Natural Resources Canada — Keeping The Heat In: Operating your house"
    url: "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems"
  - title: "U.S. Department of Energy — HVAC Energy Recovery Ventilation"
    url: "https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation"
  - title: "U.S. Environmental Protection Agency — Improving Indoor Air Quality"
    url: "https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality"
language: "de"
dateCreated: 2026-06-05T18:56:57.141Z
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "wJB3dyHDa-8"
  title: "DIY Heat Recovery Ventilators for $50: How HRV Works"
  description: "Verlinktes Video zu einem selbstgebauten Wärmerückgewinnungsgerät (HRV); Aufbau, Luftmengen, Temperatur- und Geräuschmessungen wurden nicht unabhängig überprüft. Ein Kleinspannungsversuch auf dem Tisch ist keine zugelassene Wohnraumlüftung. Luftbalance, Raumluftqualität, Kondensat, Frost, Abgasrückströmung, Elektrosicherheit und Bauvorschriften sind gebäudespezifisch zu prüfen."
  url: "https://www.youtube.com/watch?v=wJB3dyHDa-8"
featured: false
readTime: 12
related: ["pasivna-kuca", "zemljani-tuberi"]
---


<aside class="article-warning" role="note">
<strong>Die DIY-Version bleibt ein Niederspannungs-Prüfaufbau auf dem Tisch.</strong> Ein Wohnraum-HRV ist Teil des Lüftungs-, Druck-, Feuchte- und Verbrennungssicherheitskonzepts des Gebäudes. Der Versuch unten liefert keine Wohnraum-Luftmengen, Kanalabmessungen, Brandschutzdetails, Netzverdrahtung, Frostschutz-Einstellungen oder Freigabe für belegte Räume. Eine dauerhafte Installation braucht geeignete Geräte und eine Planung für Gebäude, Klima und örtliche Vorschriften.
</aside>

Ein sehr luftdichtes Haus erzeugt ein nützliches Paradox: Weniger unkontrollierte Leckage spart Wärme, aber Menschen brauchen weiterhin kontrollierte Frischluft.

Ein Wärmerückgewinnungsgerät löst dieses Problem, indem zwei Luftströme dicht aneinander vorbeigeführt werden, ohne sie absichtlich zu vermischen. Warme Abluft verlässt das Gebäude. Kalte Außenluft kommt hinein. Dazwischen liegt ein Wärmetauscher, der einen Teil der Temperaturdifferenz durch eine Trennwand überträgt.

Das Prinzip ist einfach genug für den Prüfstand. Das Gebäudesystem ist es nicht.

Genau diese Lücke macht einen DIY-HRV als Versuch interessant. Mit vier beschrifteten Luftanschlüssen, zwei Niederspannungsventilatoren und einem herausnehmbaren Wärmetauscherkern wird sichtbar, wohin die Wärme geht, was eine Undichtigkeit bewirkt, wie der Volumenstrom das Ergebnis verändert und warum ein reales Produkt mehr braucht als einen beeindruckenden Temperaturwert.

## In vier Luftanschlüssen denken, nicht in einer Kiste

Ein Platten-HRV besitzt zwei getrennte Luftwege:

**Außenluft → Kern → Zuluft zum Raum**

und

**Raum-/Abluft → Kern → Fortluft nach draußen**

Die Wege kreuzen sich oder verlaufen im Kern nebeneinander, die Luft selbst soll jedoch getrennt bleiben. Wärme geht durch die Trennfläche; normaler HRV-Betrieb soll abgestandene Abluft nicht in Zuluft-Rezirkulation verwandeln.

Die vier Anschlüsse sind wichtig, weil jeder etwas anderes beschreibt:

- **Außenluft-ein:** Temperatur der einströmenden Außenluft;
- **Zuluft-aus:** wie stark die Rückgewinnung die Zuluft erwärmt hat;
- **Raum/Abluft-ein:** warmer Referenzstrom vor dem Kern;
- **Fortluft-aus:** wie weit die Abluft vor dem Austritt abgekühlt ist.

Wer nur Außenluft-ein und Zuluft-aus misst, kann eine Erwärmung zeigen, aber nicht, ob die warme Abluft stabil war, ob beide Luftmengen ausgeglichen waren oder ob sich der Wert wiederholen lässt.

## Der Kern tauscht Wärmerückgewinnung gegen Strömungswiderstand

Ein fester Plattenkern schafft Oberfläche zwischen beiden Luftströmen. Mehr wirksame Kontaktfläche kann den Wärmeübergang verbessern, aber enge Kanäle und dichte Geometrie erhöhen auch den Druckverlust.

Die entscheidende Frage lautet deshalb nicht nur „Wie viel Wärme gewinnt dieser Kern zurück?“

Sondern:

**Wie viel Temperaturerholung erhalte ich bei gemessenem Luftstrom — mit wie viel Ventilatorleistung, Leckage, Geräusch und Wartungsaufwand?**

Ein Kern kann bei sehr kleinem Luftstrom hervorragend aussehen und bei höherem Durchsatz restriktiv werden. Stärkere Ventilatoren überwinden den Widerstand, verbrauchen aber mehr Strom und werden lauter. Ein schlecht abgedichteter Kern kann sogar eine scheinbar sehr gute Zulufttemperatur erzeugen, wenn warme Abluft direkt in den Zuluftstrom leckt statt Wärme durch die Trennfläche zu übertragen.

Ein guter HRV ist also gleichzeitig Wärmetauscher und Luftfördergerät.

## Kreuzstrom, Gegenstrom und Rotor sind nicht dasselbe

Bei einem **Kreuzstromkern** kreuzen sich die beiden Luftwege, häufig annähernd im rechten Winkel. Die Geometrie ist mechanisch gut nachvollziehbar und eignet sich für einen Prüfaufbau.

Bei einem **Gegenstromkern** laufen die Ströme über eine längere Strecke in entgegengesetzter Richtung. Damit lässt sich die vorhandene Temperaturdifferenz besser nutzen, doch Kanalführung und Abdichtung werden anspruchsvoller.

Ein **Rotationswärmetauscher** nutzt ein drehendes Speicherrad. Manche Rotorsysteme übertragen auch Feuchte und bewegen dabei Material nacheinander durch beide Luftströme. Das ist eine andere Maschine mit anderen Fragen zu Leckage, Übertragung und Wartung und daher kein sinnvoller erster Selbstbaukern.

Für eine DIY-Demonstration zeigt ein herausnehmbarer fester Plattenkern die Physik am klarsten, ohne einen zertifizierten Wohnraum-HRV nachzuahmen.

## Einen herausnehmbaren Niederspannungs-Prüfaufbau bauen

Der nützlichste sichere Prototyp ist ein Vieranschluss-Gehäuse, das nach jedem Test geöffnet, kontrolliert und getrocknet werden kann.

Verwenden Sie einen sauberen, dokumentierten kleinen Luft-Luft-Plattenkern oder einen herausnehmbaren Demonstrationskern, ein starres Gehäuse, Dichtungen am Kernrand und Servicepanel, zwei geschützte Niederspannungsventilatoren, zugängliche Filterhalter, eine sichtbare Kondensatwanne oder Ableitung sowie geeignete Temperatur-, Luftstrom- und Niederspannungs-Messgeräte.

Dann in dieser Reihenfolge montieren und prüfen:

1. **Vier Anschlüsse vor dem Einbau beschriften.** Außenluft-ein, Zuluft-aus, Raum/Abluft-ein und Fortluft-aus markieren. Beide Luftwege physisch verfolgen, damit keine versehentliche Verbindung einen Umluftkasten erzeugt.
2. **Den Kern in ein starres, demontierbares Gehäuse setzen.** Am Rand abdichten, damit die Luft durch die vorgesehenen Kanäle und nicht um den Kern herum strömt. Das Servicepanel bleibt abnehmbar.
3. **Zwei geschützte Niederspannungsventilatoren ergänzen.** Ein Luftweg fördert Zuluft, der andere Abluft. Netzspannung gehört nicht in den Versuchsaufbau. Ventilatoren so montieren, dass lose Gehäuseteile nicht angeregt werden.
4. **Zugängliche Filter vorsehen.** Filterhalter müssen ohne Ausbau des Kerns erreichbar sein. Ein Filter schützt Kern und Ventilator; er macht nicht jede Außenluftquelle sicher.
5. **Wasser einen sichtbaren Weg geben.** Kann ein Kaltversuch Kondensat erzeugen, kommt unter den relevanten Bereich eine herausnehmbare Wanne oder kontrollierte Ableitung. Keine verborgene nasse Kammer bauen und Wasser von Elektrik fernhalten.
6. **Vier Temperaturmessstellen markieren.** Nah genug am Kern messen, um die vier Ströme zu beschreiben, aber nicht direkt am Ventilatormotor, Heizgerät oder an einer kalten Oberfläche, die den Sensor verfälscht.
7. **Zuerst jeden Ventilator einzeln, dann beide betreiben.** Richtung prüfen, auf lose Teile hören und offensichtliche Umströmung kontrollieren. Danach Zu- und Abluft mit derselben Methode messen.
8. **Temperaturen stabilisieren lassen und Bedingungen protokollieren.** Alle vier Temperaturen, beide Luftmengen, Ventilatorspannung/-strom oder Leistung, Umgebungsbedingungen, Filterzustand und Ventilatorstufe notieren.
9. **Bei einer zweiten Luftmenge wiederholen.** Ein zweiter Betriebspunkt ist wertvoller als dieselbe Messung zweimal. Beobachten, wie Temperaturerholung, Geräusch, Ventilatorleistung und Balance gemeinsam reagieren.
10. **Gehäuse nach dem Test öffnen.** Dichtungen, Filter, Kernoberfläche und Kondensatweg prüfen. Bei Luftstromvermischung, Wasser an Elektrik, ungewöhnlicher Ventilatorerwärmung, Gehäuseverformung oder instabilem Luftstrom abbrechen.

So entsteht ein echter, inspizierbarer bauphysikalischer Versuch, ohne daraus eine Anleitung zur Wohnraum-Kanalplanung abzuleiten.

## Vier Temperaturen ergeben eine nützliche Prüfstandszahl

Für einen Winterversuch kann eine einfache Temperaturwirksamkeit berechnet werden:

**ε_temp = (T_Zuluft,aus − T_Außenluft,ein) / (T_Raum/Abluft,ein − T_Außenluft,ein)**

Beispiel: Außenluft-ein 5°C, Raum/Abluft-ein 21°C und Zuluft-aus 17°C.

Die verfügbare Temperaturdifferenz beträgt 16°C. Die Zuluft hat 12°C gewonnen. Die Prüfstands-Temperaturwirksamkeit beträgt:

**12 / 16 = 0,75 beziehungsweise 75%**

Das ist ein sinnvoller Versuchswert — aber er muss korrekt bezeichnet werden.

Er ist **nicht automatisch eine Sensible Recovery Efficiency (SRE) von 75%**.

Natural Resources Canada definiert SRE über standardisierte Laborprüfungen, die unter anderem Ventilatorenergie, Leckage beziehungsweise Abluftübertragung, Massen-/Volumenstrom-Ungleichgewicht, Frostregelung und weitere innere oder äußere Gewinne und Verluste berücksichtigen. Ein kommerzieller SRE-Wert ist daher nicht direkt mit einer DIY-Berechnung aus vier Temperaturen vergleichbar.

Damit verschwindet ein typischer DIY-Fehler: aus einem günstigen Thermometerwert wird keine zertifizierte Gerätewirkungsgrad-Aussage.

## Balance verändert Gebäude und Messwert

Ein HRV ist als ausgewogenes Lüftungsgerät gedacht. Zwei optisch gleiche Ventilatoren garantieren aber nicht dieselbe Luftmenge. Filter, Kanalwiderstand, Druckverlust im Kern und Ventilatortoleranzen verändern beide Seiten.

Auf dem Prüfstand beide Ströme mit demselben Instrument und derselben Methode messen. Bei Abweichung die Differenz dokumentieren, statt sie durch Mittelwertbildung zu verstecken.

Im Gebäude ist das noch wichtiger. Zu viel Abluft kann Unterdruck erzeugen; zu viel Zuluft Überdruck. Druckunterschiede verändern die Leckageströme durch die Gebäudehülle und können mit Feuerstätten interagieren.

Darum bedeutet Inbetriebnahme nicht einfach „beide Ventilatoren auf denselben Prozentwert stellen“.

## Ventilatorleistung gehört in die Energiebilanz

Wärmerückgewinnung spart Heiz- oder Kühlenergie für Lüftungsluft, aber die Ventilatoren brauchen Strom, um Luft durch Kern, Filter und Kanäle zu bewegen.

Bei einem Niederspannungs-DC-Aufbau kann die elektrische Eingangsleistung jeder Stufe erfasst werden. Werden Spannung und Strom korrekt gemessen:

**P_Ventilator = V × I**

Diesen Wert nicht einfach von einer geschätzten „zurückgewonnenen Wärme“ abziehen und als zertifizierten Wirkungsgrad ausgeben. Der Nutzen liegt im Vergleich der Betriebspunkte.

Liefert ein dichterer Kern nur etwas höhere Zulufttemperatur, während Ventilatorleistung, Geräusch und Strömungswiderstand stark steigen, ist der „bessere“ Wärmetauscher möglicherweise nicht das bessere Lüftungssystem.

## Kondensat und Frost gehören zur Maschine

Bei kaltem Wetter kann warme Innenabluft im Kern unter ihren Taupunkt abkühlen. Dann fällt Kondensat an. Wird der Kern noch kälter, kann Frost die Kanäle verengen und den Luftstrom reduzieren.

Kaltklima-HRVs benötigen deshalb eine Kondensatstrategie und Frostmanagement. Ein Abtauvorgang kann Luftmengen und Rückgewinnung zeitweise verändern — ein weiterer Grund, warum standardisierte SRE-Prüfung mehr aussagt als ein einzelner stationärer DIY-Wert.

Auf dem Prüfstand bleibt Wasser sichtbar und zugänglich. Einen feuchten Bereich nicht überdämmen, nur damit das Gehäuse fertiger aussieht. Ein leicht zu öffnender Servicezugang ist nützlicher als eine sauber verklebte, aber unkontrollierbare Box.

## Der Filter schützt das System; die Ansaugstelle schützt Menschen

Ein HRV ist kein universeller Luftreiniger.

Filter können Partikel reduzieren und den Kern sauber halten. Sie machen aber nicht jede Ansaugstelle geeignet und lösen Kohlenmonoxid, Radon, Lösemitteldämpfe, Rauch oder andere Gase nicht automatisch. EPA behandelt Lüftung als einen Teil der Innenraumluftstrategie neben Quellenkontrolle und passender Filtration.

Eine dauerhafte Außenluftansaugung gehört daher nicht neben Fortluft, Garage, Abgasführung, Rauchquelle, stark befahrene Straße oder andere lokale Schadstoffquelle.

Das ist eine Gebäudedesign-Entscheidung, die ein Prüfstand nicht zertifizieren kann.

## HRV und ERV unterscheiden sich im Kern

Ein HRV überträgt hauptsächlich sensible Wärme zwischen getrennten Luftströmen.

Ein ERV ist für Wärme **und Feuchteübertragung** ausgelegt. Sein Kern oder Rotor besitzt deshalb Materialeigenschaften, die ein einfacher Metall- oder Kunststoffplattenwärmetauscher nicht hat.

In realen Gebäuden hängt die Wahl von Feuchtequellen innen, Wintertrockenheit, Sommerfeuchte, Frost und HVAC-Betrieb ab.

Ein selbstgebauter Plattenkern wird nicht zum ERV, indem man Löcher bohrt, poröses Haushaltsmaterial verwendet oder Leckage zwischen den Strömen zulässt. Feuchteübertragung braucht ein Material und ein System, die dafür konstruiert sind.

## Warum 1977 für die moderne HRV-Geschichte wichtig ist

Das Saskatchewan Conservation House in Regina wurde als Niedrigenergie-Demonstrationshaus gebaut und 1977 für Besucher geöffnet. Seine stark gedämmte und für die Zeit ungewöhnlich luftdichte Hülle zeigte die zweite Seite der Energieeinsparung: Wird zufällige Leckage stark reduziert, muss Frischluft mechanisch bereitgestellt werden, ohne die gerade eingesparte Wärme wieder wegzulüften.

Die CMHC-Geschichte kanadischer Wohntechnik beschreibt den handgebauten Luft-Luft-Wärmetauscher im Haus als Vorläufer späterer HRVs. Dieselbe Quelle verfolgt, wie daraus kanadische Forschung, Normung und eine Fertigungsindustrie entstanden, während Probleme wie Frostbildung und Ventilatorgeräusch gelöst werden mussten.

1977 ist damit ein gut dokumentierter Meilenstein der **modernen Wohnraum-HRV-Entwicklung**. Es ist keine Behauptung, dass Wärmetauscher, Lüftung oder Wärmerückgewinnung damals in Kanada erfunden wurden.

## Vom Versuch zum Gebäudesystem

Auf dem Prüfstand lässt sich zeigen, ob Wärme den Kern durchquert, wie Luftmenge das Ergebnis verändert, ob Dichtungen lecken, ob Kondensat entsteht und wie sich die Niederspannungs-Ventilatorleistung verändert.

Ein Wohnhaus stellt andere Fragen:

- wie viel Außenluft jeder belegte Raum benötigt;
- wo verbrauchte Luft abgesaugt wird;
- wie Kanäle dimensioniert und abgeglichen werden;
- wie Durchdringungen Brand- und Hüllenanforderungen erfüllen;
- wie das Gerät bei Frost und Abtauung arbeitet;
- wohin Kondensat im Winter abläuft;
- was Dunstabzug, Badlüfter oder Feuerstätte mit dem Gebäudedruck machen;
- wie Filter und Kern tatsächlich gewartet werden;
- wie Geräusche in Aufenthaltsräume gelangen;
- ob Gerät und Einbau örtliche Vorschriften erfüllen.

Darum endet der DIY-Versuch mit einem gemessenen Prototypen und nicht mit „jetzt an das Haus anschließen“.

Ein erfolgreicher Prüfstand-HRV macht Wärmeweg, Luftweg und Zielkonflikte sichtbar. Ein erfolgreicher Wohnraum-HRV ist ein geplantes und eingemessenes Gebäudesystem. Die Physik ist dieselbe; der Nachweis ist es nicht.

## Quellen

- [CMHC — Three Decades of Innovation in Housing Technology: 1966–1996](https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf)
- [Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing](https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards)
- [Natural Resources Canada — Energy and heat recovery ventilators](https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators)
- [Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications](https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications)
- [Natural Resources Canada — Keeping The Heat In: Operating your house](https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems)
- [U.S. Department of Energy — HVAC Energy Recovery Ventilation](https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation)
- [U.S. Environmental Protection Agency — Improving Indoor Air Quality](https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality)
