---
title: "Solarna kutijasta peć: fizika toplotnog omotača, materijali i izrada"
slug: "sunceva-pec"
conceptId: "sunceva-pec"
description: "Kako projektovati, izraditi i testirati efikasnu solarnu kutijastu peć (hot box). Termodinamika toplotnog zarobljavanja, proračun stagnacione temperature, izbor bezbedne izolacije bez toksičnih isparenja i ASAE S580.1 test."
excerpt: "Solarna kutijasta rerna stvara stabilnu toplotnu zamku zahvaljujući stakleničkom efektu i izolaciji. Otkrijte zašto je stiropor opasan za hranu, kako dvostruko staklo smanjuje gubitke i kako izmeriti stvarnu snagu peći."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1767
yearDisplay: "1767 · dokumentovani švajcarski kontekst solarne toplotne kutije"
region: "Europe"
country: "Switzerland"
originDisplay: "Švajcarska · dokumentovani de Sosirovi eksperimenti sa solarnom toplotnom kutijom; nije tvrdnja o jedinstvenom poreklu svih solarnih kuvala"
originBasis: "documented-context"
originCountries: ["Switzerland"]
originCanonical: true
tags: ["gradnja", "energija", "tradicionalne metode", "solarno kuvanje", "solarna peć", "istorija", "bezbednost hrane"]
coverImage: "/images/sr/lore/gradnja-energija/sunceva-pec/cover.webp"
coverImageAlt: "Izolovana solarna kutijasta peć sa zastakljenim poklopcem i podesivim reflektorom na direktnom suncu"
gallery: []
related: ["solarni-sporet-za-kuvanje"]
howToHeading: "Protokol: izrada, provera materijala i ogled sa zagrevanjem vode"
video:
  youtubeId: "hOOs0TB6F3Y"
  title: "Solarna peć — video prikaz"
  description: "Povezani video o solarnoj kutijastoj peći; originalni uređaj, kuvanje, temperature i rezultati nisu nezavisno provereni. Staklo, posuđe i para mogu izazvati opekotine, a vetar i promenljiva osunčanost utiču na zagrevanje. Bezbedna priprema hrane zahteva termometar i proverenu unutrašnju temperaturu za konkretnu namirnicu; sam snimak ne dokazuje bezbednost hrane."
  url: "https://www.youtube.com/watch?v=hOOs0TB6F3Y"
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "U.S. Department of Energy / EERE — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "Solar Cookers International — Solar Cookers: How to Make, Use and Enjoy"
    url: "https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf"
  - title: "University of Central Florida, Florida Solar Energy Center — Solar Cookers"
    url: "https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/"
  - title: "Solar Energy — Evaluation of Performance of Household Solar Cookers"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/"
  - title: "USDA FSIS — Safe Minimum Internal Temperature Chart"
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart"
  - title: "ASAE S580.1 — Testing and Reporting Solar Cooker Performance"
    url: "https://www.solarcookers.org/files/7814/2422/1265/ASAE-standard-s-5801-aug13.pdf"
  - title: "Solar Cookers International — Approved construction materials and insulation"
    url: "https://www.solarcookers.org/files/7914/5687/8521/How_to_make_use_understand_English_Update.pdf"
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja: toksična isparenja sintetičkih materijala, opekotine i termički šok stakla:**
1. **Izolacija i lepkovi na visokim temperaturama:** Izbegavajte EPS/XPS polistiren, neproverene poliuretanske pene i obične građevinske lepkove uz vrele unutrašnje površine. Neki materijali omekšavaju ili ispuštaju nepoželjna isparenja pri zagrevanju; sastav i količina zavise od proizvoda i temperature. Birati materijale predviđene za radnu temperaturu i odvojiti izolaciju od hrane.
2. **Premazi i bezbednost hrane:** Unutrašnjost vrele komore ne farbati običnim sprejevima ili neproverenim građevinskim premazima. Prednost dati odgovarajućoj neobojenoj metalnoj oblozi i tamnom posuđu otpornom na toplotu. Oznaka „boja za roštilj” ili zagrevanje prazne peći na 200 °C ne potvrđuju bezbednost premaza u blizini hrane niti garantuju uklanjanje ostataka hemikalija; poštovati odobrenu namenu proizvođača.
3. **Pucanje običnog stakla usled termičkog šoka:** Nikada ne prskajte hladnu vodu na vruće staklo tokom rada i ne koristite tanko prozorsko staklo podložno unutrašnjim naponima. Koristite kaljeno nisko-gvozdeno solarno staklo debljine 3,2 do 4,0 mm. Termičke rukavice su obavezne: posuda, rešetka i unutrašnje staklo dostižu temperature znatno iznad 140 °C.
</aside>

Ovaj članak je posvećen izolovanoj kutijastoj solarnoj peći. Za poređenje panelnih i paraboličnih rešenja i izbor posuđa pogledajte [Solarni šporet za kuvanje](/sr/lore/gradnja-energija/solarni-sporet-za-kuvanje/).

Solarna kutijasta peć (*solar box oven*, ili istorijski *hot box*) predstavlja vrhunski primer pasivne toplotne zamke. Za razliku od paraboličnih koncentratora koji zahtevaju stalno praćenje sunca i stvaraju rizik od opekotina očiju, kutijasta peć funkcioniše kao stabilna rerna. Ona akumulira energiju difuznog i direktnog zračenja, polagano podiže temperaturu i omogućava bezbedno pečenje hleba, dinstanje mesa i kuvanje mahunarki bez opasnosti od zagorevanja.

Kutijasta solarna peć u povoljnim uslovima može dostići 120–160 °C, ali taj raspon nije garantovan niti predstavlja univerzalan uslov bezbednog kuvanja. Bezbednost zavisi od unutrašnje temperature konkretne namirnice, vremena provedenog u rizičnoj temperaturnoj zoni i stvarno izmerene snage peći.

## Fizika toplotnog zarobljavanja: Stagnaciona temperatura

Kada je peć zatvorena i prazna pod punim sunčevim zračenjem, u njoj se uspostavlja toplotna ravnoteža. Temperatura komore raste sve dok se ulazna apsorbovana solarna snaga u potpunosti ne izjednači sa toplotnim gubicima kroz omotač ka okolini.

Ta maksimalna ravnotežna temperatura naziva se **stagnaciona temperatura ($T_{\text{stag}}$)**:

$$T_{\text{stag}} = T_{\text{amb}} + \frac{I \cdot C_{\text{opt}} \cdot \eta_0}{U_L}$$

gde je:
- $I$ — direktno sunčevo zračenje na otvoru peći ($\text{W/m}^2$, tipično $750\text{--}900\text{ W/m}^2$),
- $C_{\text{opt}}$ — optički faktor pojačanja (odnos efektivne površine otvora sa reflektorom i površine dna: $C_{\text{opt}} = \frac{A_{\text{otvor}} + A_{\text{refl}} \cdot \rho \cdot \cos\theta}{A_{\text{apsorber}}} \approx 1{,}5\text{--}2{,}2$),
- $\eta_0$ — optička efikasnost sklopa ($\eta_0 = \tau_{\text{staklo}} \cdot \alpha_{\text{apsorber}} \approx 0{,}80 \cdot 0{,}92 \approx 0{,}74$),
- $U_L$ — koeficijent ukupnih toplotnih gubitaka peći ($\text{W/(m}^2\cdot\text{K)}$),
- $T_{\text{amb}}$ — temperatura spoljašnjeg vazduha ($^\circ\text{C}$).

Iz jednačine je očigledno: da bi se postigla visoka temperatura kuvanja ($T_{\text{stag}} > 140\,^\circ\text{C}$), inženjerski cilj nije samo dodavanje reflektora ($C_{\text{opt}}$), već **radikalno smanjenje koeficijenta gubitaka ($U_L$)**.

```
              TERMIČKI TOKOVI U SOLARNOJ KUTIJASTOJ PEĆI

                Sunčevo zračenje (Kratkotalasno, λ = 0,3–2,5 µm)
                     \                 |                 /
                      \   Reflektor    |                /
                       \ (ρ ≈ 0,85)    |               /
                        \              |              /
     +-------------------v-------------v-------------v-------------------+
     | Gornje dvostruko staklo (Zarobljava IR, λ = 8–15 µm)              |
     | [Vazdušni zazor 12–15 mm: Sprečava konvekciju i spušta U-vrednost]|
     +-------------------------------------------------------------------+
     |                                                                   |
     |   Vazdušna komora rerne                                           |
     |   +-----------------------------------------------------------+   |
     |   | Crna posuda (Graniteware, α ≥ 0,92)                       |   |
     |   | Hrana apsorbuje toplotu: Q = M·Cp·ΔT                      |   |
     |   +-----------------------------------------------------------+   |
     |   ================ CRNO METALNO DNO ========================= |
     +-------------------------------------------------------------------+
     | DEBELA TERMOIZOLACIJA: Kamena vuna / Presovana pluta (50–75 mm)   |
     | Koeficijent k ≤ 0,04 W/(m·K) -> Sprečava gubitke kroz dno i bokove|
     +-------------------------------------------------------------------+
```

### Koeficijent gubitaka ($U_L$): Gornji gubici protiv bočnih
Ukupni gubici peći sastoje se od tri komponente:

$$U_L = \frac{U_{\mathrm{top}}A_{\mathrm{top}} + U_{\mathrm{bottom}}A_{\mathrm{bottom}} + U_{\mathrm{edges}}A_{\mathrm{edges}}}{A_{\mathrm{ref}}}$$

Pojedinačni koeficijenti gubitaka moraju se ponderisati površinama i svesti na zajedničku referentnu površinu (ovde $A_{\mathrm{ref}}$, površina apsorbera). Formula predstavlja pojednostavljenu stacionarnu procenu, a ne izmerene gubitke konkretne peći.

1. **Gubici kroz stakleni poklopac:** Zračenje i konvekcija mogu biti značajni, ali njihov udeo zavisi od površina, stakla, izolacije, zaptivanja i vetra; 60–70% nije univerzalno.
   - **Jednostruko staklo:** ima visok koeficijent prolaza toplote ($U \approx 5{,}5\text{ W/(m}^2\cdot\text{K)}$). Po vetru ili hladnijem danu, peć sa jednostrukim staklom jedva prelazi 100 °C.
   - **Dvostruko staklo sa odgovarajućim međuprostorom:** Može smanjiti gubitke kroz poklopac. Stvarni učinak i temperatura zavise od vrste stakla, razmaka, zaptivki, osunčanosti i vetra; 140–160 °C nije zagarantovano.
2. **Gubici kroz dno i bokove ($U_{\text{dno}} + U_{\text{bokovi}}$):** Kontrolišu se debljinom i kvalitetom izolacije:

   $$U = \frac{k}{d_{\text{izolacije}}}$$

   Za izolaciju debljine 60 mm sa $k \approx 0{,}038\text{ W/(m}\cdot\text{K)}$ idealizovani proračun samo tog sloja daje $U_{\mathrm{sloj}} \approx 0{,}63\text{ W/(m}^2\cdot\text{K)}$. To **nije** izmereni koeficijent gubitaka cele peći: bitni su i toplotni mostovi, spojevi, zračenje, površinski otpori i curenje vazduha.

## Optika zastakljenja i efekat staklene bašte

Zastakljenje vrši ulogu optičkog ventila:
- **Kratkotalasno sunčevo zračenje ($\lambda = 0{,}3\text{--}2{,}5\ \mu\text{m}$):** Kaljeno solarno staklo sa niskim sadržajem gvožđa propušta preko 88% ovog zračenja u komoru.
- **Pretvaranje u toplotu:** Svetlost udara u crno metalno dno i crno emajlirano posuđe koji imaju apsorptivnost $\alpha \ge 0{,}92$.
- **Dugotalasno infracrveno zračenje ($\lambda \approx 8\text{--}15\ \mu\text{m}$):** Obično silikatno staklo slabo propušta ovo toplotno zračenje direktno. Značajan deo apsorbuje, a zatim emituje toplotu **i ka unutra i ka spolja**; ne vraća automatski 95% u komoru. Zastakljenje smanjuje i razmenu vazduha, ali ne uklanja gubitke toplote.
- **Plastični poklopci:** Obična PE folija nije automatska zamena za staklo predviđeno za visoku temperaturu. IR propustljivost i postojanost zavise od vrste i debljine; tvrdnja o fiksnom gubitku od 70% nije potkrepljena.

## Građevinski materijali: Bezbednost hrane i termička postojanost

Izbor materijala za izradu kutijaste peći podleže strogim sanitarnim i toplotnim zahtevima:

1. **Spoljašnje kućište:** Šperploča debljine 10–12 mm, OSB ploče ili spoljašnja kutija od pocinkovanog lima. Pruža krutost i štiti izolaciju od vlage.
2. **Unutrašnja komora:** Pocinkovani lim, aluminijumski lim debljine 0,8 mm ili čisti aluminijumski profili. Metal brzo raspoređuje toplotu po dnu komore.
3. **Toplotna izolacija:**
   - **Preporučeno:** Kamena mineralna vuna bez formaldehidnih veziva (gustine $> 50\text{ kg/m}^3$), ekspandirana prirodna pluta u pločama, ekspandirani perlit ili višeslojni valoviti karton bez štampe i plastifikacije.
   - **Strogo zabranjeno:** Stiropor (EPS), stirodur (XPS), poliuretanska pena (PUR/PIR), guma za izolaciju cevi.
4. **Zaptivke staklenog poklopca:** Zaptivka mora sprečiti nekontrolisano curenje toplog vazduha. Koristite profilisanu cevastu zaptivku od **hrane bezbednog silikona** otpornog na 250 °C ili traku od čistog vunenog filca. Standardne sunđeraste trake za prozore se tope i lepe za staklo već na 80 °C.
5. **Reflektor:** Poklopac od šperploče obložen aluminijumskim ogledalskim limom (anodizirani aluminijum Alanod sa refleksijom $> 85\%$) ili visokokvalitetnom aluminijumskom folijom zalepljenom bez nabora.

## Protokol: izrada, provera materijala i ogled sa zagrevanjem vode

1. **Dimenzionisanje prema posuđu:** Izmerite šerpu koju ćete koristiti (preporučuje se crna ovalna pekač-šerpa zapremine 3–4 litra). Unutrašnja komora treba da bude samo 5–10 cm šira i viša od posude. Prevelika komora ima prevelike toplotne gubitke i sporo se zagreva.
2. **Izrada unutrašnje i spoljašnje kutije:** Napravite dve kutije od drveta ili lima tako da između njihovih zidova i na dnu ostane tačno 50 do 75 mm prostora za izolaciju.
3. **Polaganje izolacije:** Čvrsto i bez praznina ispunite međuprostor kamenom vunom ili plutom. Izbegavajte toplotne mostove: unutrašnja metalna kutija ne sme direktno dodirivati spoljašnji ram (koristite drvene distancere).
4. **Postavljanje apsorbera i zaptivki:** Unutrašnjost obložiti odgovarajućim neobojenim metalnim limom, a kao apsorber koristiti tamno posuđe otporno na toplotu; u vreloj komori ne nanositi obične boje za peći ni sprej premaze. Postaviti zaptivku deklarisanu za izmerenu radnu temperaturu prema uputstvu proizvođača.
5. **Montaža dvostrukog stakla:** U drveni ram ugradite dva stakla od 3,2 mm sa drvenim ili aluminijumskim distancerom od 12–15 mm. Zaptijte ivice neutralnim visokotemperaturnim silikonom.
6. **Postavljanje podesivog reflektora:** Povežite reflektorski poklopac klavir-šarkom za gornju ivicu peći. Ugradite bočni nosač sa zarezima ili šipku za precizno fiksiranje ugla nagiba reflektora (ugao obično varira između 60° i 110° u odnosu na staklo).
7. **Provera materijala i mirisa:** Pre pripreme hrane nadzirati rad prazne peći na otvorenom, meriti temperaturu i pratiti neobične mirise. Ne pokušavati da se neodgovarajuća boja ili lepak učine bezbednim navodnim „otplinjavanjem”. Ako se oseti hemijski miris, prekinuti upotrebu i zameniti sumnjivi materijal.
8. **Provera temperature komore:** Praznu peć meriti odgovarajućim termometrom u redovnim razmacima, uz beleženje vremena, sunca i vremenskih uslova. Nema univerzalnog zahteva da za 45 minuta pređe 120 °C niti da se ustali između 140 i 155 °C.
9. **Ogled sa zagrevanjem vode (nije pun ASAE S580.1 test):** Kao ilustraciju izmeriti koliko traje zagrevanje 2,0 kg vode u tamnoj posudi od 20 °C do 80 °C ($\Delta T = 60\,^\circ\text{C}$). Za uporediv ASAE S580.1 izveštaj potrebni su propisani merni intervali, podaci o Sunčevom zračenju i ostali uslovi ispitivanja.

   $$\dot{Q} = \frac{2{,}0\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 60\text{ K}}{\Delta t\text{ (sekundi)}}$$

   Ako ovo zagrevanje zaista traje 90–120 minuta, proračun daje približno 70–93 W **nepreračunate prosečne toplotne snage predate vodi**. To nije standardizovana ASAE snaga kuvanja niti garantovan rezultat.
10. **Kuvanje jela uz temperaturnu verifikaciju:** Kada pripremate meso ili povrće, držite poklopac zatvorenim i reorijentišite peć na svakih 60–90 minuta. Unutrašnju temperaturu hrane proverite ubodnim termometrom pre serviranja (minimalno $> 74\,^\circ\text{C}$ za piletinu).

## Dijagnostika problema i rešavanje kvarova

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **Peć ne može da pređe 100 °C po vedrom danu** | Veliki toplotni gubici kroz jednostruko staklo, curenje vazduha na zaptivci ili vlažna izolacija. | Ugradite dvostruko staklo sa razmakom od 12–15 mm; zamenite zaptivku poklopca; osušite izolaciju. |
| **Na staklu se kondenzuju kapljice i voda curi nazad** | Posuda nije dobro poklopljena; para iz hrane izlazi u komoru i hladi unutrašnje staklo. | Koristite posudu sa teškim, ravnim poklopcem; osušite staklo čistom krpom pre nastavka kuvanja. |
| **Hrana ima hemijski ili plastični miris** | Izolacija, lepak ili premaz mogu biti nepodesni za toplotu. | Obustaviti upotrebu, baciti izloženu hranu i zameniti sumnjive materijale. Dodatno otplinjavanje ne dokazuje bezbednost. |
| **Reflektor vibrira na vetru i menja položaj** | Šarke su labave ili fiksator nagiba nema dovoljnu krutost. | Ugradite krutu potpornu šipku sa navojem ili leptir-vijkom koji čvrsto blokira reflektor. |
| **Staklo je napuklo duž ivice bez mehaničkog udarca** | Termičko naprezanje usled neravnomernog širenja ili prskanja hladne vode na zagrejano obično staklo. | Zamenite obično staklo kaljenim solarnim staklom sa brušenim ivicama i elastičnim silikonskim ležištem. |

## Istorijski kontekst: Od de Sosirove toplotne kutije iz 1767. do modernih rerni

Temelji tehnologije solarne kutijaste peći postavljeni su **1767. godine u Švajcarskoj**.

Fizičar i prirodnjak **Oras-Benedikt de Sosir (Horace-Bénédict de Saussure)**, profesor na Akademiji u Ženevi, konstruisao je prvu „toplu kutiju” (*hot box*) kako bi ispitao toplotnu moć sunčevog zračenja na različitim nadmorskim visinama u Alpima. Njegov uređaj sastojao se od pet umetnutih kutija od borovine, izolovanih sabijenom plutom i pokrivenih sa tri sloja stakla. De Sosir je u svojoj kutiji izmerio temperaturu od **110 °C**, zabeleživši da je unutrašnjost bila dovoljno vrela da skuva voće i komade mesa.

De Sosirov rad inspirisao je kasnija istraživanja ser Džona Heršela (Sir John Herschel), koji je tokom ekspedicije na Rtu dobre nade 1830-ih godina koristio sličnu izolovanu kutiju za kuvanje mesa i pečenje jaja na suncu.

Krajem 20. veka, organizacija *Solar Cookers International* i inženjeri poput Barbare Ker (Barbara Kerr) i Šerija Kola (Sherry Cole) standardizovali su jeftine kutijaste peći od recikliranog kartona i aluminijumske folije, pretvarajući laboratorijski eksperiment iz 1767. godine u globalnu humanitarnu tehnologiju koja spasava šume i omogućava bezbednu pripremu hrane u sunčanim predelima širom sveta.

## Izvori

- [U.S. Department of Energy / EERE — *The History of Solar*](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [Solar Cookers International — *Solar Cookers: How to Make, Use and Enjoy*](https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf)
- [University of Central Florida, Florida Solar Energy Center — *Solar Cookers*](https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/)
- [*Solar Energy* — Evaluation of Performance of Household Solar Cookers](https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/)
- [USDA FSIS — Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart)
- [ASAE S580.1 — Testing and Reporting Solar Cooker Performance](https://www.solarcookers.org/files/7814/2422/1265/ASAE-standard-s-5801-aug13.pdf)
- [Solar Cookers International — Construction materials and insulation guidance](https://www.solarcookers.org/files/7914/5687/8521/How_to_make_use_understand_English_Update.pdf)
