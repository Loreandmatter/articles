---
title: "Mehaničke računske mašine — Kada je aritmetika postala zupčanik"
slug: "racunske-masine"
conceptId: "racunske-masine"
description: "Kako su rane mehaničke računske mašine predstavljale decimalne brojeve, prenosile jedinicu u sledeću cifru, množile ponavljanjem pokreta i vodile od Šikarda i Paskala do Lajbnica, Aritmometra i Bebidža."
excerpt: "Presudan korak nije bio staviti brojeve na točkove, već naterati mašinu da sačuva mesnu vrednost, automatski prenese jedinicu i pouzdano ponavlja operacije dok aritmetika ne postane kretanje."
legacyCategory: "nauka"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: 1623
yearDisplay: "1623 — dokumentovani Šikardov dizajn Računskog sata u Tibingenu; ovo označava ranu mehaničku aritmetičku mašinu, a ne poreklo brojanja ili računanja"
region: "Europe"
country: "Germany"
originBasis: "documented-context"
originCountries: ["Germany"]
originDisplay: "Tibingen, današnja Nemačka — Šikardovo pismo i skica iz 1623. dokumentuju ranu aritmetičku mašinu sa zupčanicima; ranija pomagala za brojanje i druge računske tradicije pripadaju odvojenim istorijama."
originCanonical: true
tags: ["nauka", "znanje", "tradicionalne metode", "istorija", "tehnologija"]
coverImage: "/images/sr/lore/nauka-otkrica/racunske-masine/cover.webp"
coverImageAlt: "Šematski dijagram Paskalovog kalkulatora sa sistemom zupčanika i točkova"
gallery: []
related: ["abakus", "logaritmar-slide-rule", "antikiterski-mehanizam", "zakardov-stan"]
sources:
  - title: "University of Tübingen — Schickard's Calculating Machine"
    url: "https://uni-tuebingen.de/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/fachbereich/geschichtliches/schickards-rechenmaschine/"
  - title: "Musée des Arts et Métiers — Pascal's Arithmetic Machine"
    url: "https://www.arts-et-metiers.net/musee/machine-arithmetique-de-pascal-6-chiffres-sans-sous-ni-deniers"
  - title: "Computer History Museum — The Leibniz Step Reckoner and Curta Calculators"
    url: "https://www.computerhistory.org/revolution/story/49"
  - title: "Leibniz University Hannover — Leibniz Exhibition"
    url: "https://www.uni-hannover.de/en/universitaet/profil/leibniz/leibnizausstellung"
  - title: "Smithsonian — Stepped Drum Calculating Machines"
    url: "https://americanhistory.si.edu/collections/object-groups/calculating-machines/stepped-drum-calculating-machines"
  - title: "Royal Society — Concerning Arithmetick Instruments, 1673"
    url: "https://makingscience.royalsociety.org/items/rbo_4_52/concerning-arithmetick-instruments-brought-in-by-robert-hooke"
  - title: "Science Museum Group — Thomas de Colmar's Arithmometer"
    url: "https://collection.sciencemuseumgroup.org.uk/objects/co60390/thomas-de-colmars-arithmometer-c-1870-with-detachable-lid-calculating-machine-stepped-drum"
  - title: "Science Museum Group — Difference Engine No. 1"
    url: "https://collection.sciencemuseumgroup.org.uk/objects/co62243/difference-engine-no-1-difference-engine"
  - title: "Science Museum Group — Babbage's Difference Engine No. 2"
    url: "https://collection.sciencemuseumgroup.org.uk/objects/co62748/babbages-difference-engine-no-2-2000-difference-engines"
  - title: "Science Museum Group — Babbage's Analytical Engine trial model"
    url: "https://collection.sciencemuseumgroup.org.uk/objects/co62245/babbages-analytical-engine-1834-1871-trial-model"
  - title: "Computer History Museum — The Babbage Engines"
    url: "https://www.computerhistory.org/babbage/engines/"
  - title: "Computer History Museum — Babbage Engine overview"
    url: "https://www.computerhistory.org/babbage/overview/"
language: "sr"
dateCreated: "2026-06-21T00:00:00.000Z"
dateUpdated: "2026-09-19T00:00:00.000Z"
video:
  youtubeId: "XSkGY6LchJs"
  title: "False Dawn: The Babbage Engine"
  description: "False Dawn: The Babbage Engine je film Muzeja istorije računara iz 2011. godine, u produkciji Hillman & Carr, a ne istorijski snimak iz Bebidžovog vremena. Muzej objašnjava da su njegove diferencijalne mašine služile za izračunavanje numeričkih tabela, za razliku od zamišljene analitičke mašine opšte namene. Potpuna diferencijalna mašina br. 2 izrađena je 2002; pojedinačni kadrovi YouTube verzije nisu nezavisno provereni."
  url: "https://www.youtube.com/watch?v=XSkGY6LchJs"
featured: false
readTime: 13
---


## Teži problem nije bio okrenuti točak

Zamislite red numerisanih točkova. Lako je pomeriti jedan točak sa 3 na 4. Pravi problem nastaje kod 9. Ako točak jedinica pređe sa 9 na 0, točak desetica mora da se pomeri tačno za jedan korak. Kod 99 moraju se uzastopno izvršiti dva prenosa. Kod 999 — tri. Mehanizam to mora da uradi bez preskakanja cifre, dvostrukog prenosa, zaglavljivanja ili potrebe da operater pamti prenos jedinice.

U tom malom mehaničkom problemu krije se dobar odgovor na pitanje zašto su rane računske mašine bile važne. One nisu samo prikazivale brojeve. Pokušavale su da **mesnu vrednost i aritmetička pravila pretvore u kontrolisano kretanje**. Ovde pratimo upravo tu liniju: mehaničke aritmetičke mašine od dokumentovanog Šikardovog dizajna iz 1623, preko Paskala, Lajbnica i Aritmometra, do Bebidžovih mašina. Ranija pomagala za brojanje, logaritmar, antikiterski astronomski mehanizam i Žakardova kontrola bušenim karticama važne su susedne istorije, ali rešavaju druge probleme i obrađuju se zasebno.

## Šta ovde podrazumevamo pod računskom mašinom?

Izraz „prvi kalkulator“ postaje varljiv čim se ne kaže koja vrsta računanja se podrazumeva. Abakus čuva i menja brojeve pokretima korisnika. Logaritmar pretvara množenje i deljenje u rastojanja na logaritamskim skalama i daje približan analogni rezultat. Antikiterski mehanizam mehanički predstavlja astronomske cikluse. Žakardov mehanizam čita niz fizičkih instrukcija koje upravljaju tkanjem.

Ovde je fokus uži: **mašine koje decimalnu aritmetiku predstavljaju fizičkim stanjem mehanizma i u kojima barem deo operacije izvršava sam mehanizam**. Tu spadaju automatski prenos, sabiranje zupčanicima, ponavljanje operacija, pomični registri i, kasnije, automatski nizovi sabiranja.

Zato je istorijski marker ove teme 1623, a ne neki drevni datum. To nije tvrdnja da je računanje počelo u Evropi sedamnaestog veka. To je marker najranije dokumentovane mašine u ovoj konkretnoj liniji mehaničke aritmetike.

## Šikard, 1623: mašina koja je preživela kao dokaz, ne kao originalni predmet

U septembru 1623. Vilhelm Šikard pisao je Johanesu Kepleru o računskoj mašini koju je osmislio u Tibingenu. Kasnije pismo sadržalo je i skicu. Univerzitet u Tibingenu čuva dokumentovanu istoriju i opisuje uređaj koji spaja aritmetiku zupčanicima sa računanjem pomoću Napijerovih štapića. Originalna mašina nije sačuvana; današnji primerci su rekonstrukcije izvedene iz sačuvanih dokumenata ([Univerzitet u Tibingenu](https://uni-tuebingen.de/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/fachbereich/geschichtliches/schickards-rechenmaschine/)).

Ta razlika je važna. Šikard predstavlja dokaz za rani **dokumentovani kontekst projektovanja i izrade**, ali rekonstrukcija nije isto što i netaknuta mašina iz sedamnaestog veka. Izvor podržava tvrdnju da je Šikard pokušao da mehanizuje aritmetiku i da je uređaj opisao Kepleru. Ne dokazuje da svaki kasniji kalkulator potiče od tog dizajna.

Njegova mašina pokazuje i koliko su granice bile nejasne. Množenje i deljenje i dalje su se delom oslanjali na Napijerove štapiće i postupak operatera, dok su zupčanici služili za sabiranje i oduzimanje. Zato tvrdnja da je to bila mašina „sa četiri operacije“ traži više objašnjenja nego današnje dugme × ili ÷.

## Paskal, 1642: kada je prenos postao glavni junak mehanizma

Aritmetička mašina Bleza Paskala rešavala je veoma praktičan, ponavljajući administrativni problem. Musée des Arts et Métiers njen razvoj vezuje za 1642. i za računovodstveni posao Paskalovog oca. Sačuvane Paskaline čine ovu epizodu neobično opipljivom: za razliku od izgubljenih Šikardovih originala, ovde postoje istorijske mašine koje se mogu proučavati kao predmeti ([Musée des Arts et Métiers](https://www.arts-et-metiers.net/musee/machine-arithmetique-de-pascal-6-chiffres-sans-sous-ni-deniers)).

Posebno domišljat deo bio je prenos između cifarskih mesta. Paskal je koristio mehanizam poznat kao *sautoir*: kada bi jedan točak prošao kroz ceo ciklus, sledeće mesto bi automatski napredovalo. U decimalnim kolonama to je mehanički ekvivalent prenosa jedinice iz jedinica u desetice.

Neke Paskaline pokazuju i nešto što se lako previdi iz današnje perspektive decimalnog kalkulatora: mašina može da utelovi nezgodne jedinice društva u kojem je nastala. Muzejski primer ima točkove prilagođene starim francuskim novčanim podelama, pored decimalnog računanja. Mehanizam nije bio apstraktna univerzalna kutija izdvojena iz istorije; broj zubaca mogao je da prati jedinice koje su ljudi zaista koristili.

Paskal nije „izmislio računanje“, niti je njegova mašina bila prvi dokumentovani pokušaj mehanizacije aritmetike. Njena važnost je preciznija: izuzetno je dobro dokumentovana rana sabirna mašina, a sačuvani mehanizmi pokazuju automatski prenos kao stvaran inženjerski problem.

## Lajbnic, 1673: jedan okret ručice, različite vrednosti cifre

Gotfrid Vilhelm Lajbnic želeo je mašinu koja može više od sabiranja i oduzimanja. Ranu verziju svoje računske mašine prikazao je u Londonu 1673, a zapisi Kraljevskog društva iz iste godine dokumentuju tadašnje rasprave o aritmetičkim instrumentima ([Royal Society](https://makingscience.royalsociety.org/items/rbo_4_52/concerning-arithmetick-instruments-brought-in-by-robert-hooke)).

Mehanizam koji se vezuje za Lajbnica jeste **stepenasti bubanj**. Umesto istog zahvata zupčanika za svaku cifru, bubanj ima stepene različite efektivne dužine zubaca. Položaj susednog zupčanika određuje da li će jedan okret preneti vrednost od 0 do 9. Computer History Museum opisuje upravo to kao ključnu ideju koja omogućava izbor cifre i njeno dodavanje jednim ciklusom ručice ([Computer History Museum](https://www.computerhistory.org/revolution/story/49)).

Tu množenje postaje naročito zanimljivo. Mašini nije potrebna tajanstvena mehanička tablica množenja. Ona može više puta da dodaje izabrani broj, dok položaj pomičnog registra određuje da li se sabiranje odnosi na jedinice, desetice, stotine i dalje. Deljenje obrće tu logiku kroz ponovljeno oduzimanje i brojanje.

Lajbnic je mašinu menjao decenijama, a sačuvan je samo jedan original. Princip stepenastog bubnja ipak se pokazao mnogo trajnijim od bilo kog pojedinačnog primerka.

Godina **1673.** označava Lajbnicovo predstavljanje **ranog drvenog modela u razvoju** u Londonu, a ne datum nastanka neizmenjenog sačuvanog stepenastog računala. Univerzitet u Hanoveru navodi da je stepenasti bubanj osmislio **1672.**, a drveni model predstavio **1673.** Kasnije metalne verzije usavršavao je tokom mnogo godina. Zato treba razlikovati demonstraciju, naknadnu izradu i sačuvani primerak ([Univerzitet u Hanoveru](https://www.uni-hannover.de/en/universitaet/profil/leibniz/leibnizausstellung); [Smithsonian](https://americanhistory.si.edu/collections/object-groups/calculating-machines/stepped-drum-calculating-machines)).

## Aritmometar: kada je domišljat mehanizam postao kancelarijska oprema

Sjajan prototip i koristan proizvod nisu isto dostignuće. Šarl Gzavije Toma de Kolmar predstavio je Aritmometar 1820. Science Museum Group opisuje ga kao prvu komercijalno uspešnu računsku mašinu, čija je šira proizvodnja nastupila kasnije tokom devetnaestog veka. Mogao je da sabira, oduzima, množi i deli, a mehanizam se oslanjao na princip Lajbnicovog stepenastog bubnja ([Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co60390/thomas-de-colmars-arithmometer-c-1870-with-detachable-lid-calculating-machine-stepped-drum)).

Time se menja i istorijsko pitanje. Kod Šikarda, Paskala i Lajbnica često pitamo da li je ideja radila i kakvi su dokazi sačuvani. Kod Aritmometra možemo da pitamo i da li se računska mašina može proizvoditi, održavati, prodavati i iznova koristiti u kancelarijama. Mašina je i dalje zahtevala obučenog operatera. Brojevi su morali pravilno da se unesu, pomični registar da se postavi na pravo mesto, a rezultat ispravno pročita i prepiše. Mehanička automatizacija uklonila je deo računskog rada, ali nije uklonila ljudski postupak.

Godina **1820.** označava Tomasov rani predlog ili predstavljanje, **ne** trenutni komercijalni uspeh. [Smithsonian](https://americanhistory.si.edu/collections/object-groups/calculating-machines/stepped-drum-calculating-machines) razlikuje taj datum od uspešnije prodaje koja počinje **oko 1850.** Dobar nacrt, izrađen prototip i pouzdan kancelarijski proizvod nisu ista istorijska prekretnica.

## Bebidžova Diferencijalna mašina: od rukovanja kalkulatorom do izvođenja proračuna

Čarlsa Bebidža zanimao je problem većeg obima: izrada matematičkih tablica. Tablice za navigaciju, astronomiju, inženjerstvo i druge oblasti mogle su sadržati greške nastale ručnim računanjem i prepisivanjem. Njegov odgovor nije bio samo veći stoni kalkulator. Želeo je mašinu koja automatski proizvodi niz vrednosti ([Computer History Museum](https://www.computerhistory.org/babbage/overview/)).

Diferencijalna mašina koristila je metod konačnih razlika. Za odgovarajuće polinomske tablice ponovljeno sabiranje može da zameni opšte množenje. Tako je bilo moguće projektovati mašinu sa kolonama decimalnih točkova, prenosima i kontrolisanim nizovima sabiranja.

Značajan deo Diferencijalne mašine br. 1 završio je 1832. Bebidžov inženjer Džozef Klement. Science Museum Group opisuje sačuvani deo kao približno jednu sedminu planirane mašine i navodi da kompletna mašina nikada nije završena ([Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co62243/difference-engine-no-1-difference-engine)). Kasnija Diferencijalna mašina br. 2 važan je test crteža, ali nije originalna viktorijanska mašina. Bebidž ju je projektovao 1847–1849. Science Museum završio je računski deo 1991, a štamparski mehanizam dodao 2002, prema istorijskim nacrtima ([Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co62748/babbages-difference-engine-no-2-2000-difference-engines)).

Ta rekonstrukcija odgovara na drugačije pitanje od „Da li ju je Bebidž završio?“. Nije. Ona pokazuje da je kasniji projekat mogao da radi.

## Analitička mašina: gde ova priča dodiruje istoriju računarstva

Bebidžova Analitička mašina otišla je dalje od mašine namenjene jednoj metodi pravljenja tablica. Zamišljena od 1834. nadalje, razdvajala je numerijsku memoriju, „skladište“, od aritmetičke jedinice, „mlina“, a za upravljanje je koristila bušene kartice. Computer History Museum opisuje je kao programabilni projekat opšte namene sa operacijama kojima upravljaju kartice ([Computer History Museum](https://www.computerhistory.org/babbage/engines/)).

Tu se izraz „računska mašina“ počinje preklapati sa istorijom programabilnih računara. Granica ipak ostaje važna. Analitička mašina nije završena kao celovit uređaj za Bebidžovog života. Science Museum čuva probni deo „mlina“ i štamparskog mehanizma, ali ne kompletnu funkcionalnu Analitičku mašinu ([Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co62245/babbages-analytical-engine-1834-1871-trial-model)).

I ideja bušenih kartica ima sopstvenu istoriju. Upravljanje Žakardovim razbojem nije isto što i aritmetika, a razboj nije bio računar opšte namene. Bebidž je preuzeo širu ideju da niz fizičkih kartica može upravljati mašinom i primenio je na sasvim drugačiju računsku arhitekturu.

## Kako decimalna mašina pretvara broj u fizičko stanje

Mehanički kalkulator mora da odgovori na iznenađujuće konkretno pitanje: **gde se broj nalazi?** U mašini sa decimalnim točkovima svaka cifra može da bude sačuvana kao ugaoni položaj točka, bubnja ili registra. Ako točak jedinica pokazuje 7, taj fizički položaj predstavlja sedam jedinica. Susedni točak predstavlja desetice, sledeći stotine i tako dalje.

Mašini zatim trebaju četiri stvari:

| Funkcija | Mehanički zahtev |
| --- | --- |
| Unos | Postaviti svaku cifru bez neželjenog pomeranja drugih |
| Operacija | Pomeriti izabrani registar za kontrolisanu vrednost |
| Prenos | Posle punog ciklusa preneti jedan korak na sledeće mesto |
| Izlaz | Ostaviti rezultat vidljivim ili ga odštampati |

Različite mašine rešavale su ove zadatke različito. Zato rečenica „sve su koristile zupčanike“ ne objašnjava mnogo. Korisnije je pitati koji pokret predstavlja cifru, koji deo prenosi operaciju i šta tačno pokreće prenos.

**Zašto je prenos teži nego što izgleda.** Pretpostavimo da je prikazan broj 1999 i da operater doda 1. Jedinice moraju preći sa 9 na 0 i pokrenuti desetice. Desetice takođe prelaze sa 9 na 0 i pokreću stotine. Stotine zatim pokreću hiljade. Mali ulaz izazvao je lanac prenosa kroz više kolona. Loše projektovan mehanizam može izgubiti energiju pre nego što lanac stigne do poslednjeg točka, prebaciti za previše, ili zahvatiti dva koraka umesto jednog. Konstruktor zato nije rešavao samo aritmetičku logiku, već i silu, zazor, trenje, tolerancije i tajming.

Zbog toga su sačuvani mehanizmi toliko vredni. Rečenica „mašina je automatski prenosila jedinicu“ skriva inženjerstvo potrebno da ona zaista bude tačna.

**Množenje jeste ponovljeno sabiranje — plus mesna vrednost.** Tačno je reći da mehanički kalkulator množi ponovljenim sabiranjem, ali to nije cela priča. Uzmimo 34 × 12. Mašina može dva puta dodati 34 zbog cifre 2 u jedinicama. Za cifru 1 u deseticama zatim mora jednom da doda **340**, a ne 34. Ključni dodatni postupak jeste decimalno pomeranje.

Mehanički kalkulatori to najčešće rešavaju pomeranjem nosača, registra ili relativnog položaja, tako da isti operativni mehanizam deluje na drugu potenciju broja deset. Mašina, dakle, radi dve stvari: ponavlja operaciju i menja poravnanje po mesnoj vrednosti. To je mehanički pandan pisanom množenju. Zupčanici ne „razumeju“ 34 × 12. Operater i mehanizam zajedno razlažu zadatak na kontrolisana sabiranja i pomeranja.

**Papirni model koji čini prenos vidljivim.** Bezbedan model može da pokaže princip bez pretvaranja da rekonstruiše Paskalinu ili Lajbnicovu mašinu.

1. Isecite dva papirna kruga i na svakom po obodu napišite cifre od 0 do 9.
2. Postavite ih jedan pored drugog i levi označite kao „desetice“, a desni kao „jedinice“.
3. Pored svakog kruga postavite mali pokazivač.
4. Počnite od 09.
5. Pomerite krug jedinica za jedno mesto. Kada pređe sa 9 na 0, pomerite krug desetica tačno za jedno mesto.
6. Nastavite kroz 19, 29 i 99 da vidite kako se isto pravilo ponavlja.
7. Dodajte treći krug „stotine“ i probajte 099 + 1.

Ništa u ovom modelu ne reprodukuje istorijski broj zubaca, zazore, opruge, bubnjeve ili prenosne mehanizme stvarne mašine. On izdvaja samo jednu ideju: decimalna cifra ima fizičko stanje, a pun ciklus može izazvati promenu sledećeg stanja. To je pojmovni most između pisanog prenosa i automatskog prenosa.

**Koja je onda mašina bila „prvi kalkulator“?** Jedan koristan odgovor ne postoji dok se prvo ne odredi kategorija.

| Tvrdnja | Preciznija istorijska formulacija |
| --- | --- |
| „Abakus je bio prvi kalkulator“ | Abakus pripada drevnim tradicijama ručnog brojanja i aritmetike; različiti oblici imaju različite istorije. |
| „Šikard je izmislio kalkulator“ | Šikardova prepiska iz 1623. dokumentuje ranu mehaničku aritmetičku mašinu; originali su izgubljeni. |
| „Paskal je izmislio kalkulator“ | Paskal je od 1642. gradio važnu ranu sabirnu mašinu sa automatskim prenosom, od koje su sačuvani istorijski primerci. |
| „Lajbnic je izmislio kalkulator sa četiri operacije“ | Lajbnic je razvio mašinu sa stepenastim bubnjem namenjenu za četiri osnovne operacije i ranu verziju prikazao 1673. |
| „Aritmometar je bio prvi kalkulator“ | Mašina Tome de Kolmara postala je prva komercijalno uspešna računska mašina. |
| „Bebidž je izmislio računar“ | Bebidž je projektovao automatske i programabilne mehaničke mašine; Analitička mašina nije završena kao celina za njegovog života. |

Promena formulacije nije cepidlačenje. Svaka od ovih tvrdnji zapravo opisuje drugu prekretnicu: dokumentaciju, sačuvanu konstrukciju, automatski prenos, mehanizam za četiri operacije, komercijalnu proizvodnju, automatski niz operacija ili programabilnost.

## Šta se zaista promenilo između 1623. i Bebidža

Istorija postaje jasnija kada mašine uporedimo prema problemu koji rešavaju. Šikard pokazuje rani pokušaj spajanja računskih pomagala i računanja zupčanicima. Paskal pretvara prenos u jasno automatizovan mehanizam. Lajbnic razvija način da se stepenastim bubnjem bira vrednost cifre i da se ponovljene operacije kombinuju sa pozicionim pomeranjem. Aritmometar srodne principe pretvara u komercijalno uspešnu kancelarijsku mašinu. Bebidž zatim od mehanizma traži više od jednog aritmetičkog koraka koji pokreće operater: mašina treba da provede račun kroz niz, a u Analitičkoj mašini i da prati spolja zadat program.

To nije prava, neprekinuta porodična linija. Neki projekti su izgubljeni, neki sačuvani, neki rekonstruisani, a neke ideje kasnije su nezavisno oživljavane. Povezuje ih inženjersko pitanje ispod same aritmetike: **Kako broj može postati fizičko stanje i kako mašina može promeniti to stanje a da ne izgubi logiku mesne vrednosti?**

Kada su se pojavili pouzdani odgovori na to pitanje, računanje je moglo da se preseli sa prstiju i pisanih kolona u točkove, bubnjeve, prenose, registre i, na kraju, programabilne nizove.

## Izvori

- [University of Tübingen — Schickard's Calculating Machine](https://uni-tuebingen.de/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/fachbereich/geschichtliches/schickards-rechenmaschine/)
- [Musée des Arts et Métiers — Pascal's Arithmetic Machine](https://www.arts-et-metiers.net/musee/machine-arithmetique-de-pascal-6-chiffres-sans-sous-ni-deniers)
- [Computer History Museum — The Leibniz Step Reckoner and Curta Calculators](https://www.computerhistory.org/revolution/story/49)
- [Leibniz University Hannover — Leibniz Exhibition](https://www.uni-hannover.de/en/universitaet/profil/leibniz/leibnizausstellung)
- [Smithsonian — Stepped Drum Calculating Machines](https://americanhistory.si.edu/collections/object-groups/calculating-machines/stepped-drum-calculating-machines)
- [Royal Society — Concerning Arithmetick Instruments, 1673](https://makingscience.royalsociety.org/items/rbo_4_52/concerning-arithmetick-instruments-brought-in-by-robert-hooke)
- [Science Museum Group — Thomas de Colmar's Arithmometer](https://collection.sciencemuseumgroup.org.uk/objects/co60390/thomas-de-colmars-arithmometer-c-1870-with-detachable-lid-calculating-machine-stepped-drum)
- [Science Museum Group — Difference Engine No. 1](https://collection.sciencemuseumgroup.org.uk/objects/co62243/difference-engine-no-1-difference-engine)
- [Science Museum Group — Babbage's Difference Engine No. 2](https://collection.sciencemuseumgroup.org.uk/objects/co62748/babbages-difference-engine-no-2-2000-difference-engines)
- [Science Museum Group — Babbage's Analytical Engine trial model](https://collection.sciencemuseumgroup.org.uk/objects/co62245/babbages-analytical-engine-1834-1871-trial-model)
- [Computer History Museum — The Babbage Engines](https://www.computerhistory.org/babbage/engines/)
- [Computer History Museum — Babbage Engine overview](https://www.computerhistory.org/babbage/overview/)
