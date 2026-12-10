---
title: "DIY uređaj za povrat toplote (HRV)"
slug: "diy-hrv"
conceptId: "diy-hrv"
description: "HRV razmenjuje toplotu između odvojenih strujanja otpadnog i spoljnog vazduha. Ovaj vodič objašnjava princip, bezbedan niskonaponski prototip na stolu, merenje, održavanje i granice uradi-sam ventilacije."
excerpt: "Ispitajte princip povrata toplote na stolu, bez predstavljanja necertifikovanog DIY uređaja kao ventilacionog sistema za stanovanje."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "ventilacija"
year: 1977
yearDisplay: "1977. · ručno napravljen prototip vazduh–vazduh izmenjivača u Saskatchewan Conservation House u Regini; rani dokumentovani rezidencijalni HRV korak, a ne datum izuma povrata toplote"
region: "North America"
country: "Canada"
originDisplay: "Kanada · rezidencijalni kontekst ventilacije sa povratom toplote iz 1977. u Saskatchewan Conservation House, praćen kanadskim razvojem HRV uređaja i standarda"
originBasis: "documented-context"
originCountries: ["Canada"]
originCanonical: true
tags: ["gradnja", "energija", "ventilacija", "toplotni komfor", "uradi sam", "bezbednost"]
coverImage: "/images/sr/lab/gradnja-energija/diy-hrv/cover.webp"
coverImageAlt: "Ilustracija HRV uređaja"
gallery: []
sources:
  - title: "CMHC — Three Decades of Innovation in Housing Technology: 1966–1996"
    url: "https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf"
  - title: "Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing"
    url: "https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards"
  - title: "Natural Resources Canada — Energy and heat recovery ventilators"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators"
  - title: "Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications"
  - title: "Natural Resources Canada — Keeping The Heat In: Operating your house"
    url: "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems"
  - title: "U.S. Department of Energy — HVAC Energy Recovery Ventilation"
    url: "https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation"
  - title: "U.S. Environmental Protection Agency — Improving Indoor Air Quality"
    url: "https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality"
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "wJB3dyHDa-8"
  title: "DIY Heat Recovery Ventilators for $50: How HRV Works"
  description: "Povezani video o kućno napravljenom uređaju za povrat toplote (HRV); originalna izrada i merenja protoka, temperature i buke nisu nezavisno provereni. Niskonaponski ogled na stolu nije sertifikovan sistem ventilacije stana. Balans vazduha, kvalitet vazduha, kondenzacija, smrzavanje, povrat dimnih gasova, električna bezbednost i propisi zahtevaju procenu konkretne zgrade."
  url: "https://www.youtube.com/watch?v=wJB3dyHDa-8"
featured: false
readTime: 12
related: ["pasivna-kuca", "zemljani-tuberi"]
---


<aside class="article-warning" role="note">
<strong>DIY verziju zadržite kao niskonaponski prototip na radnom stolu.</strong> Rezidencijalni HRV je deo ventilacionog, pritisnog, vlažnosnog i bezbednosnog sistema zgrade. Ogled ispod ne daje protoke za stanovanje, dimenzije kanala, protivpožarne detalje, mrežno ožičenje, podešavanja odmrzavanja niti odobrenje za korišćenje u zauzetom prostoru. Trajna ugradnja zahteva opremu i projektovanje prilagođene zgradi, klimi i lokalnim pravilima.
</aside>

Zaptivena kuća stvara koristan paradoks: kada sprečimo nekontrolisano curenje vazduha, gubimo manje toplote, ali ljudima i dalje treba kontrolisan dovod svežeg vazduha.

HRV rešava taj problem tako što dve struje vazduha prolaze veoma blizu jedna drugoj, ali bez namernog mešanja. Topao istrošen vazduh izlazi. Hladan spoljni vazduh ulazi. Između njih je izmenjivač koji prenosi deo temperaturne razlike kroz pregradni materijal.

Princip je dovoljno jednostavan da se pokaže na stolu. Sistem zgrade nije.

Upravo zato DIY HRV ima smisla kao eksperiment. Sa četiri jasno obeležena priključka, dva niskonaponska ventilatora i izmenjivačem koji može da se izvadi, može se videti kuda toplota ide, šta radi curenje, kako protok menja rezultat i zašto stvarnom proizvodu treba mnogo više od dobrog očitavanja termometra.

## Razmišljajte kroz četiri priključka, ne kroz jednu kutiju

Pločasti HRV ima dva odvojena vazdušna puta:

**spoljni vazduh → jezgro → dovodni vazduh u prostor**

i

**vazduh iz prostorije/odvod → jezgro → izduv napolje**

Putevi se ukrštaju ili prolaze jedan uz drugi unutar jezgra, ali vazduh treba da ostane razdvojen. Toplota prelazi kroz ploču; normalan rad HRV-a ne treba da pretvori istrošeni odvodni vazduh u recirkulisani dovod.

Četiri priključka su važna jer svaki govori nešto drugo:

- **spoljni-ulaz:** temperatura vazduha koji ulazi spolja;
- **dovod-izlaz:** koliko je povraćena toplota zagrejala ulazni vazduh;
- **unutrašnji/odvodni-ulaz:** topla referentna struja koja ulazi u jezgro;
- **izduv-izlaz:** koliko se izlazni vazduh ohladio pre napuštanja uređaja.

Ako izmerite samo spoljni ulaz i dovodni izlaz, možete pokazati zagrevanje, ali ne i da li je topla odvodna struja bila stabilna, da li su protoci bili uravnoteženi ili da li se rezultat može ponoviti.

## Jezgro menja toplotni oporavak za otpor strujanju

Pločasti izmenjivač pravi veliku površinu između dve vazdušne struje. Više korisnog kontakta može poboljšati prenos toplote, ali uski kanali i gusta geometrija povećavaju i pad pritiska.

Zato pravo pitanje nije samo „koliko toplote ovo jezgro može da povrati?“

Bolje je:

**Koliki temperaturni oporavak dobijam pri izmerenom protoku, uz koliko snage ventilatora, curenja, buke i održavanja?**

Jezgro koje izgleda odlično pri veoma malom protoku može postati restriktivno kada kroz njega treba provući više vazduha. Jači ventilatori mogu savladati veći otpor, ali tada rastu električna potrošnja i buka. Loše zaptiveno jezgro može čak dati prividno odličnu temperaturu dovoda zato što topao odvodni vazduh direktno curi u dovod umesto da toplotu prenosi kroz pregradu.

Dobar HRV je istovremeno izmenjivač toplote i uređaj za kontrolisano kretanje vazduha.

## Cross-flow, counter-flow i rotacioni sistemi nisu ista stvar

Kod jezgra sa **unakrsnim strujanjem (cross-flow)** dve struje se ukrštaju, često približno pod pravim uglom. Geometrija je mehanički jasna i zgodna za demonstraciju.

Kod jezgra sa **protivstrujnim tokom (counter-flow)** struje duže prolaze u suprotnim smerovima. Takav raspored može bolje koristiti dostupnu temperaturnu razliku, ali su raspored kanala i zaptivanje zahtevniji.

**Rotacioni** izmenjivač koristi točak koji skladišti i predaje toplotu. Neki rotacioni sistemi prenose i vlagu i namerno pomeraju materijal kroz obe struje. To je drugačija mašina, sa drugačijim pitanjima curenja, prenosa i održavanja, pa nije razuman prvi DIY izbor.

Za demonstraciju je najjasnije koristiti uklonjivo fiksno pločasto jezgro i proučiti fiziku bez pretvaranja da je napravljen sertifikovan stambeni uređaj.

## Napravite uklonjiv niskonaponski prototip

Najkorisniji bezbedniji prototip je kutija sa četiri priključka koja može da se otvori, pregleda i osuši posle svakog testa.

Koristite čisto, dokumentovano malo vazduh–vazduh pločasto jezgro ili uklonjivo demonstraciono jezgro; kruto kućište; zaptivke oko oboda jezgra i servisnog panela; dva zaštićena niskonaponska ventilatora; dostupne nosače filtera; vidljivu posudu ili put za kondenzat; i instrumente za temperaturu, protok i niskonaponska električna merenja koji odgovaraju očekivanom opsegu.

Zatim sastavite i testirajte ovim redom:

1. **Obeležite četiri priključka pre zatvaranja jezgra.** Označite spoljni-ulaz, dovod-izlaz, unutrašnji/odvodni-ulaz i izduv-izlaz. Fizički pratite oba puta da slučajan spoj ne pretvori izmenjivač u recirkulacionu kutiju.
2. **Smestite jezgro u kruto, rastavljivo kućište.** Zaptijte obod tako da vazduh prolazi kroz predviđene kanale, a ne oko ivica. Servisni panel treba da ostane uklonjiv.
3. **Dodajte dva zaštićena niskonaponska ventilatora.** Jedan put je dovodni, drugi odvodni. Ne uvodite mrežni napon u prototip. Ventilatore učvrstite tako da ne tresu labave stranice kućišta.
4. **Dodajte pristupačne filtere.** Nosači treba da se izvlače bez rastavljanja jezgra. Filter čuva jezgro i ventilator; ne čini svaki spoljni vazduh bezbednim.
5. **Dajte vodi vidljivo mesto za odvod.** Ako hladni test može da stvori kondenzat, ispod relevantnog dela postavite uklonjivu posudu ili kontrolisani put odvođenja. Ne pravite skrivenu mokru šupljinu i držite vodu dalje od elektrike.
6. **Označite četiri merne tačke temperature.** Merite dovoljno blizu jezgru da opisujete svaku struju, ali ne tik uz motor ventilatora, grejač ili hladnu površinu koja bi iskrivila rezultat.
7. **Pokrenite svaki ventilator zasebno, pa oba zajedno.** Potvrdite smer, poslušajte da li nešto vibrira i proverite da li vazduh očigledno zaobilazi jezgro. Zatim izmerite dovodni i odvodni protok istom metodom.
8. **Sačekajte stabilne temperature i zabeležite uslove.** Upisujte sve četiri temperature, oba protoka, napon/struju ili snagu ventilatora, uslove okoline, stanje filtera i podešavanje ventilatora.
9. **Ponovite pri drugom protoku.** Drugo podešavanje govori više od ponavljanja iste tačke. Posmatrajte kako se zajedno menjaju temperaturni oporavak, buka, snaga ventilatora i balans.
10. **Otvorite kutiju nakon testa.** Pregledajte zaptivke, filtere, lice jezgra i put kondenzata. Prekinite upotrebu ako se struje mešaju, voda stiže do elektrike, ventilator se neuobičajeno zagreva, kućište se deformiše ili protok postane nestabilan.

Ovako dobijate stvaran, proverljiv eksperiment iz fizike zgrada bez pretvaranja eksperimenta u priručnik za projektovanje kućnih kanala.

## Četiri temperature daju koristan odnos za probni sto

Za zimski režim može se računati jednostavan odnos temperaturne efektivnosti:

**ε_temp = (T_dovod,izlaz − T_spoljni,ulaz) / (T_unutrašnji/odvodni,ulaz − T_spoljni,ulaz)**

Ako je spoljni ulaz 5°C, unutrašnji/odvodni ulaz 21°C, a dovodni izlaz 17°C:

dostupna temperaturna razlika je 16°C, a ulazni vazduh je dobio 12°C. Probna temperaturna efektivnost je:

**12 / 16 = 0,75, odnosno 75%**

To je koristan rezultat eksperimenta — ali treba ga tačno nazvati.

To **nije automatski SRE od 75%**.

Natural Resources Canada definiše Sensible Recovery Efficiency kroz standardizovane laboratorijske postupke koji uzimaju u obzir energiju ventilatora, curenje ili prenos izduvnog vazduha, neravnotežu masa/protoka, kontrolu mraza i druge unutrašnje i spoljne dobitke i gubitke. Komercijalni SRE zato nije direktno uporediv sa domaćim odnosom iz četiri termometra.

Ta razlika sprečava čestu DIY grešku: da se jedna povoljna temperatura pretvori u tvrdnju o sertifikovanoj efikasnosti proizvoda.

## Balans menja i zgradu i merenje

HRV je zamišljen kao balansirani ventilacioni uređaj, ali dva naizgled ista ventilatora ne garantuju isti protok. Filteri, otpor kanala, pad pritiska u jezgru i tolerancije ventilatora mogu napraviti razliku.

Na stolu izmerite oba protoka istim instrumentom i metodom. Ako se razlikuju, prijavite razliku umesto da je sakrijete prosekom.

U zgradi je neravnoteža još važnija. Prejak odvod može stvarati podpritisak; prejak dovod nadpritisak. Razlike pritiska menjaju gde vazduh prolazi kroz omotač i mogu uticati na uređaje sa sagorevanjem.

Zato se kućno puštanje u rad ne svodi na „oba ventilatora na isti procenat“.

## Snaga ventilatora pripada energetskoj priči

Povrat toplote smanjuje energiju potrebnu za grejanje ili hlađenje ventilacionog vazduha, ali ventilatori troše struju da bi vazduh prošao kroz jezgro, filtere i kanale.

Kod niskonaponskog DC prototipa možete beležiti ulaznu električnu snagu pri svakom podešavanju. Ako su napon i struja pravilno izmereni:

**P_ventilator = V × I**

Nemojte taj broj jednostavno oduzeti od „povraćene toplote“ i proglasiti sertifikovanu efikasnost. Korist je u poređenju radnih tačaka.

Ako gušće jezgro daje samo malo višu temperaturu dovoda, dok snaga ventilatora, buka i otpor naglo rastu, „bolji“ izmenjivač možda nije bolji ventilacioni sistem.

## Kondenzat i mraz su deo uređaja

U hladnom vremenu topao unutrašnji odvodni vazduh može unutar jezgra pasti ispod tačke rose. Tada nastaje kondenzat. Ako jezgro postane još hladnije, mraz može suziti kanale i smanjiti protok.

Komercijalni HRV za hladnu klimu zato mora imati strategiju kondenzata i neku vrstu kontrole mraza. Odmrzavanje može privremeno menjati protoke i oporavak, što je još jedan razlog da standardizovani SRE znači više od jednog stabilnog DIY očitavanja.

Na stolu zadržite vodu vidljivom i dostupnom. Nemojte zatvarati mokar deo izolacijom samo da bi kutija lepše izgledala. Servisni panel koji se brzo otvara korisniji je od uredne, trajno zalepljene kutije.

## Filter štiti sistem; položaj usisa štiti ljude

HRV nije univerzalni prečišćivač vazduha.

Filteri mogu smanjiti čestice i zaštititi jezgro, ali ne čine svaku lokaciju usisa bezbednom i ne rešavaju automatski ugljen-monoksid, radon, isparenja rastvarača, dim ili druge gasove. EPA ventilaciju tretira kao jedan deo kontrole kvaliteta vazduha, zajedno sa uklanjanjem izvora i odgovarajućom filtracijom.

Trajni spoljni usis zato mora biti postavljen dalje od izduva, garaže, dimnjaka, dima, intenzivnog saobraćaja i drugih lokalnih izvora zagađenja.

To je projektantska odluka zgrade, ne nešto što probni sto može da potvrdi.

## HRV i ERV se razlikuju u jezgru

HRV prvenstveno prenosi osetnu toplotu između odvojenih struja.

ERV je projektovan da prenosi toplotu **i vlagu**. Njegovo jezgro ili rotacioni element zato ima ponašanje materijala koje običan metalni ili plastični pločasti izmenjivač nema.

Ta razlika postaje važna u stvarnoj klimi i zauzetoj zgradi. Unutrašnja proizvodnja vlage, zimska suvoća, letnja vlažnost, mraz i rad HVAC sistema utiču na izbor.

Domaće pločasto jezgro ne postaje ERV bušenjem rupa, korišćenjem poroznog kućnog materijala ili dopuštanjem curenja između struja. Prenos vlage mora da se odvija kroz materijal i sistem koji su za to projektovani.

## Zašto je 1977. važna u modernoj HRV priči

Saskatchewan Conservation House u Regini izgrađena je kao demonstraciona niskoenergetska kuća i otvorena za javnost 1977. Njena veoma dobro izolovana i neuobičajeno zaptivena ovojnica pokazala je drugu stranu štednje energije: kada se slučajno curenje vazduha snažno smanji, svež vazduh mora da se dovodi mehanički bez bacanja toplote koju je ovojnica upravo sačuvala.

CMHC istorija kanadske stambene tehnologije opisuje ručno napravljen vazduh–vazduh izmenjivač u toj kući kao preteču HRV uređaja. Isti izvor prati kako je rani demonstracioni sistem prerastao u istraživanje, standarde i kanadsku proizvodnu industriju, dok su problemi kao što su mraz i buka ventilatora morali biti rešeni.

Zato je 1977. koristan dokumentovan istorijski oslonac za **savremenu rezidencijalnu HRV liniju**. To nije tvrdnja da su izmenjivači toplote, ventilacija ili povrat toplote tada izmišljeni u Kanadi.

## Od eksperimenta do sistema zgrade

Na radnom stolu možete naučiti da li toplota prelazi kroz jezgro, kako protok menja rezultat, da li zaptivke propuštaju, pojavljuje li se kondenzat i koliko se menja niskonaponska snaga ventilatora.

Kuća postavlja druga pitanja:

- koliko spoljnog vazduha treba svakom zauzetom prostoru;
- odakle se izvlači ustajali vazduh;
- kako se kanali dimenzionišu i balansiraju;
- kako prodori rešavaju požar i kontinuitet omotača;
- kako uređaj radi tokom mraza i odmrzavanja;
- gde kondenzat odlazi zimi;
- šta se događa kada kuhinjska napa, kupatilski ventilator ili uređaj sa sagorevanjem promene pritisak;
- kako se stvarno servisiraju filteri i jezgro;
- kako buka stiže do prostorija;
- da li proizvod i ugradnja ispunjavaju lokalna pravila.

Zato DIY projekat treba da se završi izmerenim prototipom, a ne rečenicom „sada ga spojite na kuću“.

Uspešan probni HRV čini put toplote, put vazduha i kompromise vidljivim. Uspešan rezidencijalni HRV je projektovan i pušten u rad kao deo zgrade. Fizika im je ista, ali dokaz nije.

## Izvori

- [CMHC — Three Decades of Innovation in Housing Technology: 1966–1996](https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf)
- [Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing](https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards)
- [Natural Resources Canada — Energy and heat recovery ventilators](https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators)
- [Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications](https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications)
- [Natural Resources Canada — Keeping The Heat In: Operating your house](https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems)
- [U.S. Department of Energy — HVAC Energy Recovery Ventilation](https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation)
- [U.S. Environmental Protection Agency — Improving Indoor Air Quality](https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality)
