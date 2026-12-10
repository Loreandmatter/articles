---
title: "Automatsko navodnjavanje bez struje"
slug: "automatsko-navodnjavanje-bez-struje"
conceptId: "automatsko-navodnjavanje-bez-struje"
description: "Samodejstvujuća hidraulična ram pumpa može da podiže vodu bez spoljnog motora, a povišeni rezervoar da napaja navodnjavanje gravitacijom. Naučite kako da izmerite protok, pad i visinu podizanja, procenite stvarni dotok, dimenzionišete rezervoar kao buffer i razlikujete čisto hidromehanički sistem od pametne automatizacije na baterije."
excerpt: "Hidraulična ram pumpa može da radi bez spoljnog pogona; Zigbee ventil ne može. Pouzdan off-grid sistem odvaja podizanje vode, skladištenje, hidrauliku zone i raspored zalivanja, pa meri svaki sloj umesto da sve nazove „zero-power”."
legacyCategory: "poljoprivreda"
era: "lore"
topic: "poljoprivreda"
subcategory: "navodnjavanje"
year: 1906
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
yearDisplay: "1906 — John Emery Lester u Nebraski podnosi američki patent za hidrauličnu ram pumpu koji eksplicitno navodi primenu u navodnjavanju; rani precizni irrigation-specific marker, a ne datum izuma navodnjavanja ili same ram pumpe"
originDisplay: "Sjedinjene Države — patent iz Nebraske iz 1906. dokumentuje vodom pogonjenu ram pumpu namenjenu navodnjavanju; samodejstvujuće jezgro ram pumpe je starije i vodi do francuskog dizajna Joseph-Michel Montgolfiera iz 1796."
originCanonical: true
tags: ["automatizacija", "navodnjavanje", "hidraulična ram pumpa", "gravitaciono navodnjavanje", "off-grid", "rezervoar", "raspored navodnjavanja"]
coverImage: "/images/sr/lore/poljoprivreda/automatsko-navodnjavanje-bez-struje/cover.webp"
coverImageAlt: "Dijagram hidrauličnog ram pumpnog sistema za navodnjavanje sa rezervoarom i Zigbee ventilima"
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
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-23T00:00:00.000Z"
video:
  youtubeId: "mpOE3XfoT5U"
  title: "How to Build a Hydraulic Ram Pump"
  description: "Povezani video o hidrauličnoj udarnoj pumpi koja podiže vodu bez elektromotora; cevovod, dotok i učinak nisu nezavisno provereni. Pumpa koristi energiju pada vode i ponavljane pritisne udare, pa rad bez motora ne znači rad bez pritiska ili energije. Koristite odgovarajuće atestirane delove, rasteretite pritisak pre servisa, proverite pravo korišćenja vode i preliv, a uzdignut rezervoar oslonite na konstrukciju za punu težinu."
  url: "https://www.youtube.com/watch?v=mpOE3XfoT5U"
featured: false
readTime: 14
---


<aside class="article-warning" role="note">
<strong>Ram pumpa nema motor, ali nema ni nulti pritisak.</strong> Njen ciklus namerno stvara ponavljane udare pritiska. Koristite cevi, ventile i spojnice predviđene za stvarne pritiske i poštujte granice proizvođača pumpe i komponenti. Pre servisa izolujte i rasteretite sistem. Povišeni rezervoar je veliko statičko opterećenje: oslonac mora biti projektovan za punu masu vode i lokalne uslove vetra, mraza i druge uticaje. Obezbedite kontrolisan preliv i odvodnju i proverite lokalne propise pre zahvatanja vode iz potoka, izvora ili drugog vodotoka.
</aside>

„Automatsko navodnjavanje bez struje” zvuči kao jedna tehnologija. U stvarnosti je to nekoliko sistema složenih jedan na drugi. Hidraulična ram pumpa može da podiže vodu bez elektromotora. Povišeni rezervoar može da stvori pritisak bez električne pumpe. Ali ventil na baterije, Zigbee radio ili centralni upravljački uređaj i dalje troše električnu energiju.

Zato pravo pitanje nije:

**Da li sistem koristi struju?**

Nego:

**Koji deo koristi energiju vode i gravitacije, koji deo traži bateriju i može li ceo lanac da isporuči potrebnu količinu vode usevu u pravo vreme?**

## „Bez struje” može značiti tri različite stvari

| Arhitektura | Podizanje vode | Kontrola zone | Tačan opis |
|---|---|---|---|
| Ram pumpa + rezervoar + ručni/mehanički izlaz | Tok vode i vodeni udar | Ručna ili čisto mehanička | Bez spoljnog pogona pumpe; moguće bez električne energije |
| Ram pumpa + rezervoar + ventil/tajmer na baterije | Tok vode i vodeni udar | Elektronika na baterije | Automatizacija bez mrežne struje, **ali ne bez električne energije** |
| Ram pumpa + Zigbee ventili + napajani hub | Tok vode i vodeni udar | Baterije + radio/hub | Off-grid ili low-grid smart navodnjavanje |

Postojeća ilustracija najbliža je trećoj varijanti. To nije mana. Samo treba precizno opisati šta koristi energiju. Ram pumpa je pumpa bez spoljnog pogona. Elektronika je zaseban sloj automatizacije.

## Lokacija odlučuje da li ram pumpa uopšte ima smisla

Potok sam po sebi nije dovoljan.

Potrebni su:
- neprekidan protok;
- upotrebljiv vertikalni pad od izvora do pumpe;
- mesto na koje odbačena voda može bezbedno da otiče;
- realna visina podizanja od pumpe do rezervoara;
- dovoljan dotok u rezervoar između ciklusa zalivanja.

NC State Extension navodi da je ram pumpa korisna kada izvor teče neprekidno i kada je raspoloživ pad do pumpe najmanje oko **0,91 m**. Najmanji protok često je leti, baš kada je potreba useva najveća. Merite tada, a ne samo u proleće.

## Ram pumpa menja protok i pad za visinu podizanja

Voda ubrzava niz pogonsku cev i izlazi kroz ispusni ventil. Kada se ventil naglo zatvori, vodeni udar potisne deo vode kroz nepovratni ventil u vazdušnu komoru i potisni vod. Pritisak zatim padne, ispusni ventil se ponovo otvori i ciklus se ponavlja. NC State navodi približno **20–100 ciklusa u minuti**, zavisno od instalacije. Motor nije potreban.

Ali ni sva ulazna voda ne završava u rezervoaru. Sistem menja veći protok pri manjem padu za manji protok na većoj visini.

## Staro pravilo „80–90% otpada” nije univerzalno

Često se kaže da ram pumpa „baca 80–90% vode”.

To može približno odgovarati nekim lokacijama, ali nije konstanta.

NC State daje odnos:

**Q = 1440 × E × S × F / L**

gde su:
- **Q** = isporuka u galonima dnevno;
- **E** = efikasnost instalacije;
- **S** = protok izvora u galonima/min;
- **F** = vertikalni pad do pumpe;
- **L** = vertikalno podizanje do odredišta.

Njihov primer koristi 20 gpm, pad 4 ft, podizanje 24 ft i E=0,6, što daje:

**2.880 gal/dan = 2 gpm**

U tom konkretnom primeru isporuka je 10% ulaznog protoka.

Promenite odnos lift/fall i procenat se menja.

Zato pravo pitanje glasi:

**Koliko vode moj izvor, pad i visina podizanja mogu da dovedu do rezervoara?**

Voda koja izlazi kroz ispusni ventil pritom nije hemijski „potrošena”; da li je zaista gubitak zavisi od toga gde se vraća i šta lokacija dozvoljava.

## Izmerite četiri broja pre kupovine opreme

1. **Sušni protok izvora.** Koristite najniži realni neprekidni protok.
2. **Vertikalni pad do pumpe.** Merite visinsku razliku, ne dužinu cevi.
3. **Vertikalno podizanje do rezervoara.** Merite od pumpe do najviše tačke isporuke.
4. **Potrebu zone.** Procenite koliko vode zona treba po događaju navodnjavanja.

NC State kao osnovu preporučuje da pogonska cev bude najmanje oko **pet puta duža od vertikalnog pada**. Veliki rezervoar ne može da nadoknadi izvor koji ga ne može dopuniti. Velika pumpa ne može da stvori energiju koju pad ne obezbeđuje.

## Rezervoar je pravi most između pumpe i useva

Ram pumpa voli da radi stalno dok god izvor dozvoljava. Usevu obično ne treba stalno zalivanje. Rezervoar razdvaja ta dva ritma.

Pretpostavimo:
- ram pumpa dovodi 2 L/min;
- zona traži 10 L/min;
- zona radi 45 min.

Zona troši:

**10 × 45 = 450 L**

Ram pumpa za to vreme dodaje:

**2 × 45 = 90 L**

Rezervoar mora da pokrije:

**450 − 90 = 360 L**

i to pre rezerve, neupotrebljivog donjeg volumena i minimalne visine vode potrebne za pritisak.

Zato univerzalni „rezervoar 200–1.000 L” nije metod projektovanja.

## Praktičan proračun buffer-a

Za jednu zonu:

**potrebni korisni buffer ≈ protok zone × trajanje − dotok ram pumpe tokom tog perioda + rezerva**

Zatim pitajte:
- Koliko vremena ima do sledeće zone?
- Koliko vode mora ostati da pritisak ne padne prenisko?
- Šta se menja kada kultura poraste?
- Šta se dešava u najsušnijem delu leta?
- Kuda ide preliv ako je potrošnja privremeno mala?

Rezervoar se dimenzioniše prema radnom ciklusu, ne prema slobodnom mestu u dvorištu.

## Visina stvara pritisak — ali često manje nego što drip oprema očekuje

Korisna aproksimacija je:

**1 m vodenog stuba ≈ 9,8 kPa ≈ 1,42 psi**

Ako je površina vode samo 2 m iznad emitera, početni statički pritisak je tek oko 2,8 psi pre trenja i lokalnih gubitaka. Mnogi komercijalni proizvodi za navodnjavanje kap po kap traže više. Colorado State University Extension naglašava da se protok emitera osetljivih na pritisak menja sa pritiskom, dok emiteri sa kompenzacijom pritiska rade samo unutar svog propisanog opsega.

Ne pretpostavljajte da „kap po kap” znači „radi sa svakim gravitacionim rezervoarom”. Birajte izlaze dokumentovane za stvarno raspoloživu visinu vodenog stuba.

## Pritisak opada dok se rezervoar prazni

Nivo vode u rezervoaru nije konstantan.

Ako tokom zalivanja padne za 1 m, raspoloživi head se takođe smanji za približno 1 m.

To može dati:
- jači protok na početku;
- slabiji pred kraj;
- više vode na nižim tačkama;
- manje vode na kraju dugih vodova.

Pre cele parcele testirajte jednu zonu i izmerite protok na:
- početku;
- sredini;
- kraju;
- visokim i niskim tačkama terena.

Aplikacija na telefonu ne može popraviti hidrauliku koju ne meri.

## Filtracija ima dva različita posla

**Na izvoru:** gruba mreža štiti ram pumpu od granja, lišća i krupnog otpada.

**Pre sitnih emitera:** finiji filter štiti distribuciju od peska, sedimenta, algi i taloga iz rezervoara.

Colorado State naglašava značaj filtracije kod mikro-navodnjavanja, naročito sa vodom koja nije iz javnog vodovoda. Mreža na ulazu ram pumpe ne znači da do emitera stiže dovoljno čista voda. Sam rezervoar može postati izvor taloga i algi.

## Automatika ne zna kada je biljka žedna

Automatsko otvaranje ventila nije isto što i pravilan raspored navodnjavanja.

USDA ARS svodi scheduling na dva pitanja:

**kada zalivati** i **koliko vode primeniti**

Odluka može koristiti:
- vodni bilans zemljišta;
- merenje vlage u zemljištu;
- stanje biljke;
- fazu useva;
- vremenske uslove i evapotranspiraciju.

Tajmer zna samo:

**Kada sam mu rekao da otvori ventil?**

To je automatizacija, ali nije agronomska inteligencija.

## Dve arhitekture imaju smisla

### 1. Strogo hidromehaničko jezgro

Koristite:
- pouzdan tekući izvor;
- ram pumpu;
- potisni vod;
- povišeni rezervoar;
- gravitacionu distribuciju kompatibilnu sa head-om;
- ručnu ili dokumentovanu mehaničku kontrolu izlaza.

Ovo može raditi bez spoljne električne energije.

Ali ako zone otvarate ručno, samo navodnjavanje nije potpuno automatsko.

### 2. Grid-free smart automatizacija

Na isto hidrauličko jezgro dodajte:
- ventile na baterije;
- tajmer/kontroler;
- opcioni wireless hub.

To odgovara postojećoj ilustraciji. Raspored može biti automatski bez mrežne struje. Ali sistem i dalje troši električnu energiju iz baterija.

## Gradite sistem od izvora ka biljci

1. **Proverite izvor i pravni pristup.** Utvrdite da li su zahvatanje i odvod odbačene vode dozvoljeni.
2. **Izmerite sušni protok.** Projektujte prema ograničavajućoj sezoni.
3. **Izmerite pad i visinu potiskivanja.** Odvojeno izvor→pumpa i pumpa→rezervoar.
4. **Procenite protok hidrauličnog ovna.** Koristite NC State odnos ili podatke proizvođača sa konzervativnom efikasnošću.
5. **Izaberite pumpu i pogonsku cev.** Poštujte stvarne zahteve; pravilo 5× pad je početna smernica.
6. **Odaberite visinu rezervoara.** Krenite od potrebnog pritiska u razvodnoj mreži i terena.
7. **Dimenzionišite skladište prema odnosu potrošnje i dopunjavanja.** Uključite rezervu i minimalnu hidrauličku visinu.
8. **Izaberite niskopritisni razvod.** Koristite emitere dokumentovane za realni pritisak.
9. **Ugradite mrežu, preliv i filter na strani sistema za navodnjavanje.** Sve neka bude pogodno za održavanje.
10. **Izaberite način upravljanja.** Ručni/mehanički za sistem bez elektronike; baterijski ventil/kontroler za automatizaciju bez priključka na električnu mrežu.
11. **Testirajte curenja i protok pre oslanjanja useva na sistem.**
12. **Izmerite stvarni dotok.** Merite vreme punjenja poznatog volumena.
13. **Izmerite stvarni protok zone.** Uporedite početak/kraj i visoke/niske tačke.
14. **Postavite raspored navodnjavanja prema usevu i zemljištu.** Ne prema univerzalnom tajmeru.
15. **Proveravajte kroz sezonu.** Izvor, filteri, potreba useva, mraz i baterije se menjaju.

## Primer bilansa sistema

Pretpostavimo mali voćnjak:
- ram delivery 4 L/min;
- zona traži 12 L/min;
- rad 60 min.

Potrošnja zone:

**12 × 60 = 720 L**

Ram u tom periodu dodaje:

**4 × 60 = 240 L**

Neto povlačenje iz rezervoara:

**480 L**

Ako mora ostati 200 L da bi head i rezerva ostali prihvatljivi, početni korisni volumen treba da bude veći od:

**480 + 200 = 680 L**

Za povrat tih 480 L pri 4 L/min treba:

**120 minuta**

Druga ista zona zato ne može automatski krenuti odmah osim ako rezervoar ima dodatni korisni volumen.

## Dijagnostikujte ceo lanac, ne samo pumpu

| Opažanje | Verovatan sloj | Prvo proverite |
|---|---|---|
| Pumpa radi, rezervoar se puni presporo | Izvor/pumpa | Protok, fall, lift, curenja, stvarni učinak |
| Pumpa često staje | Izvor/ram | Otpad, promena protoka, drive pipe, ventili, odvod |
| Rezervoar pun, prvi emiteri jaki a poslednji slabi | Distribucija | Head, trenje, dužina, veličina zone, tip emitera |
| Rezervoar se isprazni pre kraja | Storage budget | Demand, runtime, ram inflow, rezerva |
| Tajmer radi, zemlja ostaje previše mokra | Agronomija | Vlaga korena, kiša, faza useva, trajanje |
| Komanda ventila postoji, voda ne teče | Control/hidraulika | Baterija, ventil, nivo, filter |
| Česta zapušenja | Kvalitet vode | Talog, alge, filter, ispiranje |
| Radilo u proleće, ne radi leti | Sezona | Sušni protok i veća potreba useva |

Ključno pitanje je:

**Koji sloj je zakazao: izvor, pumpa, skladište, pritisak, kontrola ili raspored?**

## Pametni ventili treba da otkazuju bezbedno

Automatika na baterije uvodi nove kvarove.

Poželjno je da:
- prazna baterija ne ostavi nekontrolisan stalni protok;
- stanje ventila posle reseta bude poznato;
- ventil ima ručni način servisiranja;
- sistem može da se izoluje uzvodno;
- preliv ima bezbednu putanju ako ram nastavi da puni kada su zone zatvorene.

Ne prepisujte generički „vek baterije”.

On zavisi od konkretnog ventila, aktuatora, radija, temperature i učestalosti rada.

## Formula pumpe nije raspored zalivanja

Hidraulična formula procenjuje **ponudu vode**. Ne određuje **potrebu biljke**. Veći protok izvora ne znači da usev treba više vode.

Pun rezervoar takođe nije naredba da se zaliva.

USDA scheduling pristup traži usklađivanje sa stanjem zemljišta i useva. U praksi:
- skratite ili preskočite ciklus posle efektivne kiše;
- prilagođavajte kroz sezonu;
- proveravajte zonu korena;
- povremeno merite stvarno isporučen volumen.

Dobar off-grid sistem može dugo imati vodu spremnu, a ventil zatvoren.

## Po čemu se ovo razlikuje od drugih low-energy sistema

Ova arhitektura rešava specifičan problem:

**voda je dostupna niže, a potrebna je više — u rezervoaru ili na parceli.**

Ako je izvor već iznad njive, ram pumpa može biti nepotrebna; obična gravitacija je jednostavnija. Ako pojedinačne biljke traže sporu podzemnu isporuku, porozne glinene kapsule rešavaju drugi problem. Ako je glavni zadatak sam dizajn mreže emitera, detaljan raspored sistema kap po kap je zasebna tema.

Ram pumpa opravdava složenost tek kada lokacija zaista nudi protok i fall koji se mogu pretvoriti u koristan lift.

## Od samodejstvujuće ram pumpe do moderne automatike

Hidrauličko jezgro je mnogo starije od pametnih ventila. Joseph-Michel Montgolfier razvio je **1796. u Francuskoj** samodejstvujuću hidrauličnu ram pumpu. University of Houston ističe ključnu razliku u odnosu na starije ručne uređaje: ciklus se ponavlja automatski koristeći energiju vode. Dokumentovan primer primene u navodnjavanju pojavljuje se u SAD **1906.**

John Emery Lester iz Beatricea, Nebraska, podneo je patent za hidrauličnu ram pumpu i eksplicitno naveo primenu tamo gde vodu treba podizati „as in irrigation works”. Zato je **Nebraska, 1906** koristan dokumentovani marker hidraulične ram pumpe namenjene navodnjavanju. To nije datum izuma navodnjavanja, ram pumpe, kap-po-kap sistema niti bežične automatizacije.

## Najbolja automatika počinje bilansom vode

Sistem nije uspešan zato što pumpa ritmično udara i telefon otvara ventil.

Uspešan je kada:

**izvor tokom vremena može da dopuni rezervoar, rezervoar može da pokrije irrigation event, raspoloživi head može da pokrene distribuciju, a raspored odgovara usevu.**

Lanac je:

**izvor → pad → ram → lift → rezervoar → pritisak → zona → zemljište → usev**

Automatizujte tek kada taj lanac radi.

Tada „bez struje” prestaje da bude slogan i postaje precizan račun: odakle sistem dobija energiju i da li ona stvarno dovodi pravu količinu vode do zone korena.

## Izvori

- [NC State Extension — Hydraulic Ram Pumps](https://content.ces.ncsu.edu/hydraulic-ram-pumps)
- [Clemson Extension — Homemade Hydraulic Ram Pump for Livestock Water](https://lgpress.clemson.edu/publication/homemade-hydraulic-ram-pump-for-livestock-water/)
- [Colorado State University Extension — Drip Irrigation for Home Gardens](https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/)
- [USDA ARS — Irrigation Scheduling](https://www.ars.usda.gov/research/publications/publication/?seqNo115=193569)
- [Google Patents — US868194A Hydraulic Ram](https://patents.google.com/patent/US868194A/en)
- [University of Houston — Hydraulic Ram](https://engines.egr.uh.edu/episode/2116)
