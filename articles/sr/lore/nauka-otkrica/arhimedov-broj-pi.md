---
title: "Arhimed i broj pi — kako je 96 stranica zarobilo krug između dva broja"
slug: "arhimedov-broj-pi"
conceptId: "arhimedov-broj-pi"
description: "Arhimed nije tvrdio da je pi jednako 22/7. U delu Merenje kruga ograničio je odnos obima i prečnika između 223/71 i 22/7, koristeći upisane i opisane mnogouglove sa do 96 stranica."
excerpt: "Krug nema uglove, pa ga je Arhimed okružio oblicima koji ih imaju. Udvostručavanjem pravilnih mnogouglova od 6 do 96 stranica pretvorio je zakrivljeni obim u dve rigorozne brojčane granice."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: -250
yearDisplay: "oko 250. pre n. e. — uobičajeni približni datum za Arhimedovo Merenje kruga; tačan datum nastanka dela nije poznat"
region: "Europe"
country: "Italy"
originBasis: "documented-context"
originCountries: ["Italy"]
originDisplay: "Sirakuza, Sicilija, današnja Italija — kontekst Arhimedovog života i matematičkog rada; približne vrednosti odnosa kruga postojale su mnogo pre njega, pa ovo nije poreklo broja pi."
originCanonical: false
tags: ["nauka", "matematika", "geometrija", "istorija", "merenje", "pi"]
coverImage: "/images/sr/lore/nauka-otkrica/arhimedov-broj-pi/cover.webp"
coverImageAlt: "Geometrijski mnogouglovi koji se približavaju obimu kruga"
gallery: []
related: ["arhimedov-poluzni-zakon", "arhimedov-zavrtanj", "arhimedova-kandza"]
sources:
  - title: "Mathematical Association of America — Archimedes, as Translated by John Wallis"
    url: "https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis"
  - title: "MacTutor — Archimedes and pi"
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/"
  - title: "MacTutor — A history of Pi"
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/"
  - title: "MacTutor — Archimedes biography"
    url: "https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/"
  - title: "University of Miami — Archimedes and Pi"
    url: "https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf"
  - title: "MAA Convergence — Gaussian Guesswork"
    url: "https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf"
  - title: "SCIAMVS — Measurement of the Circle in Arabic"
    url: "https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf"
language: "sr"
dateCreated: "2026-06-20T23:46:32.273Z"
dateUpdated: "2026-09-20T00:00:00.000Z"
video:
  youtubeId: "DLZMZ-CT7YU"
  title: "Kako izračunati broj pi — Arhimedova metoda"
  description: "Obrazovni video koji OEIS navodi pod imenom mathematicsonline prikazuje približavanje broju pi pomoću poligona upisanih u krug i opisanih oko njega: njihovi obimi daju donju i gornju granicu. To objašnjava princip povezan s Arhimedom, a ne dokazuje svaki korak njegovog izvornog proračuna."
  url: "https://www.youtube.com/watch?v=DLZMZ-CT7YU"
featured: false
readTime: 12
---

Arhimed nije zapisao 3,14159265. Nije imao decimalni zapis, savremenu trigonometriju niti simbol π. Uradio je nešto zanimljivije. Uzeo je krug — oblik čiju je zakrivljenu granicu teško direktno izmeriti — pa je jedan pravilan mnogougao smestio u njega, a drugi oko njega. Unutrašnji obim morao je biti prekratak. Spoljašnji je morao biti predugačak. Ako se oba mogu izračunati, pravi obim kruga nema gde drugde da bude.

Kada je stigao do mnogouglova sa **96 stranica**, razmak je postao dovoljno uzak za čuveni rezultat sačuvan u delu *Merenje kruga*:

[
223/71 < π < 22/7
]

odnosno, u obliku mešovitih brojeva,

[
3 + 10/71 < π < 3 + 1/7.
]

Najvažnija reč je **između**. Arhimed nije rekao da je π jednako 22/7.

## Pi je bio star mnogo pre Arhimeda

Ljudi su računali sa krugovima vekovima pre nego što je Arhimed živeo u Sirakuzi u 3. veku pre nove ere. Egipatska i mesopotamska matematika sačuvale su mnogo starije praktične približne vrednosti odnosa vezanih za krug. MacTutorova istorija broja π, na primer, navodi vrednosti ekvivalentne približno 3,16 u egipatskoj matematici i 25/8, odnosno 3,125, u mesopotamskim tradicijama. Zato dostignuće iz *Merenja kruga* nije bilo otkriće da krugovi imaju karakterističan odnos, niti „izum“ broja π. Promenila se vrsta tvrdnje.

Umesto da kaže da je jedan zgodan broj dobra približna vrednost, Arhimed je konstruisao **dokazivu donju i dokazivu gornju granicu**. Nije morao da zna tačnu vrednost da bi znao gde ona ne može da bude. Taj prelaz — od korisne procene ka kontrolisanom intervalu — deluje iznenađujuće moderno.

## Krug je bio zarobljen između dva obima

Zamislite pravilan šestougao upisan u krug. Njegovih šest temena dodiruje krug, ali ravne stranice presecaju lukove. Njegov obim zato mora biti kraći od obima kruga.

Sada oko istog kruga opišite pravilan šestougao tako da mu svaka stranica dodiruje krug. Taj spoljašnji obim mora biti duži od obima kruga.

Logika je neposredna:

**obim unutrašnjeg mnogougla < obim kruga < obim spoljašnjeg mnogougla**

Ako krug ima prečnik (d), deljenjem cele nejednakosti sa (d) dobijaju se donja i gornja granica odnosa obima i prečnika — onoga što danas zovemo π. Sa samo šest stranica zamka je veoma široka. U savremenom zapisu, upisani pravilni šestougao daje donju granicu 3, dok opisani daje gornju granicu oko 3,4641. Ali Arhimed se tu nije zaustavio.

U više koraka prepolovljavao je odgovarajuće uglove i tako efektivno udvostručavao broj stranica:

**6 → 12 → 24 → 48 → 96**

Kako su stranice postajale kraće, oba mnogougaona obima sve su čvršće pratila krug. Jedan se penjao ka pravom obimu, drugi spuštao ka njemu.

## Devedeset šest stranica napravilo je iznenađujuće uzak razmak

Ako se koristi savremena trigonometrija — koju Arhimed nije imao — efekat se lako vidi:

| Broj stranica | Donja granica, upisani | Gornja granica, opisani |
|---:|---:|---:|
| 6 | 3,000000 | 3,464102 |
| 12 | 3,105829 | 3,215390 |
| 24 | 3,132629 | 3,159660 |
| 48 | 3,139350 | 3,146086 |
| 96 | 3,141032 | 3,142715 |

Pravi π je približno 3,141593. Ova tabela je savremena rekonstrukcija, a ne Arhimedov zapis, ali geometrijsku ideju čini veoma jasnom. Svako udvostručavanje dodatno steže nepoznati broj. Sačuvani grčki proračun ne ispisuje ove decimalne vrednosti. Arhimed je radio sa odnosima, geometrijskim konstrukcijama i racionalnim procenama. Njegove završne granice, (223/71) i (22/7), malo su šire od decimalnih obima idealnih 96-uglova dobijenih modernim računanjem, jer je i drevni proračun morao bez naših numeričkih alata da kontroliše približne vrednosti kvadratnih korena.

To nije slabost metode. To je deo dostignuća.

## Najteži deo nije bio nacrtati mnogougao

Slika kruga sa sve gušćim mnogouglovima može učiniti da metoda izgleda gotovo trivijalno: dodajte više stranica i oblik sve više liči na krug. Ali sličnost nije dokaz, a crtanje 96 stranica nije glavni matematički problem. Arhimed je morao da izračuna kako se dužine stranica menjaju kada se broj stranica udvostruči. U tim odnosima stalno se pojavljuju kvadratni koreni. Zato su mu, pored geometrije koja povezuje jedan mnogougao sa sledećim, bile potrebne pouzdane gornje i donje procene iracionalnih veličina.

Sačuvani račun poznato počinje granicama za (√3), uključujući nejednakost

[
265/153 < √3 < 1351/780.
]

Ove dve granice mogu se nezavisno proveriti kvadriranjem celih brojeva: `265² = 70225 < 70227 = 3 × 153²`, dok je `1351² = 1825201 > 1825200 = 3 × 780²`. Zato prva razlomljena vrednost mora biti ispod √3, a druga iznad njega; nije potrebno unapred poznavati decimalni zapis korena.

Zatim je kroz niz proračuna morao da očuva pravac svake nejednakosti. Ako bi gornja procena slučajno postala preniska ili donja previsoka, dokaz bi se raspao: gornja granica mora stalno ostati iznad stvarne vrednosti, a donja ispod nje.

Zato *Merenje kruga* nije samo vežba iz približnog računanja. To je vežba iz **kontrole greške**.

## Zašto 22/7 nije „Arhimedova vrednost broja π“

Razlomak (22/7) toliko se vezuje za Arhimeda da se često prikazuje kao da je on tvrdio

[
π = 22/7.
]

To preokreće smisao njegovog rezultata.

Arhimed je dokazao da je

[
π < 22/7.
]

Dakle, 22/7 je **gornja granica**, a ne jednakost. Slično tome, (223/71) je donja granica.

U decimalnom zapisu:

- (223/71 ≈ 3,140845)
- (π ≈ 3,141593)
- (22/7 ≈ 3,142857)

Čitav interval širok je samo oko **0,002012**, približno 0,064% vrednosti π. Za račun izveden grčkom geometrijom, odnosima i ručno kontrolisanim kvadratnim korenima, to je izuzetno uska zamka.

Širina Arhimedovog intervala može se proveriti i **tačno, bez decimala**: `22/7 − 223/71 = (1562 − 1561)/497 = 1/497`. Decimalni izraz 0,002012 jeste samo zaokružen zapis tog tačnog racionalnog razmaka.

Arhimedova metoda je zato mnogo sofisticiranija od pamćenja broja 22/7. Poenta nije jedan zgodan razlomak, već saznanje **sa koje strane istine se svaki razlomak nalazi**.

## „Metod iscrpljivanja“ je korisna skraćenica — ali nije cela priča

Arhimedov proračun π često se jednostavno opisuje kao „metod iscrpljivanja“. Taj izraz se često koristi, ali može da zamagli važnu razliku. Sačuvano *Merenje kruga* ima samo tri propozicije. U prvoj Arhimed dokazuje rezultat o **površini** kruga vrstom indirektnog graničnog argumenta koji se tradicionalno naziva metodom iscrpljivanja. Treća propozicija je čuveno **brojčano ograničavanje odnosa obima i prečnika** pomoću upisanih i opisanih mnogouglova sa do 96 stranica. Oba postupka pripadaju široj grčkoj tradiciji kontrolisanja zakrivljenih veličina mnogougaonim figurama, ali nisu identična.

Savremeni istoričari takođe upozoravaju da je „metod iscrpljivanja“ kasniji naziv i da može biti pogrešno shvaćen ako sugeriše da je Arhimed doslovno uklanjao delove dok ništa nije ostalo. Drevni dokaz je indirektan geometrijski argument, dok je račun sa π eksplicitna serija brojčanih granica. Zato je sigurnije govoriti o Arhimedovom mnogougaonom približavanju ili ograničavanju kada je reč baš o 96-uglu.

## Savremena rekonstrukcija pokazuje ideju bez pretvaranja da je to drevna matematika

Logiku možete pokazati šestarom, lenjirom i kalkulatorom, ali je važno razdvojiti savremeni proračun od Arhimedovog zapisa.

Nacrtajte krug poluprečnika 10 cm. Upisani pravilni šestougao ima šest stranica dužine 10 cm, pa mu je obim 60 cm. Obim kruga zato mora biti veći od 60 cm. Pošto je prečnik 20 cm,

[
π > 60/20 = 3.
]

Savremeni trigonometrijski proračun za opisani šestougao daje obim oko 69,282 cm, pa je

[
π < 69,282/20 ≈ 3,4641.
]

Prvi interval je loš, ali je garantovan. Ako se konstrukcija ponovi sa 12, 24, 48 i 96 stranica, razmak se brzo sužava.

Ova demonstracija ne treba da glumi Arhimedov originalni zapis. Ona pokazuje strukturu ideje: **teško zakrivljeno merenje zameniti sa dva lakša pravolinijska merenja koja mu prilaze sa suprotnih strana**.

## Sačuvani tekst je kraći i čudniji od legende

*Merenje kruga* u sačuvanom obliku vrlo je kratko delo sa samo tri propozicije. Mathematical Association of America, u prikazu Volisovog izdanja iz 17. veka, navodi upravo ta tri sačuvana rezultata: vezu površine kruga i pravouglog trougla, jedan odnos površina i gornju i donju granicu odnosa obima i prečnika.

Ali istorija teksta komplikuje sliku. Istoričari su ukazivali da sačuvani grčki tekst možda ne predstavlja delo u njegovom prvobitnom, potpunom obliku. Kasniji autori navode Arhimedove rezultate vezane za merenje kruga koji nisu prisutni u ova tri sačuvana iskaza, a tekst je tokom vekova prolazio kroz prepise, komentare i prevode. Zato su potrebne dve vrste opreza.

Čuvene granice možemo pouzdano vezati za Arhimedovu tekstualnu tradiciju. Treba biti mnogo oprezniji sa tačnim datumom „objavljivanja“, pretpostavkom da je današnji redosled originalan ili tvrdnjom da je sačuvan svaki međukorak upravo onako kako ga je Arhimed prvi put zapisao. Zbog toga je **oko 250. pre n. e.** najbolje tretirati kao približan istorijski marker, a ne kao dan ili godinu kada je „π otkriven“.

## Zašto je ovaj proračun i dalje važan

Najočiglednije nasleđe je brojčano: Arhimed je dobio odlične granice za π. Dublje nasleđe je metodološko. Teško merljiv predmet pretvorio je u problem veličina koje se mogu izračunati i uporediti. Primorao je nepoznati odgovor da ostane između dva poznata. Pratio je smer svake približne vrednosti. I zaustavio se na tvrdnji koja kaže tačno onoliko koliko račun opravdava — ništa više.

Taj obrazac živi daleko izvan geometrije kruga. Numerička analiza, intervalne metode, procena greške i rigorozno približavanje oslanjaju se na istu disciplinu: približan rezultat postaje mnogo moćniji kada možete da kažete **koliko može da greši i sa koje strane istine se nalazi**. Arhimed svetu nije dao poslednju decimalu broja π.

Dao mu je nešto trajnije: način da se broju približava bez pretvaranja da je približna vrednost tačna.

## Izvori

- [Mathematical Association of America — Archimedes, as Translated by John Wallis](https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis)
- [MacTutor — Archimedes and π](https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/)
- [MacTutor — A history of Pi](https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/)
- [MacTutor — Archimedes biography](https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/)
- [University of Miami — Archimedes and Pi](https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf)
- [MAA Convergence — Gaussian Guesswork](https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf)
- [SCIAMVS — Measurement of the Circle in Arabic](https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf)
