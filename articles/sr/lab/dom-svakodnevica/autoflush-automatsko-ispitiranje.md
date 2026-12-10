---
title: "AutoFlush — automatsko puštanje vode u toaletu"
slug: "autoflush-automatsko-ispitiranje"
conceptId: "autoflush-automatsko-ispitiranje"
description: "Praktičan beskontaktni retrofit za puštanje vode u toaletu sa PIR senzorom, Arduino-kompatibilnim kontrolerom i servom, reverzibilnom vezom, logikom po stanjima i ciljanim merama zaštite od vlage i problema sa napajanjem."
excerpt: "Najteži deo automatskog puštanja vode nije pomeriti ručicu — već znati kada je korisnik stvarno završio. Ovaj retrofit počinje od mehanike toaleta, pa tek onda dodaje detekciju pokreta, logiku jednog ispiranja i ručni rezervni režim."
legacyCategory: "dom"
era: "lab"
topic: "dom-svakodnevica"
subcategory: "kućni aparati"
year: 1965
region: "Asia"
country: "Japan"
originBasis: "documented-context"
originCountries: ["Japan"]
originCanonical: true
yearDisplay: "1965 — prijava sistema za automatsko ispiranje toaleta koji detektuje korisnika, autora Minoru Teshime iz Tokija; stariji automatski mehanizmi sa sedištem već su postojali"
originDisplay: "Japan — tokijski kontekst dokumentovanog sistema za automatsko ispiranje sa detekcijom korisnika, korišćen ovde kao marker beskontaktnog senzorskog pristupa bez tvrdnje o isključivom poreklu"
tags: ["dom", "svakodnevica", "savremene metode", "bezbednost", "uradi sam", "održivost", "automatsko ispiranje"]
coverImage: "/images/sr/lab/dom-svakodnevica/autoflush-automatsko-ispitiranje/cover.webp"
coverImageAlt: "Mehanizam sa servo motorom montiranim na ručicu vodokotlića i zidni PIR senzor pokreta za automatsko puštanje vode u kupatilu"
gallery: []
related: []
sources:
  - title: "Adafruit Learning System — PIR Motion Sensor"
    url: "https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor"
  - title: "Arduino Documentation — Servo Library"
    url: "https://docs.arduino.cc/libraries/servo/"
  - title: "Arduino Help Center — What power supply can I use with my Arduino board?"
    url: "https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board"
  - title: "Arduino Help Center — Troubleshoot servo motors"
    url: "https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors"
  - title: "Google Patents — US1249258A, Flushing Mechanism"
    url: "https://patents.google.com/patent/US1249258A/en"
  - title: "Google Patents — US2628363A, Automatic Toilet Flush Device"
    url: "https://patents.google.com/patent/US2628363A/en"
  - title: "Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets"
    url: "https://patents.google.com/patent/US3482268A/en"
  - title: "Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus"
    url: "https://patents.google.com/patent/US20120317709A1/en"
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "4k899QWsJwI"
  title: "Arduino Automatic Toilet Flush"
  description: "Povezani snimak o prototipu automatskog ispiranja toaleta uz Arduino. Tip senzora, redosled aktiviranja i ožičenje na snimku nisu nezavisno potvrđeni; video ne dokazuje bezbednost elektrike u vlažnom prostoru niti zamenjuje zaštićeno niskonaponsko napajanje i ručno upravljanje."
  url: "https://www.youtube.com/watch?v=4k899QWsJwI"
readTime: 10
howToHeading: "Kako napraviti reverzibilni AutoFlush retrofit"
---

<aside class="article-warning" role="note"><strong>Držite vlažnu zonu i mrežni napon odvojeno.</strong> U blizini toaleta ovaj retrofit treba da koristi niskonaponsku jednosmernu elektroniku. Ne postavljajte nezaštićen mrežni adapter, mrežne provodnike ili neodgovarajuće električno kućište u vodokotlić ili zonu prskanja. Sklop prvo ispitajte na suvom stolu, isključite napajanje pre mehaničkog rada, koristite kućište otporno na vlagu i poštujte lokalne elektro i vodoinstalaterske propise.</aside>

Beskontaktno puštanje vode zvuči kao posao od pet minuta: uperite senzor pokreta ka toaletu, povežite servo sa ručicom i recite kontroleru da ispere kada korisnik ode.

Ručica je zapravo lakši deo.

Neprijatni kvarovi dolaze od **tajminga i mehaničkog uklapanja**. PIR može prestati da registruje pokret dok osoba još mirno sedi. Servo može povući dalje nego što mehanizam traži i zujati naslonjen na graničnik. Preslabo napajanje može resetovati kontroler baš kada servo krene. A pametan retrofit vrlo brzo prestaje da bude pametan ako prazna baterija istovremeno ukine i normalno ručno ispiranje.

Koristan AutoFlush zato počinje jednim domaćinskim pravilom: **toalet mora normalno da radi i kada je elektronika isključena.** Sve ostalo se dodaje oko toga.

## Počnite od toaleta, ne od Arduina

Pre izbora ugla serva ili pisanja programa, ručno aktivirajte ispiranje sa skinutim poklopcem vodokotlića i potpuno isključenim napajanjem.

Posmatrajte šta postojeća komanda zaista radi.

Neki toaleti traže kratak hod ručice. Drugi više podižu lanac ili sajlu. Gornje dugme može imati vertikalnu vezu. Ugradni vodokotlić ili pneumatsko dugme možda uopšte nisu dobar kandidat za jednostavan hobi-servo retrofit.

Prva merenja su mehanička:

- koji deo se pomera pri ispiranju;
- u kom smeru;
- koliki hod je potreban da ispiranje pouzdano počne;
- da li se mehanizam sam vraća;
- koliko prostora ima za nosač i vezu; i
- može li nova veza da se doda bez blokiranja postojeće ručice.

Servo ne treba projektovati da „vuče što jače“, već da ponovi samo pokret koji toalet već zahteva.

## PIR je senzor pokreta, ne pouzdan senzor prisustva

Ova razlika objašnjava većinu preranih ispiranja.

Pasivni infracrveni senzor reaguje na **promene** infracrvenog zračenja preko svojih senzorskih elemenata. Adafruit PIR opisuje upravo kao detektor pokreta: toplo telo u pokretu stvara promenu signala. Osoba koja gotovo nepomično sedi zato može izgledati veoma drugačije od osobe koja prolazi kroz polje senzora.

Jednostavno pravilo poput „nema detektovanog pokreta → pusti vodu” lako dovodi do preranog ispiranja. PIR senzor detektuje promene povezane sa kretanjem, pa osoba koja mirno sedi tokom upotrebe toaleta može prestati da stvara nove impulse pokreta iako je i dalje prisutna. U zavisnosti od podešavanja vremena trajanja signala i ponovnog okidanja (retrigger) na senzoru, njegov izlaz na kraju prelazi u neaktivno stanje. Odsustvo kretanja samo po sebi zato nije pouzdan dokaz da je korisnik otišao; do preranog puštanja vode dolazi upravo kada kontroler izostanak signala pogrešno protumači kao potvrdu napuštanja prostorije.

Bolja logika traži niz događaja. Kontroler prvo mora da dobije dovoljno dokaza da je toalet verovatno korišćen. Tek kada to stanje „u upotrebi“ postoji, kasniji miran period može da se procenjuje kao mogući odlazak. Praćenje stanja i tajmer neaktivnosti znatno smanjuju lažna okidanja, ali logika u kodu sama po sebi ne može garantovati pouzdano prepoznavanje prisustva ako je PIR jedini senzor. Tamo gde je raspored prostorije takav da je PIR detekcija nedovoljna, nezavisan signal — poput senzora na dasci toaleta ili posebnog senzora prisutnosti — pruža znatno pouzdaniji signal za odlazak.

Važan je i položaj senzora. Široko PIR polje okrenuto ka vratima može reagovati na prolaznike koji uopšte ne koriste toalet. Preusko polje može promašiti korisnikovo kretanje. Dobar položaj vidi dovoljno aktivnosti oko samog toaleta, a ne pretvara celo kupatilo u zonu okidanja.

## Logiku gradite oko jedne kompletne posete

Pouzdan hobi sistem može se posmatrati kao četiri stanja:

| Stanje | Šta kontroler čeka |
| --- | --- |
| Miruje | dovoljno uverljivu aktivnost kod toaleta |
| U upotrebi | dalju ili ponovljenu aktivnost koja potvrđuje stvarnu posetu |
| Provera odlaska | ispitani period bez pokreta posle upotrebe |
| Blokada | servo završi jedno ispiranje, a sistem ne prihvata novo dok se ne resetuje |

Tačna vremena moraju se ispitati u konkretnom kupatilu; ne postoji jedan univerzalni broj koji odgovara svakom PIR modulu i rasporedu prostorije.

Bitan je redosled. Nasumična pauza od jedne sekunde ne treba odmah da postane komanda za ispiranje. Isto tako, PIR koji ostaje aktivan ne sme da proizvodi uzastopna ispiranja. Program treba da napravi **jedno ispiranje po prihvaćenoj poseti**, pa tek nakon završetka aktuatora i uslova za reset da se vrati u početno stanje.

## Šta je potrebno

| Deo | Uloga | Napomena pri izboru |
| --- | --- | --- |
| Arduino-kompatibilan kontroler | Čita senzor i vodi logiku stanja | Koristite ploču čije zahteve napajanja možete proveriti |
| PIR senzor pokreta | Prijavljuje promene infracrvene aktivnosti | Birajte modul sa dokumentovanim naponom i retrigger ponašanjem |
| Hobi servo | Pomera postojeću komandu za ispiranje | Dimenzionišite prema stvarnom opterećenju i hodu veze |
| Stabilizovano niskonaponsko DC napajanje | Napaja kontroler i aktuator | Uračunajte strujni zahtev serva |
| Kućište otporno na vlagu | Štiti elektroniku od kondenzacije i prskanja | Uvodnice za kablove su jednako važne kao i samo kućište |
| Nosač i uklonjiva veza | Spajaju servo sa postojećom ručicom/lancem | Ručno ispiranje mora ostati moguće |
| Privremeni indikator | Omogućava podešavanje logike bez stvarnog ispiranja | LED ili serijski izlaz su dovoljni tokom testiranja |

Servo je obično deo koji menja plan napajanja. Arduino upozorava da motori i servoi mogu zahtevati znatno više struje od same kontrolne ploče. Ako servo dobije posebno napajanje, kontrolni signal i dalje mora imati zajedničku električnu referencu, pa se mase povezuju dok se pozitivni vodovi dimenzionišu prema konkretnim uređajima.

## Kako napraviti reverzibilni AutoFlush retrofit

1. **Mapirajte ručni pokret za ispiranje.** Sa isključenim napajanjem više puta aktivirajte toalet i označite minimalan pouzdan hod ručice, lanca ili veze sa dugmetom. Proverite da se mehanizam slobodno vraća.
2. **Napravite probu servo-veze bez napajanja.** Postavite servo i lako uklonjivu vezu tako da prate prirodan smer ručnog ispiranja. Originalna komanda mora ostati upotrebljiva, a nova veza ne sme da zaglavi poklopac, ventil ili zatvaranje vode.
3. **Sklopite elektroniku na suvom stolu.** PIR povežite na dokumentovan digitalni ulaz, signal serva na podržan izlaz i proverite odabrani način napajanja prema dokumentaciji ploče i serva pre približavanja vodovodu.
4. **Ispitajte napajanje serva pod opterećenjem.** Više puta pomerite servo na stolu. Ako se ploča resetuje, servo trza ili se ponašanje menja, rešite napajanje pre nastavka. Kondenzator nije zamena za nedovoljno napajanje.
5. **Uvedite logiku posete.** Najpre zahtevajte verovatnu aktivnost da bi sistem ušao u stanje „u upotrebi“. Zatim čekajte ispitani miran period, napravite jednu komandu za ispiranje i uvedite blokadu dok se pokret i reset ne završe.
6. **Podesite PIR bez pokretanja toaleta.** LED ili serijskim porukama pratite kada program smatra da poseta počinje i završava. Sedite mirno, pomerajte se normalno, ustanite, prođite pored kupatila i vratite se. Na osnovu toga prilagodite položaj senzora, dostupnu osetljivost/retrigger podešavanja i programske intervale.
7. **Ograničite krajnje položaje serva.** Sa odvojenom ili tek blago spojenom vezom povećavajte hod samo dok mehanizam pouzdano ne dostigne tačku ispiranja. Tu stanite. Servo koji stalno gura u mehanički graničnik zuji, troši struju i haba vezu.
8. **Ugradite niskonaponski sklop na zaštićeno mesto.** Elektroniku i konektore držite dalje od direktnog prskanja i putanje kondenzacije. Stavite ih u odgovarajuće kućište i vodite vezu tako da se poklopac vodokotlića i dalje može skinuti radi servisa.
9. **Ispitajte kvarove pre rada bez nadzora.** Proverite mirno sedenje, lažne pokrete u blizini, ponovljene PIR impulse, zastoj serva, nestanak napajanja, reset kontrolera i ručno ispiranje sa ugašenom elektronikom. Ručna komanda mora ostati dostupna.
10. **Održavajte ga kao kućni mehanizam.** Povremeno proverite nosač, vezu, kablove, kućište i napajanje. Olabavljen šraf ili pomeren senzor može promeniti ponašanje i bez izmene programa.

Ovo je namerno **metod mehanike i logike**, a ne univerzalna šema ožičenja. Tačni pinovi, uglovi serva, sekunde čekanja i potreban obrtni moment zavise od stvarne ploče, senzora, aktuatora i toaleta.

## Rešavanje dosadnih kvarova

| Simptom | Verovatan uzrok | Šta prvo proveriti |
| --- | --- | --- |
| Ispira dok osoba još sedi | Miran period se pogrešno tumači kao odlazak | Proverite da se stanje „u upotrebi“ zadržava i podešavajte logiku odlaska, ne samo jedan PIR LOW |
| Ispira kada neko samo prođe | Polje senzora pokriva vrata ili prevelik deo prostorije | Preusmerite/ograničite senzor ili zahtevajte jači dokaz stvarne posete |
| Posle upotrebe nikad ne ispere | Senzor ne prolazi očekivani niz stanja | Posmatrajte sirove PIR HIGH/LOW promene indikatorom pre menjanja servo logike |
| Ispira više puta | Nema pravilne blokade ili uslova za reset | Dozvolite samo jednu komandu po prihvaćenoj poseti |
| Servo zuji na kraju hoda | Komandovani položaj gura u tvrdi mehanički graničnik | Smanjite krajnji položaj ili promenite geometriju veze |
| Kontroler se resetuje kada servo krene | Napon/struja padaju pod opterećenjem | Proverite posebno servo napajanje, kapacitet, ožičenje i zajedničku masu |
| Ručna ručica postane tvrda | Nova veza prednapreže ili koči mehanizam | Premestite nosač/vezu i vratite slobodan ručni hod |

Ovakva tabela je korisnija od jedne „magične sekunde čekanja“, jer isti simptom može nastati zbog senzora, programa, napajanja ili mehanike.

## Neka ugradnja u kupatilu bude dosadno uredna

Najbolja ugrađena verzija treba da izgleda manje uzbudljivo od prototipa na stolu.

Na strani toaleta koristite niskonaponski DC. Mrežni adapter držite van vodokotlića i zone prskanja. Breadboard, otvoreni konektori i labavi jumper kablovi nisu trajna kupatilska instalacija. Servo postavite tako da kondenzacija ne kaplje po njemu, osim ako je konkretna komponenta za to zaista deklarisana.

Retrofit treba da ostane i reverzibilan. Uklonjivi nosač i veza znatno olakšavaju servis toaleta, zamenu serva ili potpuno uklanjanje automatike bez oštećenja originalnog mehanizma.

Toalet je kućni uređaj koji mora da radi i tokom nestanka struje. Zato ručno ispiranje nije dodatna „backup funkcija“, već osnovni zahtev konstrukcije.

## Svakodnevna upotreba se svodi na to da sistem ne dosađuje

Kada je mehanički hod dobar, pravi test kvaliteta je da ljudi prestanu da primećuju sistem.

Dobar sklop treba da:
- ignoriše običan prolazak koji ne znači korišćenje toaleta;
- ne ispira ispod osobe koja mirno sedi;
- ispere jednom nakon stvarne posete;
- vrati se u spremno stanje bez zujanja serva;
- preživi reset ili nestanak napajanja bez blokiranja toaleta; i
- ostane lak za brisanje i pregled.

Ako raspored kupatila PIR-u jednostavno ne odgovara, nemojte dodavati sve duže pauze dok sistem ne postane nepredvidiv. Druga vrsta senzora — npr. senzor udaljenosti, sedišta ili namene prisustva — može bolje odgovarati prostoru. Arhitektura prototipa manje je važna od pouzdanog svakodnevnog ponašanja.

## Automatsko ispiranje je starije od Arduina

Automatsko puštanje vode nije počelo sa mikrokontrolerima.

Američka patentna prijava iz **1915.** opisivala je mehanizam za naknadno ispiranje (after-flush) kontrolisan pritiskom na sedište. Drugi automatski uređaj prijavljen **1950.** koristio je sedenje i ustajanje korisnika da pripremi i pokrene ispiranje. To su mehanički prethodnici, ne beskontaktni senzorski sistemi.

Mnogo bliži predak današnjeg senzorskog ispiranja pojavljuje se u patentu prijavljenom **1965.** od strane **Minoru Teshime iz Tokija, Japan**. Sistem je detektovao prisustvo ljudskog tela kod sedišta i pokretao ispiranje nakon odlaska osobe. Elektronika je bila potpuno drugačija od današnjeg PIR + Arduino sklopa, ali je logika vrlo poznata: detektuj korisnika, prepoznaj odlazak, zatim isperi.

Kasniji retrofit patenti spajali su spoljne senzore i motorne aktuatore sa postojećim ručnim toaletima. Današnja DIY varijanta pripada tom dugom razvoju retrofita, a ne predstavlja izum novog tipa toaleta.

## Šta treba zapamtiti

Najvažniji deo AutoFlusha nije servo. To je logika odlučivanja i činjenica da retrofit poštuje toalet koji već postoji.

Prvo izmerite mehanizam. PIR tretirajte kao dokaz pokreta, ne kao garantovano prisustvo. Napajanje ispitajte na stolu. Dozvolite samo jedno ispiranje po prihvaćenoj poseti. Elektroniku držite na niskom naponu i zaštitite od vlage. Najvažnije: sačuvajte obično ručno ispiranje.

Kada se to uradi dobro, prototip postaje ono što dobar projekat za dom i svakodnevicu treba da bude: mala pogodnost koja tiho zasluži svoje mesto umesto da stvori novu kućnu obavezu.

## Izvori

- [Adafruit Learning System — PIR Motion Sensor](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor)
- [Arduino Documentation — Servo Library](https://docs.arduino.cc/libraries/servo/)
- [Arduino Help Center — What power supply can I use with my Arduino board?](https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board)
- [Arduino Help Center — Troubleshoot servo motors](https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors)
- [Google Patents — US1249258A, Flushing Mechanism](https://patents.google.com/patent/US1249258A/en)
- [Google Patents — US2628363A, Automatic Toilet Flush Device](https://patents.google.com/patent/US2628363A/en)
- [Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets](https://patents.google.com/patent/US3482268A/en)
- [Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus](https://patents.google.com/patent/US20120317709A1/en)
