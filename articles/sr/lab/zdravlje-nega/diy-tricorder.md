---
title: "Uradi-sam trikorder"
slug: "diy-tricorder"
conceptId: "diy-tricorder"
description: "Uradi-sam trikorder može biti koristan obrazovni višesenzorski instrument kada svako očitavanje tretira kao merenje sa uslovima i neizvesnošću — a ne kao automatsku zdravstvenu dijagnozu."
excerpt: "Najteži deo uradi-sam trikordera nije smestiti više senzora u kućište. Teže je znati kojim brojevima verovati, koji pokazuju samo trend, kada položaj menja rezultat i gde obrazovni instrument mora da stane pre zdravstvene odluke."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "praćenje-zivotne-sredine"
year: 2007
region: "North America"
country: "Canada"
originCountries: ["Canada"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2007 — Peter Jansen dokumentuje početak razvoja Science Tricorder Mark 1 u proleće 2007. dok je bio na McMaster University u Hamiltonu, Ontario; to je dokumentovani milestone Tricorder Project-a, ne tvrdnja o prvom tricorder-inspirisanom DIY uređaju ikada"
originDisplay: "Kanada — dokumentovani razvojni kontekst Tricorder Project-a na McMaster University, bez tvrdnje o univerzalnom poreklu svih uradi-sam trikordera"
tags: ["zdravlje", "senzori", "savremene metode", "bezbednost", "uradi sam"]
coverImage: "/images/sr/lab/zdravlje-nega/diy-tricorder/cover.webp"
coverImageAlt: "Uradi-sam trikopter"
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UQ0_3EDFNVc"
  title: "Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build"
  description: "Povezani video pod naslovom Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build. Izvorni autor, snimak, delovi, kalibracija i performanse nisu nezavisno provereni. Naslov opisuje makerski uređaj inspirisan trikorderom, a ne potvrđen medicinski skener. Očitavanja senzora zahtevaju zasebnu kalibraciju i ne dokazuju kliničku preciznost, dijagnozu ili bezbednost za pacijente."
  url: "https://www.youtube.com/watch?v=UQ0_3EDFNVc"
related: []
readTime: 11
sources:
  - title: "The Tricorder Project — About and Development History"
    url: "https://www.tricorderproject.org/about.html"
  - title: "The Tricorder Project — Science Tricorder Mark 2"
    url: "https://tricorderproject.org/tricorder-mark2.html"
  - title: "U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols"
    url: "https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols"
  - title: "U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors"
    url: "https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors"
  - title: "U.S. FDA — General Wellness: Policy for Low Risk Devices"
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices"
  - title: "U.S. FDA — Pulse Oximeter Basics"
    url: "https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics"
  - title: "Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist"
    url: "https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html"
  - title: "U.S. CPSC — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
howToHeading: "Kako napraviti i pustiti u rad obrazovni trikorder"
---


<aside class="article-warning" role="note"><strong>Ovo je obrazovni projekat merenja, a ne medicinski, radno-bezbednosni, radijaciono-bezbednosni ili regulatorni instrument.</strong> Koristite ga za učenje ponašanja senzora i posmatranje trendova u okolini. Nemojte njegova očitavanja koristiti za dijagnozu bolesti, proveru povišene telesne temperature, odluku da li treba tražiti medicinsku pomoć, potvrdu da je vazduh bezbedan ili odluku o izloženosti. Ako dodate senzor okrenut ka telu, njegov broj i dalje zahteva validaciju odgovarajuću toj medicinskoj nameni. Za prenosivo napajanje koristite kompletan zaštićen baterijski paket i kompatibilan sistem punjenja, ne pojedinačne litijum-jonske ćelije.</aside>

Najlakši deo uradi-sam trikordera jeste da ekran prikaže brojeve. Teži deo je utvrditi šta ti brojevi zapravo znače. Pet senzora može za nekoliko minuta da prikaže pet vrednosti koje deluju veoma precizno. Ali jedan možda zagreva sam sebe unutar kućišta, drugi uzorkuje ustajao vazduh, treći prikazuje izvedeni indeks umesto direktnog merenja, a četvrti samo ponavlja poslednju validnu vrednost nakon prekida komunikacije.

Zato koristan trikorder treba manje da liči na naučnofantastičnu kutiju za dijagnozu, a više na malu laboratoriju za merenje. Najbolje pitanje nije **„koliko stvari mogu da merim?“**, već **„šta mora da bude tačno da bi ovo očitavanje bilo dovoljno pouzdano za odluku koju želim da donesem?“**

## Ekran je najlakši deo

Prenosivi senzorski uređaj obično ima četiri tehnička sloja:

- senzore koji reaguju na fizičku ili hemijsku veličinu;
- kontroler, na primer ploču iz porodice ESP32;
- firmver koji pretvara, označava, čuva ili šalje očitavanja; i
- ekran ili uređaj za beleženje podataka koji rezultat čini vidljivim.

Korisnik uglavnom vidi samo poslednji sloj. Ekran može da prikaže „23,4 °C“, „612 ppm“ ili „97%“ potpuno istim samouverenim fontom, iako te vrednosti mogu imati sasvim različitu neizvesnost, istoriju kalibracije, vreme odziva ili značenje. Zato pravi problem nije samo elektronika.

To je **poreklo i obrada merenja**: odakle vrednost dolazi, pod kojim uslovima, kako ju je softver obradio, koliko je stara i za šta je uopšte validna.

<span id="2007-dokumentovani-open-science-milestone-trikordera" aria-hidden="true"></span>

<span id="2007-dokumentovani-prekretnica-otvorene-nauke-trikordera" aria-hidden="true"></span>

## 2007: dokumentovana prekretnica u razvoju trikordera otvorene nauke

Univerzalni „prvi uradi-sam trikorder“ nije potvrđen. Postoji, međutim, dobro dokumentovana prekretnica. Peter Jansen navodi da je osnovao Tricorder Project dok je kao student postdiplomskih studija proučavao neuronsko računanje i kognitivno modelovanje na McMaster University u Hamiltonu, Ontario, Kanada, i da je razvoj Science Tricorder Mark 1 počeo u **proleće 2007.**

Zato je **2007 / Kanada** potkrepljen istorijski orijentir. To nije tvrdnja da nijedan hobista ili inženjer ranije nije napravio uređaj inspirisan trikorderom. Projekat je važan zato što je njegova namena od početka bila šira od izrade rekvizita: spojiti mnogo pristupačnih senzora u ručni instrument i vizuelizovati pojave poput temperature, magnetizma i pritiska.

Kasniji Science Tricorder Mark 2 tu ideju je proširio.

## Deset senzora i dalje nije deset pouzdanih merenja

Mark 2 prototip imao je **deset vrsta senzorskih merenja**, podeljenih u atmosfersku, elektromagnetnu i prostornu grupu. Ta širina je impresivna, ali ista projektna stranica je korisna i zato što otvoreno beleži ograničenja i funkcije koje nisu bile testirane. To je odlična lekcija za savremeni projekat.

Senzor može fizički biti u kućištu, a da njegovo očitavanje nije jednako zrelo kao ostala.

| Klasa senzora | Korisno obrazovno pitanje | Šta može pokvariti odgovor |
| --- | --- | --- |
| Temperatura / vlažnost / pritisak | Kako se prostorija menja tokom dana? | Sopstveno zagrevanje, protok vazduha kroz kućište, prozori/sistemi grejanja, ventilacije i klimatizacije, kondenzacija, kalibracija |
| Svetlost / boja | Kako se osvetljenje menja između lokacija? | Spektar, ugao, otvor kućišta, saturacija |
| Čestice / gas | Da li se signal menja kada se pojavi poznati lokalni izvor? | Osetljivost na druge uticaje, vlažnost, zagrevanje, postepeno odstupanje očitavanja, putanja uzorkovanja, kalibracija |
| Udaljenost / blizina | Koliko je meta udaljena od senzora? | Reflektivnost, ugao, vidno polje, smetnje |
| Magnetno / inercijalno | Kako se polje ili pokret menja sa položajem? | Obližnja elektronika, stalna korekcija, orijentacija, uticaji trajno magnetisanih i lako magnetišućih materijala |
| Infracrvena temperatura | Kako se menja prividna površinska temperatura? | Emisivnost, udaljenost, vidno polje, temperatura okoline, veličina mete |

Poenta nije izbegavati višesenzorske uređaje.

Poenta je da svaki kanal nosi svoje uslove i nivo poverenja, umesto da kućište učini sve brojeve podjednako autoritativnim.

## Pet koraka između senzora i zdravstvene odluke

Za oblast zdravlja i nege je najvažnije jasno razdvojiti pet nivoa:

1. **Signal senzora** — vrednost registra, napon, broj impulsa, niz impulsa, spektar, slika ili drugi sirov odgovor.
2. **Merenje** — signal pretvoren u veličinu sa jedinicom.
3. **Karakterisano merenje** — ponašanje provereno u definisanim uslovima naspram odgovarajuće reference, uz poznate greške, postepeno odstupanje očitavanja, opseg, smetnje i odziv.
4. **Tumačenje** — šta ta vrednost može da znači za konkretno pitanje.
5. **Klinička ili bezbednosna odluka** — radnja vezana za bolest, terapiju, izloženost ili pitanje da li su osoba/prostor bezbedni.

DIY trikorder može biti odličan na nivoima 1 i 2. Uz disciplinovano testiranje, neki kanali mogu biti veoma korisni i na nivou 3 za obrazovna merenja i praćenje životne sredine. Opasan skok je kada se sa uverljivog broja na ekranu ide direktno na nivo 5.

Ni algoritam za objedinjavanje podataka više senzora ne nadoknađuje nedostajuće dokaze samo zato što proseči više kanala.

## Šta pripada obrazovnom trikorderu

Dobar prvi uređaj treba da odgovara na pitanja o okolini koja ostaju korisna i bez medicinske validacije.

Praktičan skup može imati:
- temperaturu okoline i relativnu vlažnost;
- barometarski pritisak;
- svetlost ili boju;
- opcioni PM senzor za posmatranje trenda;
- opcioni pokret, magnetno polje ili udaljenost; i
- ekran ili uređaj za beleženje podataka.

Tačni delovi su manje važni od dokumentacije.

Za svaki senzor zapišite:
- na koju fizičku veličinu stvarno reaguje;
- jedinicu;
- opseg;
- digitalni ili analogni interfejs;
- zahteve napajanja;
- potrebno vreme zagrevanja ili stabilizacije;
- poznate smetnje;
- da li daje direktnu veličinu ili proizvođački izveden indeks; i
- kako izgleda nevažeće očitavanje, zasićenje ili nedostatak podataka.

Ako izlaz ne možete da objasnite bez oslanjanja na boju ikonice na kontrolnoj tabli, taj kanal još nije spreman da vodi odluku.

## Zašto položaj može da promeni odgovor

EPA smernice za senzore kvaliteta vazduha naglašavaju nešto što važi mnogo šire: **položaj senzora deo je mernog sistema.** Senzoru vazduha treba slobodan protok. Senzor blizu lokalnog izvora zagađenja odgovara na drugo pitanje od senzora koji treba da predstavlja celu prostoriju ili naselje. Prozori, izlazi sistema za grejanje, ventilaciju i klimatizaciju, prečišćivači, zidovi, direktno sunce i elektronika koja greje mogu promeniti ono što stiže do senzora. Isto važi u ručnom trikorderu.

Senzor temperature i vlažnosti odmah iznad toplog procesora može delom meriti sam uređaj. Ulaz za uzorkovanje čestica iza ukrasne guste rešetke može reagovati sporo. Senzor svetlosti duboko u tamnom kućištu može gledati drugačije svetlosno polje od oka korisnika. Zato se kućište radi **nakon** što senzor pravilno radi na stolu. Ako se broj promeni nakon ugradnje, nemojte ga odmah „popravljati“ softverskom korekcijom.

Prvo pitajte da li je kućište promenilo ono što se meri.

## Kako napraviti i pustiti u rad obrazovni trikorder

1. **Definišite jedno nemedicinsko pitanje pre kupovine senzora.** Na primer: „Kako se temperatura, vlažnost i PM2.5 u ovoj sobi menjaju tokom dana?“ Jasno pitanje daje svrhu svakom kanalu.
2. **Izaberite dokumentovan kontroler i dokumentovane senzore.** Iz proizvođačke dokumentacije proverite napon, interfejs, adresu, opseg, vreme zagrevanja, poznate smetnje i značenje izlaza. Ne pretpostavljajte da dve senzorske pločice sa izvedenim priključcima sličnog naziva rade isto.
3. **Napravite mapu senzora.** Za svaki kanal zabeležite veličinu, jedinicu, magistralu/priključak/adresu, interval uzorkovanja, stanje zagrevanja, očekivani validni opseg, oznaku greške i potrebu za referencom/kalibracijom.
4. **Proveru na radnom stolu obavite preko USB-a ili drugog odgovarajućeg niskog napona.** Uvedite po jedan senzor pre baterije i kućišta. Isključen modul mora da pokaže jasnu grešku, ne uverljivu podrazumevanu vrednost.
5. **Beležite sirove vrednosti i eksplicitne jedinice pre interpretacije.** Čuvajte identitet senzora, vremensku oznaku, verziju firmvera, sirovu ili minimalno obrađenu vrednost, jedinicu i status. Ne počinjite od etiketa „dobro / loše / zdravo“.
6. **Proverite svako merenje naspram odgovarajuće reference gde je moguće.** Kod senzora vazduha postavljanje uz referentni instrument i definisani uslovi vrede više od poređenja dva nasumična potrošačka uređaja. Za jednostavnije kanale proverite više tačaka u ciljnom opsegu. Beležite uslove umesto izmišljanja univerzalnog faktora korekcije.
7. **Ugradite senzore u kućište bez uništavanja merenja.** Sačuvajte protok vazduha i optičke otvore, odvojite izvore toplote od senzora okoline kada je moguće i pazite da kabl, zid, rešetka ili ekran ne blokiraju putanju merenja.
8. **Prikažite kvalitet podataka.** Uvedite stanja: zagrevanje, nije kalibrisan, zastareo podatak, zasićenje, prekid veze, van opsega ili prekoračen rok referentne provere. Prazno polje ili upozorenje bolje je od smirujućeg broja kopiranog iz poslednjeg validnog uzorka.
9. **Uradite ponovljiv test puštanja u rad.** Sa konačnim kućištem ponovite proveru uz referentni instrument, zabeležite identifikator senzora, položaj, firmver/konfiguraciju i poznata ograničenja, i proverite šta se dešava pri resetu, punom skladištu podataka, gubitku mreže i isključenom senzoru.
10. **Prenosivo napajanje dodajte poslednje.** Kada je žični sistem stabilan, koristite kompletan zaštićen baterijski paket i kompatibilan sistem punjenja. Ponovo proverite temperaturu kućišta, resetovanja i postepeno odstupanje očitavanja senzora na bateriji. Ne gradite uređaj oko pojedinačnih 18650 ćelija izvađenih iz baterijskog paketa.

Rezultat nije „medicinski validiran“.

Za obrazovni projekat dobija se nešto korisnije: uređaj čija su ograničenja vidljiva i čija merenja mogu da se ponove.

<span id="failure-mora-da-bude-vidljiv" aria-hidden="true"></span>

<span id="greška-mora-da-bude-vidljiv" aria-hidden="true"></span>

## Greška mora da bude vidljiva

Dobar merni interfejs ponekad treba da odbije da pokaže broj.

To zvuči manje impresivno od SF ekrana, ali je jedna od najvažnijih dizajnerskih odluka.

**Loš prikaz greške:** senzor čestica prestane da komunicira, a ekran nastavi „PM2.5 = 4 µg/m³“.

**Bolji prikaz greške:** ekran pokaže „PM2.5 — zastareo podatak / prekinuta komunikacija sa senzorom / poslednji validni uzorak 14:32“.

Drugi interfejs je manje lep, ali se mnogo bezbednije tumači.

Korisna stanja greške uključuju:
- zagrevanje;
- senzor nije povezan;
- zastareo uzorak;
- zasićenje;
- van opsega;
- nepoznat status kalibracije/referentne provere;
- sat nije sinhronizovan;
- skladište podataka je puno;
- baterija je pri kraju; i
- nedostupan algoritam jer je ulazni kanal otkazao.

Instrument namenjen primeni bliskoj zdravstvu ne treba da pretvara nedostatak dokaza u smirujuću sigurnost.

## Kalibracija nije „namesti broj da se poklopi“

Čest hobi postupak je staviti DIY senzor pored drugog uređaja, izračunati razliku i zauvek dodavati tu korekciju. Ponekad je takva korekcija korisna. Ali jedno poklapanje ne dokazuje tačnost kroz ceo opseg, različite uslove ili vreme.

EPA za pristupačne senzore kvaliteta vazduha naglašava definisane pokazatelje učinka, terensku i laboratorijsku procenu, referentne instrumente i testiranje prilagođeno konkretnoj primeni. Njihove ciljne performanse odnose se na **dopunsko i informativno praćenje koje nije namenjeno regulatornim odlukama**, a ne predstavljaju prečicu do regulatorne ekvivalencije. Korekcija razvijena napolju takođe ne mora da važi unutra, jer se menjaju mešavina polutanata, vlažnost, temperatura, protok vazduha i interferencije.

Zapis o kalibraciji zato treba da kaže:
- koja referenca je korišćena;
- datum;
- uslove;
- opseg;
- da li se primenjuje stalna korekcija, promena nagiba kalibracione krive ili složeniji postupak;
- verziju firmvera;
- stanje kućišta/položaja; i
- kada proveru treba ponoviti.

Ako promenite kućište, senzor, firmver ili metod uzorkovanja, stara karakterizacija možda više ne opisuje isti instrument.

## Šta se menja kada senzor dodiruje telo

Onog trenutka kada je senzor usmeren ka telu, broj može da izgleda medicinski čak i kada projekat nije. Pulsna oksimetrija je dobar primer. FDA objašnjava da na tačnost pulsnih oksimetara mogu uticati loša cirkulacija, pigmentacija i debljina kože, temperatura kože, trenutna upotreba duvana i lak za nokte. FDA takođe razlikuje medicinske pulsne oksimetre od proizvoda za opšte blagostanje i sport koji nisu evaluirani na isti način za kliničko odlučivanje.

To razotkriva čestu prečicu:

**dodavanje SpO2 modula ne stvara medicinski trikorder.**

Isti princip važi za temperaturu kože, signale nalik EKG-u, optičko merenje srčane frekvencije ili izvedene ocene „stresa“, „oporavka“ i „zdravlja“.

DIY projekat može prikazati fiziološki signal radi učenja, ali to ne daje granične vrednosti za dijagnozu, terapiju ili odluku o traženju medicinske pomoći.

<span id="general-wellness-nije-dijagnoza" aria-hidden="true"></span>

## Opšte blagostanje nije dijagnoza

U Sjedinjenim Državama FDA u smernicama General Wellness iz **januara 2026.** razlikuje proizvode niskog rizika koji podržavaju zdrav životni stil od funkcija namenjenih dijagnozi, lečenju, ublažavanju, prevenciji ili tretmanu bolesti/stanja. To je američki regulatorni kontekst, ne univerzalno globalno pravilo. Ali daje korisnu dizajnersku granicu.

Uporedite:

- „U sobi je popodne bilo toplije i vlažnije.“
- „Dehidrirani ste.“

Prvo je direktno opažanje okoline.

Drugo je zdravstveni zaključak koji ti senzori nisu dokazali.

Isto važi za:
- „optički signal pulsa je detektovan“ naspram „srčani ritam je normalan“;
- „površinska temperatura se promenila“ naspram „nema povišene temperature“;
- „signal čestica je niži nego juče“ naspram „vazduh je bezbedan“.

Dobar softver trikordera čuva te razlike umesto da ih sakrije iza jedne objedinjene ocene zdravlja.

## Granice baterije i kućišta

Prenosivi instrument može da otkaže mehanički jednako kao statistički.

CPSC posebno upozorava na pojedinačne 18650 litijum-jonske ćelije izvađene iz baterijskih paketa zbog izloženih terminala, nedostatka zaštite, kratkog spoja, neodgovarajućeg punjenja i mogućeg nekontrolisanog samouzagrevanja.

Za prenosivi trikorder:
- razvoj počnite na USB-u ili laboratorijskom izvoru napajanja;
- koristite kompletan zaštićen baterijski paket;
- koristite kompatibilan punjač;
- obezbedite rasterećenje kablova od zatezanja;
- sprečite dodir metalnih predmeta sa terminalima;
- ne zatvarajte bateriju uz topao procesor/regulator; i
- prestanite da koristite baterijski paket koji otiče, curi, pregreva se, neobično miriše ili je fizički oštećen.

Kućište utiče i na podatke.

Otpornost na vremenske uslove, zaštita od prodora vode i prašine, otpornost na udarce, kontakt sa kožom, zapaljivost i izloženost UV zračenju su posebne inženjerske tvrdnje. 3D-printovano kućište ih ne dobija automatski.

<span id="održavanje-i-provenance-podataka" aria-hidden="true"></span>

<span id="održavanje-i-poreklo-i-obrada-podataka" aria-hidden="true"></span>

## Održavanje i sledljivost podataka

Trikorder postaje manje pouzdan kada mu nestane istorija.

Čuvajte jednostavan zapis o uređaju:
- reviziju kontrolera/ploče;
- proizvođača i kataloški broj senzora;
- serijski broj/identifikator senzora gde postoji;
- verziju firmvera i konfiguracije;
- reviziju kućišta;
- datum kalibracije/referentne provere;
- beleške o položaju;
- poznate nevažeće kanale; i
- istoriju zamene.

Izvezeni podaci treba da sadrže dovoljno metapodataka da se merenje kasnije objasni. CSV sa samo „23,4“ je slab dokaz. Zapis „23,4 °C, senzor X, firmver Y, lokacija Z, važeći status, kućište B, vreme merenja, datum provere kalibracije“ mnogo je korisniji.

Održavanje uključuje i čišćenje ulaznih otvora prema dokumentaciji senzora, proveru konektora, ponavljanje referentnog poređenja nakon izmene senzora/kućišta i dokumentovanje postepenog odstupanja očitavanja umesto tihog prepisivanja starih podataka.

## DIY Tricorder i MobileLAMP rešavaju različite probleme

MobileLAMP je zaseban koncept sa drugačijim tehničkim opsegom. Njihove tehničke uloge treba jasno razlikovati. Uradi-sam trikorder je **višesenzorska merna platforma**. Glavna pitanja su merenje, kalibracija, položaj senzora, merna nesigurnost, kvalitet podataka i tumačenje.

MobileLAMP je **platforma za inkubaciju molekularnog testa**. Tamo su ključni amplifikacija nukleinskih kiselina, test za određenu ciljnu sekvencu, kontrola kontaminacije, kontrolni uzorci i dijagnostička validacija. Senzor temperature u trikorderu ne čini ga molekularnim dijagnostičkim uređajem. LAMP grejni blok sa testom ne postaje opšti senzorski sistem za praćenje životne sredine.

Ta podela sprečava da se koncepti sliju u neodređenu temu „prenosive zdravstvene tehnologije“.

## Šta treba zapamtiti

Koristan DIY trikorder treba da učini neizvesnost lakšom za uočavanje, ne lakšom za zaboravljanje.

Najbolji uređaj nije nužno onaj sa najviše ikonica senzora.

Bolji je onaj kod kog znate:
- šta svaki kanal meri;
- koji uslovi ga menjaju;
- koliko je očitavanje staro;
- koja referenca je korišćena;
- kako izgleda greška; i
- koje odluke uređaj **nije** kvalifikovan da donosi.

Dokumentovani razvoj Tricorder Project-a daje ovom konceptu jasan istorijski orijentir: **2007, Kanada**.

Ali najkorisnija savremena lekcija je jednostavnija:

**senzor može učiniti nevidljivu pojavu vidljivom, a da tumačenje zbog toga ne postane automatski tačno.**

## Izvori

- [The Tricorder Project — About and Development History](https://www.tricorderproject.org/about.html)
- [The Tricorder Project — Science Tricorder Mark 2](https://tricorderproject.org/tricorder-mark2.html)
- [U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols](https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols)
- [U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors](https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors)
- [U.S. FDA — General Wellness: Policy for Low Risk Devices](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices)
- [U.S. FDA — Pulse Oximeter Basics](https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics)
- [Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html)
- [U.S. CPSC — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
