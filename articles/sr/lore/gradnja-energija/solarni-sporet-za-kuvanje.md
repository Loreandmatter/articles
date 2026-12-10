---
title: "Solarni šporeti: vrste, postavljanje i praktična upotreba"
slug: "solarni-sporet-za-kuvanje"
conceptId: "solarni-sporet-za-kuvanje"
description: "Solarni šporeti pretvaraju direktnu sunčevu svetlost u toplotu za kuvanje, ali kutijasti, panelni i parabolični modeli rade različito. Birajte prema raspodeli toplote i potrebnom nadzoru, postavite ih za stabilno sunce, kuvajte prema izmerenim uslovima umesto tajmeru i proverite bezbedne završne temperature hrane kada je to važno."
excerpt: "Solarni šporet je toplotni sistem, a ne štoperica na suncu. Ključ je uskladiti kutijastu, panelnu ili paraboličnu geometriju sa jelom, pa pratiti sunce, usmerenje, zagrevanje posude i gotovost hrane dok se uslovi menjaju."
legacyCategory: "dom-svakodnevica"
era: "lore"
topic: "gradnja-energija"
subcategory: ""
year: 1767
yearDisplay: "1767. · dokumentovani švajcarski kontekst solarnog kuvanja"
region: "Europe"
country: "Switzerland"
originDisplay: "Švajcarska · dokumentovani kontekst solarnog kuvanja"
originBasis: "documented-context"
originCountries: ["Switzerland"]
originCanonical: true
tags: ["dom", "svakodnevica", "tradicionalne metode", "solarno kuvanje", "energija", "bezbednost", "održivost"]
coverImage: "/images/sr/lore/gradnja-energija/solarni-sporet-za-kuvanje/cover.webp"
coverImageAlt: "Solarni šporet za kuvanje"
gallery: []
video:
  youtubeId: "A18Dab6B1uY"
  title: "Solarni šporet — video prikaz"
  description: "Snimak ilustruje kuvanje pomoću sunčeve energije, ali ne potvrđuje temperaturu u središtu hrane, vreme termičke obrade niti mikrobiološku bezbednost. Učinak zavisi od osunčanosti i opreme; za kvarljivu hranu potrebni su merenje temperature i odgovarajuće bezbednosne smernice."
  url: "https://www.youtube.com/watch?v=A18Dab6B1uY"
related: ["sunceva-pec", "solarni-kolektor-rast"]
howToHeading: "Protokol: Skuvajte obrok na solarnom šporetu korak po korak"
sources:
  - title: "U.S. Department of Energy / EERE — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "University of Central Florida, Florida Solar Energy Center — Solar Cookers"
    url: "https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/"
  - title: "Solar Cookers International — Solar Cookers: How to Make, Use and Enjoy"
    url: "https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf"
  - title: "Evaluation of performance of household solar cookers — peer-reviewed comparative study"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/"
  - title: "USDA FSIS — Safe Minimum Internal Temperature Chart"
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart"
  - title: "CDC — Drinking Water Advisories: Boiling Water"
    url: "https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"
  - title: "FDA — Food Code (time-temperature safety and preformed toxins)"
    url: "https://www.fda.gov/media/110822/download"
language: "sr"
dateCreated: "2026-06-23T23:21:51.800Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja: termičke opekotine, oštećenje vida i mikrobiologija hrane:**
1. **Opasnost za vid kod paraboličnog šporeta:** Koncentrisana sunčeva svetlost i jaki odsjaji mogu ozbiljno oštetiti oči. Nikada ne gledati u žižnu tačku, Sunce ili snažne refleksije. Oznaka UV400 odnosi se na zaštitu od UV zračenja, ali sama po sebi ne potvrđuje zaštitu od koncentrisane vidljive svetlosti i drugih delova spektra. Tokom podešavanja i pri udaljavanju prekriti reflektor ili ga okrenuti od Sunca i udaljiti posmatrače.
2. **Opasnost od trenutnog paljenja (požarni rizik):** Žižna tačka paraboličnog reflektora dostiže temperature preko 300–400 °C. Suvo lišće, papir, tkanina ili drvo koji uđu u fokus pale se u roku od nekoliko sekundi. Nikada ne ostavljajte parabolični šporet bez nadzora dok je okrenut ka suncu. Prilikom napuštanja radnog mesta, šporet obavezno okrenite od sunca ili prekrijte reflektor neprozirnom tkaninom.
3. **Bezbednost hrane pri sporom zagrevanju:** Kvarljivu hranu ne držati duže vreme u približnoj opasnoj temperaturnoj zoni 4–60 °C. Rizici se razlikuju: prethodno nastali enterotoksini *Staphylococcus aureus* mogu odoleti zagrevanju, dok spore *Clostridium perfringens* mogu preživeti kuvanje. Naknadno ključanje ne čini nepravilno čuvanu hranu automatski bezbednom. Unutrašnju temperaturu meriti termometrom (USDA FSIS: živina 74 °C, mleveno meso 71 °C, celi komadi mesa 63 °C uz 3 minuta odmora). Ako Sunce oslabi, dovršiti kuvanje drugim izvorom toplote samo ako prethodno vreme i temperatura držanja nisu ugrozili bezbednost.
</aside>

Solarni šporet nije uređaj koji radi po principu štoperice („ostavite dva sata na suncu”). On predstavlja otvoren ili poluzatvoren **termodinamički sistem** u kome se vodi stalna borba između dotoka apsorbovane sunčeve energije i toplotnih gubitaka ka okolini.

Toplotni bilans procesa opisuje se osnovnom jednačinom:

$$\dot{Q}_{\text{korisno}} = \dot{Q}_{\text{apsorbovano}} - \dot{Q}_{\text{gubici}} = (I \cdot A_{\text{otvor}} \cdot \eta_0) - [U_L \cdot A_{\text{kolektor}} \cdot (T_{\text{posuda}} - T_{\text{amb}})]$$

gde je:
- $I$ — intenzitet direktnog sunčevog zračenja ($\text{W/m}^2$),
- $A_{\text{otvor}}$ — efektivna površina otvora koja presreće svetlost ($\text{m}^2$),
- $\eta_0$ — optički stepen iskorišćenja (propustljivost stakla pomnožena sa apsorptivnošću posude i refleksijom ogledala),
- $U_L$ — koeficijent ukupnih toplotnih gubitaka komore (provođenje, zračenje i konvekcija vetrom, $\text{W/(m}^2\cdot\text{K)}$),
- $T_{\text{posuda}} - T_{\text{amb}}$ — razlika temperature posude i spoljašnjeg vazduha.

Kuvanje počinje tek kada $\dot{Q}_{\text{korisno}} > 0$ dovede sadržaj posude iznad kritičnih kulinarskih i mikrobioloških pragova.

## Tri osnovne geometrije: Kutijasti, Panelni i Parabolični

Iako svi koriste sunčevu svetlost, tri glavne konstrukcije solarnih šporeta drastično se razlikuju po faktoru koncentracije zračenja ($C$), radnim temperaturama i potrebi za intervencijom korisnika.

Faktor optičke koncentracije definiše se kao odnos površine otvora i površine apsorbera:

$$C = \frac{A_{\text{otvor}}}{A_{\text{apsorber}}}$$

```
    KUTIJASTI ŠPORET                 PANELNI ŠPORET               PARABOLIČNI ŠPORET
   (Box Cooker, C ≈ 1–2)         (Panel Cooker, C ≈ 1–3)       (Parabolic, C ≈ 20–100+)
      \   Staklo   /                  \  Ravni  /                       \            /
       \__________/                    \ reflektori /                    \          /
       |  Posuda  |                     \ Posuda /                        \   *    /  Žiža (Fokus)
       +----------+                      \______/                          \______/  T > 250 °C
   Izolovana rerna (120–165 °C)      Lonac u kesi (90–120 °C)       Prženje i ključanje
```

| Parametar | Kutijasti šporet (Box) | Panelni šporet (Panel) | Parabolični šporet (Parabolic) |
| --- | --- | --- | --- |
| **Faktor koncentracije ($C$)** | 1 do 2 | 1 do 3 | 20 do preko 100 |
| **Radne temperature** | 110 °C do 165 °C | 85 °C do 125 °C | 180 °C do 350 °C |
| **Glavni prenos toplote** | Efekat staklene bašte + izolacija | Reflektovano zračenje + toplotna kesa | Direktni koncentrisani svetlosni fluks |
| **Brzina kuvanja** | Umerena (sporo pečenje, dinstanje) | Polagana (dugo krčkanje, pasterizacija) | Veoma brza (nalik plinskom gorioniku) |
| **Učestalost praćenja sunca** | Na svakih 60–90 minuta | Na svakih 30–60 minuta | Na svakih 10–15 minuta (kritično) |
| **Otpornost na vetar** | Visoka (debela izolacija i zaptivke) | Niska (vetar hladi posudu kroz kesu) | Srednja (vetar hladi posudu u žiži) |
| **Kulinarske mogućnosti** | Pečenje hleba, mesa, pirinča, variva | Pasterizacija vode, sočivo, pirinač | Prženje, pečenje na ulju, brzo vrenje |

### 1. Kutijasti šporet (Solarna rerna)
Zasniva se na toplotnom zarobljavanju unutar izolovane kutije sa dvostrukim ili jednostrukim staklenim poklopcem. Sunčevi zraci kratkih talasnih dužina ($\lambda = 0{,}3\text{--}2{,}5\ \mu\text{m}$) prolaze kroz staklo i padaju na crnu metalnu posudu i dno rerne. Zagrejane površine reemituju toplotu u dugotalasnom infracrvenom spektru ($\lambda = 8\text{--}15\ \mu\text{m}$). Za ove talasne dužine staklo je nepropusno (apsorbuje i reflektuje nazad $> 95\%$ energije), stvarajući stabilan efekat staklene bašte. Izolacija od kamene vune, plute ili višeslojnog kartona smanjuje konduktivne gubitke na minimum.

### 2. Panelni šporet
Kombinuje ravne reflektujuće panele (karton obložen aluminijumskom folijom ili polirani lim) koji usmeravaju dodatne sunčeve zrake ka posudi u središtu. Da bi se sprečili ogromni konvektivni gubici od vetra, crna posuda se stavlja u providnu toplotnu ovojnicu — kesu za pečenje od poliestera (PET) otpornu na 200 °C ili ispod staklenog zvona. Panelni šporeti su lagani, jeftini i sklopivi, idealni za pasterizaciju vode i lagana kuvana jela.

### 3. Parabolični šporet
Koristi preciznu zakrivljenu geometriju parabole koja sve paralelne sunčeve zrake sabira u jednu žižnu tačku gde stoji nosač za posudu. Koncentracija energije je izuzetno visoka: voda provri za 10–15 minuta, a ulje dostiže temperaturu prženja ($> 180\,^\circ\text{C}$). Međutim, parabola zahteva neprekidan nadzor: kako se sunce prividno kreće nebom, žižna tačka se pomera za 1 stepen svaka 4 minuta. Ako se šporet ne koriguje, fokus prelazi sa dna posude na dršku ili okolinu, stvarajući rizik od požara i opekotina.

Ako vas zanima prvenstveno **kutijasta solarna peć** sa izolovanom komorom za pečenje, pogledajte [poseban vodič za sunčevu peć](/sr/lore/gradnja-energija/sunceva-pec/). Ovaj članak poredi kutijaste, panelne i parabolične solarne šporete, njihove razlike u prikupljanju toplote i bezbednosti.

## Merenje snage solarnog kuvanja (Standard ASAE S580.1)

Da bi se solarni šporeti mogli objektivno porediti, međunarodni inženjerski standardi (ASAE S580.1 i ISO 19867-1) propisuju merenje standardne toplotne snage kuvanja ($P_s$) pomoću zagrevanja poznate mase vode:

$$P = \frac{M_{\text{voda}} \cdot C_p \cdot (T_2 - T_1)}{\Delta t}$$

gde je:
- $M_{\text{voda}}$ — masa testne vode ($\text{kg}$),
- $C_p$ — specifični toplotni kapacitet vode ($4186\text{ J/(kg}\cdot\text{K)}$),
- $T_2 - T_1$ — porast temperature vode u vremenskom intervalu $\Delta t$ ($\text{s}$).

Da bi se eliminisale varijacije u jačini sunca na terenu, izmerena snaga se normalizuje na referentno direktno sunčevo zračenje od $I_{\text{ref}} = 700\text{ W/m}^2$:

$$P_s = P \cdot \left(\frac{700\text{ W/m}^2}{I_{\text{mereno}}}\right)$$

Kvalitetan kutijasti šporet razvija standardnu snagu od 150 do 250 W, dok velika parabola prečnika 1,4 m dostiže snagu od 600 do preko 1000 W.

## Fizika posuđa i toplotna masa

Izbor posude direktno odlučuje o uspehu kuvanja:
- **Boja i refleksija:** Posuda mora biti mat-crna spolja. Sjajni nerđajući čelik ili aluminijum reflektuju 70–85% sunčevog zračenja i ostaju mlaki. Koristite crno emajlirano posuđe (tučano posuđe ili graniteware emajl).
- **Zaptivanje pare (latentna toplota):** Prilikom isparavanja, svaki gram vode koji izađe u vidu pare odnosi čak $2260\text{ J}$ latentne toplote isparavanja. Poklopac posude mora biti težak i dobro nalegati kako bi para ostala unutar posude, kondenzovala se na poklopcu i vraćala toplotu nazad u jelo.
- **Toplotna masa posude:** Teška liveno-gvozdena posuda ima ogroman toplotni kapacitet. Dok je u konvencionalnoj kuhinji to prednost, u solarnom šporetu to znači da će prvih 45 minuta sunčeva energija odlaziti na zagrevanje gvožđa umesto hrane. Za brza jela birajte tanje posude od crnog emajliranog čelika.

## Protokol: Skuvajte obrok na solarnom šporetu korak po korak

Ovaj standardizovani postupak obezbeđuje mikrobiološku bezbednost i energetsku efikasnost:

1. **Procena insolacije:** Proverite vremenske prilike. Solarno kuvanje zahteva vedro nebo sa oštrim senkama. Ako je sunce mutno zbog cirusa ili smoga, intenzitet pada ispod $400\text{ W/m}^2$, što je nedovoljno za savladavanje toplotnih gubitaka.
2. **Izbor stabilnog mesta:** Postavite šporet na ravnu podlogu zaštićenu od udara vetra. Proverite putanju senki okolnih stabala i zgrada tokom naredna 3–4 sata.
3. **Optičko pretpodešavanje:** Usmerite šporet prema trenutnoj poziciji sunca. Kod kutijastog šporeta, senka bočne ivice mora biti minimalna. Kod parabole, namestite senku centralnog vijka ili kontrolnog indikatora tačno u centar.
4. **Priprema hrane i seckanje:** Hranu isecite na ujednačene manje komade (2–3 cm) kako bi toplota brže prodrla do jezgra. Smanjite količinu dodate vode na minimum: hrana u solarnoj rerni ne gubi tečnost jer nema ključanja sa otvorenim odvođenjem pare.
5. **Punjenje tamne posude:** Stavite hranu u crnu emajliranu posudu i čvrsto poklopite. Kod panelnog šporeta, navucite prozirnu poliestersku kesu za pečenje oko posude i zatvorite je kanapom ostavljajući mali vazdušni jastuk oko lonca.
6. **Unošenje u šporet bez zadržavanja:** Otvorite stakleni poklopac rerne, brzo unesite posudu na unutrašnju rešetku i odmah zatvorite. Svako držanje rerne otvorenom duže od 15 sekundi obara unutrašnju temperaturu za 20–30 °C.
7. **Korekcija usmerenja (Tracking):**
   - Kutijasti šporet: pomerite za oko 15° unapred ka zapadu na svakih sat vremena.
   - Panelni šporet: proverite položaj na svakih 45 minuta.
   - Parabolični šporet: korigujte elevaciju i azimut na svakih 10–15 minuta.
8. **Termička verifikacija:** Kada jelo vizuelno deluje kuvano, izmerite temperaturu u najdebljem delu hrane ubodnim digitalnim termometrom. Proverite da li je temperatura prešla propisani bezbednosni prag (npr. $> 74\,^\circ\text{C}$ za piletinu).
9. **Bezbedno vađenje jela:** Pre otvaranja, kod parabole obavezno zakrenite reflektor od sunca kako vam žižna tačka ne bi zahvatila ruke ili lice. Koristite termootporne kuhinjske rukavice jer su i posuda i stakleni delovi na temperaturama preko 120–150 °C.
10. **Bezbedno tretiranje vode za piće (opciono):** Univerzalno pravilo „65 °C tokom pet minuta” nije dovoljna potvrda za vodu nepoznatog porekla. Za mikrobiološki nebezbednu vodu CDC preporučuje da bistra voda jako ključa jedan minut (tri minuta na nadmorskoj visini iznad približno 2.000 m). Ako solarni šporet ne omogućava pouzdano provereno ključanje, ne proglašavati vodu bezbednom samo na osnovu procenjene temperature; koristiti validiran drugi postupak.

## Tri ogledna jela za testiranje karakteristika šporeta

1. **Pilav od integralnog pirinča (Kutijasti šporet):**
   - **Sastojci:** 200 g integralnog pirinča, 350 ml vode, 1 kašičica soli, malo ulja.
   - **Mehanizam:** Integralni pirinač zahteva dugotrajno održavanje temperature iznad 85 °C bez gubljenja tečnosti. U dobro izolovanoj kutiji, jelo je gotovo za 2,5 do 3 sata. Zrna ostaju meka i rastresita, bez zagorevanja na dnu posude.
2. **Varivo od crvenog sočiva i koreastog povrća (Panelni šporet):**
   - **Sastojci:** 150 g sočiva, 1 šargarepa, 1 manji luk, 400 ml povrtnog bujona.
   - **Mehanizam:** Sočivo se kuva u panelnom šporetu unutar PET toplotne kese. Temperatura dostiže 90–95 °C. Vreme kuvanja je oko 2 sata na punom suncu. Pokazuje kako mala masa i toplotna kesa omogućavaju kuvanje čak i pri skromnoj toplotnoj snazi panela.
3. **Prženo povrće i pečurke (Parabolični šporet):**
   - **Sastojci:** 300 g šampinjona i tikvica, 2 kašike suncokretovog ulja, začini.
   - **Mehanizam:** Tiganj u žiži parabole može se veoma zagrejati, ali trajanje zavisi od konstrukcije, sunca i vetra. Pržiti isključivo uz neprekidan nadzor. Ne gledati u žižu ili jake odsjaje; sama oznaka UV400 nije dokaz dovoljne zaštite.

## Dijagnostika problema i rešavanje kvarova

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **Hrana ostaje mlaka ($< 50\,^\circ\text{C}$) posle 2 sata** | Vetar hladi posudu, oblačno nebo ili posuda ima sjajnu površinu koja odbija svetlost. | Koristite isključivo mat-crno emajlirano posuđe; zaštitite šporet paravanom od vetra; dodajte prozirnu toplotnu ovojnicu. |
| **Temperatura naglo opada nakon prvih sat vremena** | Šporet nije reorijentisan prema suncu; ugao upada zraka je postao preoštar pa je refleksija porasla. | Pratite prividno kretanje sunca; podesite nagib i azimut šporeta u pravilnim intervalima. |
| **Staklo na kutijastom šporetu se zamaglilo iznutra** | Poklopac posude ne zaptiva dobro; vodena para izlazi, kondenzuje na hladnijem staklu i blokira sunčevo zračenje. | Upotrebite posudu sa težim i ravnijim poklopcem; osušite unutrašnjost stakla; proverite dihtung na rerni. |
| **Parabola prži hranu na jednom mestu, dok je ostatak hladan** | Posuda nije tačno u žižnoj ravni ili je žižna tačka premala i koncentrisana na tankom limu posude. | Blago defokusirajte parabolu pomeranjem posude za 1–2 cm duž ose kako bi se žižna tačka proširila; koristite posudu debljeg dna. |
| **Hleb ili testo u kutiji ostaju gnjecavi u sredini** | Prevelika toplotna masa testa za raspoloživu snagu kutije; temperatura nije prešla 100 °C u jezgru. | Pecite manje vekne (do 400–500 g); zagrejte praznu solarnu rernu na 130 °C pre ubacivanja testa. |

## Istorijski kontekst: Od de Sosirove tople kutije do savremenog doba

Proučavanje toplotnog dejstva sunčevih zraka ima dugu istoriju, ali prvi dokumentovani preteča solarnog šporeta nastao je **1767. godine u Švajcarskoj**.

Švajcarski prirodnjak i fizičar **Horas-Benedikt de Sosir (Horace-Bénédict de Saussure)** konstruisao je prvu „toplu kutiju” (*hot box*) — minijaturni solarni kolektor napravljen od tri umetnute drvene kutije izolovane presovanom plutom, prekrivene sa tri sloja stakla. De Sosir je u svojoj kutiji uspeo da postigne temperaturu od **110 °C**, demonstrirajući da sunčevo zračenje može proizvesti toplotu dovoljnu za ključanje vode i pripremu hrane bez upotrebe drveta ili uglja.

Jedan vek kasnije, **1869–1875. godine u Francuskoj i Alžiru**, pronalazač **Ogisten Mušo (Augustin Mouchot)** konstruisao je prve velike parabolične solarne koncentratore. Mušo je uspešno demonstrirao kuvanje mesa, pečenje hleba i pogon malih parnih mašina pomoću paraboličnih ogledala, dobivši podršku cara Napoleona III.

U 20. veku, organizacije poput *Solar Cookers International* standardizovale su panelne i kutijaste šporete kao ključnu tehnologiju za regione pogođene deforestacijom i nestašicom ogrevnog drveta, čime je istorijski eksperiment iz 1767. godine postao vitalno globalno sredstvo održivog života.

## Izvori

- [U.S. Department of Energy / EERE — *The History of Solar*](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [University of Central Florida, Florida Solar Energy Center — *Solar Cookers*](https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/)
- [Solar Cookers International — *Solar Cookers: How to Make, Use and Enjoy*](https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf)
- [*Evaluation of performance of household solar cookers* — peer-reviewed comparative study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/)
- [USDA FSIS — Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart)
- [CDC — Drinking Water Advisories: Boiling Water](https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html)
- [FDA — Food Code (time-temperature control and preformed toxins)](https://www.fda.gov/media/110822/download)
