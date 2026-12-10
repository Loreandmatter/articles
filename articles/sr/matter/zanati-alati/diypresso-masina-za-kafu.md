---
title: "diyPresso aparat za kafu"
slug: "diypresso-masina-za-kafu"
conceptId: "diypresso-masina-za-kafu"
description: "Šta se zaista sklapa u diyPresso espresso kompletu, zašto je zvanični redosled sastavljanja važan, kako prepoznati čist rad i gde eksperimentisanje sa otvorenim kodom mora da ustupi mesto aktuelnom bezbednosnom priručniku."
excerpt: "diyPresso je zanimljiviji kao mašina koju možete sastaviti, pregledati i kasnije razumeti nego kao prečica do jeftinog espressa. Zanatski deo je u poravnanju, vođenju, faznom sklapanju i proveri — ne u improvizaciji sa mrežnim naponom ili pritiskom."
legacyCategory: "zanati"
era: "lab"
topic: "zanati-alati"
subcategory: "alati"
year: 2022
region: "Europe"
country: "Netherlands"
originBasis: "documented-context"
originCountries: ["Netherlands"]
originCanonical: true
yearDisplay: "2022 — Bernard Hulshof i Pieter Raat javno dokumentuju početak projekta diyPresso u oktobru 2022. u Holandiji; to je marker projekta, ne poreklo espresso aparata ili DIY aparata za kafu"
originDisplay: "Holandija — dokumentovani kontekst početka projekta diyPresso, bez tvrdnje o širem poreklu samogradnje espresso aparata"
tags: ["zanati", "alati", "savremene metode", "energija", "espresso aparati", "uradi sam", "bezbednost"]
coverImage: "/images/sr/lab/zanati-alati/diypresso-masina-za-kafu/cover.webp"
coverImageAlt: "diyPresso aparat za kafu"
gallery: []
sources:
  - title: "diyPresso One — Assembly Manual V1.1.4"
    url: "https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf"
  - title: "diyPresso — official website"
    url: "https://www.diypresso.com/"
  - title: "diyPresso — Quick Installation & User Guide"
    url: "https://www.diypresso.com/quick-installation-and-user-guide/"
  - title: "diyPresso/diyPresso-One — GitHub repository"
    url: "https://github.com/diyPresso/diyPresso-One"
  - title: "diyPresso-One v2.0.0 — GitHub release"
    url: "https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0"
  - title: "KoffieTcacao — diyPresso Two gets steam pipe"
    url: "https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/"
  - title: "Pieter Raat — diyPresso project launch and October 2022 start"
    url: "https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI"
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
readTime: 10
featured: false
video:
  youtubeId: "jITehdEHGqI"
  title: "Homemade Espresso Machine"
  description: "Povezani video pod naslovom Homemade Espresso Machine. Izvorni autor, snimak, delovi, kontroler, radni pritisak, temperature i električne zaštite nisu nezavisno provereni. Makerska demonstracija nije sertifikovan uređaj niti potpun bezbedan plan izrade. Vrela voda i para, pritisak, mrežni napon i materijali u dodiru s hranom zahtevaju posebne provere."
  url: "https://www.youtube.com/watch?v=jITehdEHGqI"
howToHeading: "Kako pristupiti sklapanju diyPresso One kao pravom radioničkom poslu"
---


<aside class="article-warning" role="note"><strong>Ovo je mašina na mrežnom naponu sa vrućom vodom i hidrauličkim putem pod pritiskom.</strong> Koristite aktuelni zvanični priručnik za sastavljanje i korisnički vodič za tačnu reviziju kompleta. Ne improvizujte mrežno ožičenje, ne zaobilazite zaštitne delove, ne menjajte komponente koje zadržavaju pritisak i ne tretirajte softverske zaštite otvorenog koda kao failsafe sistem. Ako niste kompetentni da proverite električni i pritisni deo sklopa, neka ga kvalifikovana osoba pregleda pre prvog uključivanja.</aside>

Najzanimljiviji deo diyPresso projekta nije to što dobijete sirov bakar i od nule pravite espresso aparat.

Skoro je suprotno.

Precizni delovi već postoje. Vaš posao je da profile, panele, hidrauliku, senzore, elektroniku i pričvrsne elemente pretvorite u **jednu poravnatu mašinu u kojoj se mehanički, hidraulički i upravljački sistem međusobno slažu**.

U tome je zanat: orijentacija, naleganje, vođenje, redosled i provera pre nego što sledeći podsistem sakrije prethodni.

## Šta zapravo sastavljate

diyPresso One objedinjuje okvir od aluminijumskih profila, panele od nerđajućeg čelika i akrila, E61 lever grupu, **bakarni bojler od 0,6 L**, ULKA vibracionu pumpu, **rezervoar od 1,5 L**, PT1000 senzor temperature, Arduino MKR1010, MAX31865 RTD interfejs, load cell ispod rezervoara i solid-state prekidanje sa pratećim ožičenjem.

Aktuelna dokumentacija za One navodi **230 V AC, 50 Hz**, **1300 W apsorbovane snage**, masu mašine od **18 kg** i pumpu sa opsegom **1–16 bar uz preporučeni maksimum 10 bar**.

Ti podaci pripadaju modelu **One**.

Kasniji diyPresso Two dodaje odvojen parni sistem i ima drugačije električne i fizičke specifikacije. Mešanje ta dva modela je upravo ona vrsta radioničke greške koju ovaj vodič treba da spreči.

## Razlike između diyPresso One i Two

Two zadržava samostalno sklapanje i otvoreni softver, ali dodaje pripremu pare za mleko.

Aktuelni materijal proizvođača za Two navodi zaseban **termoblok od 1200 W** za paru, **2500 W ukupne snage** i masu od **21 kg**. KoffieTcacao je zabeležio njegovo predstavljanje na Amsterdam Coffee Festivalu u aprilu 2026.

| Stavka | diyPresso One | diyPresso Two |
| --- | --- | --- |
| Izvor toplote za espresso | Bakarni bojler 0,6 L | Bakarni bojler 0,6 L |
| Parni sistem | Nema integrisanu parnu cev | Odvojeni termoblok 1200 W + parna cev |
| Navedena ukupna snaga | 1300 W | 2500 W |
| Navedena masa | 18 kg | 21 kg |
| Javna assembly dokumentacija | One manual V1.1.4 dostupan | Model-specifičnu dokumentaciju treba proveriti posebno |

Nemojte prenositi brojeve, pretpostavke o ožičenju ili postupke sa jednog modela na drugi samo zato što fizički liče.

## Zvanični build je šest poslova, ne jedan

Priručnik deli One na šest celina:

| Sekcija | Koraci | Procena |
| --- | ---: | ---: |
| Okvir | 30 | ~60 min |
| Elektronski panel | 7 | ~20 min |
| Hardver | 11 | ~30 min |
| Prednji panel i bojler | 13 | ~60 min |
| Elektronika | 11 | ~75 min |
| Bočni/gornji paneli i posuda | 16 | ~45 min |

Zbir je približno **290 minuta — 4 h 50 min**.

Zvanični sajt navodi **oko 7 sati**. Oba broja služe za planiranje, a ne kao brzinski ciljevi. Priručnik sabira nominalne blokove; šira brojka ostavlja prostor za organizaciju, proveru i popravku grešaka.

**Nemojte pretvarati sklapanje u trku.**

## Zašto je redosled važan

Okvir ide prvi jer se svako kasnije poravnanje oslanja na njegovu geometriju.

Elektronski panel se montira dok postoji slobodan pristup. Pumpa, vaga i unutrašnji hardver ulaze pre nego što spoljni paneli ograniče prostor. Bojler i prednji panel poravnavaju se pre završne elektronike i zatvaranja kućišta.

Ovaj redosled stvara prirodne prozore za inspekciju.

Taj detalj ima direktnu praktičnu posledicu: svaka faza sklapanja treba da ostavi vidljivim sve što tek treba proveriti. Ako prerano zatvorite neku zonu, nedostajući vijak, priklješteno crevo ili naopako okrenut deo prestaju da budu očigledna greška i postaju mukotrpno rasklapanje.

Zato svaki prelaz u pristupačnosti tretirajte kao kontrolnu tačku. Pre nego što panel ili bojler zaklone zonu rada, uporedite je sa tehničkim crtežom i uverite se da možete objasniti položaj svakog elementa.

Pre nego što vijak postane nepristupačan, proverite okvir. Pre nego što snopovi kablova ispune zadnji prostor, pregledajte mehaničko vođenje. Pre zatvaranja panela, razlikujte delove koji prirodno naležu od delova koji su silom dovedeni u osu pritiskom lima.

Priručnik sadrži specifična uputstva za orijentaciju — poput smera merne ćelije, naleganja bojlera na panel i postavljanja elektronike — jer asimetričan deo može izgledati montirano, a da je i dalje okrenut naopako.

## Kako pristupiti sklapanju diyPresso One kao pravom radioničkom poslu

1. **Uskladite reviziju pre otvaranja kesica.** Proverite One komplet, aktuelno izdanje priručnika, Quick Guide i predviđeni firmware. Ne sklapajte po zastarelim snimcima.
2. **Napravite popis pre zavrtanja.** Razvrstajte profile, panele, vijke, hidrauliku, elektroniku i alat prema fazama sklapanja.
3. **Sklopite okvir kao referentnu geometriju.** Pratite redosled i proverite pravouglost i stabilnost pre nastavka. Ne koristite kasnije panele za ispravljanje krivog okvira.
4. **Mehanički opremite elektronski panel dok je pristup otvoren.** Učvrstite komponente u propisanoj orijentaciji pre nego što unutrašnji prostor postane tesan.
5. **Uredno postavite unutrašnji hardver.** Postavite pumpu, creva i mernu ćeliju dok su priključne tačke jasno vidljive i lako dostupne.
6. **Poravnajte bojler i prednji panel.** Postavite podsklopove tako da zaptivne površine i mehaničke veze legnu bez naprezanja pre zatezanja bojlera.
7. **Električnu montažu tretirajte kao bezbednosno kritičan posao.** Sledite šeme proizvođača za tačnu reviziju; ne improvizujte veze i ne premošćavajte zaštite. Zaštitno uzemljenje i električnu ispravnost treba da proveri kvalifikovano lice.
8. **Izvršite inspekciju pre zatvaranja bočnih stranica.** Proverite zategnutost svih vijaka, hidrauličke spojeve i putanje creva; nikada ne zatvarajte neproveren sklop.
9. **Postavite spoljne panele i posudu za kapanje.** Uverite se da paneli naležu bez priklještenja unutrašnjih vodova i bez upotrebe prekomerne sile.
10. **Odvojte pregled bez napona od puštanja u rad.** Uz izvučen utikač proverite stabilnost, dostupne putanje creva/kablova i oštećenja. Stručna električna merenja i probe pod naponom ili pritiskom moraju pratiti zvanično uputstvo za datu reviziju.

Ovo je pregled sklapanja u deset koraka, ne uputstvo za električno povezivanje ili puštanje u rad. Uspešno uključivanje firmware-a nije dokaz bezbednosti uređaja.

## Kako izgleda dobar rad

Čisto sklapanje pokazuje kvalitet znatno pre prve pripremljene kafe.

Okvir stoji ravno bez ljuljanja. Paneli naležu precizno bez funkcije stege nad iskrivljenom šasijom. Bojler i grupa stoje tačno na mestu predviđenom priručnikom. Kablovi prate fabričke kanale umesto da ih seče lim. Creva imaju dovoljan radijus. Na kraju ne ostaje nijedan misteriozni višak delova.

I sam zvanični priručnik završava zahtevom da pre pokretanja proverite zategnutost vijaka, stabilnost mašine i odsustvo labavih delova.

Osnovno zanatsko pravilo glasi: **naredni korak nikada ne sme skrivati niti kompenzovati grešku prethodnog koraka**.

Kod kompleta fabrički precizno izrađenih delova to je ključno merilo kvaliteta. Zanat se ne sastoji u ručnoj izradi svake komponente, već u očuvanju zadate geometrije dok se slojevi nižu. Ako neki deo naleže samo zato što nasilno pomera drugi, uređaj spolja može delovati sklopljeno, ali će biti izuzetno težak za inspekciju, servisiranje i dijagnostiku.

Dobar rad ostaje čitljiv i kada se mašina otvori mesecima kasnije: tačno se vidi koje crevo vodi do koje grane, gde ide koji provodnik i zašto je neki element montiran pod određenim uglom. Ta čitljivost je srž popravljivosti, a ne samo estetski detalj.

## Gde build konceptualno najčešće ode pogrešno

| Znak | Šta proveriti pre nastavka rada |
| --- | --- |
| Panel naleže samo uz upotrebu sile | Pravouglost okvira i prethodno poravnanje nosača |
| Kabl ili crevo moraju se oštro prelamati | Dokumentovane kanale za vođenje i orijentaciju delova |
| Asimetričan deo može da se montira na dva načina | Izometrijski crtež u priručniku za sklapanje |
| Preostao je pričvršćivač nakon završene sekcije | Spisak delova za tu sekciju pre zatvaranja prostora |
| Naredni korak ne odgovara trenutnom položaju | Prethodne korake sklapanja pre bilo kakvih izmena |
| Želja za modifikovanjem napona ili pritiska pri prvom buildu | Prvo završite dokumentovanu fabričku konfiguraciju |

Otvoreni kod poziva na eksperimentisanje, ali uvođenje neproverene električne ili hidrauličke modifikacije istovremeno sa prvim sklapanjem otežava dijagnostiku i unosi nepotreban bezbednosni rizik.

## Open source ne znači failsafe

Repozitorijum diyPresso-One omogućava uvid u arhitekturu upravljanja.

Javno dostupan firmware repozitorijum diyPresso objavljen je pod licencom **GPL-3.0**. Na dan **12. novembra 2026.** najnovije objavljeno stabilno izdanje jeste **v2.0.0 (29. oktobar 2026.)**, sa prepoznavanjem modela One/Two i podrškom za paru na modelu Two. **To nije preporuka za automatsko učitavanje na svaki One**: prvo proverite reviziju kompleta, kompatibilnost, čuvanje podešavanja i zvanični postupak puštanja u rad.

Isti repozitorijum izričito naglašava granicu: sanity checks i watchdogs pružaju osnovnu zaštitu, **ali sistem ne garantuje bezbednost u slučaju kvara (failsafe)**.

Otvoreni kod znači da logika može da se pregleda i menja. Ne znači da je svaka modifikacija bezbedna, da je razvojna grana spremna za rad ili da softver može da zameni fizičku hardversku zaštitu.

Repozitorijum jasno odvaja glavnu razvojnu granu main od testiranih izdanja. Za održavanje je od suštinskog značaja da uvek znate da li koristite eksperimentalni build ili verifikovano izdanje.

Ovo razdvajanje takođe čuva ponovljivost rada. Ako mašina stabilno radi na određenoj verziji, evidentiranje te verzije pruža pouzdanu referencu pre nego što se smetnje pripišu mehanici. Istovremena promena hardvera i firmvera uništava svaku dijagnostičku osnovu.

## Vreme sklapanja je broj za planiranje, ne cilj kvaliteta

Zbir procena iz priručnika iznosi približno **4 h 50 min**; opšti promotivni materijal navodi **oko 7 sati**.

Nijedan od ovih brojeva ne predstavlja brzinski rekord koji treba obarati.

Prvo sklapanje obično traje duže dok graditelj razvrstava slične vijke, proverava orijentaciju, ponovo čita crteže ili ispravlja ranija poravnanja.

Pravo pitanje nije „da li sam završio za sedam sati?“, već „da li svaka završena etapa ostavlja sledeću lakšom za sklapanje i proveru?“

Razlika između 4 h 50 min nominalnih blokova i oko 7 sati u opštem materijalu sprečava nerealna očekivanja. Tokom prve izrade, zaustavljanje radi razlikovanja dva slična vijka ili povratak na crtež predstavlja dobro zanatsko delo, a ne kašnjenje.

Brzina ima vrednost samo onda kada ne preskače kontrolne tačke inspekcije.

## Popravljivost počinje tokom sklapanja

Mašinu je neuporedivo lakše popravljati kada razumete njene unutrašnje slojeve pre nego što ih zatvorite.

Ako ste montirali pumpu, vodili creva, postavili interfejs temperaturnog senzora i videli gde stoji kontroler, buduća dijagnostika počinje fizičkom mentalnom mapom, a ne zapečaćenom crnom kutijom.

To ipak ne pretvara svaku popravku u posao za samograditelje.

Mrežni električni kvarovi, curenja pod pritiskom, oštećene termičke zaštite i sumnjive komponente na putu vruće vode i dalje zahtevaju odgovarajuću stručnost. Poznavanje sklopa pomaže da locirate podsistem; ne daje automatsko ovlašćenje za rad na uređaju pod naponom.

Praktična prednost se vidi kada mašinu treba ponovo otvoriti: mentalna mapa rasporeda slojeva već postoji. Čuvanje sopstvenih fotografija sklapanja, oznake revizije kompleta i verzije firmware-a dopunjuje — ali nikada ne menja — zvanični priručnik. Ako se zameni odobreni deo, beleženje promene sprečava zabunu pri budućem održavanju.

Sačuvajte reviziju kompleta, firmware release, aktuelne priručnike i evidenciju zamena, a prilikom zatvaranja uvek vratite dokumentovano vođenje i zaštite.

## Projekat počinje 2022; Two je kasnija grana razvoja

Pieter Raat i Bernard Hulshof javno su dokumentovali pokretanje projekta diyPresso u **oktobru 2022.** u Holandiji.

To je dokumentovani pokazatelj nastanka za **ovaj konkretan projekat**, a ne za samogradnju espresso aparata u celini.

Model One se potom etablirao kao komplet za samostalno sklapanje. Model Two je predstavljen u **aprilu 2026.** na Amsterdam Coffee Festivalu sa integrisanim sistemom za paru.

Korisna istorijska celina prati evoluciju modularnog espresso projekta u širu barista platformu, uz zadržavanje principa samostalne montaže i otvorenog softvera.

## Šta treba zapamtiti

diyPresso ima najviše smisla kao praktična vežba iz gradnje mašine, a ne kao puka prečica.

Isporučeni precizni delovi eliminišu potrebu da od sirovog materijala mašinski izrađujete bojler, grupu ili kontroler. Ipak, ostaje pravi radionički posao: uspostavljanje referentne geometrije, poštovanje orijentacije, čisto vođenje, fazno zatvaranje i razdvajanje montaže od puštanja u rad.

Za diyPresso One striktno primenjujte **One** specifikacije: **230 V AC / 1300 W / 18 kg**. Nemojte unositi podatak za Two od 2500 W.

I sačuvajte osnovnu granicu: otvoreni firmver poziva na učenje, ali mrežni napon, vrela voda i hidraulički pritisak ne postaju bezazleni zato što je kod javan.

## Izvori

- [diyPresso One — Assembly Manual V1.1.4](https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf)
- [diyPresso — official website](https://www.diypresso.com/)
- [diyPresso — Quick Installation & User Guide](https://www.diypresso.com/quick-installation-and-user-guide/)
- [diyPresso/diyPresso-One — GitHub repository](https://github.com/diyPresso/diyPresso-One)
- [diyPresso-One v2.0.0 — GitHub release](https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0)
- [KoffieTcacao — diyPresso Two gets steam pipe](https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/)
- [Pieter Raat — diyPresso project launch and October 2022 start](https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI)
