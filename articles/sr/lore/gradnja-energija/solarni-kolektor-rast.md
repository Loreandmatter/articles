---
title: "Solarni kolektor: krive efikasnosti, termodinamika fluida i bezbednost"
slug: "solarni-kolektor-rast"
conceptId: "solarni-kolektor-rast"
description: "Kako tečni solarni termički kolektori pretvaraju sunčevo zračenje u toplotu. Krive efikasnosti (ISO 9806), ravni naspram vakuumskih kolektora, proračun stagnacije i prepravka radijatora."
excerpt: "Solarni kolektor je srce termičkog sistema. Saznajte kako optička efikasnost i koeficijenti toplotnih gubitaka određuju radni opseg, zašto je pritisak u stagnaciji opasan i kako bezbedno testirati apsorber."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1908
yearDisplay: "1908. · kolektor Vilijama Dž. Bejlija sa bakarnim cevima u izolovanoj kutiji, dokumentovana rana moderna prekretnica ravnog solarnog termičkog kolektora"
region: "North America"
country: "United States"
originDisplay: "Sjedinjene Države · Bejlijev kolektor iz 1908; ranije zamke za sunčevu toplotu već su postojale, a kompletni solarni bojleri imaju zasebnu istorijsku liniju"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "4lL6K467rgI"
  title: "Solar Thermal Copper-Pipe Water Heater: Full DIY Build"
  description: "Povezani video o ravnom solarnom termičkom kolektoru; originalna montaža bakarnih cevi, vodovodni priključak, testovi pritiska i grejanje nisu nezavisno provereni. Demonstracija bez pritiska na tlu nije bezbedan sistem sanitarne tople vode. Pregrevanje bez protoka, para, opekotine, pritisak, smrzavanje i opterećenje krova zahtevaju stručan projekat."
  url: "https://www.youtube.com/watch?v=4lL6K467rgI"
readTime: 12
tags: ["energija", "solarna termika", "solarni kolektori", "sistemi zgrade", "toplotne performanse"]
coverImage: "/images/sr/lore/gradnja-energija/solarni-kolektor-rast/cover.webp"
coverImageAlt: "Solarni kolektor izrađen od starog panelnog radijatora postavljen na krovu"
gallery: []
related: ["solarni-bojler", "solarni-grejac-vazduha", "solarni-panel-diy", "pasivno-solarno-grejanje"]
howToHeading: "Korak po korak: Proračun, bezbedna izrada i testiranje"
sources:
  - title: "U.S. Department of Energy — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "ICC-SRCC — Solar Thermal Standards"
    url: "https://solar-rating.org/standards-specs/standards/"
  - title: "ICC-SRCC — Understanding OG-100 Collector Ratings"
    url: "https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/"
  - title: "ICC-SRCC — Solar Thermal Product and Collector Types"
    url: "https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/"
  - title: "FSEC/UCF — Solar Certification"
    url: "https://energyresearch.ucf.edu/solar-certification/"
  - title: "IEA Solar Heating & Cooling — Solar Heat Worldwide"
    url: "https://www.iea-shc.org/publications-category?CategoryID=101"
  - title: "DOE Building Science Education — Thermosiphon Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja za pritisak, paru i degradaciju fluida:**
1. **Opasnost od eksplozivnog pritiska i vrele pare u stagnaciji:** Kada pumpa stane ili nestane struje tokom letnjeg podneva, tečni solarni kolektor ulazi u režim stagnacije. Temperature u ravnom pločastom kolektoru dostižu između 160 °C i 200 °C, dok u vakuumskim cevima prelaze 250 °C. U zatvorenoj petlji voda i glikol trenutno ključaju, stvarajući paru pod pritiscima većim od 10 bar. Ako sistem nema odgovarajući sigurnosni ventil (baždaren na 6 bar) i solarnu ekspanzionu posudu dimenzionisana za 100% zapremine kolektora, dolazi do katastrofalnog pucanja cevi. Izduv sigurnosnog ventila mora biti povezan isključivo bešavnom metalnom cevi sa namenskim kanisterom otpornim na paru i vrelu tečnost.
2. **Degradacija glikola i stvaranje kiselina:** Standardni automobilski antifriz strogo je zabranjen jer je toksičan i termički nestabilan. Koristi se isključivo neotrovni propilen-glikol solarnog kvaliteta sa inhibitorima korozije i pH puferom. Na temperaturama iznad 170 °C glikol trpi termičko raspadanje (krakovanje) i stvara glikolnu i mravlju kiselinu, koje nagrizaju metalne zidove kolektora. Proveravajte pH vrednost solarnog fluida jednom godišnje ($\text{pH} \ge 7{,}5$).
3. **Galvanska korozija i čelični radijatori:** Povezivanje bakarnih cevi direktno na čelične panelne radijatore stvara snažan galvanski spreg. Bakar ubrzava elektrohemijsko propadanje čelika, što dovodi do perforacije radijatora i curenja u roku od 12 do 24 meseca. Obavezna je ugradnja dielektričnih mesinganih ili kompozitnih spojnica.
</aside>

Solarni termički kolektor ima naizgled jednostavan zadatak: da uhvati sunčevo elektromagnetno zračenje i što veći deo te energije prenese u radni fluid (vodu ili smešu glikola). Međutim, razlika između prosečnog i vrhunskog kolektora ne vidi se u tome koliko je njegova površina topla na dodir, već **pri kojoj temperaturi fluida i pod kojim spoljnim gubicima može da isporuči korisnu snagu**.

Kolektor je samo komponenta unutar šireg solarnog sistema. On prikuplja toplotu, dok solarni bojler, pumpna grupa, ekspanziona posuda i mešački ventili obezbeđuju skladištenje, hidraulički balans i bezbednost.

## Kriva efikasnosti kolektora: standardi ISO 9806 i SRCC OG-100

U inženjerskoj praksi tvrdnja „ovaj kolektor ima efikasnost 80%“ nema nikakvo značenje bez definisane radne tačke. Sa porastom temperature radnog fluida u odnosu na okolni vazduh, toplotni gubici kolektora kroz prednje staklo i izolaciju dramatično rastu.

Prema međunarodnim standardima za ispitivanje solarnih kolektora (ISO 9806, EN 12975 i ICC-SRCC OG-100), trenutna toplotna efikasnost kolektora ($\eta$) opisuje se kvadratnom jednačinom zavisnosti od redukovane temperature:

$$\eta = \eta_0 - a_1 \cdot \frac{T_m - T_a}{G} - a_2 \cdot \frac{(T_m - T_a)^2}{G}$$

gde je:
- $\eta_0$ — optička efikasnost (konverziona efikasnost bez toplotnih gubitaka, kada je $T_m = T_a$), jednaka proizvodu propustljivosti stakla i apsorptivnosti ploče ($\eta_0 = F' \cdot (\tau \alpha)$),
- $a_1$ — linearni koeficijent toplotnih gubitaka ($\text{W/(m}^2\cdot\text{K)}$), koji obuhvata gubitke konvekcijom i kondukcijom,
- $a_2$ — temperaturno zavisan kvadratni koeficijent gubitaka zračenjem ($\text{W/(m}^2\cdot\text{K}^2)$),
- $T_m = \frac{T_{\text{ulaz}} + T_{\text{izlaz}}}{2}$ — srednja temperatura fluida u kolektoru ($^\circ\text{C}$),
- $T_a$ — temperatura spoljašnjeg ambijentalnog vazduha ($^\circ\text{C}$),
- $G$ — ukupno globalno sunčevo zračenje na ravan kolektora ($\text{W/m}^2$).

### Poređenje performansi četiri glavne porodice kolektora

| Tip solarnog kolektora | Optička efikasnost ($\eta_0$) | Linearni gubitak ($a_1$) | Kvadratni gubitak ($a_2$) | Optimalno radno područje ($T_m - T_a$) | Glavna primena |
| --- | --- | --- | --- | --- | --- |
| **Neostakljeni plastični kolektor** | $0{,}85\text{--}0{,}90$ | $12{,}0\text{--}18{,}0$ | $0{,}050$ | $0\text{ do }15\,^\circ\text{C}$ | Letnji bazeni, predgrevanje sirove vode |
| **Standardni ravni kolektor (crna boja)** | $0{,}75\text{--}0{,}78$ | $4{,}5\text{--}6{,}0$ | $0{,}020$ | $20\text{ do }45\,^\circ\text{C}$ | Sanitarna topla voda u umerenim klimama |
| **Selektivni ravni kolektor (TiNOX premaz)** | $0{,}78\text{--}0{,}83$ | $3{,}2\text{--}4{,}0$ | $0{,}012$ | $30\text{ do }65\,^\circ\text{C}$ | Celogodišnja sanitarna topla voda i dogrevanje |
| **Vakuumski kolektor sa toplotnim cevima (Heat Pipe)** | $0{,}68\text{--}0{,}74$ | $1{,}2\text{--}1{,}8$ | $0{,}006$ | $50\text{ do }110\,^\circ\text{C}$ | Hladne zimske klime, industrijski procesi, grejanje |

Iz tabele je jasno: neostakljeni kolektori za bazene imaju najveću početnu efikasnost ($\eta_0 \approx 88\%$) jer nema stakla koje odbija svetlost, ali strmo gube toplotu čim voda postane toplija od vazduha. Nasuprot tome, vakuumski kolektori imaju nižu optičku efikasnost zbog refleksije cilindričnog stakla, ali im je kriva gubitaka gotovo ravna, što ih čini dominantnim na temperaturama ispod nule.

## Apsorpcija: selektivni premazi naspram mat crne boje

Kvalitet apsorberske ploče zavisi od dva radijaciona parametra:
1. **Koeficijent apsorpcije sunčevog zračenja ($\alpha$):** Sposobnost površine da upije svetlost u spektru talasnih dužina od 0,3 do 2,5 µm.
2. **Koeficijent toplotne emisije ($\epsilon$):** Sposobnost zagrejane površine da emituje infracrveno toplotno zračenje u spektru od 2,5 do 25 µm nazad ka staklu.

- **Standardna crna mat boja:** Ima solidnu apsorpciju ($\alpha \approx 0{,}90\text{--}0{,}93$), ali i izuzetno visoku emisivnost ($\epsilon \approx 0{,}85\text{--}0{,}90$). To znači da, kako se ploča greje, ona masivno zrači toplotu nazad ka staklu, koje se pregreva i predaje toplotu vetru.
- **Spektračno selektivni premazi (npr. TiNOX ili crni hrom):** Nanose se raspršivanjem u vakuumu (PVD postupak). Oni imaju absorptivnost $\alpha \ge 0{,}95$, dok im je emisivnost spuštena na $\epsilon \le 0{,}05$. Selektivni apsorber se ponaša kao „toplotna zamka“ — upija fotone, ali infracrvena toplota ne može da napusti metal.

## Analiza prepravke starog panelnog radijatora u solarni kolektor

Naslovna slika često inspiriše samograditelje: upotreba rashodovanog čeličnog panelnog radijatora kao solarnog apsorbera u drvenoj zastakljenoj kutiji.

U termodinamičkom smislu, čelični radijator ima određene prednosti, ali i ozbiljna tehnička ograničenja koja se moraju kontrolisati:

### Prednosti
- **Velika kontaktna površina sa fluidom:** Voda protiče kroz integrisane kanale celom površinom, što obezbeđuje odličan unutrašnji koeficijent prelaza toplote.
- **Mehanička čvrstoća:** Radijatori su fabrički ispitani na pritiske od 6 do 10 bar.

### Tehnička ograničenja i inženjerski rizici
- **Velika zapremina fluida (termička tromost):** Standardni panelni radijator dimenzija $1000 \times 600\text{ mm}$ (tip 11 ili 21) sadrži između 4 i 7 litara vode, dok fabrički bakarni kolektor iste površine sadrži manje od 1,2 litra. Zbog ove velike mase vode radijator se sporo zagreva tokom promenljivog sunčanog dana i troši znatnu količinu energije samo na sopstveno početno zagrevanje.
- **Korozija od rastvorenog kiseonika:** Čelični panelni radijatori su konstruisani za zatvorene sisteme grejanja u kojima je voda odzračena. Ako se kroz radijator pusti sveža sanitarna voda bogata rastvorenim kiseonikom, čelični lim debljine 1,2 mm će prozarđati i procureti u roku od nekoliko meseci. **Radijator se sme koristiti isključivo u zatvorenom primarnom krugu sa solarnim glikolom i izmenjivačem toplote.**
- **Masa i statičko opterećenje:** Napunjen čelični radijator teži između 25 i 40 kg po kvadratnom metru (bez stakla i kućišta), što zahteva statičku proveru krovnih rogova.

## Hidraulika i povezivanje: Tichelmann-ovo pravilo

Kada se povezuje više ravnih kolektora u polje, nepravilno grananje dovodi do toga da fluid bira put najmanjeg otpora. Prvi kolektor dobija preveliki protok, dok se poslednji pregreva i ulazi u stagnaciju.

Pravilno povezivanje izvodi se po **Tichelmann-ovom principu (obrnuti povratni vod)**:
- Ukupna dužina dovodne i odvodne cevi mora biti jednaka za svaki pojedinačni kolektor u nizu.
- Time je hidraulički pad pritiska identičan kroz sve grane, obezbeđujući ujednačen maseni protok kroz ceo solarni niz bez potrebe za komplikovanim balansnim ventilima.

Optimalan maseni protok kroz pločaste tečne kolektore iznosi **$30\text{ do }50\text{ litara/(h}\cdot\text{m}^2)$** za standardni režim rada sa malim temperaturnim skokom (tzv. *high-flow* režim), ili **$12\text{ do }20\text{ litara/(h}\cdot\text{m}^2)$** za stratifikovano punjenje bojlera (*low-flow* režim).

## Korak po korak: Proračun, bezbedna izrada i testiranje

1. **Definisanje termičke namene:** Odredite željeni temperaturni skok. Za sanitarnu vodu ciljajte kolektor sa selektivnim apsorberom ili dvostrukim staklom; za bazen koristite crne neostakljene polipropilenske panele.
2. **Izrada kućišta:** Koristite aluminijumske ili galvanizovane čelične profile dubine 80–100 mm. Dno zatvorite aluminijumskim limom.
3. **Izolacija bez fenolnih veziva:** Postavite 40–50 mm kamene vune visoke gustine na dno i 20 mm duž bočnih stranica. Koristite vunu kaširanu aluminijumskom folijom, otpornu na temperature do 250 °C.
4. **Montaža apsorbera:** Upotrebite bakarnu harfu (bakarni lim debljine 0,4–0,6 mm ultrazvučno ili laserski zavaren za bakarne cevi prečnika 8–10 mm, povezane na sabirnike prečnika 22 mm). Ako koristite čelični radijator, temeljno ga isperite od industrijskog ulja i opiljaka.
5. **Premazivanje:** Ako nemate fabrički selektivni lim, nanesite tanki sloj visokotemperaturne mat crne boje za izduvne grane motora. Izbegavajte debele slojeve boje jer deluju kao toplotni izolator. Osušite i ispecite na suncu.
6. **Zastakljenje i zaptivanje:** Ugradite kaljeno solarno staklo debljine 3,2 ili 4 mm sa gumenim EPDM profilima. Obezbedite zazor od 4–5 mm oko stakla za termičku dilataciju rama.
7. **Pritisna proba na hladno:** Pre postavljanja stakla napunite cevni registar vodom i podignite pritisak ručnom pumpom na 1,5 puta veći od radnog pritiska (najmanje 6 bar tokom 60 minuta). Proverite sve lemljene spojeve.
8. **Drenaža kondenzata:** Na najnižoj tački rama izbušite najmanje dva drenažna otvora prečnika 4–6 mm sa sintetičkim filterom protiv insekata, kako bi kondenzovana vlaga nesmetano oticala.
9. **Povezivanje sigurnosne grupe:** Na izlazu iz kolektora postavite automatski odzračni ventil sa zapornim slavinom (koja se zatvara nakon punjenja da para u stagnaciji ne uništi odzračnik) i sigurnosni ventil od 6 bar.
10. **Termički test na tlu:** Pre podizanja na krov, povežite kolektor u privremenu otvorenu petlju na tlu sa rezervoarom i pumpom. Izmerite protok i temperaturni skok pod punim suncem i proverite termičko širenje cevi.

## Dijagnostika kvarova i rešavanje problema

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **Sigurnosni ventil izbacuje glikol tokom podneva** | Ekspanziona posuda je premala, ima probijenu membranu ili joj je pritisak preduvavanja nepravilan. | Zamenite ili dopumpajte solarnu ekspanzionu posudu na pritisak: $P_0 = P_{\text{statički}} + 0{,}3\text{ bar}$. |
| **Kolektor je vreo, ali topla voda ne stiže u rezervoar** | Vazdušni čep u cevima blokira cirkulaciju, ili je pumpa u kavitaciji usled pare. | Odzračite sistem pod pritiskom pomoću servisne stanice za punjenje; dopunite tečnost na radni pritisak (2–2,5 bar). |
| **Solarni fluid je potamneo i ima kiseo miris (pH < 7)** | Glikol je termički degradirao usled dugotrajnih i ponovljenih stagnacija. | Isperite sistem čistom vodom i napunite novim solarnim propilen-glikolom sa inhibitorima; proverite ekspanziju. |
| **Curenje tečnosti na spojevima cevi posle prve zime** | Sistem je bio napunjen čistom vodom ili je udeo glikola bio prenizak za zimske minuse. | Refraktometrom izmerite tačku smrzavanja smeše; obezbedite udeo glikola od 40% (zaštita do $-25\,^\circ\text{C}$). |
| **Staklo je stalno zamagljeno iznutra kapljicama vode** | Začepljeni ventilacioni/drenažni otvori na ramu kolektora, ili voda prodire spolja. | Očistite drenažne otvore na dnu rama i obnovite spoljašnje EPDM zaptivke stakla. |

## Istorijski kontekst: Vilijam Dž. Bejli i kolektor iz 1908. godine

Sakupljanje sunčeve toplote počelo je znatno pre 20. veka. Švajcarski prirodnjak Oras-Benedikt de Sosir (Horace-Bénédict de Saussure) konstruisao je **1767. godine** prvu solarnu kutiju sa staklenim poklopcem (*hot box*), dok je Klarens Kemp (Clarence Kemp) u SAD-u patentirao **1891. godine** prvi komercijalni bojler *Climax*, koji je koristio crne metalne rezervoare izložene suncu u zastakljenoj kutiji.

Međutim, ključni nedostatak Kempovog sistema bio je u tome što je teški rezervoar za vodu bio istovremeno i apsorber — noću bi se sva zagrejana voda brzo ohladila kroz staklo.

Prekretnicu u razvoju modernog ravnog kolektora napravio je inženjer **William J. Bailey iz Monrovije u Kaliforniji**. Bejli je **1908. godine** razdvojio sistem na dve nezavisne komponente:
1. **Laki solarni kolektor male zapremine vode:** Plitka termoizolovana drvena kutija sa staklenim poklopcem, u kojoj se nalazila serpentina od bakarnih cevi zalemljena za bakarni apsorberski lim.
2. **Odvojeni, visokoizolovani rezervoar za skladištenje vode:** Postavljen iznad kolektora, povezan termosifonskim cevima.

Ovim pronalaskom, koji je patentiran i komercijalizovan pod brendom *Day and Night Solar Water Heater*, Bejli je postavio arhitektonski i termodinamički standard ravnog pločastog kolektora sa bakarnim cevnim registrom koji se u građevinarstvu i mašinstvu primenjuje sve do danas.

## Izvori

- [U.S. Department of Energy — The History of Solar](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [ICC-SRCC — Solar Thermal Standards (ICC 901/SRCC 100)](https://solar-rating.org/standards-specs/standards/)
- [ICC-SRCC — Understanding OG-100 Collector Ratings](https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/)
- [ICC-SRCC — Solar Thermal Product and Collector Types](https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/)
- [FSEC/UCF — Solar Certification](https://energyresearch.ucf.edu/solar-certification/)
- [IEA Solar Heating & Cooling — Solar Heat Worldwide](https://www.iea-shc.org/publications-category?CategoryID=101)
- [DOE Building Science Education — Thermosiphon Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
