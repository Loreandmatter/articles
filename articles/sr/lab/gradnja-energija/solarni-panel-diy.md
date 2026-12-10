---
title: "DIY solarni panel: fizika fotonaponskih ćelija, lemljenje i bezbednost"
slug: "solarni-panel-diy"
conceptId: "solarni-panel-diy"
description: "Kako sklopiti mali fotonaponski modul od kristalno-silicijumskih ćelija. Ekvivalentno kolo, lemljenje veznih traka, prevencija vrućih tačaka (hot-spot), enkapsulacija i električna ispitivanja."
excerpt: "Gola solarna ćelija je izuzetno krhka poluprovodnička pločica. Otkrijte fiziku serijskog povezivanja, hemiju lemljenja sabirnica, zaštitne premostne diode i granice koje dele DIY prototip od krovnog panela."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1954
yearDisplay: "1954 — Bell Laboratories demonstrira prvu praktičnu silicijumsku solarnu ćeliju u Sjedinjenim Državama; ključna prekretnica za razvojnu liniju kristalno-silicijumskih PV modula, ne početak svih fotonaponskih uređaja"
region: "North America"
country: "United States"
originDisplay: "Sjedinjene Države — demonstracija praktične silicijumske ćelije u Bell Laboratories 1954. koristi se kao istorijski marker; fotonaponski efekat i raniji PV uređaji imaju širu međunarodnu istoriju"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["gradnja", "energija", "solarni PV", "fotonaponski modul", "DIY solar"]
coverImage: "/images/sr/lab/gradnja-energija/solarni-panel-diy/cover.webp"
coverImageAlt: "Ilustracija solarnog panela"
gallery: []
sources:
  - title: "U.S. Department of Energy — Solar Photovoltaic Manufacturing Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics"
  - title: "U.S. Department of Energy — Solar Photovoltaic Cell Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics"
  - title: "IEC 61215-1:2021 — Terrestrial PV Module Design Qualification and Type Approval"
    url: "https://webstore.iec.ch/en/publication/61345"
  - title: "IEC 61730-1:2023 — Photovoltaic Module Safety Qualification"
    url: "https://webstore.iec.ch/en/publication/59803"
  - title: "NREL — Aging Gracefully: Extending the Lifetime of Solar Modules"
    url: "https://www.nlr.gov/news/detail/features/2022/aging-gracefully-how-nrel-is-extending-the-lifetime-of-solar-modules"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "APS — April 25, 1954: Bell Labs Demonstrates the First Practical Silicon Solar Cell"
    url: "https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell"
  - title: "IEA PVPS — Review of Failures of Photovoltaic Modules (2014)"
    url: "https://iea-pvps.org/wp-content/uploads/2020/01/IEA-PVPS_T13-01_2014_Review_of_Failures_of_Photovoltaic_Modules_Final.pdf"
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "5Zy3ELxwdtE"
  title: "DIY Monocrystalline Solar Panel: Tabbing and Assembly"
  description: "Povezani video o sklapanju solarnih ćelija u mali samostalno izrađeni fotonaponski modul; originalni snimak, autor i koraci nisu nezavisno provereni. Lemljenje, električni kvarovi, vremenski uslovi i požar zahtevaju mere zaštite. Video ne potvrđuje sertifikaciju niti pogodnost modula za krov ili priključenje na mrežu."
  url: "https://www.youtube.com/watch?v=5Zy3ELxwdtE"
readTime: 12
related: ["3d-stampani-solarni-tracker", "tesla-powerwall"]
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja za jednosmernu struju (DC), požar i hemijsku degradaciju:**
1. **Opasnost od stabilnog jednosmernog električnog luka (DC arc fault):** Za razliku od naizmenične struje (AC) koja ima prirodni prolaz kroz nulu 100 puta u sekundi (na 50 Hz) i time gasi električni luk, jednosmerna struja (DC) iz solarnih ćelija održava stabilan plazmatični luk čim napon niza pređe 30 do 50 V. Temperatura DC luka dostiže preko 3000 °C. Loš lem na veznoj traci, mikropukotina na ćeliji ili labav kontakt u priključnoj kutiji pod opterećenjem stvaraju luk koji momentalno pali drveni ram ili plastičnu podlogu. DIY module držite isključivo u niskonaponskom bezbednom opsegu (ispod 24 V DC).
2. **Uništavanje ćelija nepravilnim lemljenjem i kiselim fluksevima:** Za lemljenje fotonaponskih ćelija strogo je zabranjeno korišćenje kiselog fluksa za vodovodne cevi ili agresivnih pasti za lemljenje. Kiselina izaziva brzu elektrohemijsku koroziju srebrnih sabirnica (*busbars*) i prekida kontakt. Koristite isključivo „no-clean“ blago aktivirani kolofonijumski fluks (RMA). Lemilica mora imati preciznu regulaciju temperature (320–340 °C): previsoka temperatura ili kontakt duži od 2–3 sekunde izaziva pucanje silicijumskog kristala debljine samo 180 µm usled toplotnog šoka.
3. **Toksičnost i propadanje priručnih smola:** Nikada ne zalivajte ćelije običnom poliesterskom smolom, epoksidom za drvo ili građevinskim silikonom koji oslobađa sirćetnu kiselinu. Sirćetna kiselina nagriza metalizaciju ćelije za nekoliko nedelja, dok običan epoksid pod sunčevim UV zracima požuti i postane neprovidan za 6 do 12 meseci. Koristite namenski solarni EVA film, POE elastomere ili dvokomponentni optički silikon (Sylgard 184).
</aside>

Pojedinačna kristalno-silicijumska solarna ćelija je tehnološki fascinantan, ali izuzetno krhki predmet. Debela je svega 0,16 do 0,18 milimetara, puca pod najmanjim pritiskom prstiju i na punom suncu daje napon od tek oko 0,55 do 0,60 V.

Da bi se od takvih pločica dobio praktičan izvor električne energije, one se moraju povezati u **fotonaponski modul (panel)**. Izrada DIY solarnog panela je vrhunska inženjerska lekcija iz fizike poluprovodnika, metalurgije lemljenja i nauke o materijalima. Njen cilj nije zamena industrijskih krovnih panela, već duboko razumevanje načina na koji fotoni stvaraju struju i zašto modul bez adekvatne zaštite može propasti za nekoliko meseci.

## Fizika fotonaponske ćelije: od p-n spoja do ekvivalentnog kola

Solarna ćelija funkcioniše na bazi fotonaponskog efekta u p-n spoju silicijuma. Kada foton sunčeve svetlosti sa energijom većom od energetskog procepa silicijuma ($E_g \approx 1{,}12\text{ eV}$) udari u kristalnu rešetku, on pobuđuje elektron iz valentne u provodnu zonu, stvarajući par elektron-šupljina. Unutrašnje električno polje na p-n spoju razdvaja ove nosioce naelektrisanja i usmerava ih ka metalnim kontaktima na površini ćelije.

Ponašanje solarne ćelije u realnim uslovima opisuje se jednodiodnim ekvivalentnim kolom:

$$I = I_{ph} - I_0 \cdot \left[ \exp\left(\frac{q \cdot (V + I \cdot R_s)}{n \cdot k \cdot T}\right) - 1 \right] - \frac{V + I \cdot R_s}{R_{sh}}$$

gde je:
- $I_{ph}$ — fotogenerisana struja, direktno proporcionalna intenzitetu sunčevog zračenja ($\text{A}$),
- $I_0$ — struja zasićenja diode u mraku ($\text{A}$),
- $q$ — elementarno naelektrisanje elektrona ($1{,}602 \times 10^{-19}\text{ C}$),
- $V$ i $I$ — radni napon i struja na priključcima ćelije,
- $R_s$ — serijska unutrašnja otpornost (otpornost silicijuma, metalnih sabirnica i lemljenih spojeva; mora biti što manja, idealno $< 0{,}01\ \Omega$),
- $R_{sh}$ — paralelna (šant) otpornost (curenje struje duž ivica ćelije; mora biti što veća, idealno $> 1000\ \Omega$),
- $n$ — faktor idealnosti diode (obično između 1,0 i 1,5),
- $k$ — Bolcmanova konstanta ($1{,}381 \times 10^{-23}\text{ J/K}$),
- $T$ — apsolutna temperatura p-n spoja ($\text{K}$).

### Zašto je usklađivanje ćelija presudno

Kada se ćelije povezuju u serijski niz (*string*), njihovi naponi se sabiraju ($V_{\text{niz}} = \sum V_i$), ali **kroz sve ćelije u nizu teče potpuno ista struja**.

Ako povežete 35 besprekornih ćelija koje daju radnu struju od $5{,}0\text{ A}$ sa samo jednom oštećenom ili slabijom ćelijom koja može da proizvede tek $3{,}5\text{ A}$, čitav niz će biti prigušen na $3{,}5\text{ A}$. Najslabija ćelija u lancu deluje kao hidrauličko suženje cevi, uništavajući dobar deo snage celog panela.

## Fenomen vruće tačke (Hot-Spot) i premostne diode

Najveća opasnost u serijski povezanim ćelijama nastaje kada na jednu ćeliju padne senka (od lista, ptičijeg izmeta ili stuba), dok su ostale ćelije na punom suncu.

1. **Inverzna polarizacija:** Zasenčena ćelija više ne proizvodi struju, ali ostale ćelije u nizu pokušavaju da proguraju punu struju kroz nju. Da bi struja prošla, napon na zasenčenoj ćeliji se preokreće — ona ulazi u režim inverzne polarizacije i prestaje da se ponaša kao generator, postajući **otpornički potrošač**.
2. **Termičko uništenje:** Sva električna energija koju proizvode osvetljene ćelije u nizu disipira se na toj jednoj zasenčenoj ćeliji:

   $$P_{\text{dis}} = I_{\text{niz}} \cdot |V_{\text{inverzno}}|$$

   U nizu od tridesetak ćelija, disipacija na zasenčenoj pločici može dostići 15 do 25 W. Na površini manjoj od dlana ta energija podiže temperaturu ćelije na **160 °C do 200 °C**. Ovaj fenomen naziva se **vruća tačka (hot-spot)**. Toplota topi enkapsulant, izaziva trajno smeđe fleke, lomi silicijumski kristal i može probiti zadnju foliju, stvarajući rizik od požara.
3. **Zaštita premostnim diodama (Bypass Diodes):** U industrijskim modulima paralelno sa grupama od 18 do 24 ćelije vezuju se Šotki diode (Schottky) suprotnog polariteta. Kada se pojavi senka, dioda provodi i „premošćava“ zasenčenu grupu, preusmeravajući struju oko nje i sprečavajući njeno pregrevanje. U DIY modulima sa malim brojem ćelija (npr. 12 do 18 ćelija za bateriju od 6V ili 12V), ugradnja barem jedne ili dve premostne diode u priključnu kutiju je osnovna inženjerska mera zaštite.

## Tehnologija lemljenja: Tabbing i Stringing

Proces povezivanja ćelija naziva se *tabbing* (lemljenje provodnih traka na prednju stranu ćelije) i *stringing* (povezivanje zadnje strane jedne ćelije sa prednjom stranom sledeće ćelije).

```
Struktura serijske veze (Stringing):
      [Prednja strana (-)]                     [Prednja strana (-)]
+-----------------------------+          +-----------------------------+
|        ĆELIJA 1             |          |        ĆELIJA 2             |
+-----------------------------+          +-----------------------------+
      [Zadnja strana (+)]                      [Zadnja strana (+)]
             \                                        \
              \==== Vezna traka sa donje strane 1 ====> ide na gornju stranu 2
```

### Pravila za bezbedno i dugotrajno lemljenje
- **Vezna traka (Tabbing wire):** Koristite ravnu bakarnu traku širine 1,6 do 2,0 mm, debljine 0,15 do 0,20 mm, presvučenu legurom za lemljenje (60/40 Sn/Pb ili bezolovni Sn/Ag/Cu). Standardna okrugla žica se ne sme koristiti jer stvara tačkasta mehanička naprezanja i lomi pločicu.
- **Tečni fluks:** Nanesite tanku liniju tečnog RMA fluksa na srebrne sabirnice pomoću fluks-olovke (*flux pen*). Nikada ne natapajte ćeliju jer višak fluksa korodira spojeve pod uticajem vlage.
- **Tehnika lemilice:** Lemilica sa ravnim vrhom (širine 2–3 mm) postavljena na 330 °C prislanja se lagano uz traku, povlačeći se konstantnom brzinom od oko 1 cm u sekundi. Pritisak mora biti minimalan; lem mora da se razlije ravnomerno i sjajno bez grudvica.

## Sendvič slojeva modula i enkapsulacija

Struktura trajnog fotonaponskog modula sastoji se od tačno definisanih slojeva koji štite ćelije od vlage, vazduha i mehaničkih udara:

1. **Prednje kaljeno staklo (3,2 mm):** Solarno staklo sa niskim sadržajem gvožđa i teksturom protiv refleksije. Obično prozorsko staklo nije pogodno jer sadrži okside gvožđa (zelenkasta nijansa na preseku) koji upijaju i gube do 10% sunčeve svetlosti.
2. **Gornji enkapsulant (EVA / POE):** Etilen-vinil-acetatni film debljine 0,4–0,5 mm. Prilikom vakuumske toplotne laminacije (na 140–150 °C) EVA se topi, prelazi u gel i umrežava (kroslinkuje), postajući potpuno providna i hermetički zatvarajući ćelije.
3. **Povezane solarne ćelije sa sabirnicama.**
4. **Donji enkapsulant (EVA / POE).**
5. **Zadnja zaštitna folija (Backsheet):** Višeslojni laminat na bazi fluoropolimera (npr. Tedlar / PET / Tedlar). Pruža električnu izolaciju do 1000 V i štiti modul od prodiranja vodene pare sa zadnje strane.
6. **Elastično ležište i aluminijumski ram:** Zaptiva se EPDM trakom ili neutralnim silikonom, dajući krutost i mogućnost mehaničkog pričvršćivanja.

## Električna karakterizacija modula (I-V kriva)

Nakon sklapanja, panel se karakteriše merenjem strujno-naponske (I-V) krive pod standardnim testnim uslovima (STC: zračenje $1000\text{ W/m}^2$, temperatura ćelije $25\,^\circ\text{C}$, spektar AM 1,5):

- **Napon otvorenog kola ($V_{oc}$):** Napon kada su priključci modula slobodni ($I = 0$). Za silicijumsku ćeliju iznosi oko $0{,}58\text{--}0{,}64\text{ V}$.
- **Struja kratkog spoja ($I_{sc}$):** Struja kada su priključci kratkospojeni ($V = 0$). Zavisi isključivo od površine ćelije i insolacije (tipično $30\text{--}38\text{ mA/cm}^2$).
- **Tačka maksimalne snage (MPP — Maximum Power Point):** Radna tačka ($V_{mp}, I_{mp}$) na kojoj je proizvod struje i napona najveći: $P_{mp} = V_{mp} \cdot I_{mp}$.
- **Faktor ispune (Fill Factor — FF):** Mera kvaliteta p-n spoja i malih unutrašnjih otpornosti:

  $$FF = \frac{V_{mp} \cdot I_{mp}}{V_{oc} \cdot I_{sc}}$$

Za kvalitetne monokristalne module $FF$ iznosi između $0{,}75$ i $0{,}82$. Nizak faktor ispune u DIY modulu ukazuje na visoku serijsku otpornost (loši lemovi) ili nisku šant otpornost (mikropukotine i oštećene ivice ćelija).

## Korak po korak: Izrada i testiranje malog edukativnog modula

Ovaj postupak vodi izradu bezbednog niskonaponskog edukativnog panela (12 ćelija u seriji, nominalni napon oko 6V, $V_{oc} \approx 7{,}2\text{ V}$):

1. **Izbor i priprema ćelija:** Nabavite 12 testiranih monokristalnih ćelija istih dimenzija i strujnog ranga. Pregledajte svaku pločicu pod kosim svetlom: odbacite one sa okrnjenim uglovima ili mikro-pukotinama.
2. **Krojenje veznih traka:** Isecite vezne trake na dužinu koja odgovara dvostrukoj dužini ćelije plus 5 mm za prelazni luk.
3. **Tabbing prednje strane:** Nanesite fluks-olovkom trag duž sabirnica na prednjoj (plavoj/crnoj) strani ćelije. Postavite traku i pažljivo je zalemite lemilicom od 330 °C ravnomernim povlačenjem bez pritiska.
4. **Stringing niza ćelija:** Položite ćelije u nizu na drveni šablon sa razmakom od 2–3 mm između pločica. Zalemite slobodne krajeve traka sa prednje strane prve ćelije na sabirnice sa zadnje strane druge ćelije. Formirajte nizove od po 6 ćelija.
5. **Električni test stringa pre enkapsulacije:** Iznesite svaki niz na sunce ili pod jak reflektor i izmerite napon otvorenog kola multimetrom ($V_{oc} \approx 3{,}6\text{ V}$ za 6 ćelija). Proverite stabilnost spojeva blagim dodirom drvenim štapićem.
6. **Povezivanje sabirnica (Bus wire):** Širim bakarnim trakama (širine 5 mm) povežite dva niza u seriju, formirajući kolo od 12 ćelija. Zalemite izlazne kablove na krajeve niza.
7. **Priprema podloge i enkapsulanta:** Očistite kaljeno staklo izopropil-alkoholom. Ako ne posedujete vakuumski laminator za EVA foliju, upotrebite dvokomponentni optički silikon (npr. Sylgard 184 ili namenski solarni gel za zalivanje).
8. **Zalivanje i uklanjanje mehurića:** Pažljivo prelijte silikon preko ćelija, pazeći da se ispod silicijuma ne zadrže vazdušni džepovi. Ostavite da se polimerizuje na sobnoj temperaturi 24 sata.
9. **Montaža priključne kutije i premostne diode:** Na zadnju stranu postavite razvodnu kutiju sa UV-otpornim zaptivkama. Zalemite Šotki diodu paralelno sa izlaznim kontaktima i postavite rasteretne uvodnice za kablove.
10. **Završna I-V karakterizacija:** Povežite modul na promenljivi otpornik (reostat) i multimetar na sunčanom danu. Snimite struju i napon pri različitim otpornostima i nacrtajte I-V krivu kako biste utvrdili stvarnu tačku maksimalne snage ($P_{mp}$).

## Dijagnostika kvarova i otklanjanje problema

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **Napon je normalan ($V_{oc}$), ali struja pod opterećenjem naglo pada na nulu** | Hladan lem ili prekinuta vezna traka unutar laminata; pod opterećenjem spoj gubi kontakt. | Proverite spojeve termovizijskom kamerom pod opterećenjem; loš lem svetli kao tačka pregrevanja. |
| **Tamne mrlje i topljenje plastike na jednoj ćeliji (hot-spot)** | Ćelija je napukla ili zasenčena; radi u inverznoj polarizaciji i disipira energiju celog niza. | Ugradite premostne Šotki diode u priključnu kutiju; uklonite senku ili zamenite oštećenu granu. |
| **Enkapsulant je požuteo ili se zamutio posle 6 meseci** | Upotrebljena priručna epoksidna smola bez UV stabilizatora ili građevinski silikon. | Neupotrebljiv panel; rastavljanje nije moguće. Za sledeću izradu koristite isključivo solarni EVA ili optički silikon. |
| **Bela korozija („puževi tragovi“ / snail trails) duž srebrnih linija** | Prodor vlage i mikropukotine reaguju sa srebrom sabirnica stvarajući nanočestice srebro-karbonata. | Poboljšajte hermetičnost zadnje folije i EPDM zaptivki oko stakla; modul držite u suvom okruženju. |
| **Struja celog panela je znatno manja od specifikacije ćelija** | Jedna ćelija u seriji je lošijeg kvaliteta ili je lemljenjem uneta velika serijska otpornost. | Razdvojite nizove i pojedinačno izmerite struju kratkog spoja svake ćelije pre trajne enkapsulacije. |

## Istorijski kontekst: Bell Laboratories i 1954. godina

Fotonaponski efekat prvi je uočio francuski fizičar Aleksandar-Edmon Bekerel (Alexandre-Edmond Becquerel) **1839. godine** u tečnom elektrolitu, dok su krajem 19. veka Čarls Fric (Charles Fritts) i drugi eksperimentisali sa selenijumskim ćelijama čija je efikasnost bila manja od 1%.

Pravi temelj savremene fotonaponske revolucije postavljen je **1954. godine u laboratorijama Bell Labs u Nju Džersiju (SAD)**. Fizičar **Gerald Pearson**, hemičar **Calvin Fuller** i inženjer **Daryl Chapin** uspeli su da stvore prvi praktični p-n spoj na bazi monokristalnog silicijuma dopiranog borom i fosforom.

Njihova silicijumska ćelija, javno demonstrirana **25. aprila 1954. godine**, postigla je tada rekordnu energetsku efikasnost od oko **6%** (kasnije podignutu na 11%). Po prvi put u istoriji, solarna ćelija je mogla da proizvede dovoljno struje za napajanje praktičnih uređaja — radio-predajnika i telefonskih linija.

Iako su te prve ćelije bile ručno sečene i preskupe za opštu primenu, one su definisale tehnološku liniju kristalno-silicijumskih fotonaponskih modula koja danas obezbeđuje više od 95% svetske solarne električne energije.

## Izvori

- [U.S. Department of Energy — Solar Photovoltaic Manufacturing Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics)
- [U.S. Department of Energy — Solar Photovoltaic Cell Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics)
- [IEC 61215-1:2021 — Terrestrial PV Module Design Qualification and Type Approval](https://webstore.iec.ch/en/publication/61345)
- [IEC 61730-1:2023 — Photovoltaic Module Safety Qualification](https://webstore.iec.ch/en/publication/59803)
- [NREL — Aging Gracefully: Extending the Lifetime of Solar Modules](https://www.nlr.gov/news/detail/features/2022/aging-gracefully-how-nrel-is-extending-the-lifetime-of-solar-modules)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [APS — April 25, 1954: Bell Labs Demonstrates the First Practical Silicon Solar Cell](https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell)
- [IEA PVPS — Review of Failures of Photovoltaic Modules (2014)](https://iea-pvps.org/wp-content/uploads/2020/01/IEA-PVPS_T13-01_2014_Review_of_Failures_of_Photovoltaic_Modules_Final.pdf)
