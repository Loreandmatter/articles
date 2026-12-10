---
title: "Solarni dehidrator: termodinamika protoka, psihrometrija i bezbednost hrane"
slug: "solarni-dehidrator"
conceptId: "solarni-dehidrator"
description: "Kako solarni dehidrator pretvara sunčevu toplotu u kontrolisano strujanje suvog vazduha. Psihrometrija sušenja, izbegavanje otvrdnjavanja kore, materijali za hranu i bezbednost."
excerpt: "Solarni dehidrator je termodinamički sistem za prenos toplote i mase. Saznajte kako pad relativne vlažnosti, uzgonski efekat dimnjaka i bezbedni temperaturni koridor sprečavaju kvarenje hrane."
legacyCategory: "nauka-otkrica"
era: "lab"
topic: "gradnja-energija"
subcategory: "hrana-čuvanje"
year: 1965
yearDisplay: "1965 — dokumentovan rad na solarnom kabinetnom sušaču u Doumi, Sirija, koji navodi T. A. Lawand u radu iz 1966. u časopisu Solar Energy; nije godina izuma solarnog sušenja"
region: "Asia"
country: "Syria"
originDisplay: "Sirija — dokumentovan istraživački kontekst solarnog kabinetnog sušača iz 1965. u Doumi; samo solarno sušenje je mnogo starije i ovde mu se ne pripisuje jedno mesto nastanka"
originCountries: ["Syria"]
originBasis: "research-context"
originCanonical: true
tags: ["solarna toplota", "protok vazduha", "tehnologija sušenja", "energija", "prenos toplote", "savremene metode", "bezbednost"]
coverImage: "/images/sr/lab/gradnja-energija/solarni-dehidrator/cover.webp"
coverImageAlt: "Kutija solarnog dehidratora sa staklenim poklopcem i mrežastim policama na sunčanom mestu u bašti"
gallery: []
sources:
  - title: "Solar Energy — A solar-cabinet dryer"
    url: "https://doi.org/10.1016/0038-092X(66)90002-8"
  - title: "Oklahoma State University Extension — Solar Dehydrator Construction Plans"
    url: "https://extension.okstate.edu/fact-sheets/solar-dehydrator-construction-plans"
  - title: "Solar Energy — Solar dryers for food applications: Concepts, designs, and recent advances"
    url: "https://doi.org/10.1016/j.solener.2020.07.098"
  - title: "Solar Energy — Advancements in solar drying technologies: Design variations, hybrid systems, storage materials and numerical analysis"
    url: "https://doi.org/10.1016/j.solener.2024.112383"
  - title: "Journal of Food Process Engineering — Progress in Smart Solar Drying Technologies and the Sustainability of Drying Systems"
    url: "https://doi.org/10.1111/jfpe.70439"
  - title: "National Center for Home Food Preservation — Sun Drying"
    url: "https://nchfp.uga.edu/how/dry/drying-general/sun-drying/"
language: "sr"
dateCreated: "2026-06-23T23:22:56.152Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "jvxsZEbn5N0"
  title: "How to Make a Solar Dehydrator"
  description: "Povezani video o solarnom dehidratoru; izvorni jezik, postupak izrade, prikazane namirnice i rezultati nisu nezavisno provereni. Bezbedno sušenje zahteva proverena uputstva za konkretnu hranu, temperaturu, protok vazduha, završnu vlažnost i čuvanje. Sušenje mesa i povrća na suncu nosi mikrobiološke rizike."
  url: "https://www.youtube.com/watch?v=jvxsZEbn5N0"
featured: false
readTime: 12
howToHeading: "Praktični koraci za izradu i puštanje u rad solarnog dehidratora"
related: ["solarno-susenje-hrane", "solarni-grejac-vazduha"]
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja za dehidrataciju hrane i toksičnost materijala:**
1. **Mikrobiološki rizici i granice sušenja:** Solarni dehidrator na otvorenom zavisi od vremenskih prilika. Prema standardima Američkog nacionalnog centra za kućno konzervisanje hrane (NCHFP), sušenje na suncu bezbedno je pre svega za voće sa visokim udelom kiselina i šećera (smokve, šljive, grožđe, jabuke) i aromatično bilje. **Nikada ne sušite sirovo meso, živinu ili ribu u solarnom dehidratoru bez prethodne toplotne obrade na najmanje 71 °C**: temperature u solarnom sušaču (35–60 °C) predstavljaju inkubatorsku zonu za patogene bakterije (*Salmonella*, *Escherichia coli* O157:H7 i *Clostridium perfringens*).
2. **Trovanje teškim metalima i toksični materijali:** Za police i rešetke u komori za sušenje **nikada ne koristite pocinkovanu žičanu mrežu (hardware cloth)**. Voćne kiseline reaguju sa cinkom stvarajući toksične soli cinka koje zagađuju hranu. Koristite isključivo nerđajući čelik (prohrom AISI 304), prehrambenu polipropilensku mrežu ili netretirane letvice od tvrdog drveta. Unutrašnjost komore i apsorber ne premazujte običnim uljanim bojama koje pod toplotom ispuštaju toksične isparljive organske materije (VOC).
</aside>

Solarni dehidrator nije obična drvena kutija ostavljena na suncu. U inženjerskom smislu, to je precizno uravnotežen **uređaj za istovremeni prenos toplote i mase**. Njegov zadatak nije da prosto zagreje hranu, već da kontinuirano uklanja vlagu iz tkiva namirnice i izbacuje je u atmosferu pre nego što se razviju buđ, kvasci i bakterije.

Ako u komori ima previše toplote, a premalo promaje, plodovi će se skuvati umesto da se osuše. Ako vazduh struji prebrzo, ostaće hladan i neće moći da preuzme vlagu. Razumevanje psihrometrije vazduha, uzgona dimnjaka i fenomena otvrdnjavanja kore (*case hardening*) čini razliku između propale, plesnive zimnice i savršeno dehidrisanih plodova koji traju godinama.

## Psihrometrija sušenja: zašto toplota pokreće vlagu

Zabluda je da „sunce suši hranu“. Hranu suši **sposobnost vazduha da primi vodenu paru**, a ta sposobnost zavisi od njegove relativne vlažnosti i temperature.

Kada spoljašnji ambijentalni vazduh prođe kroz solarni kolektor, dešava se proces senzibilnog (osetnog) zagrevanja:
- Apsolutna vlažnost vazduha (količina grama vode po kilogramu suvog vazduha, $x$) ostaje potpuno nepromenjena jer u kolektoru nema izvora vlage.
- Temperatura suvog termometra raste, na primer sa 22 °C na 50 °C.

Međutim, kapacitet toplog vazduha da zadrži vodenu paru raste eksponencijalno prema Klauzijus-Klapejronovoj relaciji. Kao posledica toga, **relativna vlažnost vazduha (RH) drastično opada**:

Vazduh koji na 22 °C ima vlažnost od 65% (tipično letnje jutro), nakon zagrevanja na 50 °C u kolektoru ima relativnu vlažnost od **ispod 18%**.

Ovaj vruć, izrazito suv vazduh ulazi u komoru za sušenje i prelazi preko narezanih plodova. Između vlažne površine hrane (gde je pritisak vodene pare visok, $P_{v,\text{hrana}}$) i suvog vazduha (gde je pritisak pare nizak, $P_{v,\text{vazduh}}$) stvara se strmi **gradijent parcijalnog pritiska pare**. Taj gradijent deluje kao nevidljivi sunđer koji silovito izvlači molekule vode iz hrane u vazdušnu struju:

$$\dot{m}_w = k_m \cdot A \cdot (P_{v,\text{hrana}} - P_{v,\text{vazduh}})$$

gde je $\dot{m}_w$ maseni protok isparene vode, $k_m$ koeficijent prenosa mase, a $A$ izložena površina hrane.

## Termodinamika protoka: efekat solarnog dimnjaka

Da bi vlažan vazduh napustio dehidrator bez električnog ventilatora, sistem se oslanja na **uzgonski efekat dimnjaka (stack effect)**.

Uzgonski pritisak ($\Delta P_{\text{dimnjak}}$) nastaje zbog razlike u gustini između toplog vazduha unutar vertikalnog kanala komore i hladnijeg spoljašnjeg vazduha:

$$\Delta P_{\text{dimnjak}} = g \cdot (\rho_{\text{spolja}} - \rho_{\text{unutra}}) \cdot H_{\text{dimnjak}}$$

gde je $g$ gravitaciono ubrzanje, a $H_{\text{dimnjak}}$ efektivna visina od ulaza vazduha u kolektor do vrha izduvnog dimnjaka.

Brzina prirodne promaje kroz dehidrator direktno zavisi od ove visine:
- Nizak kabinet sa otvorom pri vrhu ima minijaturan uzgon; protok vazduha je trom, što u vlažnim danima dovodi do kondenzacije na gornjim policama i kvarenja hrane.
- Dodavanjem solarnog dimnjaka visine 1,0 do 1,5 metara iznad komore, obojenog u mat crno sa južne strane, uzgon se udvostručuje. Sunce dodatno zagreva dimnjak pri izlazu, stvarajući potpritisak koji usisava svež vazduh kroz kolektor i police poput termičke pumpe.

## Arhitekture solarnih dehidratora

Istraživanja solarnih sušača (od pionirskog Lawandovog kabineta iz 1965. u Siriji do savremenih radova objavljenih u časopisu *Solar Energy*) klasifikuju dehidratore u tri osnovne kategorije:

| Tip dehidratora | Princip rada | Prednosti | Mane i ograničenja |
|---|---|---|---|
| **Direktni (Kabinetni sušač)** | Hrana se nalazi direktno ispod providnog stakla; sunčevi zraci padaju na plodove | Jednostavna gradnja; visoka temperatura; brzo početno sušenje | UV zraci uništavaju vitamine (A i C) i pigmente; plodovi tamne; rizik od pregrevanja |
| **Indirektni (Kolektor + Zasenčena komora)** | Sunce zagreva izdvojeni kolektor; zagrejani vazduh struji kroz zatvorenu, mračnu komoru sa policama | Plodovi zadržavaju prirodnu boju, arome i vitamine; kontrolisan protok; nema direktnog prženja | Sporije zagrevanje; zahteva veću površinu kolektora i viši dimnjak |
| **Mešoviti (Mixed-mode)** | Kolektor predgreva vazduh, a krov komore je takođe delimično zastakljen | Veća energetska efikasnost; ubrzano isparavanje | Složenija regulacija temperature; delimična degradacija fotosenzitivnih nutrijenata |

Za očuvanje nutritivne vrednosti i estetskog kvaliteta sušenog voća i lekovitog bilja, **indirektni solarni dehidrator** predstavlja neprikosnoveni inženjerski standard.

## Zamka otvrdnjavanja kore (*Case Hardening*)

Jedna od najčešćih i najopasnijih grešaka u solarnom sušenju jeste **otvrdnjavanje kore**.

Ako je temperatura vazduha u komori previsoka (preko 65–70 °C za voće), ili je brzina suvog vazduha prevelika u prva 2–4 sata, vlaga sa površine ploda isparava znatno brže nego što unutrašnja voda može difuzijom da stigne iz središta. Ćelije na površini kolabiraju, skupljaju se i formiraju gustu, nepropusnu kožastu koru.

Posledice su katastrofalne:
1. Spoljašnjost ploda deluje potpuno suvo i tvrdo.
2. Unutrašnjost ostaje meka, vlažna i topla.
3. Nakon pakovanja u tegle, zaostala unutrašnja vlaga postepeno izbija na površinu i u roku od 7 dana razvija se siva i bela buđ, uništavajući ceo rod.

### Bezbedni temperaturni koridori po vrstama hrane:
- **Lekovito i začinsko bilje (nana, matičnjak, kantarion):** 35 °C do 40 °C (preko 40 °C isparavaju dragocena etarska ulja i monoterpeni).
- **Voće (jabuke, kruške, šljive, smokve):** 50 °C do 60 °C (maksimalno 62 °C u piku dana radi očuvanja pektina i vitamina C).
- **Korenasto i lisnato povrće (šargarepa, paštrnjak, celer):** 50 °C do 55 °C (uz obavezno prethodno blanširanje parom).

## Bezbedni materijali za kontakt sa hranom

Topao, vlažan vazduh u kombinaciji sa organskim kiselinama iz voća (jabučna, limunska, vinska kiselina) stvara korozivnu sredinu unutar komore.

- **Mreže za police:**
  - *Zabranjeno:* Pocinkovana čelična žica (reaguje sa kiselinama, cink prelazi u hranu), aluminijumska mreža protiv komaraca (oksidira i mrvi se), obojene ili plastificirane mreže sumnjivog porekla.
  - *Preporučeno:* Pletena mreža od nerđajućeg čelika (AISI 304 / prehrambeni prohrom), polipropilenska (PP) mreža atestirana za hranu bez BPA, ili ručno izrađene rešetke od letvica bukve, javora ili jasena.
- **Zastakljenje kolektora:**
  - Koristite kaljeno staklo niske emisije gvožđa (solarno staklo) debljine 4 mm ili dvoslojni UV-stabilisani polikarbonat (twin-wall 6–10 mm). Izbegavajte jeftine PVC ploče koje na temperaturama preko 50 °C ispuštaju ftalate i brzo žute pod UV zracima.
- **Apsorber toplote:**
  - Aluminijumski ili bakarni lim ofarban mat-crnom bojom otpornom na visoke temperature (boja za roštilje/kaminske peći) mora se **termički ispeći na prazno najmanje 48 sati na jakom suncu** pre prve upotrebe, kako bi svi zaostali rastvarači i isparenja potpuno izvetrili.

## Praktični koraci za izradu i puštanje u rad solarnog dehidratora

Izrada pouzdanog indirektnog dehidratora prema planovima Oklahoma State University / Lawand arhetipu:

1. **Dimenzionisanje kolektora:** Za komoru sa 6 do 8 polica površine 0,5 m² po polici (ukupno 3–4 m² površine za sušenje), površina solarnog kolektora mora biti najmanje **1,0 do 1,2 m²** (odnos površine kolektora prema površini polica približno 1:3).
2. **Nagib kolektora:** Postavite kolektor pod uglom:
   $$\text{Ugao nagiba} = \text{Geografska širina} + 10^\circ$$
   kako biste optimizovali upad sunčevih zraka tokom avgusta i septembra kada je sezona sušenja voća na vrhuncu.
3. **Kanal za vazduh:** Dubina kanala između crnog apsorbera i stakla treba da bude 50–70 mm. Vazduh može da struji iznad apsorbera ili, još bolje, iza apsorbera (čime se smanjuju gubici toplote kroz prednje staklo).
4. **Izolacija kućišta:** Zidove kolektora i komore izolujte pločama od kamene vune debljine 30–50 mm ili plute. Nikada ne koristite ekspandirani polistiren (stiropor) u zoni kolektora jer se omekšava i ispušta pare stirena na temperaturama preko 75 °C.
5. **Ulazni i izlazni otvori:** Ulazni otvor na dnu kolektora i izlazni otvor na vrhu dimnjaka moraju biti zaštićeni gustom mrežicom od nerđajućeg čelika (otvor oka $\le 1\text{ mm}$) radi sprečavanja ulaska vinskih mušica (*Drosophila melanogaster*), osa i prašine.
6. **Probni rad na prazno:** Pre unošenja hrane, dehidrator se postavlja na sunce tokom dva vedra dana. Merite temperature digitalnim ubodnim termometrima na dnu, u sredini i pri vrhu komore. Razlika između polica ne sme biti veća od 5–7 °C. Ako se vazduh gomila i pregreva na dnu, povećajte presek izlaznog dimnjaka ili podesite leptir-klapnu.

## Dijagnostika problema pri solarnom sušenju

| Simptom | Uzrok | Korektivna radnja |
|---|---|---|
| **Pojava buđi na plodovima u prva 2 dana** | Prevelika vlažnost, zagušen protok vazduha ili oblačno vreme | Otvoriti klapne dimnjaka; ugraditi 12V solarni ventilator za prinudnu promaju; skloniti plodove u rernu |
| **Plodovi spolja suvi i tvrdi, iznutra gnjecavi** | Otvrdnjavanje kore (*case hardening*) usled previsoke početne temperature | Pritvoriti ulaz sunca, pojačati ventilaciju i smanjiti temperaturu komore ispod 55 °C |
| **Tamnjenje i gubitak boje kod svetlog voća** | Oksidacija polifenol-oksidazom ili direktno UV zračenje u direktnom sušaču | Preći na indirektni sušač; voće (jabuke/kruške) pre sušenja potopiti 5 min u rastvor limunske kiseline (1%) |
| **Donje police presuve, a gornje vlažne** | Termičko raslojavanje i nedovoljan protok u visokoj komori | Rotirati police dvaput dnevno (prebaciti gornje dole); produžiti visinu solarnog dimnjaka |
| **Hemijski miris ili gorak ukus plodova** | Boja apsorbera nije pečena ili upotrebljena pocinkovana/plastična mreža | Zameniti police prehrambenim nerđajućim čelikom; spaliti i provetriti kolektor 48 h na prazno |

## Pametni dodaci: senzori i hibridni sistemi

Savremeni solarni dehidratori sve češće uvode mikrokontrolere (Arduino, ESP32) koji prate parametre u realnom vremenu:
- **Diferencijalni senzori vlage (DHT22 / SHT35):** Merenjem relativne vlažnosti na ulazu i izduvu, kontroler u svakom sekundu računa količinu uklonjene vlage. Kada razlika padne na nulu, sušenje je završeno.
- **PV ventilator sa promenljivom brzinom (PWM):** Mali solarni panel od 20W direktno napaja ventilator od 12V na vrhu dimnjaka. Što je sunce jače, ventilator se brže vrti, automatski prateći toplotni bilans i sprečavajući pregrevanje bez potrebe za baterijama.
- **Skladištenje toplote pomoću fazno-promenljivih materijala (PCM):** Postavljanjem parafinskih kapsula ili termalne mase od rečnog šljunka ispod polica, sušač akumulira toplotu tokom dana i oslobađa je noću, omogućavajući nastavak sušenja još 4 do 6 sati nakon zalaska sunca.

Pravilno projektovan solarni dehidrator pretvara nestalnu energiju sunca u predvidljiv, higijenski i visoko efikasan proces prerade hrane, obezbeđujući vrhunsku nezavisnost i stabilnost domaće ostave bez utroška ijednog kilovata skupe električne energije.
