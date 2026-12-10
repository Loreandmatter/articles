---
title: "MobileLAMP testiranje DNK"
slug: "mobilelamp-dna-test"
conceptId: "mobilelamp-dna-test"
description: "MobileLAMP je open-source izotermalni inkubator od 4,98 USD opisan u PLOS ONE radu iz 2026. Grejni hardver može da se napravi i termički proveri; validan dijagnostički test i dalje zahteva sopstvene kontrole, validaciju, kvalitet i klinički kontekst."
excerpt: "Najzanimljivije kod MobileLAMP-a nije da molekularna dijagnostika odjednom košta pet dolara. Za 4,98 USD napravljen je samo jedan uski deo sistema — stabilna prenosiva inkubacija. Test, uzorak, kontrole, kontaminacija i tumačenje ostaju odvojeni problemi."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "diagnostika"
year: 2026
region: "Europe"
country: null
originCountries: ["Ireland", "United Kingdom"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2026 — rad o MobileLAMP-u objavljen je 16. aprila 2026. kroz istraživačku saradnju sa afilijacijama autora u Irskoj i Ujedinjenom Kraljevstvu; to je MobileLAMP milestone, a ne poreklo samog LAMP-a"
originDisplay: "Irska i Ujedinjeno Kraljevstvo — dokumentovani afilijacioni kontekst MobileLAMP istraživačke saradnje; iz afilijacija se ne izmišlja jedna isključiva zemlja izuma"
tags: ["zdravlje", "nega", "savremene metode", "dijagnostika", "uradi sam", "bezbednost", "znanje"]
coverImage: "/images/sr/lab/zdravlje-nega/mobilelamp-dna-test/cover.webp"
coverImageAlt: "MobileLAMP testiranje DNK"
gallery: []

sources:
  - title: "Notomi T, et al. Loop-mediated isothermal amplification of DNA. Nucleic Acids Res. 2000;28(12):E63."
    url: "https://pubmed.ncbi.nlm.nih.gov/10871386/"
  - title: "Mori Y, Notomi T. Loop-mediated isothermal amplification (LAMP): a rapid, accurate, and cost-effective diagnostic method for infectious diseases. J Infect Chemother. 2009;15(2):62-69."
    url: "https://pubmed.ncbi.nlm.nih.gov/19396514/"
  - title: "Bhupathi M, et al. MobileLAMP: A low-cost, portable incubation device for isothermal nucleic acid amplification. PLOS ONE. 2026;21(4):e0346874."
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874"
  - title: "WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis"
    url: "https://www.who.int/publications/i/item/9789240107984"
  - title: "WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection"
    url: "https://tbksp.who.int/en/node/3075"
  - title: "WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics"
    url: "https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics"
  - title: "WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0"
    url: "https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual"
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UJE9SBMrh20"
  title: "Loop Mediated Isothermal Amplification (LAMP Protocol Explained)"
  description: "Povezani video pod naslovom Loop Mediated Isothermal Amplification (LAMP Protocol Explained). Originalni snimak, predavač, postupak i demonstracija nisu nezavisno provereni. Objašnjava laboratorijski princip umnožavanja nukleinskih kiselina, ali ne potvrđuje da je istraživački MobileLAMP prototip pouzdan kućni ili klinički test. Uzorci, kontrola kontaminacije, tačnost testa i regulatorna odobrenja zahtevaju zasebne dokaze."
  url: "https://www.youtube.com/watch?v=UJE9SBMrh20"
related: []
readTime: 12
howToHeading: "Kako napraviti i termički proveriti MobileLAMP hardver"
---


<aside class="article-warning" role="note"><strong>MobileLAMP je inkubacioni uređaj, a ne samostalan medicinski test.</strong> Praktični postupak ispod završava se na sklapanju hardvera i termičkom ispitivanju pri puštanju u rad sa nebiološkim materijalom. Ne opisuje testiranje ljudskih ili životinjskih uzoraka, rad sa patogenima, pripremu kliničkih uzoraka, dizajn prajmera, mešanje dijagnostičkih reagensa niti tumačenje promene boje kao dijagnoze. Pouzdana molekularna dijagnostika zahteva validiran test za određenu ciljnu sekvencu, odgovarajuće kontrole, kontrolu kontaminacije, biosigurnost, osiguranje kvaliteta, obučeno osoblje i potrebna regulatorna odobrenja. Grejni blok može da izazove opekotine, a loši električni spojevi pregrevanje ili kvar.</aside>

Broj koji odmah privuče pažnju je:

**4,98 USD.**

Toliko je iznosio prijavljeni trošak komponenti MobileLAMP prototipa u PLOS ONE radu iz 2026. To je ujedno i broj koji se najlakše pogrešno protumači. Studija nije pokazala da kompletna molekularna dijagnoza košta 4,98 dolara. Pokazala je da jedan uzak deo sistema — prenosivi uređaj koji drži malu reakcionu epruvetu blizu zadate izotermalne temperature — može da se napravi od jeftinih delova za taj prijavljeni trošak navedenih komponenti.

To je suština članka. Grejač može biti jeftin. Pouzdana dijagnoza je lanac hardvera, hemije testa, uzorka, kontrola, upravljanja kontaminacijom, osiguranja kvaliteta, interpretacije i validacije.

MobileLAMP samo jednu kariku tog lanca čini neobično pristupačnom.

## Inkubator od pet dolara nije dijagnostički test od pet dolara

MobileLAMP je najbolje posmatrati kao vrlo mali kontrolisani izvor toplote.

Njegov posao je da:
- drži jednu mikroepruvetu;
- zagreva je u opsegu tipičnom za LAMP testove;
- prati temperaturu termistorom;
- radi na 5 V USB napajanju; i
- to postigne jednostavnim, široko dostupnim komponentama.

To je već korisno. Mnogi molekularni postupci zahtevaju skupu ili glomaznu temperaturnu opremu. LAMP je zanimljiv između ostalog zato što amplifikacija može da teče na jednoj temperaturi, umesto kroz ponovljene temperaturne cikluse PCR-a. Ali jeftiniji grejač ne uklanja sve oko njega.

**4,98 USD** ne uključuje validiran molekularni test, reagense, pripremu uzorka, pozitivne i negativne kontrole, postupak kontrole kontaminacije, laboratorijski sistem kvaliteta, rad osoblja, kliničku validaciju, otpad niti regulatorne zahteve.

Zato pravo pitanje nije:

**„Mogu li da napravim DNK test za pet dolara?“**

Nego:

**„Koji tačno problem je rešio hardver od pet dolara?“**

## Šta MobileLAMP zapravo rešava

Rad iz 2026. polazi od jednostavnog problema: i izotermalnom testu je potreban uređaj koji stabilno drži reakciju na potrebnoj temperaturi.

Autori su napravili inkubator sa javno dostupnim dizajnom od gotovih delova:
- W1209 kontroler temperature;
- njegov termistor;
- 5 V USB ulaz;
- grejna patrona kakva se koristi u FDM 3D štampačima;
- aluminijumski grejni blok iz 3D štampača;
- element opterećenja od 100 oma u objavljenoj šemi napajanja prenosivom baterijom;
- 3 mm pričvršćivač; i
- **sedam 3D-štampanih delova kućišta**.

Grejni blok prima **jednu reakcionu epruvetu**. Prototip nema **grejani poklopac**. Te dve granice dobro pokazuju šta uređaj jeste: namerno minimalan inkubator, a ne integrisani molekularni analizator.

Kompletni prijavljeni trošak komponenti iznosio je **4,98 USD** prema pretpostavkama rada.

<span id="2000-lamp-i-2026-mobilelamp-su-dva-različita-milestone-a" aria-hidden="true"></span>

## 2000. LAMP i 2026. MobileLAMP su dve različite prekretnice

LAMP nije izum iz 2026. Notomi i saradnici opisali su izotermalnu amplifikaciju posredovanu petljom **2000. godine**. Originalna metoda koristila je četiri posebno dizajnirana prajmera koji prepoznaju šest različitih regiona ciljne sekvence, uz DNK polimerazu sa aktivnošću potiskivanja DNK lanca. Autori su bili povezani sa Eiken Chemical i University of Tokyo u Japanu. MobileLAMP dolazi mnogo kasnije.

Rad o MobileLAMP-u objavljen je **16. aprila 2026.** Autori navode afilijacije u Cork-u u Irskoj i na University of Cambridge u Ujedinjenom Kraljevstvu.

Dokumentovani istraživački kontekst ovog uređaja je:
- **2026** za MobileLAMP uređaj;
- **Evropa** kao istraživački region;
- **Irska + Ujedinjeno Kraljevstvo** kao dokumentovani kontekst saradnje.

Afilijacije same po sebi ne opravdavaju izmišljanje jedne isključive „zemlje izuma“.

I ne brišu raniju prekretnicu **2000 / Japan** za samu LAMP metodu.

## Kako LAMP radi bez marketinške magije

PCR i LAMP oba umnožavaju nukleinske kiseline, ali problem temperature rešavaju različito. PCR prolazi kroz ponovljene temperaturne cikluse. LAMP koristi hemiju potiskivanja lanca tako da amplifikacija može da teče izotermalno.

Originalna metoda iz 2000. koristila je:
- DNK polimerazu sa aktivnošću potiskivanja DNK lanca;
- četiri posebno dizajnirana prajmera;
- prepoznavanje šest različitih regiona cilja; i
- stvaranje struktura u obliku stabljike i petlje koje omogućavaju dalje umnožavanje.

Kasnije varijante mogu dodavati prajmere za petlje i druge elemente specifične za određeni test.

Važno je ne pretvoriti to u tvrdnju „više prajmera automatski znači veću specifičnost“.

**Specifičnost pripada celom validiranom testu.**

Dizajn prajmera, izbor cilja, matriks uzorka, kontaminacija, hemija, kontrole i očitavanje rezultata svi utiču na rezultat. Grejač ne može popraviti loše dizajniran test.

## Šta je rad iz 2026. stvarno demonstrirao

MobileLAMP rad nije testirao samo prazan grejni blok. Autori su demonstrirali kolorimetrijsku amplifikaciju koristeći **sintetičke ciljeve** za SARS-CoV-2 i *Salmonella enterica* serovar Typhi. Za SARS-CoV-2 eksperiment testirani su **602, 6.022 i 60.221 kopija/µL**, u duplikatu, uz kontrolu bez matrice, i upoređene su reakcije inkubirane u MobileLAMP-u i komercijalnom termocikleru.

Za *S. Typhi* demonstraciju prijavljena koncentracija sintetičkog STY1607 cilja bila je **60.221 kopija/µL**. Eksperimentalna inkubacija trajala je **60 minuta**. Ti detalji određuju granicu dokaza.

Oni ne dokazuju:
- kliničku osetljivost kod pacijenata;
- kliničku specifičnost;
- performanse kroz različite realne tipove uzoraka;
- validiranu granicu detekcije od 602 kopija/µL;
- ekvivalenciju sa svakim termociklerom ili laboratorijskim metodom; niti
- univerzalni test za SARS-CoV-2, tifus ili druge patogene.

Rad pokazuje da je hardver podržao konkretne reakcije korišćene u tom eksperimentu.

**SARS-CoV-2 tačka od 602 kopija/µL bila je testirana eksperimentalna koncentracija, a ne validirana granica detekcije (LOD).** Za LOD je potrebna studija projektovana baš za utvrđivanje granice detekcije, sa odgovarajućim ponavljanjima i kriterijumima prihvatanja.

To je koristan rezultat — ali mnogo uži od „dijagnostičkog uređaja od pet dolara“.

## Hardver je namerno jednostavan

Uređaj ima električne, mehaničke i štampane delove. W1209 je modul za kontrolu temperature bez programiranja sa ekranom i termistorom. Grejna patrona nalazi se u aluminijumskom bloku preuzetom iz FDM 3D štampača. Rad koristi komponentu od 100 oma u napajanju jer neke prenosive baterije gase izlaz kada je struja preniska. Kućište ima **sedam štampanih delova**, koji pozicioniraju blok, kontroler, dugmad i poklopce.

Objavljeni dizajn nema posebno projektovanu štampanu pločicu i ne zahteva programiranje kontrolera temperature. To jeste prava prednost. Ali jednostavnost hardvera nije isto što i jednostavnost molekularne dijagnostike.

## Šta termički brojevi zapravo znače

Najubedljivija merenja u MobileLAMP radu su termička, jer je kontrola temperature stvarni posao uređaja.

Pri prijavljenom 65 °C uslovu, nezavisno termistorsko merenje dalo je:
- **64,7 °C srednju temperaturu**;
- **0,2 °C standardnu devijaciju**;
- tokom **jednog sata**;
- kroz **tri ponavljanja**.

Za 55 °C uslov rad je prijavio:
- **54,57 °C srednju temperaturu**;
- **0,17 °C standardnu devijaciju**;
- takođe kroz tri ponavljanja.

Sažetak opisuje **55–65 °C** kao funkcionalni opseg tipičan za LAMP. Pri prijavljenom radu na 65 °C uređaj je vukao **365 mA na 5 V**. Autori računaju da bi **10.000 mAh** prenosiva baterija pri tom opterećenju mogla da omogući približno **27 sati** rada.

To je proračun vremena rada. Nije dokaz za 27 validnih dijagnostičkih testova, jer validan test traži mnogo više od vremena rada grejača.

## Kako napraviti i termički proveriti MobileLAMP hardver

1. **Počnite od objavljene revizije dizajna.** Koristite CAD datoteke, spisak komponenti i električnu šemu zajedno. Nemojte izvlačiti mere i raspored žica sa fotografije.
2. **Pregledajte štampane i električne delove pre sklapanja.** Proverite da sedam delova kućišta nije deformisano oko grejne komore ili dugmadi i da niskonaponske komponente odgovaraju dokumentovanom dizajnu.
3. **Postavite termistor na predviđeno mesto.** Mehanički kontakt i položaj su važni jer kontroler reaguje na temperaturu koju vidi senzor, ne direktno na tečnost u budućoj epruveti.
4. **Smestite aluminijumski grejni blok i njegov štampani poklopac.** Blok treba da bude stabilno postavljen u komori bez nasilnog uklapanja ili deformisanja kućišta.
5. **Ugradite i mehanički osigurajte grejnu patronu.** Pratite dokumentovanu orijentaciju i mesto za pričvršćivanje od 3 mm da grejač ne može da isklizne iz bloka tokom rada.
6. **Montirajte W1209 i napravite samo dokumentovane 5 V veze.** Pratite šemu povezivanja iz rada. Objavljena šema napajanja prenosivom baterijom koristi i element opterećenja od 100 oma; ne improvizujte ožičenje mrežnog napajanja niti pretpostavljajte da druga W1209 revizija ima iste terminale.
7. **Postavite osovinice dugmadi i zatvorite kućište.** Proverite da dugmad slobodno rade, žice nisu priklještene i da se vrući ili provodni delovi ne mogu pomeriti u štampano kućište.
8. **Prvo napajajte iz 5 V USB izvora sa ograničenjem struje.** Pre upotrebe prenosive baterije proverite prikaz na ekranu, odziv termistora i kontrolisano grejanje. Prekinite ako se žice, konektori ili kućište pregrevaju.
9. **Termičku proveru uradite sa probnom epruvetom bez biološkog materijala.** Koristite mikroepruvetu sa vodom i nezavisni referentni termometar ili termistor. Beležite stvarnu temperaturu kroz vreme umesto da pretpostavite da prikaz kontrolera predstavlja temperaturu tečnosti.
10. **Zabeležite stabilnost i ponašanje pri otkazima pre nego što hardver proglasite spremnim.** Beležite srednju temperaturu, varijaciju, prekoračenje zadate temperature, struju, temperaturu kućišta, zadržavanje senzora i ponašanje nakon nestanka napajanja. Ponovnu termičku proveru uradite posle promene grejača, termistora, kućišta ili izvora napajanja.

Ovaj postupak namerno staje pre izvođenja molekularnog testa.

Nisu potrebni uzorak pacijenta, infektivni materijal, sintetička ciljna sekvenca patogena, smeša prajmera niti kliničko očitavanje rezultata da se odgovori na hardversko pitanje:

**Da li ova konkretna izrada pouzdano drži temperaturu?**

<span id="assay-je-deo-koji-grejač-ne-može-da-validira" aria-hidden="true"></span>

## Molekularni test je deo koji grejač ne može da validira

Molekularni test dodaje novi skup zahteva samom inkubatoru.

On mora definisati:
- koja ciljna sekvenca se traži;
- koji tip uzorka je validan;
- kako se nukleinska kiselina priprema;
- koji prajmeri i reagensi pripadaju testu;
- šta pozitivne i negativne kontrole moraju da pokažu;
- šta čini nevažeće izvođenje testa;
- kako se sprečava kontaminacija;
- koje očitavanje rezultata je prihvaćeno;
- kako su utvrđene analitičke performanse; i
- za kliničku upotrebu, kako su performanse validirane u nameravanoj populaciji i okruženju.

MobileLAMP ne nasleđuje te osobine samo zato što je „LAMP“. Grejač daje temperaturu. Test daje biološko značenje.

## Promena boje nije dijagnoza

Kolorimetrijski LAMP može učiniti amplifikaciju vrlo vidljivom. To je korisno. Ali rezultat zato može izgledati jednostavniji nego što jeste.

U MobileLAMP eksperimentima pozitivne reakcije menjale su boju iz ružičaste prema žutoj zbog hemijskih promena povezanih sa pH tokom amplifikacije. Ali „žuto“ ima značenje samo unutar validiranog testa sa validnim kontrolama i prihvatljivom serijom testiranja.

Promena boje sama ne govori:
- da li je uzorak pravilno uzet;
- da li je cilj klinički relevantno prisutan;
- da li je kontaminacija ušla u reakciju;
- da li je došlo do unakrsne reakcije;
- da li je inhibicija izazvala lažno negativan rezultat; niti
- da li je rezultat prikladan za medicinsku odluku.

Vizuelni pokazatelj pojednostavljuje **očitavanje rezultata**.

Ne uklanja **validaciju**.

## Zašto kontaminacija menja odgovor

LAMP može proizvesti veoma velike količine amplifikovanog materijala. To doprinosi osetljivosti metode. Istovremeno povećava značaj kontaminacije amplikonima.

Trag prethodno amplifikovanog materijala prenet u novu reakciju može napraviti pozitivan signal koji nije potekao iz novog uzorka. Stabilniji grejač taj problem ne rešava. Kontrola kontaminacije pripada laboratorijskom radnom postupku: fizičkom odvajanju odgovarajućih koraka, validiranim kontrolama, pravilnom rukovanju, procedurama dekontaminacije i sistemu kvaliteta za konkretni test.

Zbog toga se molekularni protokol iz istraživačkog rada ne pretvara u kućni recept.

## TB-LAMP pokazuje zašto je validacija vezana za proizvod

Tuberkuloza je dobar primer ove razlike jer WHO danas prepoznaje konkretan LAMP proizvod — ne „bilo koju LAMP postavku“. WHO okvir za dijagnostiku tuberkuloze iz 2025. svrstava **Loopamp MTBC Detection Kit (TB-LAMP)** u klasu ručnih NAAT testova male složenosti za detekciju TB. Aktuelni WHO TB Knowledge Sharing je još precizniji: Loopamp MTBC je proizvod za koji su odgovarajući podaci zadovoljili kriterijume te klase, a rezultat se **ne sme ekstrapolirati na testove drugih proizvođača**.

To je ista granica koju MobileLAMP čitalac treba da razume. Generički inkubator koji drži epruvetu na temperaturi nije automatski TB-LAMP test. WHO zaključak za **Loopamp MTBC Detection Kit** vezan je za taj proizvod i pregledane podatke i **ne sme se ekstrapolirati na proizvoljne druge LAMP testove ili inkubatore**. Zajednička tehnika ili temperatura ne prenose automatski kliničke performanse, sistem kvaliteta ili regulatorni status.

Validirani proizvod, uzorak, postupak rada, dokazi, sistem kvaliteta i regulatorni kontekst su odvojeni.

<span id="malaria-pokazuje-da-sensitivity-nije-celo-kliničko-pitanje" aria-hidden="true"></span>

## Malarija pokazuje da osetljivost nije celo kliničko pitanje

WHO takođe navodi LAMP među metodama amplifikacije nukleinskih kiselina za malariju. NAAT metode mogu otkriti infekcije sa malom gustinom parazita koje mikroskopija ili brzi dijagnostički test mogu propustiti. Ali aktuelna WHO stranica o malariji kaže da NAAT upotrebu treba razmatrati **za istraživačke svrhe** dok ne postoji više dokaza o javnozdravstvenim posledicama otkrivanja i lečenja infekcija sa malom gustinom parazita.

To na prvi pogled deluje čudno. Analitički osetljiviji test nije automatski bolja rutinska klinička strategija u svakom kontekstu.

Još treba pitati:
- koja populacija se testira;
- šta pozitivan rezultat menja;
- da li je metod reproducibilan;
- kako se prati kvalitet; i
- koja odluka posle rezultata testa ima dokazanu korist.

WHO zbog toga održava program spoljne provere kvaliteta za laboratorije koje obavljaju NAAT testove za malariju.

Grejač je jedna komponenta mnogo većeg mernog sistema.

<span id="failure-modes-i-održavanje" aria-hidden="true"></span>

## Vrste kvarova i održavanje

Grejač zasnovan na MobileLAMP dizajnu može da odstupa od zadate temperature ili otkaže i nakon dobrog prvog testa.

Proveravajte:
- položaj termistora;
- pričvršćenje grejne patrone;
- USB konektor i kabl;
- labave električne veze;
- deformaciju ili toplotno oštećenje kućišta;
- prikaz kontrolera naspram nezavisne reference;
- potrošnju struje posle promene napajanja; i
- da li blok i dalje postiže i drži očekivani temperaturni profil.

Prikazana zadata temperatura nije isto što i potvrđena temperatura uzorka.

Ponovite termičku proveru nakon:
- zamene termistora;
- pomeranja senzora;
- zamene grejača;
- promene kućišta;
- promene revizije kontrolera; ili
- promene šeme napajanja.

Uz uređaj čuvajte oznaku revizije uređaja i zapis o temperaturnom ispitivanju.

Dve kutije koje izgledaju identično inače mogu tiho da se ponašaju različito.

## MobileLAMP i DIY Tricorder rešavaju različite probleme

Uradi-sam trikorder je zaseban koncept sa drugačijom ulogom merenja.

Preklapanje se završava na tome što oba imaju senzore/elektroniku.

Članak **Uradi-sam trikorder** obrađuje:
- višesenzorsko merenje uslova okruženja;
- kalibraciju i postavljanje senzora;
- kvalitet podataka;
- mernu nesigurnost;
- prikaz stanja pri grešci;
- razliku između procene opšteg stanja i postavljanja dijagnoze.

Članak **MobileLAMP** obrađuje:
- izotermnu inkubaciju;
- termički deo opreme za LAMP postupak u jednoj reakcionoj cevi;
- razliku između validacije molekularnog testa i validacije inkubatora;
- granice u vezi sa kontaminacijom i molekularnim kvalitetom;
- aktuelne primere SZO za LAMP testove namenjene određenim bolestima.

Trikorder može meriti mnogo fizičkih signala bez amplifikacije nukleinskih kiselina.

MobileLAMP može podržati jednu molekularnu reakciju bez pretvaranja u opštu platformu za praćenje zdravstvenih parametara.

## Šta treba zapamtiti

MobileLAMP je zanimljiv zato što uklanja cenu i složenost iz **jednog konkretnog uskog grla u postupku**.

Rad iz 2026. dokumentuje sledeće osobine grejača sa javno dostupnim dizajnom:
- **4,98 USD** prijavljeni trošak komponenti;
- **5 V USB** napajanje;
- **sedam štampanih delova**;
- **jedna reakciona epruveta**;
- **bez grejanog poklopca**;
- **55–65 °C** demonstrirani opseg;
- **64,7 °C ± 0,2 °C** rezultat jednočasovnog merenja za prijavljeni 65 °C uslov; i
- **365 mA** potrošnja struje pri tom uslovu.

To su hardverske činjenice.

Dijagnostička tvrdnja zahteva poseban skup dokaza: molekularni test, kontrole, tip uzorka, kontrolu kontaminacije, tačnost, sistem kvaliteta, ciljnu populaciju i tumačenje.

Zato je najvažnija rečenica vrlo jednostavna:

**Jeftin inkubator može učiniti opremu za molekularno testiranje dostupnijom, a da validacija dijagnostike ni najmanje ne postane opciona.**

## Izvori

- [Notomi et al. — Loop-mediated isothermal amplification of DNA](https://pubmed.ncbi.nlm.nih.gov/10871386/)
- [Mori and Notomi — LAMP as a diagnostic method](https://pubmed.ncbi.nlm.nih.gov/19396514/)
- [Bhupathi et al. — MobileLAMP: A low-cost, portable incubation device](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874)
- [WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis](https://www.who.int/publications/i/item/9789240107984)
- [WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection](https://tbksp.who.int/en/node/3075)
- [WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics](https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics)
- [WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0](https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual)
