---
title: "Termo-sifon: fizika prirodne cirkulacije i solarno grejanje vode bez pumpe"
slug: "termo-sifon"
conceptId: "termo-sifon"
description: "Naučni i inženjerski vodič za termosifonske sisteme: jednačina uzgonskog pritiska, hidraulički otpori, rešavanje noćne reverzne termosifonije, prečnici cevi, zaštita od pare i istorija od Bonnemaina do Baileya."
excerpt: "Termo-sifon pokreće fluid isključivo razlikom u gustini tople i hladne vode. Otkrijte zašto su uske cevi fatalne za protok, kako sprečiti noćno hlađenje rezervoara i kako projektovati stabilan solarni krug."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1777
yearDisplay: "1777 — dokumentovani francuski aparat za grejanje toplom vodom; nije univerzalna tvrdnja o poreklu"
region: "Europe"
country: "France"
originDisplay: "Francuska — Bonnemainov kontekst dokumentovanog aparata iz 1777; nije dokaz da je svaki termo-sifon počeo tamo"
originBasis: "documented-context"
originCountries: ["France"]
tags: ["gradnja", "energija", "grejanje", "solarno grejanje vode", "termo-sifon", "inženjerstvo", "bezbednost"]
coverImage: "/images/sr/lore/gradnja-energija/termo-sifon/cover.webp"
coverImageAlt: "Shematski prikaz termosifonskog sistema grejanja"
gallery: []
related: ["solarni-bojler"]
video:
  youtubeId: "5IRLVCJ1olA"
  title: "Termosifonsko grejanje — video prikaz"
  description: "Povezani video o termosifonskoj cirkulaciji vode; originalna oprema, radni uslovi i rezultati nisu nezavisno provereni. Prirodna cirkulacija nije automatski bezbedna: zastoj protoka, pogrešno širenje i zaštita od pritiska, vrela voda ili para mogu biti opasni. Ložišta donose i rizik od dimnih gasova; trajni sistemi zahtevaju sertifikovane delove i stručni projekat."
  url: "https://www.youtube.com/watch?v=5IRLVCJ1olA"
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "Treccani — Riscaldamento"
    url: "https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/"
  - title: "Cnum — Bosc, Traité complet du chauffage et de la ventilation"
    url: "https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c"
  - title: "ASHRAE — Air Conditioning and Refrigeration Timeline"
    url: "https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline"
  - title: "Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
  - title: "Hawaii Energy — Solar Water Heating Program Handbook"
    url: "https://hawaiienergy.com/wp-content/uploads/solar-water-heating-handbook.pdf"
---

<aside class="article-warning" role="note">
**Kritična bezbednosna i hidraulička upozorenja: parni pritisak, opekotine vrelom vodom, noćno hlađenje i smrzavanje:**
1. **Stagnacija i nadpritisak:** Kolektor može da se pregreje i stvori paru kada nema preuzimanja toplote. Zatvoren primarni solarni krug zahteva odgovarajući ekspanzioni sud, sigurnosni ventil i bezbedan odvod, projektovane prema radnom fluidu, stagnaciji i dozvoljenim pritiscima. **Sigurnosni ventil primarnog kruga i temperaturno-pritisna zaštita sanitarnog bojlera nisu ista komponenta.** Ni 6 bara ni 99 °C nisu univerzalna podešavanja. Ne postavljati zaporni ventil koji može odvojiti obaveznu zaštitu.
2. **Opekotine vrelom vodom:** Temperatura u akumulatoru može opasno porasti. Potreban je odgovarajući sertifikovan termostatski mešni ventil, uz proveru temperature na izlazu i higijenskih zahteva skladištenja prema lokalnim pravilima; 45–50 °C nije univerzalna preporuka za temperaturu u celom bojleru.
3. **Smrzavanje i odvajanje pijaće vode:** Direktni krug bez validirane zaštite može se zalediti. Prema klimi i uputstvu proizvođača biraju se indirektni, drainback ili drugi provereni sistemi. Inhibirani propilen-glikol za solarnu upotrebu nije automatski bezopasan za vodu za piće; koncentracija i izmenjivač moraju biti odgovarajući.
</aside>

Za konkretan primer solarnog grejanja vode sa povišenim rezervoarom i zaštitom od pregrevanja pogledajte [Solarni bojler — termosifon](/sr/matter/gradnja-energija/solarni-bojler/). Ovaj članak obrađuje širi princip prirodne cirkulacije.

Termo-sifon je pasivni hidraulički krug u kome se cirkulacija fluida odvija bez ikakve mehaničke pumpe ili električnog napajanja. Umesto elektromotora, cirkulaciju pokreće **prirodna konvekcija izazvana razlikom u gustini između zagrejanog i ohlađenog fluida u gravitacionom polju Zemlje**.

Iako je koncept mehanički jednostavan — nema pokretnih delova, ležajeva niti zaptivki koje se troše — termosifonski krug je hidraulički izuzetno osetljiv. Pogonska sila uzgona je mikroskopska (često manja od nekoliko stotina paskala). Ako se prečnici cevi, nagibi, visinske razlike i otpori armatura ne proračunaju precizno, cirkulacija će se u potpunosti zaustaviti ili će noću krenuti u suprotnom smeru, hladeći rezervoar preko noćnog neba.

```
ŠEMA: BOJLER IZNAD KOLEKTORA
  [Izolovan bojler]
       ^ topli uzlaz      | hladni povrat
       +---- [Kolektor] --+
Visina, otpor i zaštita prema konkretnom projektu
```

## Fizika uzgonskog pritiska i hidraulička ravnoteža

Pogonski pritisak termosifona ($\Delta P_{\text{uzgon}}$) nastaje integracijom razlike u gustini fluida duž vertikalne visine petlje:

$$\Delta P_{\text{uzgon}} = \oint \rho(T) \cdot g \, dz \approx g \cdot \rho_0 \cdot \beta \cdot (T_{\text{toplo}} - T_{\text{hladno}}) \cdot \Delta h$$

gde je:
- $g$ — gravitaciono ubrzanje ($9{,}81\text{ m/s}^2$),
- $\rho_0$ — referentna gustina vode ($\sim 1000\text{ kg/m}^3$),
- $\beta$ — termički koeficijent zapreminskog širenja vode ($\approx 3{,}5 \times 10^{-4}\text{ K}^{-1}$ na 50 °C),
- $\Delta T = T_{\text{toplo}} - T_{\text{hladno}}$ — temperaturna razlika između izlaza i ulaza kolektora ($^\circ\text{C}$),
- $\Delta h$ — vertikalno rastojanje između termičkog centra kolektora i termičkog centra rezervoara ($\text{m}$).

### Zašto su uske cevi fatalne za termosifon

Uzmimo tipičan solarni sistem gde je $\Delta h = 1{,}2\text{ m}$, a temperaturna razlika u radu $\Delta T = 20\text{ K}$ ($T_{\text{toplo}} = 60\,^\circ\text{C}$, $T_{\text{hladno}} = 40\,^\circ\text{C}$):

$$\Delta P_{\text{uzgon}} \approx 9{,}81 \cdot 1000 \cdot (3{,}5 \times 10^{-4}) \cdot 20 \cdot 1{,}2 \approx 82{,}4\text{ Pa}$$

Raspoloživi pogonski pritisak iznosi svega **82 Pa (oko 8,4 mm vodenog stuba)**!

Da bi krug funkcionisao, ovaj majušni pritisak mora da savlada sve gubitke trenja u cevima i lokalne otpore (Darcy-Weisbachov zakon):

$$\Delta P_{\text{uzgon}} = \sum \left( f \frac{L}{D} \frac{\rho v^2}{2} \right) + \sum \left( \xi \frac{\rho v^2}{2} \right)$$

1. **Dimenzionisanje cevi:** Uzgonski pritisak mora savladati gubitke kroz cevi, kolektor, izmenjivač i armature. Prečnici 22/28 mm mogu biti primeri, ali nisu univerzalni minimumi; projektovati na osnovu ukupnih otpora i podataka proizvođača.
2. **Armature i sigurnost:** Birati elemente malog otpora namenjene prirodnoj cirkulaciji. Nijedan zaporni ventil ne sme da isključi obavezni ekspanzioni ili sigurnosni put. Nije bezbedno propisivati jedan tip ventila za sve sisteme.
3. **Nagib i vazdušni džepovi:** Izbegavati lokalne visoke tačke i predvideti odgovarajuće odzračivanje. Nagib od 2–3% nije univerzalni standard, a automatski odzračni ventili na mestu koje može biti izloženo pari pri stagnaciji zahtevaju poseban projektni izbor.

## Problem noćnog reverznog hlađenja (reverzni termosifon)

Tokom dana, sunce greje kolektor i topla voda se penje u bojler. Međutim, čim sunce zađe, površina solarnog kolektora počinje intenzivno da zrači toplotu ka ledenom noćnom nebu.

Voda unutar kolektora se hladi, postaje gušća i teža od tople vode u rezervoaru. Ako sistem nije pravilno konstruisan, dolazi do **reverznog termosifona**:
- Teška hladna voda iz kolektora tone ka dnu rezervoara;
- Vruća voda iz vrha rezervoara biva usisana u kolektor;
- Kolektor tokom noći funkcioniše kao radijator koji u atmosferu zrači svu toplotu akumuliranu tokom dana!

```
NOĆNI OBRNUTI TOK: BOJLER -> HLADAN KOLEKTOR
Koristiti samo projektom odobreno rešenje.
Spuštanje cevi od 15-20 cm nije univerzalno.
```

### Inženjerska rešenja protiv reverzne cirkulacije:
1. **Visina bojlera:** Položaj iznad kolektora pogoduje prirodnoj cirkulaciji, ali potreban razmak zavisi od geometrije i položaja toplotnih centara. Vrednost 300–600 mm nije univerzalni minimum niti garantovana zaštita od noćnog obrnutog protoka.
2. **Zaštita od obrnutog toka:** Koristiti trasu cevi, termičku zamku ili nepovratnu zaštitu koju je proizvođač odobrio za konkretan sistem. Proizvoljna petlja koja spušta vreli uzlazni vod 150–200 mm može ometati normalnu dnevnu cirkulaciju.
3. **Nepovratni ventili:** Ako su potrebni, biraju se na osnovu stvarnog otvarajućeg pritiska i otpora pri malom uzgonskom pritisku. Vrednosti od 30 Pa ili 2.000–5.000 Pa ne važe univerzalno za svaku vrstu ventila.

## Zaštita od pregrevanja, stagnacije i smrzavanja

Solarni termosifon je izložen ekstremnim vremenskim uslovima i zahteva pasivne zaštitne barijere:

1. **Letnja stagnacija:** Moguće su visoke temperature, ključanje i stvaranje pare, u zavisnosti od kolektora, pritiska i potrošnje. Sistem mora biti projektovan za stagnaciju; ne otvarati i ne odzračivati vreo krug pod pritiskom.
   - **Otvoreni sistemi:** Otvoreni odušak mora bezbedno odvoditi paru i sprečiti opekotine uz odgovarajuće dovode vode i visinu; ispuštanje pare nikada nije automatski bezopasno.
   - **Zatvoreni sistemi:** Solarni ekspanzioni sud i sigurnosni ventil primarnog kruga dimenzionišu se po fluidu, zapremini koju para može potisnuti i dozvoljenim pritiscima; bojler ima sopstvenu zaštitu. Ne propisivati svuda sud od 10% zapremine ili ventil od 6 bara.
2. **Zaštita od smrzavanja:**
   - **Direktni sistemi:** Bez pouzdane zaštite mogu pretrpeti štetu od mraza; primena zavisi od stvarne klime i sertifikovanog rešenja.
   - **Indirektni sistemi:** Solarna mešavina propilen-glikola mora odgovarati specifikaciji, lokalnom mrazu, viskozitetu i načinu razdvajanja od sanitarne vode. Koncentracija 35–40% nije univerzalna garancija zaštite do −25 °C.

## Dijagnostika i otklanjanje kvarova

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **Kolektor je vreo, a bojler hladan** | Vazduh, blokada ili loše dimenzionisanje | Sačekati hlađenje i pozvati stručnjaka; ne odzračivati vruć krug pod pritiskom. |
| **Bojler se noću hladi** | Obrnuti tok ili gubici toplote | Stručno proveriti izolaciju i tok; zaštita samo po odobrenom projektu. |
| **Lupanje ili izbijanje pare** | Moguća stagnacija i nadpritisak | Udaljiti se i ne otvarati sistem; pozvati hitan servis ili vatrogasce. |
| **Cevi pukle od mraza** | Nedovoljna zaštita | Ne pritiskati sistem do stručne popravke i provere. |
| **Voda na česmi je prevrela** | Mešanje ili regulacija nisu odgovarajući | Ne koristiti dok se ne proveri sertifikovan mešni ventil i temperatura bojlera. |

## Istorijski razvoj: Od Bonnemaina (1777) do Baileya (1909)

Istorija termosifonskog grejanja povezuje prve industrijske primene u poljoprivredi sa rođenjem solarne industrije:

Godine **1777.** francuski pronalazač **Žan-Simon Bonnemain** (*Jean-Simon Bonnemain*) konstruisao je prvi dokumentovani termosifonski aparat sa zatvorenom cirkulacijom tople vode. Njegov sistem služio je za grejanje inkubatora za leženje pilića i živinarnika u blizini Pariza. Bonnemainov kotao imao je visinski izdvojen rezervoar i genijalni bimetalni regulator sagorevanja, a voda je neprekidno cirkulisala kroz cevi pokretana isključivo toplotnim uzgonom.

Tokom 1820-ih i 1830-ih godina, francuski inženjer Markiz de Šaban (*Marquis de Chabannes*) i britanski pronalazači primenili su gravitacione termosifonske petlje velikog prečnika za grejanje višespratnih zgrada, bolnica i staklenika u Londonu i Parizu.

Prekretnica ka solarnoj energiji dogodila se u Kaliforniji:
- Godine **1891.** Klarens Kemp (*Clarence Kemp*) patentirao je „Climax“ solarni bojler — crne rezervoare izložene suncu u zastakljenoj kutiji. Međutim, Kempov bojler je gubio svu toplotu čim sunce zađe.
- Godine **1909.** inženjer **Vilijam Dž. Bejli** (*William J. Bailey*) rešio je ovaj problem patentiranjem sistema „Day and Night“. Bejli je **fizički razdvojio solarni kolektor od rezervoara za vodu**: kolektor je montirao na krov, a dobro izolovani bojler smestio iznad njega na tavanu. Povezivanjem u termosifonsku petlju, topla voda se prirodno pela u tavan i tamo ostajala topla tokom noći bez gubitaka.

Bejlijev dizajn postao je osnova za milione savremenih termosifonskih solarnih bojlera koji se danas koriste širom Mediterana, Australije, Latinske Amerike i Azije.

## Izvori

- [Treccani — Riscaldamento](https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/)
- [Cnum — Bosc, Traité complet du chauffage et de la ventilation](https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c)
- [ASHRAE — Air Conditioning and Refrigeration Timeline](https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline)
- [Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon](https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon)
- [U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems](https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf)
- [Solar Victoria — Section 5: Planning a solar hot water system](https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system)
