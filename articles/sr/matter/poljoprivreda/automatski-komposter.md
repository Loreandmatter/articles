---
title: "Automatski komposter"
slug: "automatski-komposter"
conceptId: "automatski-komposter"
description: "Automatski komposter povezuje opažanja iz žive aerobne kompostne mase sa kontrolisanim radnjama kao što su provetravanje, mešanje i upozorenja. Saznajte šta senzori temperature i vlage zaista mogu da kažu, kako se pušta u rad niskonaponski sistem sa pomoćnom automatizacijom i zašto je povratna sprega važnija od same Arduino oznake."
excerpt: "Koristan automatski komposter je petlja povratne sprege: posmatraj kompost, protumači signal, napravi jednu kontrolisanu promenu i proveri biološki odgovor. Senzori mogu smanjiti rutinski rad, ali ne mogu zameniti dobar materijal, vazduh, sazrevanje ni ljudsko prosuđivanje."
legacyCategory: "poljoprivreda"
era: "lab"
topic: "poljoprivreda"
subcategory: "kompostiranje"
year: 1957
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
yearDisplay: "1957 — Karl Ludwig Schulze u East Lansingu, Mičigen, podnosi američki patent za automatsku kontrolu aerobnog kompostiranja pomoću merenja temperature i povratne sprege iz izduvnih gasova; rani dokumentovani marker automatske kontrole, a ne datum izuma kompostiranja"
originDisplay: "Sjedinjene Države — East Lansing, Mičigen, daje precizno datiran kontekst automatske kontrole kompostiranja iz 1957; kasniji sistemi dodaju mikroprocesore, gasne senzore, daljinski nadzor i savremene smart-composter interfejse"
originCanonical: true
tags: ["poljoprivreda", "kompostiranje", "automatizacija", "senzori", "provetravanje", "organski otpad", "poboljšivač zemljišta"]
coverImage: "/images/sr/lab/poljoprivreda/automatski-komposter/cover.webp"
coverImageAlt: "Automatski sistem za kompostiranje sa Arduino kontrolerom, senzorima i lopaticom za mešanje"
gallery: []
sources:
  - title: "Google Patents — US3010801A Apparatus for Control of Aerobic Decomposition"
    url: "https://patents.google.com/patent/US3010801A/en"
  - title: "Google Patents — US6001641A Control System for a Rotary Composter"
    url: "https://patents.google.com/patent/US6001641A/en"
  - title: "IEEE — Design and Test of the Smart Composter Controlled by Sensors (IRSEC 2019)"
    url: "https://doi.org/10.1109/IRSEC48032.2019.9078197"
  - title: "U.S. EPA — Composting at Home"
    url: "https://www.epa.gov/recycle/composting-home"
  - title: "U.S. EPA — Approaches to Composting"
    url: "https://www.epa.gov/sustainable-management-food/approaches-composting"
  - title: "Cornell CALS — Science and Engineering of Composting"
    url: "https://cals.cornell.edu/ny-center-organics-recycling-education/composting/science-and-engineering"
  - title: "Cornell Composting — Compost Chemistry"
    url: "https://compost.css.cornell.edu/chemistry.html"
  - title: "Arduino Help Center — What power supply can I use with my Arduino board?"
    url: "https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board"
  - title: "Arduino Help Center — Troubleshoot servo motors"
    url: "https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors"
related: ["kompost-topla", "bokashi-kompost", "vermikompost"]
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-23T00:00:00.000Z"
video:
  youtubeId: "J2q4s4HUPYI"
  title: "Smart Agriculture Sensors — Moisture, Temperature and Automation"
  description: "Povezani video o praćenju komposta uz senzore; konkretan kontroler, senzori, ožičenje i logika upravljanja na snimku nisu nezavisno provereni. Očitavanja temperature i vlažnosti sama po sebi ne dokazuju zreo kompost niti uništenje patogena i ne opravdavaju mrežni napon kraj mokrog otpada. Za prototip koristite predviđene niskonaponske komponente, odvojite napajanje od tečnosti i isključite struju pre rada na motorima."
  url: "https://www.youtube.com/watch?v=J2q4s4HUPYI"
featured: false
readTime: 13
---


<aside class="article-warning" role="note">
<strong>Držite prototip na niskonaponskoj strani problema.</strong> Vlažan organski materijal, procedna tečnost, kondenzacija, motori i mrežni napon loša su kombinacija. Kontroler i pretvaranje napajanja držite izvan kompostne komore, koristite samo dokumentovane niskonaponske senzore i aktuatore i poštujte njihove granice napona i struje. Ne dodajte improvizovani grejač niti mrežno ožičenje u komoru. Pre uklanjanja zaglavljenja ili dodirivanja mešalice isključite sva napajanja. Referentni sistem ispod je pomoćni sistem za upravljanje kompostom, a ne reaktor za uništavanje patogena niti projekat električne sertifikacije.
</aside>

Automatski komposter je lako pogrešno razumeti.

Dodajte temperaturnu sondu, Arduino-kompatibilnu ploču i motor na kantu i sistem svakako *izgleda* automatizovano. Ali mikroorganizme u kompostu ne zanima koliko senzora stoji na poklopcu.

Njima i dalje trebaju iste osnovne stvari:

**upotrebljiv ugljenik + upotrebljiv azot + voda + kiseonik + dovoljno porozne strukture + vreme**

Automatizacija postaje korisna tek kada zatvori petlju:

**posmatraj → protumači → reaguj → proveri odgovor**

Ako kontroler registruje promenu temperature i naslepo pokrene motor, to je samo kretanje. Ako beleži trend, pomaže da se razlikuje suva masa od mase bez dovoljno vazduha, primeni ograničeno provetravanje ili mešanje i zatim proveri šta se dogodilo, počinje stvarno da upravlja biološkim procesom.

## Tri nivoa automatizacije nisu ista stvar

Dobar projekat prvo odlučuje koliko ovlašćenja kontroler treba da ima.

| Nivo | Šta sistem radi | Šta ostaje operateru |
|---|---|---|
| Samo nadzor | Beleži temperaturu i eventualno vlagu; šalje upozorenja | Sve fizičke korekcije |
| Pomoćna automatizacija | Beleži podatke i izvodi ograničene radnje poput kratkog rada ventilatora ili planiranog mešanja | Izbor materijala, dodavanje vode, otklanjanje zaglavljenja, procena zrelosti |
| Zatvorena procesna kontrola | Senzori automatski menjaju protok vazduha, rotaciju ili druge procesne promenljive | Nadzor, kalibracija, kvalitet ulaza, održavanje i validacija |

Za mali kućni ili edukativni prototip, **pomoćna automatizacija je obično najkorisniji nivo**. Ona omogućava da se razume šta kompost radi, a da se ne pretvara jeftina sonda u instrument koji navodno prepoznaje svako biološko stanje. Takođe projekat drži dalje od automatskog grejanja, nenadziranog doziranja vode i tvrdnji o sanitaciji. Veliki sistemi sa zatvorenim komorama mogu ići mnogo dalje. Patent rotacionog kompostera iz 1999. opisuje mikroprocesor koji koristi temperaturu, ugljen-dioksid i amonijak da menja protok vazduha i rotaciju posude. Princip je ista petlja povratne sprege; samo su senzori i mehanika sofisticiraniji.

## Počnite od biologije komposta, ne od elektronike

EPA definiše kompostiranje kao kontrolisanu **aerobnu biološku razgradnju**.

Aktivnoj masi zato trebaju četiri osnovne stvari:

- materijal bogat ugljenikom, odnosno „braon” materijal;
- materijal bogat azotom, odnosno „zeleni” materijal;
- vlaga;
- kiseonik.

Veličina čestica i poroznost određuju koliko lako voda i vazduh prolaze kroz masu. Previše vode može ispuniti pore i ograničiti kiseonik. Premalo vode usporava mikrobe. Masa koja se sabije može postati anaerobna iako senzor vazduha ne pokazuje ništa dramatično.

EPA kućne smernice daju praktičnu početnu tačku od približno **dve do tri zapremine braon materijala na jednu zapreminu zelenog**, uz vlagu koja na dodir podseća na **isceđen sunđer**. To je početna kućna smernica, a ne zadata vrednost za kontroler. Suvo lišće, seckane stabljike i običan karton nemaju isti sadržaj ugljenika ni istu poroznost, kao što ni svi kuhinjski ostaci nemaju istu vlagu ili azot. Kontroler zato dolazi tek posle razumnog sastavljanja ulaznog materijala. Softver ne može da spase seriju od neprikladnih ili kontaminiranih ulaza.

## Šta senzori zapravo znaju

Senzor daje lokalno očitavanje. Kompost je heterogena masa. Jedna temperaturna sonda zna šta se događa blizu njenog vrha. Ne može dokazati da je svaki deo komore dostigao istu temperaturu. Senzor vlage može pokazati koristan trend na jednoj tački, ali mokar džep pored sonde može postojati istovremeno sa suvom zonom drugde. Zbog toga su položaj i tumačenje deo dizajna.

Za malu komoru praktičan set za nadzor može da sadrži:

- jednu uklonjivu temperaturnu sondu postavljenu u aktivnu masu, a ne uz zid;
- opcioni uklonjivi senzor vlage koji se koristi prvenstveno za **relativnu promenu**, a ne kao univerzalni procenat;
- prekidač poklopca/zaštite ako postoji motorizovana mešalica;
- zaštitu od prevelike struje ili zastoja koju omogućava izabrani drajver motora, ako je dostupna;
- ručni dnevnik mirisa, strukture, vidljivih ostataka hrane i ručne provere vlage.

Druga temperaturna tačka može biti korisna u većoj komori, jer neslaganje sondi i samo nosi informaciju: masa je možda neujednačena, serija premala ili je jedna sonda loše postavljena.

## Temperatura je priča o procesu, a ne dugme „gotovo”

Sveža, dobro izbalansirana aerobna serija često se zagreva jer mikroorganizmi oslobađaju toplotu dok koriste lako razgradiv materijal. Cornell opisuje kompostiranje kroz mezofilnu, termofilnu i završnu fazu sazrevanja. Iznad približno **40 °C** termofilni organizmi postaju važniji. Oko **55 °C** mnogi patogeni mogu biti oštećeni ili uništeni u odgovarajućim procesnim uslovima. Temperature iznad približno **65 °C** mogu potisnuti mnoge korisne mikroorganizme i usporiti razgradnju. To **ne** pretvara jedno očitavanje temperature u sertifikat sanitacije.

Standardi za smanjenje patogena zavise od geometrije procesa, trajanja izlaganja, okretanja/provetravanja i toga da li je sav materijal zaista prošao potrebne uslove. Hobi kontroler koji meri jedno vruće jezgro ne validira celu seriju.

U automatskom komposteru temperatura je korisnija za pitanja:

- Da li biološka aktivnost raste nakon pokretanja nove serije?
- Da li je mešanje ili provetravanje kratko ohladilo masu pa se ona zatim oporavila?
- Da li sistem ostaje neočekivano hladan uprkos dovoljnoj vlazi?
- Da li se jedna zona pregreva dok druga ostaje hladna?
- Da li masa prestaje da se ponovo zagreva posle mešanja i ulazi u sazrevanje?

To je mnogo korisnije od poruke „55 °C = dobro”.

## Vlagu je lakše loše automatizovati nego dobro opipati

Voda je neophodna jer se mikrobni metabolizam odvija u tankim slojevima vode oko čestica. Ali višak vode istiskuje vazduh. Zato EPA kućne smernice koriste opis **isceđenog sunđera**, umesto jeftinog elektronskog procenta. Cornell inženjerski materijali efikasno kompostiranje često smeštaju u srednji opseg između suvog i zasićenog, ali broj zavisi od materijala i metode merenja.

Za kućni prototip automatsko doziranje vode zato nije dobar prvi dodatak.

Bolji redosled je:

1. neka senzor vlage beleži trend;
2. fizički proverite više mesta u masi;
3. protumačite opažanje zajedno sa mirisom, temperaturom i strukturom;
4. vodu dodajte ručno i postepeno samo kada je masa stvarno suva;
5. proverite kako temperatura i miris reaguju.

Ako elektronika kaže „suvo”, a stisnuti materijal pušta vodu, prvo proverite senzor.

## Provetravanje može pomoći, ali može i preterati

Aerobnim mikroorganizmima treba kiseonik, ali više vazduha nije uvek bolje. Cornell navodi da neki sistemi dobijaju dovoljno kiseonika pasivnom difuzijom i konvekcijom, dok drugi koriste okretanje ili ventilatore. Prinudni vazduh može vratiti kiseonik u gustu aktivnu masu, ali previše vazduha može je ohladiti i isušiti. Taj kompromis postoji i u najranijem dokumentovanom primeru automatizacije.

Patent Karla Ludwiga Schulzea iz 1957. opisuje temperaturu i izduvne gasove kao povratne signale za kontrolu vazduha. Cilj nije bio „maksimalna brzina ventilatora”, već dovod vazduha prema biološkoj aktivnosti bez nepotrebnog hlađenja i isušivanja.

Pouka za mali savremeni sistem je ista:

**primenite najmanju intervenciju koja ispravlja opaženi problem, pa proverite odgovor.**

Ventilator koji stalno radi samo zato što je temperatura niska može dodatno pogoršati suvu i hladnu seriju.

## Referentni sistem sa senzorima

Praktičan referentni dizajn namerno je skroman.

| Deo | Uloga | Granica dizajna |
|---|---|---|
| Ventilisana kompostna komora | Drži biološku masu | Potrebni su drenaža/procedna tečnost i servisni pristup |
| Arduino-kompatibilni kontroler | Beleži senzore i izvršava ograničenu logiku | Ostaje van vlažne komore |
| Temperaturna sonda | Prati biološku toplotu | Uklonjiva, periva i postavljena u aktivnu masu |
| Opcioni senzor vlage | Prati lokalni trend mokro/suvo | Ne tretira se kao univerzalni merač apsolutne vlage |
| Niskonaponski ventilator | Obezbeđuje ograničeno prinudno provetravanje | Radi u kratkim testiranim intervencijama, ne kao stalni „više je bolje” sistem |
| Opcioni reduktorski motor sa mešalicom | Redistribuira materijal i uvodi vazduh | Zaštićen, spor, dimenzionisan za opterećenje, sa bezbednim postupkom uklanjanja zastoja |
| Posebno napajanje aktuatora po potrebi | Snabdeva motor/ventilator strujom | Dimenzioniše se prema dokumentaciji komponente, ne preko ploče napamet |
| Ručno zaustavljanje/override | Vraća kontrolu operateru | Dostupno pre otvaranja ili čišćenja komore |

Arduino smernice su ovde relevantne: ploče imaju definisane naponske granice, a motori i servoi mogu zahtevati veću struju nego što ploča može bezbedno da obezbedi. Aktuatori sa većom potrošnjom mogu imati sopstveno odgovarajuće napajanje, dok se deli samo kontrolna referenca potrebna konkretnom dizajnu.

Mrežni AC napon nikada se ne povezuje direktno na Arduino ploču.

## Prvo izgradite put opažanja, pa tek onda automatizaciju

Razuman redosled sastavljanja je:

1. **Odredite granicu ulaza.** Koristite obične materijale za kućni kompost koje lokalna pravila prihvataju. Meso, riba, kosti, mlečni proizvodi, masti/ulja, izmet kućnih ljubimaca, oboleli biljni materijal i hemijski kontaminirani ulazi ne pripadaju ovom referentnom sistemu.
2. **Pripremite komoru.** Obezbedite pasivno provetravanje, kontrolisanu drenažu, poklopac, servisni pristup i dovoljno unutrašnjeg prostora da masa ostane porozna umesto da postane mokar čep.
3. **Elektroniku držite van komore.** Kontroler, konektore i pretvaranje napajanja montirajte u zaštićeno suvo kućište odvojeno od procedne tečnosti, prskanja i kondenzacije.
4. **Ugradite uklonjive sonde.** Temperaturnu sondu postavite u aktivnu masu kroz otvor koji može da se servisira. Ako koristite senzor vlage, omogućite njegovo vađenje radi provere zaprljanja i položaja.
5. **Aktuator dodajte tek kada komora radi ručno.** Mali ventilator je jednostavniji od mešalice. Ako dodate mešalicu, mehanički poduprite osovinu, zaštitite pokretne delove i projektujte za zaglavljivanje.
6. **Svaki deo napajajte prema stvarnoj specifikaciji.** Ne pretpostavljajte da 5 V izlaz ploče može pokretati motor. Koristite dokumentovano napajanje za ploču i aktuator i držite mrežno pretvaranje van kompostne komore.
7. **Programirajte bezbedna podrazumevana stanja.** Nedostajući ili nelogični podaci senzora ne treba da pokreću mehaniku. Posle reseta ili nestanka napajanja aktuatori treba da se vrate u poznato bezbedno stanje. Otvorena zaštita ili zastoj treba da zaustave mešalicu.
8. **Prvo uradite suv test.** Proverite otkačen senzor, restart kontrolera, ručno zaustavljanje, ponašanje pri zastoju i ceo ciklus kretanja sa nebiološkim probnim opterećenjem pre punjenja.
9. **Prvu seriju komposta vodite samo u režimu nadzora.** Zabeležite kako izgledaju normalan porast temperature, osećaj vlage i miris pre nego što automatizaciji dozvolite akcije.
10. **Omogućavajte jednu ograničenu radnju odjednom.** Dodajte kratko provetravanje ili planirano mešanje tek kada prepoznajete normalan odgovor serije.
11. **Uporedite signal sa stvarnošću.** Posle svake automatske intervencije pregledajte materijal. Koristan kontroler menja proces u očekivanom smeru; ako ne, menjajte dijagnozu umesto da pojačavate aktuator.
12. **Između serija očistite i pregledajte sistem.** Proverite sonde, osovinu, zaštite, zaptivke, konektore i zapise pre nego što verujete sledećoj seriji.

Ovaj redosled olakšava dijagnostiku jer komora, senzor i aktuator nisu uvedeni istovremeno kao tri nepoznate promenljive.

## Kontrolna petlja treba stanja, ne magične pragove

Kod kućnog prototipa kontroler treba da bude konzervativan.

| Opažanje | Moguće tumačenje | Koristan odgovor |
|---|---|---|
| Temperatura raste; zemljast miris; masa vlažna i porozna | Aktivna aerobna razgradnja | Beleži i ne diraj |
| Neprijatan/kiseo miris; mokra zbijena masa | Premalo kiseonika, previše vode ili prevelika gustina | Zaustavi automatska dodavanja; pregledaj, dodaj odgovarajuću suvu strukturu/braon materijal, provetri |
| Temperatura pada; masa je na dodir suva | Moguć nedostatak vode | Proveri više mesta; postepeno dodaj vodu ako je stvarno suva |
| Temperatura niska od početka; masa vlažna ali uglavnom braon | Moguć manjak lako dostupnog azota / premala serija / hladna okolina | Proveri ulazni materijal i veličinu pre menjanja softvera |
| Temperatura kratko padne posle mešanja pa ponovo raste | Redistribucija je izložila novi materijal | Nastavi nadzor; češće mešanje nije automatski bolje |
| Posle ponovnog mešanja više nema zagrevanja; ostaci hrane uglavnom nestali; materijal zemljast i mrvičast | Aktivna faza možda završava | Prestani da juriš temperaturu i pređi na sazrevanje |
| Očitavanje vlage naglo se menja, ručna provera ne | Moguće zaprljanje, položaj ili električni problem sonde | Proveri senzor pre menjanja komposta |
| Kontroler se resetuje pri startu motora | Verovatan problem napajanja/struje | Ispravi napajanje; ne tretiraj kao biološki kvar |
| Motor se stalno zaglavljuje | Preveliki komadi, zbijena masa ili neadekvatan pogon/osovina | Isključi napajanje; očisti i redizajniraj pre nove automatike |

Najvažnije pravilo je da kontroler nikad ne „popravlja” broj senzora bez smislenog biološkog objašnjenja.

## Zašto mešalica nije glavna zvezda

Lopatica za mešanje vizuelno čini automatizaciju očiglednom, ali stalno mešanje može biti kontraproduktivno.

Okretanje redistribuira vlagu, uvodi kiseonik i dovodi spoljašnji materijal u aktivnu zonu. Istovremeno oslobađa toplotu i može da naruši strukturu koja je držala vazdušne pore otvorenim. Motorizovana mešalica zato mora imati razlog da se pokrene.

U pomoćnom sistemu razumni okidači mogu biti:
- testiran raspored prilagođen konkretnoj komori;
- ručna komanda posle pregleda;
- ograničena reakcija na opaženi problem sa vazduhom.

Jedno jeftino očitavanje vlage samo po sebi je slab razlog za pokretanje snažne mešalice. Svaka mešalica uvodi i drugi inženjerski problem: obrtni moment. Vlažan vlaknast materijal može se namotati na osovinu. Veliki komad može uklještiti lopaticu. Ispravna reakcija na zastoj nije povećavanje struje softverom niti ponavljanje pokušaja. To je **isključi napajanje, pregledaj, očisti i promeni veličinu ulaznih komada ili mehanizam**.

## Ulazni materijal i dalje odlučuje da li serija ima šansu

Automatizacija ne čini svaki organski otpad prikladnim za kućnu komoru. EPA kućna lista podržava uobičajene biljne ulaze kao što su ostaci voća i povrća, talog kafe, suvo lišće, netretiran drvenasti materijal i običan iseckani papir/karton. Takođe savetuje da se iz običnog kućnog komposta izostave meso, riba, kosti, mlečni proizvodi, masti i ulja, izmet kućnih ljubimaca, obolele biljke i tretirani materijali. Ta ograničenja su posebno korisna u maloj automatizovanoj komori.

Poklopac i ventilator ne čine neprikladan ulaz bezbednim. Senzor ne može da prepozna ostatak pesticida, životinjski patogen ili nekompatibilnu hemikaliju. Ako otpad zahteva regulisano smanjenje patogena ili specijalizovan industrijski tretman, treba ga usmeriti u sistem koji je projektovan i validiran za tu namenu.

## „Gotovo” se ne računa samo iz vremena rada

Automatizovani uređaji podstiču razmišljanje u odbrojavanju: 24 sata, 7 dana, 4 nedelje.

Biologija nije tajmer.

EPA kućne smernice koriste skup opažanja:
- gomila se više ne zagreva posle mešanja;
- prepoznatljivi ostaci hrane uglavnom su nestali;
- materijal je taman, rastresit i mrvičast, sa zemljastim mirisom;
- posle aktivne faze sledi dodatno sazrevanje.

Za sistem sa senzorima, zapis temperature može unaprediti ovu procenu. Kriva koja raste, dostiže vrh, pada, ponovo raste posle mešanja i na kraju prestane da se vraća daje bogatiju sliku od „dan 21”. Ali zrelost i dalje uključuje osobine koje kontroler ne meri. Ne dodajte grejanje samo zato što se zrela serija ohladila.

Faza sazrevanja je deo kompostiranja, a ne dokaz da je mašina prestala da radi.

## Biologiju i elektroniku puštajte u rad odvojeno

Prva serija ne treba da bude proizvodna serija.

Koristite je da naučite četiri stvari:

**Osnovu senzora.** Uporedite elektronska očitavanja sa odvojenim termometrom ili ručnim opažanjem kada je praktično.

**Mehaničko ponašanje.** Proverite da li komora odvodi tečnost, da li materijal pravi most oko lopatice i da li se mešalica bezbedno zaustavlja.

**Ponašanje napajanja.** Pratite resetovanja kontrolera, zagrevanje konektora, čudna očitavanja pri startu motora ili problem naponskog izvora.

**Biološki odgovor.** Beležite šta se menja posle mešanja, provetravanja ili ručne korekcije vlage.

Tek kada sva četiri sloja postanu predvidiva, sistem treba da dobije više automatizovanog autoriteta.

To je ista logika koja se vidi u istorijskim sistemima automatske kontrole komposta: merenje je korisno zato što menja kontrolisanu radnju, a zatim se proverava da li je ta radnja zaista poboljšala proces.

## Od termostata do mikroprocesora i smart kompostera

Automatska kontrola kompostiranja starija je od Arduino ere nekoliko decenija.

**1957. godine** Karl Ludwig Schulze iz East Lansinga u Mičigenu podneo je američki patent za uređaj koji je merio temperaturu i stanje izduvnih gasova u aerobnom komposteru i automatski regulisao dovod vazduha. Patent opisuje temperaturne sonde, solenoidne ventile i analizu gasova kao sistem povratne sprege.

Do kraja 1990-ih, američki patent za kontrolu rotacionog kompostera već opisuje mnogo prepoznatljiviju digitalnu arhitekturu: mikroprocesor prima temperaturu i gasne podatke, poredi ih sa memorisanim opsezima i može da menja protok vazduha i rotaciju posude ili da daljinski prijavi problem.

**2019. godine** istraživači povezani sa Univerzitetom Hasan I u Maroku predstavili su „smart composter controlled by sensors” sa automatskom kontrolom procesnih parametara i ambicijom daljinskog upravljanja.

To nisu tri izuma iste kutije.

Oni pokazuju kako ista ideja dobija sve sposobnije alate:

**izmeri biološko stanje → promeni procesne uslove → posmatraj šta sledi**

Ta ideja povratne sprege, a ne jedna marka kontrolera, jeste trajno jezgro automatskog kompostera.

## Kada vredi dodati automatizaciju

Automatizacija vredi kada uklanja rutinsko posmatranje ili fizički rad **bez skrivanja komposta od operatera**.

Dobar izbor može biti kada:
- ponavljate slične serije;
- komora ostaje dostupna za pregled i čišćenje;
- beleženje temperature bi se inače preskakalo;
- ograničeno provetravanje ili mešanje rešava poznat problem rada;
- operater može da uporedi podatke senzora sa stvarnim stanjem materijala.

Slab izbor je kada:
- ulazni materijal potpuno menja sastav svakog dana;
- komora curi ili sabija materijal i pre dodavanja senzora;
- dizajn zavisi od nekalibrisanog procenta vlage;
- motor se često zaglavljuje;
- automatizacija služi kao opravdanje za neprikladan otpad;
- pravi cilj je garantovana sanitacija umesto običnog upravljanja kompostom.

Najbolji prvi upgrade često nije jači motor.

To je bolji zapis o tome šta je kompost radio pre i posle svake intervencije.

## Kontroler treba da učini kompost razumljivijim

Dobar automatski komposter ne zamenjuje posmatranje. On ga organizuje.

Biološki proces ostaje primaran:

**izbalansiran ulaz → dovoljna vlaga i pore → aerobna mikrobna aktivnost → toplota i razgradnja → usporavanje → sazrevanje**

Automatizacija stoji oko tog procesa:

**izmeri → protumači → napravi jednu ograničenu promenu → proveri**

Kada se te dve petlje slažu, senzori mogu smanjiti rutinski rad i učiniti dijagnostiku mnogo korisnijom.

Kada se ne slažu, ne verujte slepo ni ekranu ni masi. Pregledajte kompost, pregledajte senzor i pronađite koji deo lanca daje pogrešnu sliku.

## Izvori

- [Google Patents — US3010801A Apparatus for Control of Aerobic Decomposition](https://patents.google.com/patent/US3010801A/en)
- [Google Patents — US6001641A Control System for a Rotary Composter](https://patents.google.com/patent/US6001641A/en)
- [IEEE — Design and Test of the Smart Composter Controlled by Sensors (IRSEC 2019)](https://doi.org/10.1109/IRSEC48032.2019.9078197)
- [U.S. EPA — Composting at Home](https://www.epa.gov/recycle/composting-home)
- [U.S. EPA — Approaches to Composting](https://www.epa.gov/sustainable-management-food/approaches-composting)
- [Cornell CALS — Science and Engineering of Composting](https://cals.cornell.edu/ny-center-organics-recycling-education/composting/science-and-engineering)
- [Cornell Composting — Compost Chemistry](https://compost.css.cornell.edu/chemistry.html)
- [Arduino Help Center — What power supply can I use with my Arduino board?](https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board)
- [Arduino Help Center — Troubleshoot servo motors](https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors)
