---
title: "Aquaponik mit Schwerkraft — was die Schwerkraft leisten kann und was nicht"
slug: "de-akvaponik-schwerkraft"
conceptId: "akvaponika-gravitacija"
description: "Wissenschaftlicher Leitfaden zur schwerkraftunterstützten Aquaponik: CHOP-Hydraulik, Stickstoffkreislauf, Glockensiphon-Funktion und Fisch-Sicherheit."
excerpt: "Die Schwerkraft transportiert Wasser abwärts kostenlos, kann es aber nicht anheben. Entscheidend sind das CHOP-System mit Pumpe im Sumpftank und permanente Belüftung."
legacyCategory: "poljoprivreda"
era: "lab"
topic: "poljoprivreda"
subcategory: "tlo-navodnjavanje"
year: 1975
yearDisplay: "1975 — US-Publikation zur Verbindung von Fischzucht und Hydroponik; Meilenstein moderner Aquaponikforschung, kein Erfindungsdatum"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Vereinigte Staaten — dokumentierter moderner Forschungskontext; ältere integrierte Praktiken haben eigene Geschichte"
originCanonical: true
tags: ["landwirtschaft", "aquaponik", "wasserqualitaet", "fische", "pflanzen", "sicherheit"]
coverImage: "/images/de/lab/poljoprivreda/de-akvaponik-schwerkraft/cover.webp"
coverImageAlt: "Aquaponik-System mit Fischtank und Pflanzenbeeten"
gallery: []
related: ["vertikalna-poljoprivreda"]
video:
  youtubeId: "T15gXm6ha_I"
  title: "Backyard Aquaponics — Fish and Vegetables in a Closed Loop"
  description: "Zugeordnetes Video über Aquaponik im Hausgarten; Tanks, Filter und Rohrleitungen sind nicht unabhängig geprüft. Schwerkraft bewegt Wasser abwärts, ein Kreislaufsystem muss es aber anheben, belüften und Nitrifikation sichern. Sichtbare Wasserströmung belegt keine sichere Wasserqualität; Elektrik vor Wasser schützen und Ausfälle einplanen."
  url: "https://www.youtube.com/watch?v=T15gXm6ha_I"
language: "de"
dateCreated: "2026-06-10T12:00:00.000Z"
dateUpdated: "2026-09-23T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "USGS — Fish farming and hydroponics (1975)"
    url: "https://www.usgs.gov/publications/fish-farming-and-hydroponics"
  - title: "University of the Virgin Islands — Aquaculture Research (Dr. James Rakocy UVI System)"
    url: "https://www.uvi.edu/research/agricultural-experiment-station/aquaculture-home/"
  - title: "FAO — Small-scale aquaponic food production: Integrated fish and plant farming"
    url: "https://www.fao.org/family-farming/detail/en/c/1743023/"
  - title: "Kentucky State University — Aquaponics Production Manual: Water Quality Parameters"
    url: "https://farmhub.ag/resources/library/aquaponics-production-manual/6-water-quality-parameters"
  - title: "Oklahoma State University Extension — Principles of Small-Scale Aquaponics"
    url: "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics.html"
  - title: "Southern Regional Aquaculture Center — Building a Simple At-home Aquaponics System (SRAC 5010)"
    url: "https://www.srac.msstate.edu/pdfs/Fact%20Sheets/5010.pdf"
---

<aside class="article-warning" role="note">
**Fischschutz und elektrische Sicherheit:** Ausfall von Belüftung, verstopfter Überlauf oder Rücksiphon können Tiere rasch gefährden, aber **eine allgemeine 60-Minuten-Todesfrist ist unbelegt**. Reservebelüftung und Alarme vorsehen; Netzstrom nach örtlichem Recht mit geeigneten FI/RCD-Geräten von Elektrofachkräften schützen lassen. Geeignete Behälter und dokumentierte Vorinhalte verwenden; ein HDPE-Aufdruck ist keine Zertifizierung.
</aside>

Aquaponik verbindet die Kreislauf-Aquakultur (Fischhaltung) mit der erdfernen Pflanzenzucht (Hydroponik). Der Begriff „Schwerkraft-Aquaponik“ weckt jedoch oft die falsche Erwartung, ein solches System könne völlig ohne Pumpen und Strom auskommen.

Gravitation hilft beim Gefälle und senkt den Förderbedarf, **kann aber ein Leerlaufen des Fischbeckens nicht physikalisch ausschließen**. Rücksiphon, Rohrbruch und verstopfte Überläufe sind zu prüfen; die Reservebelüftung muss unabhängig von der Wasserpumpe funktionieren.

## Hydraulischer Aufbau: Das CHOP-Prinzip

In fehlerhaften Eigenbauten wird die Tauchpumpe direkt auf den Boden des Fischtanks gesetzt. Bei einem Rohrbruch oder Überlaufen des Pflanzbeets pumpt die Pumpe das Fischbecken in kurzer Zeit leer.

Die fachgerechte Lösung ist das **CHOP-Prinzip** (*Constant Height, One Pump*):

1. **Fischbecken und Überlauf:** Ein richtig ausgelegter Überlauf hält den Pegel bei Normalbetrieb näherungsweise konstant. **Bei Pumpenausfall, verstopftem Überlauf, Rücksiphon, Riss oder undichtem Rohr ist weder 100 % Füllstand noch Überleben garantiert.** Überlaufhöhe, Rückfluss-Sperre bzw. Belüftung, Notüberlauf und Minimum-Pegel praktisch testen.
2. **Schwerkraftfluss durch Filter und Beete:** Das Überlaufwasser fließt gravitationsgetrieben in einen Wirbelabscheider (Feststofffilter), danach in den Biofilter und anschließend in die Pflanzenbeete.
3. **Sumpftank als tiefster Punkt:** Das Wasser aus den Beeten sammelt sich im Sumpftank am Boden.
4. **Pumpe im Sumpf:** Eine Pumpe hebt Wasser zurück zum Fischbecken. Ein Defekt kann den Sumpf und über Fehlströmungen **auch andere Becken** entleeren; Trockenlaufschutz, Lecksensor, Rücksiphonschutz und redundante Belüftung vorsehen.

## Biochemie des Stickstoffkreislaufs

Fische scheiden Stoffwechselabfälle über die Kiemen als Ammonium/Ammoniak aus (TAN). Aerobe Bakterien oxidieren diese Stoffe in zwei Stufen zu pflanzenverfügbarem Nitrat:

$$\text{NH}_4^+ + 1,5\,\text{O}_2 \xrightarrow{\text{Nitrosomonas}} \text{NO}_2^- + \text{H}_2\text{O} + 2\,\text{H}^+$$
$$\text{NO}_2^- + 0,5\,\text{O}_2 \xrightarrow{\text{Nitrobacter / Nitrospira}} \text{NO}_3^-$$

### Wichtige Kennzahlen
- **Sauerstoffbedarf:** Die bakterielle Umwandlung von 1 mg Ammoniak verbraucht **4,57 mg gelösten Sauerstoff ($\text{O}_2$)**. Fällt die Belüftung aus, ersticken Fische und Biofilter synchron.
- **Säurebildung:** Die Reaktion setzt Wasserstoffionen frei und verbraucht etwa 7,14 mg $\text{CaCO}_3$-Alkalinität pro mg TAN. Der pH-Wert sinkt stetig und muss mit Kaliumcarbonat oder gelöschtem Kalk gepuffert werden.

| Parameter | Optimalbereich | Alarmwert | Folge bei Abweichung |
|---|---|---|---|
| **Gelöster Sauerstoff (DO)** | Häufig etwa 5–8 mg/L als Systemziel | Artspezifischer Alarmwert | Unterversorgung kann rasch gefährlich werden; kühle Arten benötigen oft höhere Werte. |
| **pH-Wert** | FAO nennt etwa 6–7 als allgemeinen Kompromiss | Verlauf und Besatz prüfen | Nitrifikation lässt bei tiefem pH nach, sie stoppt nicht abrupt bei exakt 6,0; Eisenverfügbarkeit sinkt bei höherem pH je nach Wasserchemie. |
| **Gesamt-Ammoniakstickstoff (TAN) und freies NH₃** | Beide prüfen; NH₃ aus TAN, pH, Temperatur ableiten | Keine universelle NH₃-Grenze für alle Arten | NH₃-Anteil steigt mit pH und Temperatur; Einheiten als mg N/L oder mg NH₃/L unterscheiden. |
| **Nitrit (NO₂⁻ bzw. NO₂-N)** | Möglichst niedrig, artspezifisch | Alarm abhängig von Art, Chlorid und Mess-Einheit | Nitrit kann die Sauerstoffaufnahme beeinträchtigen; mg NO₂⁻/L und mg NO₂-N/L sind nicht identisch. |
| **Nitrat (NO₃⁻ bzw. NO₃-N)** | Pflanzenbedarf und Tierverträglichkeit ausgleichen | Keine pauschal harmlose Obergrenze | Langzeitwirkung hängt von Fischart und Konzentration ab; Mess-Einheiten prüfen. |

**Sicherheitsabgrenzung:** Der rechnerische Sauerstoffbedarf von 4,57 mg O₂ und der Alkalinitätsverbrauch von 7,14 mg CaCO₃-Äquivalent gelten **pro mg vollständig zu Nitrat oxidierten Ammoniak-Stickstoffs (TAN-N)**, nicht pro mg NH₃-Molekül. pH-Korrekturen und Calcium-/Kalium-Zusätze gehören in einen kontrollierten Test- und Dosierplan; konzentrierte Laugen nicht direkt zu Fischen geben.

## Glockensiphon (Ebbe-und-Flut-System)

In Beeten mit Blähton (*Keramzit*) sorgt der Glockensiphon (*Bell Siphon*) für automatische Ebbe-Flut-Zyklen ohne Elektronik:
1. **Flutphase:** Das Wasser steigt stetig an, bis es die Kante des inneren Standrohrs überströmt.
2. **Siphonstart:** Der Wasserstrom verdrängt Luft; bei gefülltem Ablauf halten Höhendifferenz und Druckgefälle die Strömung aufrecht. Geometrie und Zufluss bestimmen den Start, nicht eine garantierte vollständige Entleerung.
3. **Siphonabriss:** Am Tiefpunkt saugt das Belüftungsröhrchen (*Snorkel*) Luft ein. Der Unterdruck bricht ab, das Wasser steigt erneut.

## Feststoffabscheidung: Schutz des Biofilters

**Feststoffbehandlung ist systemabhängig:** Die mechanische Abscheidung schützt den Biofilter vor Verschlammung, aber ein Wirbelabscheider ist keine Zentrifuge und **eine Abscheiderate von 80–90 % ist kein Pauschalwert**. Absetzbecken und Wirbelfilter beruhen auf hydraulischer Verweilzeit und Sedimentation; Auslegung und Wartung müssen auf Futtermenge, Durchfluss und Beetsubstrat abgestimmt sein. Organische Ablagerungen können sauerstoffarme Zonen erzeugen, aber Denitrifizierer sind keine zwingenden Krankheitserreger und $\text{H}_2\text{S}$ entsteht nicht in jedem System.

## Historischer Kontext: Moderne Forschungslinie

Die Veröffentlichung *Fish farming and hydroponics* von 1975 ist ein **dokumentierter Meilenstein der modernen Forschung**, kein Beweis dafür, dass die gesamte rezirkulierende Aquaponik in diesem Jahr erfunden wurde. Frühere Formen gekoppelter Fisch- und Pflanzenzucht sowie spätere UVI-Systeme besitzen eigenständige Entwicklungsstränge.

In den 1980er-Jahren etablierte Dr. James Rakocy an der University of the Virgin Islands (UVI) die weltweite ingenieurtechnische Referenz für kommerzielle Tiefwasserkultur-Aquaponik (DWC). Die Kennzeichnung `year: 1975` markiert diesen Übergang zur datengestützten Bioponik.

## 5-Stufen-Fehlerdiagnose

| Problem | Ursache | Maßnahme |
|---|---|---|
| **Fische schnappen an der Oberfläche nach Luft** | Sauerstoffmangel, Nitrit oder andere Wasserprobleme | **Sofort Reservebelüftung einschalten, Fütterung stoppen, DO/TAN/pH/Nitrit/Temperatur messen, qualifizierte Hilfe einholen.** Wasser nur artspezifisch und nach Temperatur-, Chlor- und pH-Abgleich teilweise austauschen; keine pauschalen 25 %. |
| **Siphon startet nicht** | Zufluss, Luftleck oder ungeeignete Glockengeometrie | Überlauf sichern, im unbelegten Probelauf justieren; **zwei 90°-Winkel garantieren keinen Siphonstart**. |
| **Siphon bricht nicht ab (Wasser plätschert dauerhaft)** | Zulauf zu stark oder Schnorchelöffnung verstopft | Zulauf leicht drosseln oder Schnorchelrohr vergrößern. |
| **Gelbe Blätter** | Eisenmangel, pH oder andere Nährstoffe | Wasser und Pflanzen prüfen; Chelat und Dosierung nach Analyse, nicht mit pauschaler Eisendosis. |
| **Sumpftank läuft leer, Beete stauen auf** | Ablauf durch Pflanzenwurzeln verstopft | Wurzelschutzgitter reinigen und Gefälle prüfen. |

## Häufig gestellte Fragen (FAQ)

### Welche Fischart eignet sich am besten?
Nilbuntbarsche (Tilapia) sind optimal für Anfänger, da sie extrem robust gegenüber Sauerstoff- und Ammoniakschwankungen sind. Für kühlere Regionen eignen sich Karpfen oder Forellen (Forellen erfordern jedoch $< 18\,^\circ\text{C}$ und $> 7\text{ mg/L}$ Sauerstoff).

### Wird das Wasser in der Aquaponik gewechselt?
Nicht grundsätzlich. Meist wird Verdunstung und Pflanzenverbrauch ergänzt; **Teilwasserwechsel können aber bei Salzansammlung, Verschmutzung, Krankheit oder Notfällen notwendig sein**. Ein pauschaler täglicher Verlust von 1–3 % ist nicht belegt. Änderungen schonend für Fischbestand und Biofilter durchführen.

### Sind IBC-Container für Aquaponik geeignet?
Nur Becken mit überprüfbarer Vorverwendung und geeigneter Lebensmitteleignung verwenden. **HDPE-Kennung allein belegt keine sichere Historie**; Behälter mit unbekannten oder gefährlichen früheren Chemikalien meiden.
