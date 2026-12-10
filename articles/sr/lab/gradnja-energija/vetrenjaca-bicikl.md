---
title: "Vetrenjača od delova bicikla — mogućnosti, zablude i mehanička realnost"
slug: "vetrenjaca-bicikl"
conceptId: "vetrenjaca-bicikl"
description: "Kako se delovi starog bicikla mogu iskoristiti za proučavanje male proizvodnje energije vetra, šta električni sistem mora da kontroliše i zašto se učinak i bezbednost ne mogu obećati na osnovu opšteg kućnog projekta."
excerpt: "Vetrenjača od delova bicikla može pokazati kako energija vetra postaje električna i podržati mali eksperiment van mreže, ali snaga varira, a rotor, stub, baterija, ožičenje i zaštita moraju biti projektovani kao jedan bezbedan sistem."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1975
yearDisplay: "1975. · vetroturbina sa geometrijom biciklističkog točka dokumentovana na ispitivanju u Bolderu, Kolorado; nije datum nastanka energije vetra niti prve ponovne upotrebe delova bicikla"
region: "North America"
country: "United States"
originDisplay: "Sjedinjene Države · dokumentovano ispitivanje vetroturbine tipa biciklističkog točka u Bolderu, Kolorado, 1975, u okviru šire eksperimentalne linije malih vetroturbina iz 1970-ih"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["gradnja", "energija", "savremene metode", "bezbednost", "uradi sam"]
coverImage: "/images/sr/lab/gradnja-energija/vetrenjaca-bicikl/cover.webp"
coverImageAlt: "Mala eksperimentalna vetrenjača sastavljena od polovnih delova bicikla"
gallery: []
related: ["vetar-turbina-diy"]
sources:
  - title: "U.S. Department of Energy — Small Wind Guidebook"
    url: "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook"
  - title: "Shutter Precision — hub dynamo testing, wheel size and speed"
    url: "https://sp-dynamo.com/series9"
  - title: "NREL — Tutorial of Wind Turbine Control"
    url: "https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/"
  - title: "Engineering for Change — Piggott Axial Flux Alternator Wind Turbine"
    url: "https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/"
  - title: "Re-Alliance — Wind Mobiles for Phone Charging"
    url: "https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps"
  - title: "Virginia Tech — Application of Wind in Large-Scale Electric Power Production"
    url: "https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1"
  - title: "Colorado State University — Energy from the Wind annotated bibliography"
    url: "https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content"
  - title: "ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines"
    url: "https://www.osti.gov/servlets/purl/7315651/"
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "TMhd3NPBtnU"
  title: "Build Your Own Vertical Wind Turbine with a Bicycle Rim"
  description: "Povezani video o eksperimentalnoj vetroturbini od delova bicikla; originalni snimak, materijali lopatica, montaža i električni učinak nisu nezavisno provereni. Proba generatora na stolu ne dokazuje bezbednost spoljne turbine: previsoki obrtaji, lom lopatica, stabilnost nosača, zaštita instalacija i kočenje zahtevaju projektovano rešenje. Snaga i trajnost nisu potvrđene."
  url: "https://www.youtube.com/watch?v=TMhd3NPBtnU"
featured: false
readTime: 10
---

<aside class="article-warning" role="note">
<strong>Počnite bezbednim stonim ogledom s fiksiranim generatorom niskog napona i mehaničkom zaštitom, ne improvizovanim rotorom na otvorenom.</strong> Obruči, žbice i glave bicikla nisu sertifikovani za dugotrajan potisak, zamor i velike obrtaje vetroturbine. Za spoljnu instalaciju potreban je poseban proračun rotora, tornja, zaustavljanja i zone opasnosti. Ne montirati improvizovane lopatice i ne spajati nezaštićene rotirajuće osovine na ručnu bušilicu.
</aside>

Točak bicikla deluje kao stvoren za rotor male vetrenjače: lagan aluminijumski obruč, nisko trenje ležajeva, simetrične žbice i glava koja bez problema prevaljuje hiljade kilometara na drumu. Ta vizuelna sličnost je privlačna, ali i duboko varljiva.

Točak pruža odlične donorske delove za laboratorijski eksperiment, ali sam po sebi ne predstavlja projektovanu vetroturbinu.

Razlika postaje bolno očigledna onog trenutka kada improvizovani generator priključite na električno opterećenje. Rotor koji se u praznom hodu okreće munjevitom brzinom i na slabom povetarcu, naglo se zaustavlja ili usporava do puzanja čim spojite sijalicu, otpornik ili bateriju. Sa vetrom se u tom trenutku ništa nije dogodilo: generator je stvorio elektromagnetni kontra-moment jer se električna snaga na izlazu mora platiti mehaničkim obrtnim momentom na osovini.

Razumevanje tog fizičkog lanca predstavlja prvi i najvažniji korak svakog uspešnog samograditeljskog projekta.

<span id="zasto-delovi-bicikla-deluju-savrseno"></span>

## Zašto delovi bicikla deluju savršeno (i gde nastaju mehanički lomovi)

Da bismo razumeli zašto se delovi bicikla ponašaju problematično pod vetrom, moramo sagledati smerove sila za koje su originalno konstruisani:

1. **Radijalne i aksijalne sile:** Ležajevi bicikla tokom vožnje prenose radijalne i određene bočne sile pri skretanju, zavisno od tipa. Vetroturbina može doneti dugotrajan aksijalni potisak i savijanje izvan njihove dozvoljene kombinacije. **Prečnik osovine 9/10 mm sam po sebi ne dokazuje trenutno krivljenje ili zaribavanje**; potrebni su proračun sila i zamora.
2. **Zamor žbica:** Žbice rade prvenstveno na zatezanje, ali ceo zategnuti točak može primati i određeno bočno opterećenje. Lopatice dodate na obruč mogu izazvati naizmenične bočne sile, neuravnoteženje i zamor. **Lepršanje i lom mogući su rizici, nisu garantovani posle nekoliko nedelja**. Takav sklop nema dokazano zadržavanje lopatica.
3. **Žiroskopski moment pri skretanju:** Za rotirajući sistem približno važi $\boldsymbol{\tau}=\boldsymbol{\Omega}_{yaw}\times\mathbf L$ i $\mathbf L=I\boldsymbol{\omega}$; za međusobno normalne ose intenzitet može biti $I\omega\Omega_{yaw}$. Efekat zavisi od pravca osa, oslonaca i brzine skretanja; **ne sledi da se viljuška mora odmah iskriviti**.

| Deo bicikla | Moguća uloga u eksperimentu | Realno mehaničko ograničenje |
| --- | --- | --- |
| **Obruč i žbice** | Nosač laganih lopatica ili ispitna geometrija | Osetljivost na bočno savijanje, vibracije i kidanje žbica |
| **Glava i ležajevi** | Rotacija u zaštitnom stonom uređaju | Kapacitet za kombinovani aksijalni potisak i savijanje zavisi od modela i mora se proveriti |
| **Ram i viljuška** | Nosač za radni sto ili osovinski prihvat | Nisu predviđeni za visoka dinamička torziona naprezanja na stubu |
| **Dinamo (hub ili flašica)** | Mali ispitni izvor naizmenične struje | Nizak napon pri malim obrtajima rotora; veliko unutrašnje trenje kod flašice |
| **Lanac i lančanici** | Demonstracija promena broja obrtaja | Preneti kontra-moment, trenje i zaštita lanca zavise od sklopa; nema univerzalnih 5–15 % gubitka |

<span id="elektromagnetni-otpor-i-paradoks-zaustavljanja"></span>

## Elektromagnetni otpor: Zašto se rotor pod opterećenjem zaustavlja

Takav ogled može pokazati pad brzine pod opterećenjem, ali **ne vrti se svaki rotor brzo već na 3 m/s niti se svaki automatski zaustavlja čim spojite sijalicu**. Ishod zavisi od aerodinamičkog momenta, generatora i električnog opterećenja.

Za pojednostavljen generator s trajnim magnetima elektromagnetni kontra-moment može se opisati izrazom $T_{em}\approx k_t I$ uz odgovarajuće definisanje struje i jedinica. **To nije egzaktna univerzalna formula za svaki naizmenični dinamo i proizvoljno opterećenje.**

$$\text{Mehanička snaga na osovini: } P_{meh} = T_{aero} \cdot \omega$$

Kod otvorenog spoljnog kola korisna struja je približno nula, ali trenje ležajeva, magnetni gubici i otpor vazduha postoje. Kada odgovarajuće opterećenje povuče struju, javlja se kontra-moment po Lencovom zakonu; rotor ne mora trenutno stati.

Ako generator zahteva više obrtnog momenta nego što lopatice razvijaju, rotor usporava ili se zaustavlja. To **ne mora značiti potpuni aerodinamički slom i nestanak uzgona**. Korisnu snagu treba meriti pri poznatim obrtajima, naponu, struji i opterećenju.

<span id="izbor-generatora-i-zamka-broja-obrtaja"></span>

## Izbor generatora: Dinamo bicikla naspram motora sa trajnim magnetima

Usklađivanje broja obrtaja (RPM) rotora i karakteristika generatora predstavlja srž inženjerskog problema:

### 1. Dinamo iz glave točka (Hub dynamo, npr. Shimano Nexus)
**Dinamo u glavi točka nominalno 6 V / 3 W** ispituje se pod odgovarajućim opterećenjem i pri brzini koja zavisi od modela; **nije izvor stalnih 6 V**. Za spoljašnji prečnik gume oko **0,71 m**, vožnja od **15–20 km/h daje približno 112–149 obrtaja točka u minutu** ($n=60v/(\pi D)$), **ne 180–220 o/min**. Primer SON 28 dostiže nominalnu snagu blizu 16 km/h na odgovarajućem 28-inčnom točku.
- **Rad u vetroturbini:** Rotor prečnika 1 m pri vetru 4 m/s **ne mora da ima fiksnih 80–120 o/min pod opterećenjem**; obrtaji zavise od brzinskog odnosa vrha, lopatica i električnog opterećenja. Ni napon od 2–3 V AC nije univerzalna prognoza za svaki dinamo.
- **Ispravljanje i bezbedno napajanje:** U silicijumskom Grecovom spoju struja prolazi kroz dve diode, sa padom napona zavisnim od struje i temperature. **Pad od 1,2–1,4 V ne znači automatski gubitak 33–50% ukupne energije**. Meriti snagu pre i posle ispravljača pod poznatim opterećenjem; koristiti odgovarajući regulator napona i zaštitu od prenapona. Nikada ne spajati neregulisan dinamo direktno na litijumski akumulator.

### 2. Korišćenje lančanog prenosa i DC motora
Koliki obrtaji trebaju DC motoru s trajnim magnetima da proizvodi koristan napon određuju **izmerena konstanta napona, otpor namotaja, opterećenje i gubici**. Nisu univerzalni zahtevi 800–1.500 o/min ili prenos 1:4 do 1:10; prenos dodatno opterećuje rotor.
- **Preneti moment i magnetni zupčasti otpor:** Povećanje brzine generatora prenosnikom odražava njegov kontra-moment na rotor, ali **skok potrebnog vetra sa 3 na preko 8 m/s nije neizbežan** kod odnosa 1:6. Bitni su magneti, gubici, opterećenje i upravljanje.
- Lanac napolju zahteva zaštitu, pravilnu geometriju i održavanje, ali ne mora automatski da **pokida niple žbica**. Ceo rotor i prenos za rad pod vetrom moraju biti zasebno ispitani.

<span id="istorijski-kontekst-linija-iz-1970"></span>

## Istorijski kontekst: Linija „točka bicikla“ iz 1970-ih

Izraz „biciklistički točak kao vetroturbina“ potiče iz rane faze savremenih istraživanja energije vetra tokom naftne krize 1970-ih i često se pogrešno shvata:

- **1974. Clyde turbina:** Dokumentovana u analizi univerziteta Virginia Tech kao rano rešenje sa žičanim zatezanjem za pumpanje vode i proizvodnju struje.
- **1975. Bolder, Kolorado:** J. Saylor i E. Stein ispitivali su vetroturbinu sa geometrijom točka bicikla u Bolderu, što je zabeleženo u anotiranoj bibliografiji Colorado State University.
Istorijski rotori sa zategnutim žbicama iz sedamdesetih bili su **namenski projektovane vetroturbine**, a ne dokaz da odbačeni biciklistički točkovi imaju potrebnu izdržljivost.

Savremeni humanitarni projekti mogu koristiti razne sekundarne materijale i vrste generatora; **nije tačno da se svi oslanjaju isključivo na aksijalne generatore tipa Piggott bez gvozdenog jezgra**.

<span id="matrica-otkaza-i-dijagnostika"></span>

## Sistematska matrica otkaza i dijagnostika

| Simptom / Kvar | Uzrok problema | Inženjersko rešenje |
| --- | --- | --- |
| **Rotor se vrti u praznom hodu, ali usporava pod opterećenjem** | Kontra-moment generatora može premašiti moment lopatica | Meriti na zaštićenom stolu s prikladnim otporničkim opterećenjem; ne gurati i ne povećavati lopatice na rotoru napolju. |
| **Generator teško polazi** | Magnetni otpor, ležajevi, prenos i električno opterećenje; nema univerzalne granice 7–8 m/s | Izmeriti krivu momenta i generatora u zaštićenom sklopu; ne menjati naslepo prenos. |
| **Žbice popuštaju ili pucaju** | Ciklično zamaranje točka koji nije ispitan za vetroturbinu | Oštećen točak izbaciti iz rotor-eksperimenta; dodavanje dijagonalnih upornika nije sertifikat bezbednosti. |
| **Osovina ili ležaj oštećeni** | Potisak, savijanje ili neusklađeni oslonci | Zaustaviti ogled, proveriti sklop i namenski projektovano ležište; slučajna zamena ležaja nije dokaz nosivosti. |
| **Rotor nekontrolisano ubrzava tokom oluje** | Nema ispitane nezavisne zaštite od prevelike brzine | Udaljiti se, zaštititi druge i pozvati stručno lice; **bez spajanja faza u kratak spoj tokom oluje, hvatanja užeta ili penjanja na toranj.** |

<span id="bezbedno-ispitivanje-na-radnom-stolu"></span>

## Bezbedan protokol za ispitivanje generatora na stolu

Pre nego što potrošite sate na pravljenje lopatica i konstrukciju nosača, donorski generator se mora izmeriti na radnom stolu:

1. **Zaštićen stoni nosač:** Fiksirati mali generator niskog napona u stabilan nosač, a rotirajuće osovine i spojnice potpuno ograditi. Ruke i odeću držati podalje.
2. **Kontrolisan pogon:** Koristiti pravilno centriranu, deklarisanu i potpuno zaštićenu spojnicu u dozvoljenom opsegu obrtaja. **Ne preporučivati improvizovano ojačano crevo sa dve šelne ili nezaštićenu ručnu bušilicu/strug** — spojnica može proklizati ili odleteti.
3. **Merenje broja obrtaja:** Beskontaktnim tahometrom ispitivati nekoliko brzina **unutar deklarisane granice generatora i ispitnog stola**. Niz 100–800 o/min nije univerzalno bezbedan.
4. **Bezbedno otporničko opterećenje:** Koristiti otpornik odgovarajućeg otpora i snage, zaštitu od prevelike struje i izolaciju od toplote. Sijalica 12 V/21 W ili otpornik 10 Ω/50 W su samo primeri, **ne automatski bezbedan izbor**. Ne spajati akumulator direktno.
5. **Stvarna električna snaga:** Meriti efektivni AC napon i struju za čisto otporničko opterećenje ili odgovarajuće DC veličine posle ispravljanja. **$V\times I$ kod nelinearne/reaktivne AC potrošnje nije nužno aktivna snaga**. Nazivna snaga i zvuk bušilice ne mere moment na osovini.
6. **Kontrola zagrevanja:** Temperaturu kućišta posmatrati beskontaktnim senzorom iza zaštite; prekinuti pri granici proizvođača. **Deset minuta nije univerzalan test izdržljivosti.** Isključiti pogon i sačekati hlađenje pre pregleda.

Eksperiment sa delovima bicikla je izuzetno poučan jer otkriva osnovne zakone elektrotehnike i mehanike. Uspeh se ne meri time da li ste napajali kuću, već da li ste kroz merenja shvatili zašto ozbiljna vetroturbina zahteva projektovan rotor, odgovarajući generator i sistem zaštite.

## Izvori

- [U.S. Department of Energy — Small Wind Guidebook](https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook)
- [NREL — Tutorial of Wind Turbine Control](https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/)
- [Engineering for Change — Piggott Axial Flux Alternator Wind Turbine](https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/)
- [Re-Alliance — Wind Mobiles for Phone Charging](https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps)
- [Virginia Tech — Application of Wind in Large-Scale Electric Power Production](https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1)
- [Colorado State University — Energy from the Wind annotated bibliography](https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content)
- [ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines](https://www.osti.gov/servlets/purl/7315651/)
