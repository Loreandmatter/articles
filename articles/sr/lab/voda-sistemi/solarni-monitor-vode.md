---
title: "Solarni monitor vode — off-grid praćenje nivoa u rezervoaru"
slug: "solarni-monitor-vode"
conceptId: "solarni-monitor-vode"
description: "Kako napraviti i pustiti u rad solarni monitor nivoa vode za udaljeni rezervoar ili akumulaciju: izbor senzora, referenca, kalibracija, energetski budžet, prepoznavanje zastarelih podataka i jasna granica prema kontroli pumpe."
excerpt: "Dobar solarni monitor nije samo senzor na bateriji. To je lanac od površine vode do merenja, beleženja podataka, solarnog napajanja, vremenske oznake i alarma — uz vidljivu kalibraciju i kvarove."
legacyCategory: "voda"
era: "lab"
topic: "voda-sistemi"
subcategory: "monitoring"
year: 1996
yearDisplay: "1996 — NOAA stanica za merenje plime i oseke u Yaupon Beachu, Severna Karolina, dokumentuje solarni panel, merač plime i oseke Sutron 8200 i povezan senzor nivoa vode; rani direktno dokumentovani terenski sistem, ne izum solarnog praćenja nivoa vode"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Sjedinjene Države — NOAA zapis iz 1996. za Yaupon Beach daje direktno dokumentovanu solarnu instalaciju za merenje nivoa vode; ranije hidrološko merenje i beleženje podataka o životnoj sredini uz solarno napajanje postojali su u drugim kontekstima"
originCanonical: true
tags: ["voda", "vodni sistemi", "nivo vode", "solarna energija", "daljinski nadzor", "senzori", "beleženje podataka"]
coverImage: "/images/sr/lab/voda-sistemi/solarni-monitor-vode/cover.webp"
coverImageAlt: "Solarni monitor vode"
gallery: []
sources:
  - title: "NOAA — Yaupon Beach Tide Station Note, 1996"
    url: "https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf"
  - title: "NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide"
    url: "https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf"
  - title: "NOAA — Guidance for Capturing Water Levels, 2025"
    url: "https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf"
  - title: "U.S. Geological Survey — How the USGS Monitors Water"
    url: "https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water"
  - title: "U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment"
    url: "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf"
  - title: "Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System"
    url: "https://www.sciencedirect.com/science/article/pii/S0920548922000113"
  - title: "U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
featured: false
video:
  youtubeId: "qbyozevxLK4"
  title: "I Built a Solar-Powered Water Tank Level Sensor"
  description: "Povezani video o solarnom nadzoru nivoa vode u rezervoaru; originalni snimak, tačne komponente i rezultati merenja nisu nezavisno provereni. Senzor zahteva kalibraciju i održavanje, a spoljašnja elektronika zaštitu od vremenskih uslova i električnih kvarova. Prikaz nivoa ne dokazuje ispravnost vode niti pouzdanu zaštitu od prelivanja."
  url: "https://www.youtube.com/watch?v=qbyozevxLK4"
readTime: 12
related: []
---


<aside class="article-warning" role="note">
<strong>Ovaj monitor služi za posmatranje i proverene alarme, a ne kao jedina zaštita od preliva, rada pumpe na suvo ili gubitka snabdevanja pijaćom vodom.</strong> Sistem držite na niskom naponu, koristite zaštićen baterijski paket i kompatibilan regulator punjenja i ne stavljajte elektroniku u vodu osim ako je izričito predviđena za takvu ugradnju. Ne ulazite u tank, cisternu ili zatvoren prostor radi montaže ili servisa senzora. Automatsko upravljanje pumpom ili ventilom zahteva nezavisnu zaštitu koja obezbeđuje bezbedno stanje pri kvaru (fail-safe) i poseban projektni pregled.
</aside>

Udaljeni rezervoar može tiho da otkaže.

Nivo vode pada, a niko ga ne vidi. Plovak se zaglavi. Radio veza nestane. Mala baterija tri oblačna dana samo prazni kapacitet. Prikaz i dalje pokazuje jučerašnju vrednost i izgleda potpuno normalno.

Zato koristan solarni monitor vode nije samo senzor plus panel.

To je lanac:

**površina vode → senzor → sirovo očitavanje → referenca/kalibracija → uređaj za beleženje podataka → baterija/solarno napajanje → lokalni zapis → komunikacija → vremenska oznaka/status → odluka korisnika**

Ako jedna karika otkaže, monitor treba taj kvar da učini vidljivim, a ne da ga pretvori u uverljiv lažni nivo.

<span id="šta-ovaj-članak-pokriva"></span>

## Šta monitor nivoa može da radi

**Monitor nivoa vode sa nezavisnim napajanjem** daje podatke o merenju i stanju sistema.

Koristan merni lanac obuhvata:
- merenje nivoa u tanku, cisterni, bunaru ili rezervoaru;
- izbor između beskontaktnog, pritisnog i mehaničkog senzora;
- pretvaranje izmerenog rastojanja ili pritiska u smislen nivo;
- kalibraciju prema fizičkoj referenci;
- napajanje uređaja za beleženje podataka solarnim panelom i baterijom;
- lokalno beleženje podataka i opcionu daljinsku komunikaciju;
- stanja zastarelih podataka, slabe baterije i kvara senzora;
- praktično puštanje u rad i održavanje.

Zasebni sistemi potrebni su za:
- solarno pumpanje;
- dizajn upravljanja navodnjavanjem;
- merenje kvaliteta vode;
- obradu pijaće vode;
- automatsko ožičenje pumpe;
- zaštitu od poplava.

Monitor nivoa može obavestiti te sisteme, ali nije isto što i oni.

## Počnite od pitanja o vodi, ne od elektronike

Pre izbora senzora odlučite šta zapravo treba da znate.

Za tank korisna pitanja mogu biti:
- „Ima li dovoljno vode za sutra?“
- „Da li je tank prestao da se puni?“
- „Da li se nivo približava prelivu?“
- „Koliko brzo skladište opada?“

Ta pitanja ne zahtevaju uvek milimetarsku preciznost.

Kod bunara, reke ili većeg rezervoara možda je potrebna fiksna visinska referenca i sledljiva visinska kota površine vode.

Ta razlika menja senzor, montažu i kalibraciju.

Hobi prikaz **63%** može biti veoma koristan za kućni tank, a potpuno neprikladan za hidrološki zapis.

## Tri praktične porodice senzora

### Beskontaktni ultrazvučni ili akustični senzor

Senzor iznad vode meri rastojanje do površine.

**Koristan kada:**
- tank ima čist vertikalni put;
- kontakt sa vodom nije poželjan;
- gornji prostor je dostupan.

**Pazite na:**
- kondenzaciju na licu senzora;
- penu;
- turbulenciju;
- unutrašnje prečke ili cevi;
- uske tankove koji daju lažne refleksije;
- minimalno/maksimalno rastojanje;
- uticaj temperature.

Projekti iz prakse često pokazuju da senzor koji savršeno radi na suvoj klupi postane nestabilan u vlažnom prostoru iznad vode u rezervoaru. To treba tretirati kao projektno pitanje za testiranje, ne kao nešto što se kasnije „pegla“ slepim prosečenjem.

### Potopni pritisni pretvarač

Senzor blizu dna procenjuje dubinu iz hidrostatičkog pritiska.

**Koristan kada:**
- površina se teško vidi odozgo;
- bunar ili tank je dubok;
- zaštićena potopna instalacija je praktična.

**Pazite na:**
- izbor između senzora sa atmosferskom referencom i senzora apsolutnog pritiska;
- naprezanje kabla;
- sediment;
- zaprljanje i obrastanje senzora;
- postepeno odstupanje očitavanja;
- kompatibilnost sa vodom;
- korekciju atmosferskog pritiska gde je potrebna.

<span id="plovak-shaft-encoder-ili-granični-prekidač"></span>

### Plovak, enkoder ugla obrtanja ili granični prekidač

Plovak mehanički prati vodu.

**Koristan kada:**
- je dovoljan jednostavan signal visokog/niskog nivoa;
- površina je mirna i plovak se može slobodno kretati;
- važna je mehanička jednostavnost.

**Pazite na:**
- otpad;
- zaglavljivanje;
- habanje kabla ili vođice;
- mehaničke prepreke.

„Najbolji“ senzor je onaj čiji načini kvara odgovaraju stvarnom tanku.

## Referentna tačka je deo instrumenta

Sirov broj senzora još nije nivo vode.

Za ultrazvučni senzor definišite dva fizička rastojanja:

- **d_empty** = od lica senzora do najnižeg korisnog nivoa vode;
- **d_full** = od lica senzora do najvišeg korisnog nivoa.

Za trenutno izmereno rastojanje **d**, kod jednostavnog rezervoara sa pravim zidovima možete koristiti:

**udeo popunjenosti = (d_empty − d) / (d_empty − d_full)**

zatim:

**procenat popunjenosti = 100 × udeo popunjenosti**

Vrednost ograničite na 0–100% tek pošto proverite da li je sirovo očitavanje fizički moguće. Pokvaren senzor koji vraća besmislen broj treba da postane **FAULT**, a ne „0%“.

Kod nepravilnog tanka nivo nije proporcionalan zapremini. Koristite tabelu proizvođača, izmerenu kalibracionu krivu ili drugi verifikovan odnos.

## Napravite monitor koji ume da kaže „ne znam“

Svaki zapis treba da sadrži više od samog nivoa.

Koristan paket uključuje:
- izmeren nivo ili izmereno rastojanje/pritisak;
- vremensku oznaku;
- napon ili stanje baterije;
- status senzora;
- status komunikacije;
- opciono stanje panela/punjenja;
- identifikator ugrađenog softvera/uređaja ako postoji više čvorova.

Definišite vidljiva stanja kao:

| Stanje | Značenje |
|---|---|
| VALID | očitavanje je prošlo proveru opsega i svežine |
| STALE | poslednje dobro očitavanje je starije od dozvoljenog intervala |
| SENSOR_FAULT | senzor nedostaje ili vraća nemoguć podatak ili podatak izvan mernog opsega |
| LOW_BATTERY | energetska rezerva je ispod izabranog praga |
| COMMS_LOST | lokalni zapis možda postoji, ali daljinska isporuka nije uspela |

Ovo je važno jer **tišina nije nivo vode**.

## Reprezentativan niskonaponski sistem

Prvi praktičan sistem može koristiti:

- jedan senzor nivoa prilagođen lokaciji;
- uređaj za beleženje podataka ili mikrokontroler male potrošnje;
- lokalnu memoriju koja čuva podatke i bez napajanja;
- opcionu radio, LoRa ili vezu preko mobilne mreže;
- fabrički regulator solarnog punjenja kompatibilan sa baterijom;
- zaštićen punjivi baterijski paket;
- fotonaponski panel;
- osigurač dimenzionisan za niskonaponski krug i provodnike;
- vremenski otporno kućište i kablovske uvodnice;
- krut nosač senzora;
- nezavisan ručni način provere nivoa.

Konceptualna veza:

**solarni panel → regulator punjenja → zaštićena baterija → osiguran niskonaponski monitor**

i posebno:

**senzor nivoa → uređaj za beleženje podataka → lokalna memorija → opciona radio veza**

Ne povezujte pumpu ili ventil tokom prvog puštanja u rad.

<span id="izmerite-power-budget-pre-izbora-solarnog-panela"></span>

## Izmerite energetski budžet pre izbora solarnog panela

Najčešća greška je izbor panela „od oka“.

Umesto toga izmerite monitor.

Udaljeni čvor ima više režima:
- mirovanje;
- zagrevanje senzora;
- merenje;
- lokalni zapis;
- radio predaja;
- radio prijem/osluškivanje;
- statusna signalizacija.

Dnevna potrošnja je zbir energije svih tih stanja.

Ako direktno merite struju, osnovni odnos je:

**energija (Wh) = napon × struja (A) × vreme (h)**

U stvarnom sistemu merač energije uključen u jednosmerno napajanje često je jednostavniji od zasebne procene potrošnje u svakom režimu ugrađenog softvera.

Zatim dimenzionišite bateriju i panel prema:
- izmerenoj dnevnoj energiji;
- željenoj autonomiji bez sunca;
- dozvoljenoj dubini pražnjenja prema podacima proizvođača;
- gubicima regulatora;
- najgorim relevantnim sezonskim uslovima;
- ograničenjima punjenja na niskoj temperaturi;
- senčenju i orijentaciji panela.

Ne postoji univerzalno rešenje „5 W panel + 18650“.

USGS dokumentacija opisuje profesionalne sisteme za beleženje podataka na 12 V u kojima se senzori i uređaji za beleženje napajaju iz baterije, a baterija se puni solarnim panelom. To potvrđuje arhitekturu, ne određenu hobi veličinu panela ili baterije.

## Zašto komunikacija često troši više od samog senzora

Merenje nivoa može trajati milisekunde ili sekunde.

Radio može dominirati potrošnjom ako:
- ostaje stalno povezan;
- često ponavlja slanje;
- koristi mobilnu mrežu sa lošim signalom;
- drži Wi-Fi budnim;
- šalje mnogo češće nego što aplikacija zahteva.

Razdvojite **interval merenja** od **intervala slanja podataka**.

Monitor, na primer, može često lokalno zapisivati, a ređe slati podatke. Tačan raspored treba da prati brzinu stvarne promene vode i posledice kašnjenja informacije.

Profesionalni USGS sistemi daju koristan obrazac: nivo se može lokalno beležiti u kratkim intervalima, a telemetrija slati ređe. To je arhitektonski princip, ne univerzalni raspored za svaki tank.

<span id="bench-commissioning-pre-krova-ili-terena"></span>

## Prvo ispitajte sistem na radnom stolu

### 1. Definišite referencu

Izmerite položaj senzora, najniži i najviši korisni nivo.

Zapišite ih fizički — ne samo u ugrađenom softveru.

### 2. Testirajte poznate tačke

Postavite senzor prema nekoliko poznatih rastojanja ili nivoa kroz planirani opseg.

U najmanju ruku proverite:
- blizu donje granice;
- približno sredinu;
- blizu gornje granice.

Zapišite:
- referentnu vrednost;
- očitavanje senzora;
- razliku;
- temperaturu/uslove ako su relevantni.

### 3. Testirajte nemoguće očitavanje

Odspojite ili zaklonite senzor.

Potvrdite da softver prikazuje **FAULT**, a ne uverljiv procenat.

<span id="4-testirajte-stale-podatke"></span>

### 4. Testirajte zastarele podatke

Prekinite komunikaciju, ali ostavite uređaj za beleženje podataka uključen.

Daljinski prikaz treba da pokaže poslednju vremensku oznaku i upozorenje na zastarele podatke ili prekid komunikacije.

<span id="5-testirajte-low-battery-stanje"></span>

### 5. Testirajte stanje slabe baterije

Koristite bezbedni test režim regulatora ili kontrolisano laboratorijsko napajanje gde je prikladno; ne praznite bateriju namerno ispod bezbedne granice.

Potvrdite da nizak napon postaje vidljiv status i da se podaci bezbedno zadržavaju.

### 6. Testirajte oporavak

Vratite senzor, napajanje i komunikaciju.

Proverite da se sistem vraća u VALID bez tihog popunjavanja praznine izmišljenim podacima.

<span id="instalirajte-tako-da-vodeni-sistem-ostane-servisabilan"></span>

## Ugradite monitor tako da rezervoar ostane dostupan za održavanje

Monitor ne treba da oteža održavanje rezervoara.

Za beskontaktni senzor odozgo:
- koristite krut nosač;
- držite akustički/radarski put čistim;
- izbegnite direktno iznad turbulentnog ulaza gde je moguće;
- postavite lice senzora tako da se može pregledati bez ulaska u tank;
- izvedite kablove sa petljom za otkapavanje gde treba;
- zaptijte prodore bez stvaranja džepa za vodu u kućištu.

Za pritisni senzor:
- zaštitite kabl od zatezanja i habanja;
- držite senzor dalje od velikog sedimenta gde je moguće;
- očuvajte atmosfersku ventilaciju i referentnu konfiguraciju koju zahteva senzor;
- obezbedite izvlačenje senzora spolja, bez ulaska u zatvoren prostor.

NOAA i USGS smernice dosledno tretiraju referencu, geometriju ugradnje i nezavisne provere kao deo samog merenja.

## Kalibrišite i posle instalacije

Tačnost na radnom stolu nije isto što i tačnost na terenu.

Po ugradnji:
1. napravite nezavisno ručno merenje od ponovljive referentne tačke;
2. istovremeno zabeležite vrednost monitora;
3. ponovite na više nivoa dok se tank menja;
4. izračunajte razliku;
5. istražite sistematsko odstupanje, nelinearnost ili povremene izrazito odstupajuće vrednosti.

Ako se senzor pomeri, geometrija tanka promeni, pretvarač zameni ili se očiste naslage, ponovite proveru kalibracije.

Udaljeni monitor treba da ima evidenciju održavanja kao i sistem vode koji posmatra.

## Nivo nije isto što i zapremina

Vertikalni pravougaoni tank može imati skoro linearan odnos nivoa i zapremine.

Horizontalni cilindar, konusna cisterna ili nepravilni rezervoar nemaju.

Ako prikaz pokazuje litre, mora imati odnos nivo–zapremina za baš tu geometriju.

U suprotnom prikazujte **nivo** ili **procenat kalibrisanog korisnog opsega**.

Tako se izbegava lažna preciznost.

<span id="solarno-napajanje-treba-sopstveni-health-signal"></span>

## Pratite i stanje solarnog napajanja

Monitor može tačno meriti vodu dok mu napajanje polako propada.

Beležite makar jedan pokazatelj:
- napon baterije;
- stanje napunjenosti kada je pouzdano dostupno;
- status regulatora;
- struju punjenja panela kada je korisna.

Zatim pitajte:
- Da li se baterija oporavi posle izlaska sunca?
- Da li noćni pad raste tokom nedelja?
- Da li zimska senka sprečava puno punjenje?
- Da li prekid radio veze prati pad napona?
- Da li novi ugrađeni softver povećava potrošnju?

Solarni podsistem nije „postavi i zaboravi“.

## Baterija: koristite paket, ne rastresite ćelije

Za mali udaljeni monitor koristite kompletan punjivi baterijski paket sa odgovarajućom zaštitom i punjačem/regulatorom kompatibilnim sa hemijom baterije.

Ne gradite sistem oko rastresitih potrošačkih 18650 ćelija nepoznatog porekla.

CPSC upozorava da kod pojedinačnih litijumjonskih ćelija može doći do kratkog spoja, pregrevanja i nekontrolisanog zagrevanja (thermal runaway), naročito uz neodgovarajući punjač.

Spolja su važne i temperaturne granice baterije. Pratite dokumentaciju baterije i regulatora za punjenje izvan dozvoljenog temperaturnog opsega.

<span id="lokalni-zapis-je-važniji-od-lepog-dashboard-a"></span>

## Lokalni zapis je važniji od lepog prikaza

Udaljeni sistem bi idealno trebalo da nastavi da beleži i kada mreža nestane.

Ako svako merenje postoji samo u oblaku, gubitak Wi-Fi veze, LoRa mrežnog prolaza, mobilne veze ili pristupa nalogu znači i gubitak evidencije merenja.

Robusnija arhitektura je:

**senzor → lokalni zapis sa vremenskom oznakom → opciono slanje → daljinski prikaz**

Tada daljinski prikaz može razlikovati:
- nema novog merenja;
- merenje postoji lokalno, ali nije poslato;
- senzor je otkazao.

Tako se uzroci izostanka podataka mnogo jasnije razlikuju.

## Alarm nije isto što i upravljanje

Alarm „tank ispod 20%“ je informacija.

Pokretanje pumpe je kontrola.

Drugi sistem dodaje:
- kvar releja/kontaktora;
- rizik rada na suvo;
- rizik preliva;
- zaglavljen senzor;
- izgubljenu komunikaciju;
- cikliranje pumpe;
- rad sa mrežnim ili višim naponom;
- posledice pada softvera.

Zato se tehnički obim zaustavlja na beleženju podataka i testiranim alarmima.

Pumpa ili ventil treba da imaju nezavisne lokalne zaštite i projekat prilagođen pumpi, naponu i posledicama kvara.

## Tipični obrasci kvara

| Šta vidite | Prvo pitanje |
|---|---|
| Nivo kratko skače | refleksija, kondenzacija, turbulencija, smetnja ili labav nosač? |
| Očitavanje polako odstupa | postepeno odstupanje senzora, referenca pritiska, naslage ili pomeranje nosača? |
| Prikaz se zamrzne na uverljivoj vrednosti | nedostaje logika za vremenske oznake i prepoznavanje zastarelih podataka? |
| Baterija se nikad potpuno ne oporavi | senčenje, zimski resurs, stara baterija ili veća potrošnja? |
| Radio radi samo po sunčanom danu | nedovoljna rezerva ili pad napona pri predaji? |
| Tank kaže 60%, ali litri nisu tačni | pogrešna geometrijska konverzija? |
| Odspojen senzor pokazuje „puno“ | obrada greške pogrešno pretvara nedostajuće podatke u ispravnu vrednost? |

Dobar monitor je projektovan oko ovih kvarova pre nego što mu se poveruje.

## Zašto je istorijski marker 1996.

Merenje nivoa vode mnogo je starije od fotonaponske elektronike.

Za konkretnu kombinaciju **senzor nivoa + udaljena oprema za podatke + solarno punjenje**, NOAA zapis sa stanice za merenje plime i oseke u Yaupon Beachu daje jasan dokumentovan terenski primer.

Stanica je instalirana **16. maja 1996.** i zapis opisuje:
- solarni panel;
- merač plime i oseke Sutron 8200;
- povezan senzor nivoa;
- udaljenu obalsku mernu stanicu.

NOAA priručnik za akustični merač iz avgusta 1998. kasnije još jasnije dokumentuje isti tip sistema: akustično merenje nivoa, digitalni uređaj za beleženje podataka, GOES telemetriju, internu bateriju i solarno dopunjavanje za udaljeni rad.

To je dokumentovana operativna linija, a ne tvrdnja o izumu.

<span id="gde-se-ovaj-članak-završava"></span>

## Praćenje nivoa i nezavisna zaštita

Pouzdan **solarno napajan udaljeni monitoring nivoa vode** zahteva:
- izbor senzora;
- referentnu visinsku ravan ili tačku;
- kalibraciju;
- konverziju nivo/zapremina;
- energetski budžet solarnog panela i baterije;
- lokalno beleženje podataka i telemetriju;
- stanja zastarelih podataka i kvarova;
- puštanje u rad;
- održavanje;
- ograničenje automatizacije na slanje alarma.

Ne zamenjuje:
- projektovanje kontrolera pumpe;
- projektovanje zaštite od poplava;
- procenu pijaće vode;
- instrumentaciju kvaliteta vode;
- dimenzionisanje solarne pumpe.

## Zaključak

Pouzdan solarni monitor vode gradi se oko **istine merenja i vidljivog kvara**, ne oko izgleda prikaza.

Praktičan lanac:

**definiši pitanje o vodi → izaberi senzor → uspostavi referencu → ispitaj poznate nivoe na radnom stolu → izmeri energetski budžet → ugradi solarno napajanje i uređaj za beleženje podataka → kalibriši na mestu → učini zastarele podatke i kvarove vidljivim → beleži podatke lokalno → održavaj i ponovo proveravaj**

Ako monitor jasno ume da kaže i **„tank je na ovom nivou“** i **„ovom očitavanju trenutno ne mogu da verujem“**, radi svoj pravi posao.

## Izvori

- [NOAA — Yaupon Beach Tide Station Note, 1996](https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf)
- [NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide](https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf)
- [NOAA — Guidance for Capturing Water Levels, 2025](https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf)
- [U.S. Geological Survey — How the USGS Monitors Water](https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water)
- [U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment](https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf)
- [Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System](https://www.sciencedirect.com/science/article/pii/S0920548922000113)
- [U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
