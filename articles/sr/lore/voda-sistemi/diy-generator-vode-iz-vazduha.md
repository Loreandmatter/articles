---
title: "DIY generator vode iz vazduha — bezbedan kondenzacioni test"
slug: "diy-generator-vode-iz-vazduha"
conceptId: "diy-generator-vode-iz-vazduha"
description: "Napravite nepitki test sistema za vodu iz vazduha oko neizmenjenog odvlaživača: pratite put od vlažnog vazduha do kondenzata, merite litre po kWh, dijagnostikujte mali prinos i razumite zašto kondenzat nije automatski bezbedan za piće."
excerpt: "Koristan DIY nije kućno pravljenje rashladnog kruga. To je kontrolisan kondenzacioni ogled: fabrički zatvoren odvlaživač, čist odvod, izmeren prinos, izmerena energija i jasna granica da voda nije za piće."
legacyCategory: "voda"
era: "lore"
topic: "voda-sistemi"
subcategory: "water harvesting"
year: 1943
yearDisplay: "1943 — Bernard Granville u SAD podnosi patent za uređaj koji hladi vazduh ispod tačke rose i odvodi nastali kondenzat; rani dokumentovani uređaj za aktivno sakupljanje vode iz atmosfere, ne poreklo rose ili svih metoda vode iz vazduha"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Sjedinjene Države — Granvilleova prijava iz 1943. koristi se kao rani dokumentovani kondenzacioni uređaj za dobijanje vode iz vazduha; pasivna rosa, magla i kasniji sorpcioni sistemi imaju zasebne istorije"
originCanonical: true
tags: ["voda", "vodni sistemi", "voda iz vazduha", "DIY", "kondenzacija", "odvlaživač", "sakupljanje vode"]
coverImage: "/images/sr/lore/voda-sistemi/diy-generator-vode-iz-vazduha/cover.webp"
coverImageAlt: "Neizmenjeni odvlaživač skuplja nepitki kondenzat za merenje; prikupljena voda nije za piće."
gallery: []
sources:
  - title: "Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air"
    url: "https://patents.google.com/patent/US2409624A/en"
  - title: "U.S. EPA — Technical Brief: Atmospheric Water Generation Technology"
    url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XZDN.txt"
  - title: "U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality"
    url: "https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997"
  - title: "WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda"
    url: "https://www.who.int/publications/i/item/9789240121225"
  - title: "WHO — Guidelines for Drinking-water Quality: Small Water Supplies"
    url: "https://www.who.int/publications/i/item/9789240088740"
  - title: "ENERGY STAR — Dehumidifiers"
    url: "https://www.energystar.gov/products/dehumidifiers"
  - title: "Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems"
    url: "https://doi.org/10.1016/j.rineng.2026.110278"
  - title: "U.S. EPA — Section 608 Technician Certification"
    url: "https://www.epa.gov/section608/section-608-technician-certification"
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-10-05T00:00:00.000Z"
featured: false
video:
  youtubeId: "ksOr7lX_RVU"
  title: "DIY Atmospheric Water Generator"
  description: "Povezani video služi kao kontekst za kondenzaciju vlage iz vazduha, ali konkretni kadrovi, uređaj i mere zaštite nisu nezavisno provereni u ovoj reviziji. Kondenzat improvizovanog odvlaživača nije potvrđeno pitka voda i može sadržati mikroorganizme i hemikalije. Ovo je eksperiment sa vodom koja nije za piće; ne otvarajte niti prepravljajte rashladni krug i ne zaobilazite električne zaštite."
  url: "https://www.youtube.com/watch?v=ksOr7lX_RVU"
related: ["generatori-vode-iz-vazduha"]
readTime: 12
---


<aside class="article-warning" role="note">
<strong>Ovaj projekat je nepitki kondenzacioni eksperiment, a ne samogradnja sistema za pijaću vodu.</strong> Odvlaživač ili rashladni uređaj ostavite fabrički zatvoren i koristite ga samo na način koji dozvoljava proizvođač. Ne otvarajte, ne secite, ne punite i ne prepravljajte rashladni krug i ne zaobilazite uzemljenje, poklopce, plovak ili druge električne zaštite. Atmosferski kondenzat nije sterilan i može preuzeti hemikalije iz vazduha, metale, mikroorganizme i kontaminaciju sa izmenjivača, posude, creva ili rezervoara. Nemojte ga piti, koristiti za kuvanje ili oralnu higijenu, sipati u ovlaživač/nebulizator niti proglašavati pijaćim na osnovu izgleda, aktivnog uglja ili UV lampe.
</aside>

Odvlaživač već radi ono što je zanimljivo u ovom ogledu: vlagu iz vazduha pretvara u kapljice koje možete sakupiti. Pratićete ih od hladnog izmenjivača do merne posude, a zatim uporediti količinu vode sa potrošenom električnom energijom. Rashladni sistem ostaje fabrički zatvoren, a sakupljena voda nije za piće.

**okolni vazduh → usis → hladna površina isparivača → kondenzaciona posuda → odvodno crevo → merna posuda → odlaganje ili posebno odobrena nepitka namena**

<span id="ovaj-članak-i-generatori-vode-iz-vazduha-imaju-različit-posao" aria-hidden="true"></span>

Za ovaj ogled dovoljni su ispravan odvlaživač, predviđeni odvod, merna posuda i merač energije.

<span id="voda-je-već-u-vazduhu--ali-nije-svuda-ima-jednako" aria-hidden="true"></span>

Poređenje kondenzacije i sorpcije i procenu celog puta vode daje [Generatori vode iz vazduha](/sr/lore/voda-sistemi/generatori-vode-iz-vazduha/); ovaj ogled meri vodu i energiju neoštećenog uređaja, a kondenzat ostaje van upotrebe za piće.

## Kondenzacija i klima

Relativna vlažnost nije direktan broj litara koje čekaju da budu sakupljene. Topao vazduh može sadržati više vodene pare od hladnog. Ista relativna vlažnost pri dve različite temperature zato može značiti veoma različitu apsolutnu količinu vode.

Kondenzacioni AWG mora da uradi dve stvari:
1. provuče dovoljno vlažnog vazduha preko izmenjivača;
2. ohladi deo vazduha ili površinu ispod **tačke rose**.

Kada je površina ispod tačke rose, deo pare prelazi u tečnu vodu. To je isti fizički događaj kao na hladnom piću, klima-uređaju ili isparivaču odvlaživača. Ali „može da kondenzuje“ ne znači „proizvodi korisnu vodu efikasno“.

<h3 id="zašto-prinos-naglo-pada-u-lošim-uslovima">Klima i prinos</h3>

Eksperimentalni sistem može izgledati odlično po vlažnom danu, a razočaravajuće sutra.

### Manje vlage je dostupno

Suv vazduh jednostavno sadrži manje vode za povrat.

### Potrebno je dublje hlađenje

Niža tačka rose znači da površina mora biti hladnija pre nego što kondenzacija krene.

### Mraz postaje usko grlo

Ako površina padne ispod smrzavanja, voda može ostati kao led umesto da otiče. Uređaj tada zaustavlja ili obrće deo ciklusa radi odmrzavanja.

### Odbacivanje toplote menja prostoriju

Odvlaživač vraća latentnu toplotu uklonjene vode plus sopstvenu električnu energiju nazad u prostor. U zatvorenoj sobi to može podići temperaturu i promeniti kasniji deo testa.

<h3 id="humidistat-smanjuje-runtime">Regulator vlažnosti skraćuje vreme rada</h3>

Kako se vazduh suši, kompresor može sve kraće da radi. To je normalno ponašanje odvlaživača, ali znači da marketinški „24 h kapacitet“ nije isto što i kontinuirana proizvodnja u vašem prostoru.

<span id="zašto-je-odvlaživač-prava-diy-granica" aria-hidden="true"></span>

## Delovi i priprema

Kompletan rashladni krug sadrži:
- kompresor;
- rashladni fluid;
- isparivač;
- kondenzator;
- ventilatore;
- električnu kontrolu;
- cevi i spojeve pod pritiskom;
- zaštitu od pregrevanja i preopterećenja.

Ponovna izgradnja tog sistema od polovnih delova više nije jednostavan projekat sa vodom. Prenosivi odvlaživač već zatvara rashladne i električne rizike u fabrički testiran uređaj čiji je posao upravo uklanjanje vode iz vazduha.

DIY deo zato može ostati **izvan** zapečaćenog jezgra:
- izbor mesta;
- odvod kondenzata kroz predviđeni priključak;
- merna posuda;
- beleženje temperature i vlažnosti;
- merenje vode i energije.

Fabrički uređaj obavlja rashladni deo, a vi pratite i merite put vode i energije.

<h3 id="delovi-za-nepitki-testni-sistem">Delovi i materijali</h3>

Koristite:
- ispravan prenosivi odvlaživač sa originalnom posudom ili proizvođačevim priključkom za neprekidni odvod;
- predviđeno odvodno crevo ili kompatibilnu zamenu;
- čistu, stabilnu, po mogućnosti pokrivenu mernu posudu;
- termometar/higrometar;
- utični merač energije odgovarajuće struje i lokalnog napona;
- menzuru ili vagu za proveru sakupljene vode;
- oznaku **NIJE ZA PIĆE**;
- svesku ili tabelu za vreme, temperaturu, RH, zapreminu vode i energiju.

Opciono:
- kratko providno parče odvodnog creva, ako je kompatibilno;
- sekundarnu tacnu za slučajno prosipanje.

Ne dodajte:
- kućno pravljen rashladni krug;
- otvoreno Peltier ožičenje u mokroj zoni;
- improvizovanu UV obradu;
- filter za pijaću vodu kao „dokaz“ bezbednosti;
- otvoren rezervoar za dugo čuvanje.

<h3 id="kompresor-ili-peltier-manji-projekat-nije-automatski-lakši">Kompresor ili Peltier</h3>

Termoelektrični modul deluje jednostavno jer nema rashladni fluid.

Ali ceo sistem i dalje traži:
- hladni izmenjivač;
- veliki hladnjak sa tople strane;
- prinudni protok vazduha;
- upravljanje kondenzatom;
- električnu energiju;
- izolaciju protiv neželjenog prenosa;
- zaštitu ožičenja od kondenzata.

Pregledi tehnologija iz 2026. uključuju termoelektriku kao jednu AWG opciju, ali efikasnost i odbacivanje toplote ostaju fundamentalna ograničenja. Mali termoelektrični modul sam po sebi ne pokazuje koliki će biti učinak celog sistema. Ako je cilj da pratite vodu i energiju, neizmenjen odvlaživač je čistiji eksperiment.

<span id="napravite-put-vode-ne-novi-rashladni-krug" aria-hidden="true"></span>

## Napravite put vode

### 1. Izaberite lokaciju testa

Koristite čist unutrašnji prostor u kome proizvođač dozvoljava rad uređaja.

Držite ga dalje od:
- para boje, rastvarača i goriva;
- izduvnih gasova sagorevanja;
- gustog dima;
- aktivnog brušenja i prašine;
- prskanja pesticida;
- zona prskanja vodom.

Vazduh je deo izvora vode. EPA rad o AWG sistemima napominje da se isparljiva organska jedinjenja iz vazduha mogu rastvoriti u kondenzatu. Poštujte potrebne razmake oko usisa i izlaza toplog vazduha.

### 2. Koristite normalan odvodni put

Koristite:
- originalnu posudu; ili
- odobren priključak za neprekidni odvod.

Ako se odvod oslanja na gravitaciju, crevo mora stalno da pada. Izbegnite petlje i visoke tačke koje zadržavaju vodu. Ne bušite uređaj da biste napravili novi odvod.

### 3. Dodajte mernu posudu

Postavite je ispod odvoda i tako da se ne može lako prevrnuti. Otvor držite što manjim i zaštićenijim, ali bez zatvaranja creva u sistem pod pritiskom.

Jasno označite:

**ATMOSFERSKI KONDENZAT — NIJE ZA PIĆE**

Ne ostavljajte ga tamo gde bi ga dete ili druga osoba mogla zameniti za pijaću vodu.

### 4. Beležite uslove vazduha

Zapišite:
- unutrašnju temperaturu;
- relativnu vlažnost;
- vreme početka.

Ti brojevi su ključni jer se i dostupna količina vode i potrebna energija hlađenja menjaju sa uslovima vazduha. Topao, vlažan dan ne treba direktno porediti sa hladnim, suvim danom kao da se promenio samo uređaj.

### 5. Merite električnu energiju

Uređaj povezujte samo preko ispravnog merača energije dimenzionisanog za njegovu snagu i lokalnu mrežu. Ne koristite improvizovane adaptere ili produžne spojeve koji su protiv uputstva uređaja. Zapišite početno stanje kWh.

### 6. Pokrenite fiksni period posmatranja

Pustite uređaj da radi normalno. Ne zaobilazite regulator vlažnosti, prekidač sa plovkom, kontrolu odmrzavanja ili logiku ventilatora.

Beležite:
- ukupno vreme;
- temperaturu/RH u razumnim intervalima;
- da li kompresor ciklira;
- vidljiv odvod vode;
- mraz i odmrzavanje;
- završnu zapreminu;
- završno očitanje energije.

### 7. Izračunajte dve najvažnije metrike

Prvo:

**prinos vode = sakupljeni litri ÷ sati**

Drugo:

**izmerena efikasnost vode = sakupljeni litri ÷ potrošeni kWh**

ENERGY STAR koristi srodan **Integrated Energy Factor (L/kWh)** za standardizovano testiranje odvlaživača. Vaš test nije ENERGY STAR procedura, ali L/kWh je veoma koristan za poređenje sopstvenih testova. Nemojte direktno porediti kućni rezultat sa sertifikovanim IEF bez napomene da se temperatura, vlažnost, udeo vremena rada i metod razlikuju.

### 8. Završite pražnjenjem i čišćenjem

Ne čuvajte sirov kondenzat topao između ponovljenih testova. Posudu ispraznite, a dostupne mokre delove očistite i osušite prema uputstvu uređaja i posude. EPA AWG istraživanja su pokazala da kondenzat nije sterilan i da mikrobi mogu rasti u mokrim vodovima i skladištu.

<span id="šta-vam-brojevi-stvarno-govore" aria-hidden="true"></span>

## Merenje i rešavanje problema

Jedan test može dati više litara, ali i potrošiti mnogo više energije. Zato su **litri dnevno sami po sebi slaba metrika**.

Koristan dnevnik drži najmanje četiri stvari zajedno:

| Uslov | Zašto je važan |
|---|---|
| Temperatura | Menja koliko pare vazduh može nositi i rashladno opterećenje |
| Relativna vlažnost | Menja dostupnu vlagu i tačku rose |
| Sakupljeni litri | Pokazuje stvarni izlaz |
| Potrošeni kWh | Pokazuje energetski trošak tog izlaza |

Pregledna literatura iz 2026. naglašava isto: klima, odbacivanje toplote, dizajn hladne površine, odvod, mraz, kontrole i energetski račun zajedno određuju učinak.

<h3 id="dijagnostička-tabela-za-slab-test">Rešavanje problema</h3>

| Simptom | Prvo sistemsko pitanje |
|---|---|
| Nema vode | Da li su temperatura/RH dovoljni da se dostigne tačka rose i pokrene kompresor? |
| Voda se pojavljuje povremeno | Da li regulator vlažnosti normalno ciklira ili uređaj radi odmrzavanje? |
| Voda ostaje u internoj posudi | Da li je crevo za neprekidni odvod spojeno i stalno u padu? |
| Prinos pada tokom istog testa | Da li se prostor suši ili mraz/odmrzavanje ograničava rad? |
| Mnogo L/dan, ali loš L/kWh | Da li je uređaj neefikasan, prečesto se uključuje i isključuje ili loše odbacuje toplotu? |
| Miris ili sluz | Da li voda stoji između testova? |
| Curenje oko uređaja | Zaustavite test i popravite predviđeni put odvoda |

Cilj je da dijagnostikujete **put vode i energije**, a ne da „podešavate“ rashladni krug.

<span id="sakupljena-voda-nije-destilovana-voda" aria-hidden="true"></span>

## Kvalitet vode i čišćenje

Hlađenje pare iz vazduha ponekad se pogrešno naziva „destilacijom vazduha“. Kod destilacije se postojeća voda namenski kuva i para kondenzuje u kontrolisanom putu.

AWG, nasuprot tome, provlači **velike količine spoljnog/unutrašnjeg vazduha** preko površina na kojima mogu biti:
- prašina;
- isparljiva hemijska jedinjenja;
- mikroorganizmi;
- produkti korozije;
- ostaci proizvodnje ili čišćenja;
- biofilm u mokrim odvodima i posudama.

EPA evaluacija je pokazala da kondenzat može hemijski izgledati dobro, a ipak imati povišene heterotrofne bakterije. Zaključak je jasan: atmosferski kondenzat nije sterilan i pre pijaće namene zahteva odgovarajuću obradu i verifikaciju. Zato se ovaj DIY postupak zaustavlja na **nepitkom merenju**.

<h3 id="zašto-aktivni-ugalj-ili-uv-ne-zatvaraju-pijaći-rizik">Filteri i granice pitke vode</h3>

Različite tehnologije rešavaju različite probleme. Aktivni ugalj može smanjiti određene organske kontaminante u zavisnosti od medijuma, opterećenja i kontaktnog vremena. UV može inaktivirati osetljive mikroorganizme samo uz odgovarajuću dozu, transparentnost vode, stanje lampe i hidrauliku.

Nijedna pojedinačna komponenta ne dokazuje da:
- su metali pod kontrolom;
- su sve hemikalije uklonjene;
- naknadno skladištenje ostaje čisto;
- sistem ispunjava lokalne propise za pijaću vodu.

WHO smernice zato insistiraju na preventivnom upravljanju rizikom, planu bezbednosti vode i verifikaciji, a ne na pretpostavci da jedna komponenta čini nepoznatu vodu bezbednom. Tokom ovog eksperimenta kondenzat ostaje voda koja nije za piće, od sakupljanja do merenja i odlaganja.

<h3 id="čišćenje-je-deo-puta-vode">Čišćenje sistema</h3>

Mokre površine nisu samo vodovodni pribor. One su deo izvora.

Put treba da bude:
- vidljiv gde je moguće;
- potpuno odvodljiv;
- pristupačan;
- bez trajno stajaće vode;
- održavan prema uputstvu.

Tražite:
- sluz;
- miris;
- zapušen odvod;
- koroziju posude ili pričvršćivača;
- prašinu na filteru/izmenjivaču;
- curenje prema električnim ili konstrukcijskim površinama.

Ako je prljav odvod, pranje samo završne posude ne čisti ceo put.

<span id="istorijski-marker-aktivna-kondenzaciona-naprava-iz-1943" aria-hidden="true"></span>

## Istorija i srodne metode

Fizika rose je drevna, a ljudi su hvatali atmosfersku vlagu mnogo pre električnih mašina. Za konkretnu liniju kondenzacionih uređaja koristan dokumentovan marker je patentna prijava Bernarda Granvillea iz **1943.**, kasnije objavljena kao US2409624A 1946.

Patent eksplicitno opisuje:
- guranje ambijentalnog vazduha kroz toplotno provodne prolaze;
- hlađenje tih prolaza ispod tačke rose;
- kondenzovanje vodene pare;
- odvod kondenzata u rezervoar.

Tadašnji rashladni metod je istorijski i nije model za savremeni DIY.

Važna je sistemska ideja:

**pokreni vazduh → ohladi ispod tačke rose → odvoji tečnu vodu → odvedi je**

Isti fizički lanac meri ovaj bezbedan test.

<h3 id="kako-se-ovo-razlikuje-od-magle-i-rose">Magla, rosa i sorpcija</h3>

Kondenzacioni AWG aktivno hladi vazduh ili površinu ispod tačke rose. Sakupljač magle ne stvara kondenzaciju; presreće tečne kapljice koje već postoje u magli i spaja ih na mreži. Pasivno sakupljanje rose radiativno hladi površinu i zavisi od vremena, ne od kompresora. Sorpcioni AWG vezuje paru u materijalu i kasnije je oslobađa tokom regeneracije. Sve tehnologije uzimaju vodu iz atmosfere, ali imaju različit energetski put, klimatske zahteve i održavanje.

<span id="granica-ovog-članka" aria-hidden="true"></span>

## Upotreba i ograničenja

Sistem koristite za poređenje testova pri različitim uslovima vazduha, posmatranje odvoda i merenje potrošnje energije po litru. Uz rezultat zabeležite temperaturu i vlažnost: dobar prinos tokom vlažnog popodneva malo govori o radu po hladnom, suvom danu. Ovo je ogled za merenje, a ne izvor pijaće vode. Po završetku ispraznite posudu i očistite dostupne mokre delove pre sledećeg testa.

### Zaključak

Dobar ogled dobijanja vode iz vazduha počinje praćenjem njenog puta:

**izmeri vazduh → koristi zapečaćen odvlaživač → vodi kondenzat vidljivo → meri litre → meri kWh → poredi uslove → čisti mokri put → drži izlaz nepitkim**

Tako „voda iz vazduha“ postaje merljiv sistem vode i energije, bez lažne tvrdnje da je kućni kondenzator sertifikovana naprava za pijaću vodu.

## Izvori

- [Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air](https://patents.google.com/patent/US2409624A/en)
- [U.S. EPA — Technical Brief: Atmospheric Water Generation Technology](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XZDN.txt)
- [U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality](https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997)
- [WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda](https://www.who.int/publications/i/item/9789240121225)
- [WHO — Guidelines for Drinking-water Quality: Small Water Supplies](https://www.who.int/publications/i/item/9789240088740)
- [ENERGY STAR — Dehumidifiers](https://www.energystar.gov/products/dehumidifiers)
- [Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems](https://doi.org/10.1016/j.rineng.2026.110278)
- [U.S. EPA — Section 608 Technician Certification](https://www.epa.gov/section608/section-608-technician-certification)
