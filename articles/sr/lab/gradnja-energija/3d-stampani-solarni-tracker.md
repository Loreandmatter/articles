---
title: "3D štampani solarni tragač"
slug: "3d-stampani-solarni-tracker"
conceptId: "3d-stampani-solarni-tracker"
description: "Mali solarni tragač koristi motorizovani nosač i kontroler da fotonaponski panel bolje usmeri prema Suncu. Delovi odštampani 3D tehnologijom mogu biti korisni u prototipu male snage, ali ne zamenjuju konstrukciju otpornu na vremenske uslove niti pravilno projektovan električni sistem."
excerpt: "Praktičan uvod u male solarne tragače: šta pokretni nosač može da poboljša, kako se koristi kontroler i zašto su opterećenje vetrom, ožičenje i merenje učinka na lokaciji važniji od reklamiranog procenta."
legacyCategory: "gradnja"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2015
yearDisplay: "2015 — dokumentovan 3D štampani istraživački prototip platforme za solarno praćenje na Univerzitetu Nazarbajev; nije godina izuma solarnog praćenja niti 3D štampe"
region: "Asia"
country: "Kazakhstan"
originDisplay: "Kazahstan — dokumentovan 3D štampani istraživački prototip solarnog tragača Univerziteta Nazarbajev, predstavljen na IEEE/SICE skupu 2015. u Japanu"
originBasis: "research-context"
originCountries: ["Kazakhstan"]
originCanonical: true
tags: ["gradnja", "energija", "savremene metode", "uradi sam", "održivost", "praćenje Sunca", "bezbednost"]
coverImage: "/images/sr/lab/gradnja-energija/3d-stampani-solarni-tracker/cover.webp"
coverImageAlt: "3D štampani solarni tragač"
gallery: []
sources:
  - title: "IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design"
    url: "https://tasbolat.com/assets/pdf/omarali2015.pdf"
  - title: "VIII CBENS — Printed Solar Tracker: An Open Source Project"
    url: "https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "NREL — PVWatts Calculator"
    url: "https://pvwatts.nlr.gov/"
  - title: "NREL — Solar Position and Intensity (SOLPOS)"
    url: "https://www.nlr.gov/grid/solar-resource/solpos"
  - title: "NREL — Bifacial PV Trackers: Weather Resilience Responses"
    url: "https://docs.nlr.gov/docs/fy24osti/85262.pdf"
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "DKfOjN8vaLY"
  title: "How to Make a Dual-Axis Solar Tracker with Arduino"
  description: "Povezani video o prototipu 3D štampanog solarnog tragača; originalni snimak, ožičenje, senzori, upravljački kod i izmereni učinak nisu nezavisno provereni. Pokretni nosači mogu priklještiti prste ili se prevrnuti na vetru, a osvetljeni paneli stvaraju jednosmerni napon. Laboratorijski ogled nije dokaz bezbedne krovne ugradnje niti većeg neto prinosa energije."
  url: "https://www.youtube.com/watch?v=DKfOjN8vaLY"
featured: false
related: ["solarni-panel-diy"]
---


<aside class="article-warning" role="note"><strong>Bezbednost:</strong> Mali eksperimentalni tragač držite na stabilnom probnom postolju i odvojite ga od instalacija objekta, baterija, invertera i električne mreže. Pokretni nosač može da priklješti, prevrne se ili ga vetar može naglo pokrenuti, dok osvetljen fotonaponski modul može da proizvodi jednosmernu struju. Trajni, krovni ili mrežno povezani sistemi zahtevaju projektovanje konstrukcije i elektrike za konkretnu lokaciju.</aside>

Nepokretan fotonaponski panel prihvata jedan geometrijski kompromis: okrenut je u izabranom smeru i više se ne pomera. Solarni tragač odustaje od te jednostavnosti da bi tokom dana panel bio što bolje okrenut ka Suncu. Zato pravo pitanje nije da li praćenje može da prikupi više Sunčeve svetlosti. Može. Pravo pitanje je da li dodatno prikupljena energija opravdava pokretne spojeve, upravljanje, izloženost vetru, pomeranje kablova i održavanje koje je potrebno da bi se taj dobitak ostvario.

3D štampa olakšava proučavanje tog kompromisa, jer se nosači, zupčanici, držači senzora i kinematičke poluge mogu brzo menjati. Ali ostali delovi sistema time ne nestaju.

<span id="tragač-menja-grešku-ugla-za-mehaničku-složenost" class="article-fragment-alias" aria-hidden="true"></span>

## Bolje usmerenje traži složeniju mehaniku

Proizvodnja fotonaponske energije počinje svetlošću koja stiže do modula. Pri sve kosijem upadu direktne Sunčeve svetlosti na ravnu površinu, po jedinici površine presreće se manje direktnog zračenja. Tragač rotira modul tako da normala njegove površine bolje prati položaj Sunca. Jednoosni mehanizam jednom kontrolisanom rotacijom uklanja veliki deo dnevne greške istok-zapad; dvoosni može da menja i drugi ugao, ali uvodi još jedan zglob, pogon i skup ograničenja.

Američko Ministarstvo energetike opisuje praćenje kao način da fotonaponski sistemi postavljeni na tlu dobiju više energije, ali istovremeno navodi veću cenu i održavanje u odnosu na nepokretne konstrukcije. I mali 3D štampani tragač treba posmatrati u istoj granici sistema: pokretni mehanizam ima smisla samo ako dodatno prikupljanje nadmašuje njegove sopstvene gubitke i složenost.

Direktno dokumentovan marker baš za ovu kombinaciju postoji u IEEE/SICE radu iz 2015. godine, čiji su autori istraživači Univerziteta Nazarbajev u Kazahstanu. Eksperimentalna platforma za solarno praćenje koristila je 3D štampani prototip sfernog paralelnog manipulatora sa solarnim i orijentacionim senzorima. Rad je predstavljen na skupu 2015. u Nagoji, u Japanu. To je koristan dokumentovan marker istraživačkog prototipa, a ne tvrdnja da su solarno praćenje ili 3D štampa tamo izmišljeni.

## Pratite i energiju i kretanje

Mašina se najlakše razume kao dve povezane putanje.

**Put energije** je Sunčeva svetlost → fotonaponski modul → jednosmerni električni izlaz → potrošač, skladište ili energetska elektronika. Praćenje menja prvi korak promenom geometrije upada svetlosti. Aktivni tragač zatim uzima deo energije za kontroler i aktuatore. Motor ne stvara solarnu energiju; on troši energiju i haba mehanizam da bi modul doveo u položaj u kome može da primi više korisnog zračenja.

**Put kretanja** je kontroler → motor ili aktuator → prenos → rotacioni spoj ili osa → nosač panela. Svaki spoj može da promeni rezultat. Zazor u zupčanicima može da učini stvarni ugao drugačijim od zadatog. Savijanje štampanog nosača može dozvoliti vetru da pomeri panel i kada motor drži položaj. Loša ravnoteža povećava potreban obrtni moment. Kabl provučen sa pogrešne strane ose može neplanirano postati graničnik hoda.

I upravljanje može da prati različite logike. Sistem sa svetlosnim senzorima poredi osvetljenje i pomera se ka boljem poravnanju. Sistem sa izračunatim položajem koristi vreme i lokaciju da proceni gde Sunce treba da bude; NREL-ov SOLPOS je primer tog principa i računa prividni položaj Sunca iz datuma, vremena i lokacije. Nijedan pristup ne uklanja potrebu za mehaničkim granicama i poznatim referentnim položajem.

## Šta 3D štampani delovi zaista menjaju

Izraz „3D štampani solarni tragač“ može da zvuči kao da cela mašina izlazi iz štampača. Stvarni prototipovi pokazuju zanimljiviju sliku: aditivna proizvodnja najviše vredi tamo gde geometrija treba brzo i jeftino da se menja.

Prototip Univerziteta Nazarbajev iz 2015. koristio je ABS za štampani mehanički deo i kombinovao ga sa tri komercijalna servomotora, senzorima, kontrolerima i komunikacionom opremom. Dvoosni open-source prototip predstavljen 2020. na Brazilskom kongresu solarne energije još jasnije razdvaja sistem: 23 od ukupno 67 delova bila su 3D štampana, dok su 44 bila komercijalna — motori, ležajevi, vijci, navrtke i drugi elementi. Štampa je oblikovala konstrukciju i prenos; nije zamenila ležajeve, aktuatore, elektroniku niti fotonaponski modul.

Ta razlika je važna jer svaki materijal obavlja drugačiji posao. Štampani polimer može brzo da napravi lagan, geometrijski složen nosač ili zupčanik, ali krutost, orijentacija slojeva, temperatura, dugotrajno puzanje i spoljašnji uslovi određuju da li će taj oblik ostati tačan pod opterećenjem. Čelični spojni element prenosi koncentrisanu silu stezanja drugačije od štampanog navoja. Ležaj usmerava rotaciju umesto da dve štampane površine klize jedna po drugoj. Kruta osnova obezbeđuje da obrtni moment motora postane željeno kretanje, a ne savijanje rama.

Kod probnog prototipa ti odnosi su važniji od izbora „popularnog“ filamenta. Kod trajnog spoljašnjeg tragača ne treba pretpostaviti da je štampani deo otporan na vremenske uslove ili dovoljno nosiv samo zato što je mala unutrašnja verzija pravilno radila.

## Od CAD mehanizma do kontrolisanog prototipa

Koristan sled izrade počinje kretanjem koje eksperiment treba da ispita, a ne spiskom za kupovinu.

1. **Odredite granicu sistema.** Koristite mali modul i izolovan niskonaponski probni sklop. Odlučite da li ispitujete jednoosnu geometriju, dvoosno upravljanje, povratnu spregu senzora ili izračunati položaj Sunca. Baterije, invertere, krov i mrežnu vezu držite van prototipa osim ako ih zasebno projektuju kvalifikovane osobe.
2. **Postavite put opterećenja.** U CAD-u odredite nosač panela, osu rotacije, ležajeve ili zglobove, prihvat aktuatora i mehaničke granice hoda. Pokretnu masu postavite što bliže ravnoteži koliko konstrukcija razumno dozvoljava, kako aktuator ne bi stalno radio protiv velikog gravitacionog momenta.
3. **Odštampajte i probno sklopite mehanizam pre dodavanja panela.** Proverite naleganje osovina, da spojni elementi stežu čvrste površine umesto da drobe tanke zidove, da zupčanici pravilno zahvataju duž celog hoda i da konstrukcija ne zapinje.
4. **Dodajte aktuator i kontroler kao odvojene podsisteme.** Kontroler daje komande; upravljačka elektronika motora ili serva prenosi snagu na aktuator. Najpre bez opterećenja proverite smer, referentni položaj i granice hoda.
5. **Postavite mali panel i vodite kabl tako da prati kretanje.** Kabl mora da ima dovoljno kontrolisane rezerve za ceo hod, bez obmotavanja oko ose i zatezanja konektora. Pre automatskog praćenja polako provedite sistem kroz ceo opseg.
6. **Pustite logiku praćenja u rad, pa merite.** Proverite da sistem sa senzorima ide ka pravilnijem poravnanju, a ne od njega, ili da sistem zasnovan na vremenu i lokaciji odgovara nezavisnoj referenci položaja Sunca. Tek kada mehanizam pouzdano ponavlja položaje, poređenje energije ima smisla.

Prototip iz 2020. pratio je istu široku arhitekturu: štampani dvoosni mehanizam, komercijalne spojne elemente i ležajeve, odvojeni koračni/servo pogon, mikrokontroler i upravljanje zasnovano na izračunatom položaju Sunca. Njegove tačne dimenzije, motori i intervali ažuriranja pripadaju tom konkretnom prototipu; oni nisu univerzalne projektne vrednosti.

## Dobitak merite na granici celog sistema

Trenutna snaga je primamljivo merenje jer se broj može promeniti čim se panel okrene. Ali lako se pogrešno protumači. Tragač može u jednom trenutku pokazati više vati, a da tokom dana, sezone ili godine ipak ne isporuči dovoljno dodatne energije da opravda složenost.

Pošteno poređenje zadržava istu funkciju i iste uslove: ekvivalentne module, uporedivo električno opterećenje ili praćenje tačke maksimalne snage, isti period merenja i isto mesto. Merite energiju, ne samo vršnu snagu. Beležite zasenčenje, oblake, periode kada sistem nije radio i energiju koju sam mehanizam troši. Ako se sistemi mere različitih dana, vremenska promena može biti veća od efekta koji pokušavate da izmerite.

Za procenu većih sistema NREL-ov aktuelni PVWatts razdvaja različite konfiguracije niza i proizvodnju računa iz podataka o lokaciji i sistemu, umesto da primeni jedan univerzalan „dobitak tragača“. Zato procenat sa velikog jednoosnog sistema ne treba prepisati na stoni dvoosni prototip. Geografska širina, odnos direktnog i difuznog zračenja, zasenčenje redova, strategija backtracking-a (podešavanja ugla radi smanjenja zasenčenja između redova), temperatura, vreme provedeno u zaštitnom položaju i mehanička raspoloživost menjaju rezultat.

Dobar eksperiment zato istovremeno postavlja dva pitanja: **Koliko dodatne električne energije je pokretni panel isporučio?** i **Koje je dodatne mehaničke i električne zahteve taj dobitak doneo?**

## Vetar, zazor i kablovi određuju praktičnu granicu

Sunce se pomera sporo; vreme ne mora. Kada površina panela poraste, pritisak vetra može da napravi mnogo veće i brže mehaničko opterećenje od normalnog praćenja. Veliki tragači upravo zato koriste režime sa zaštitnim položajem (stow). NREL opisuje kontrolere koji dobijaju signal o vetru ili gradu i pomeraju nizove u zaštitni položaj. Mali štampani prototip nije umanjeni dokaz da bi ista konstrukcija bila bezbedna napolju.

Na nivou prototipa prvi znaci problema obično su običniji: zglob dobije zazor, zupčanik preskoči, nosač omekša ili se deformiše vremenom, referentni položaj „odluta“, motor zastane ili kabl počne da se uvija. Ti kvarovi utiču i na tačnost usmerenja i na opterećenje. Povećavanje struje motora nije rešenje za mehanizam koji zapinje; softverska rekalibracija nije rešenje za labav spoj.

Ovde se vidi i zašto jedna osa ponekad daje bolji eksperiment od dve. Sa manje pokretnih spojeva lakše je utvrditi da li promena učinka dolazi od samog praćenja ili od zazora, savijanja i greške upravljanja. Drugu osu treba dodati kada je eksperiment zaista zahteva, ne zato što dve ose automatski znače bolju mašinu.

## Kada dodatni mehanizam ima smisla

3D štampani tragač ima najviše smisla kao mala mehatronička platforma: pretvara geometriju Sunca u vidljivo kretanje, povezuje CAD sa stvarnim putem opterećenja i omogućava da se logika upravljanja proveri prema izmerenom fotonaponskom izlazu. Posebno je koristan kada je cilj poređenje strategija praćenja ili brzo menjanje mehanizma.

Nepokretni nosač često je bolje inženjersko rešenje kada je panel mali, kada dominira difuzna svetlost, pristup za održavanje je loš, izloženost vetru velika ili dodatno prikupljena energija nema veliku vrednost. Odsustvo motora, pokretnih kablova i upravljačke logike samo po sebi je karakteristika performansi: manje je elemenata koji troše energiju, gube kalibraciju, zaglavljuju se ili traže servis.

Pouka zato nije samo „praćenje daje više“. Solarni tragač je kompletan pokretni sistem. 3D štampa čini njegovu geometriju pristupačnijom, ali stvarni rezultat nastaje iz međudejstva Sunčeve svetlosti, orijentacije panela, rada aktuatora, krutosti konstrukcije, tačnosti upravljanja, vremenskih uslova i vremena.

## Izvori

- [IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design](https://tasbolat.com/assets/pdf/omarali2015.pdf)
- [VIII CBENS — Printed Solar Tracker: An Open Source Project](https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [NREL — PVWatts Calculator](https://pvwatts.nlr.gov/)
- [NREL — Solar Position and Intensity (SOLPOS)](https://www.nlr.gov/grid/solar-resource/solpos)
- [NREL — Bifacial PV Trackers: Weather Resilience Responses](https://docs.nlr.gov/docs/fy24osti/85262.pdf)
