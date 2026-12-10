---
title: "PCM termalna masa: skladištenje latentne toplote u zgradama"
slug: "termalna-masa-pcm"
conceptId: "termalna-masa-pcm"
description: "Naučni i praktični vodič za materijale sa faznom promenom (PCM) u zgradama: termodinamika latentne toplote, Stefanov problem provodljivosti, poređenje parafina i hidratnih soli, noćna regeneracija i požarna bezbednost."
excerpt: "PCM može skladištiti mnogo latentne toplote, ali stvarna korist zavisi od temperaturnog ciklusa, udela aktivnog materijala, prenosa toplote i regeneracije."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1946
yearDisplay: "1946 — Maria Telkes i MIT solar-energy projekat testiraju natrijum-sulfat (Glauberovu so) kao skladište latentne toplote u solarnoj kući u Sjedinjenim Državama; rani istraživački marker, ne izum svih PCM materijala"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "research-context"
originDisplay: "Sjedinjene Države — MIT eksperiment sa solarnom kućom i Glauberovom solju iz 1946. koristi se kao marker istraživanja energije u zgradama; fizika fazne promene i termalno skladištenje imaju širu međunarodnu istoriju"
originCanonical: true
tags: ["gradnja", "energija", "PCM", "termalna masa", "termalno skladištenje energije", "omotač zgrade"]
coverImage: "/images/sr/lore/gradnja-energija/termalna-masa-pcm/cover.webp"
coverImageAlt: "Ilustracija termalne mase sa materijalom koji menja fazu"
gallery: []
sources:
  - title: "U.S. Patent and Trademark Office — A Solar Life"
    url: "https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life"
  - title: "U.S. Department of Energy — Thermal Energy Storage"
    url: "https://www.energy.gov/cmei/buildings/thermal-energy-storage"
  - title: "U.S. Department of Energy — Multipurpose Latent Heat Storage System for Building Applications"
    url: "https://www.energy.gov/cmei/buildings/articles/multipurpose-latent-heat-storage-system-building-applications"
  - title: "U.S. Department of Energy — Novel Materials in Thermal Energy Storage for Buildings"
    url: "https://www.energy.gov/cmei/buildings/articles/thermal-energy-storage-webinar-series-novel-materials-thermal-energy"
  - title: "NIST — Phase Change Thermal Energy Storage and the Model Building Codes"
    url: "https://www.nist.gov/publications/phase-change-thermal-energy-storage-and-model-building-codes"
  - title: "Han & Lu — Phase Change Materials Integrated into Building Envelopes for Thermal Management"
    url: "https://doi.org/10.1016/j.jobe.2025.112063"
  - title: "Zhao et al. — Application Research and Effectiveness Analysis of Phase Change Materials in Building Envelope"
    url: "https://doi.org/10.1016/j.enbuild.2024.114923"
  - title: "MIT OpenCourseWare — Latent Heat"
    url: "https://ocw.mit.edu/courses/res-tll-004-stem-concept-videos-fall-2013/resources/latent-heat/"
  - title: "Phase Change Materials in Residential Buildings — peer-reviewed review"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12072427/"
  - title: "MIT Libraries — Dover Sun House"
    url: "https://libguides.mit.edu/c.php?g=175920&p=1160875"
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "jeKgmCOtifo"
  title: "Orange Climate - PCM in a Climate Ceiling"
  description: "Povezani video o materijalima sa faznom promenom u klimatskom plafonu; izvorni proizvođač, ugradnja, merenja i rezultati nisu nezavisno provereni. PCM skladišti i oslobađa latentnu toplotu samo u odgovarajućem temperaturnom ciklusu; ne zamenjuje izolaciju ni hlađenje. Kapsuliranje, curenje, ponašanje pri požaru i dozvoljena ugradnja zahtevaju stručni projekat."
  url: "https://www.youtube.com/watch?v=jeKgmCOtifo"
readTime: 12
related: []
---

<aside class="article-warning" role="note">
**Kritična bezbednosna i inženjerska upozorenja: zapaljivost organskih parafina, curenje tečne faze i problem „mrtve baterije“:**
1. **Požarna bezbednost parafinskih PCM materijala:** Parafini su zapaljivi i mogu dodatno opteretiti požar, naročito ako dođe do curenja. Mikrokapsuliranje ili jedna klasa ispitivanja reakcije na požar nisu sami po sebi dokaz bezbednosti cele zidne ili plafonske konstrukcije. Birati proizvode i sisteme odobrene za konkretnu namenu, uz odgovarajuća ispitivanja požara, dima i propisanu ugradnju.
2. **Nepotpuna noćna regeneracija:** PCM ne uništava toplotu; mora predati dovoljno energije da ponovo očvrsne pre sledećeg ciklusa. Rezultat zavisi od opsega očvršćavanja, temperature, prenosa toplote i trajanja. Razlika od 3–5 °C i 4–6 izmena vazduha na sat nisu univerzalni minimumi niti garancija rada.
3. **Zabrana bušenja i sečenja makrokapsula:** Nikada ne secite i ne bušite fabrički zatvorene aluminijumske ili polimerne panele sa PCM-om. Curenje tečne faze unutar zidova uništava termoizolaciju, stvara masne fleke i može izazvati koroziju susednih metalnih profila.
</aside>

Konvencionalna termalna masa — masivni zidovi od betona, kamena ili pune opeke — stabilizuje unutrašnju temperaturu zgrade putem **senzibilne toplote**. Kada sunčevo zračenje ili unutrašnji izvori zagrevaju prostor, temperatura betona raste; kada temperatura vazduha padne, beton oslobađa akumulisanu toplotu. Međutim, skladištenje senzibilne toplote zahteva veliku masu materijala i toleranciju na oscilacije unutrašnje temperature od 4 °C do 8 °C.

Materijali sa faznom promenom (PCM) skladište toplotu pri topljenju i oslobađaju je pri očvršćavanju. Prelaz može trajati kroz temperaturni raspon specifičan za proizvod; nije uvek ograničen na 1–2 °C niti se odvija na potpuno nepromenjenoj temperaturi. Efekat u zgradi zavisi od prenosa toplote, položaja i regeneracije.

```
          DINAMIKA FAZNOG PRELAZA I SKLADIŠTENJA ENERGIJE U PCM-U

     Temperatura (°C)
          ^
          |                        /  Tečna faza (senzibilno zagrevanje)
          |                       /   Cp,l ≈ 2,1 kJ/(kg·K)
    T2 ---+----------------------/
          |                     +-----------------------------+
          |                     | FAZNI PRELAZ (Topljenje)    |
    Tm ---+---------------------+ Latentna toplota ΔHf         +--------
          |                     | 150–240 kJ/kg bez promene T |
          |                    /+-----------------------------+
    T1 ---+-------------------/
          |                  /  Čvrsta faza (senzibilno zagrevanje)
          |                 /   Cp,s ≈ 1,8 kJ/(kg·K)
          +------------------------------------------------------------>
                                                         Uložena toplota Q
```

## Termodinamika latentne toplote: PCM naspram betona

Ukupna toplotna energija koju materijal sa promenom faze akumulira pri zagrevanju od temperature $T_1$ (ispod tačke topljenja) do temperature $T_2$ (iznad tačke topljenja) definisana je zbirom senzibilnih i latentnih članova:

$$Q = m \cdot \left[ \int_{T_1}^{T_m} C_{p,s}(T)\,dT + \Delta H_f + \int_{T_m}^{T_2} C_{p,l}(T)\,dT \right]$$

gde je:
- $m$ — masa PCM materijala ($\text{kg}$),
- $C_{p,s}$ i $C_{p,l}$ — specifični toplotni kapaciteti u čvrstom i tečnom stanju ($\text{kJ/(kg}\cdot\text{K)}$),
- $T_m$ — nominalna temperatura topljenja ($^\circ\text{C}$),
- $\Delta H_f$ — specifična latentna toplota fuzije ($\text{kJ/kg}$, tipično $150\text{--}240\text{ kJ/kg}$).

### Kvantitativno poređenje: Zašto je PCM 40 puta efikasniji po masi

Uzmimo standardni komforni opseg u stambenom prostoru gde je dozvoljena dnevna fluktuacija temperature od samo **4 °C** (od 20 °C do 24 °C):
- **Armirani beton:** $C_p \approx 1{,}0\text{ kJ/(kg}\cdot\text{K)}$. Za porast od $\Delta T = 4\text{ K}$, jedan kilogram betona akumulira:
  $$Q_{\text{beton}} = 1\text{ kg} \cdot 1{,}0\text{ kJ/(kg}\cdot\text{K)} \cdot 4\text{ K} = 4\text{ kJ}$$
- **Parafinski PCM ($T_m = 22\,^\circ\text{C}$, $\Delta H_f = 180\text{ kJ/kg}$):** Unutar istog temperaturnog hoda od 20 °C do 24 °C, jedan kilogram parafina akumulira senzibilnu toplotu u čvrstoj fazi ($2\text{ K} \cdot 1{,}8 = 3{,}6\text{ kJ}$), kompletnu latentnu toplotu topljenja ($180\text{ kJ}$) i senzibilnu toplotu u tečnoj fazi ($2\text{ K} \cdot 2{,}1 = 4{,}2\text{ kJ}$):
  $$Q_{\text{PCM}} = 3{,}6 + 180 + 4{,}2 = 187{,}8\text{ kJ}$$

U ovom **idealizovanom poređenju po kilogramu**, potpuna fazna promena čistog parafinskog PCM-a daje oko **47 puta** više akumulirane energije od 1 kg betona zagrejanog za 4 K. To **ne znači** da tanka PCM gips-ploča univerzalno zamenjuje zid od 30 cm: stvarni udeo PCM-a, masa kapsula, dostupni temperaturni raspon i prenos toplote određuju korisni učinak.

## Problem toplotne provodljivosti: Stefanov problem i kinetika prenosa toplote

Iako organski PCM-ovi poseduju izvanrednu gustinu skladištenja energije, oni pate od jedne fundamentalne fizičke mane: **veoma niske toplotne provodljivosti** ($k \approx 0{,}15\text{--}0{,}25\text{ W/(m}\cdot\text{K)}$ kod parafina, u poređenju sa $k \approx 1{,}5\text{ W/(m}\cdot\text{K)}$ kod betona).

Tokom faznog prelaza, rastopljeni sloj PCM-a na površini deluje kao termalni izolator koji sprečava toplotu da prodre do čvrstog jezgra. Prema Stefanovom problemu kinetike topljenja, vreme neophodno da se sloj debljine $L$ potpuno otopi raste sa kvadratom debljine:

$$t_{\text{topljenja}} \approx \frac{\rho \cdot \Delta H_f \cdot L^2}{2 \cdot k \cdot \Delta T}$$

Monolitni sloj parafina od 50 mm može se sporo topiti zbog slabe toplotne provodljivosti, ali se vreme od **15 sati** ne može garantovati samo na osnovu debljine. Neophodno je znati temperaturnu razliku, kontaktne otpore, geometriju i osobine konkretne formulacije.

### Inženjerska rešenja za ubrzanje prenosa toplote:
1. **Mikrokapsulacija:** PCM se zatvara u mikrosfere prečnika 2 do 20 µm sa polimernom opnom (melamin-formaldehid ili polimetilmetakrilat). Zbog ogromnog odnosa površine i zapremine ($A/V$), put toplote je mikroskopski, pa se faza menja trenutno.
2. **Matrice od ekspandiranog prirodnog grafita (ENG):** Ugljenična porozna struktura podiže efektivnu toplotnu provodljivost kompozita sa $0{,}2$ na $3{,}0\text{ do }5{,}0\text{ W/(m}\cdot\text{K)}$, omogućavajući munjevito punjenje i pražnjenje.
3. **Aluminijumska rebra i saće:** Makrokapsule se opremaju unutrašnjim rebrima koja sprovode toplotu direktno u dubinu materijala.

## Poređenje materijala: Organski parafini naspram neorganskih hidratnih soli

| Svojstvo | Organski PCM (Parafini i masne kiseline) | Neorganski PCM (Hidratne soli, npr. Glauberova so) |
| --- | --- | --- |
| **Latentna toplota fuzije ($\Delta H_f$)** | $150\text{--}220\text{ kJ/kg}$ | **$180\text{--}280\text{ kJ/kg}$** (veća volumetrijska gustina) |
| **Toplotna provodljivost ($k$)** | Niska ($0{,}15\text{--}0{,}25\text{ W/(m}\cdot\text{K)}$) | **Umerena ($0{,}5\text{--}1{,}0\text{ W/(m}\cdot\text{K)}$)** |
| **Promena zapremine pri prelazu** | Do 10–15% (zahteva kompenzaciju) | Umerena (oko 5%) |
| **Stabilnost tokom hiljada ciklusa** | **Izvrsna (kongruentno topljenje)** | Skloni faznom razdvajanju bez zgušnjivača |
| **Superhlađenje (pothlađivanje)** | Praktično ne postoji | **Može biti $5\text{--}15\,^\circ\text{C}$ bez nukleatora** |
| **Zapaljivost i požarno opterećenje** | **Zapaljivi (ugljovodonici)** | **Nezapaljivi (mineralne soli)** |
| **Korozivnost prema metalima** | Nekorozivni | **Visoko korozivni prema čeliku i aluminijumu** |

## Ključni inženjerski zakon: Noćna regeneracija i „mrtva baterija“

Najčešći uzrok neuspeha PCM instalacija u praksi je zanemarivanje noćnog hlađenja. PCM funkcioniše identično kao električna baterija: **ne možete je prazniti ako je niste napunili, niti je možete puniti ako je već puna**.

1. **Dnevno apsorbovanje toplote:** Kada PCM dostigne odgovarajući opseg fazne promene, može se delimično ili potpuno istopiti i preuzeti latentnu toplotu. Smanjenje vršne temperature prostorije od 2–4 °C zabeleženo je u nekim istraživanjima, ali nije garantovano za svaku zgradu.
2. **Noćna faza (Desorpcija / Regeneracija):** Da bi se PCM ponovo stvrdnuo i pripremio za sledeći dan, njegova temperatura mora pasti ispod tačke očvršćavanja. Za to je neophodan toplotni ponor:
   - **Pasivno noćno hlađenje:** Delotvorno je kada su spoljni vazduh i površine dovoljno hladni da preuzmu toplotu iz izabranog PCM-a; 18 °C nije univerzalni prag.
   - **Mehanička ventilacija ili aktivno hlađenje:** Protok, trajanje i upravljanje dimenzionisati prema proizvodu, klimi i opterećenju zgrade; 4–6 izmena na sat nije opšti obavezni standard.
3. **Nepotpuno pražnjenje:** Ako PCM ostane uglavnom tečan posle tople noći, narednog dana raspolaže manjim preostalim latentnim kapacitetom. Presudni su stvarna temperatura materijala i njegov opseg očvršćavanja, ne univerzalna granica spoljnog vazduha od 22 °C; senzibilni kapacitet i dalje postoji.

## Dijagnostika i otklanjanje kvarova na PCM sistemima

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **PCM se uopšte ne topi tokom toplog dana** | Temperatura faznog prelaza je previsoka za mikroklimu, ili je PCM ugrađen iza debele toplotne izolacije. | Izabrati PCM sa nižom tačkom topljenja (npr. 21 °C umesto 26 °C); premestiti PCM na unutrašnju stranu termoizolacije. |
| **Učinak slabi tokom uzastopnih toplih dana** | PCM možda ne očvrsne potpuno između dnevnih opterećenja. | Proveriti opseg očvršćavanja, izmerene temperature i mogućnost odvođenja toplote; noćno ili aktivno hlađenje projektovati za lokaciju, bez univerzalnog temperaturnog odstupanja. |
| **Hidratna so gubi kapacitet nakon nekoliko meseci rada** | Inkongruentno topljenje i fazna separacija (bezvodna so se taloži na dno kapsule i ne rehidratiše se). | Zameniti nestabilan medijum formulacijom sa bentonitom ili pirogenim silicijum-dioksidom (fumed silica) koji sprečavaju sedimentaciju. |
| **Pojava masnih fleka na gipsanim pločama ili miris parafina** | Mehaničko oštećenje ili zamor materijala makrokapsule usled ekspanzije. | Koristiti isključivo mikrokapsulisani PCM vezan u polimernu matricu ili bešavne aluminijumske kasete sa kompenzacionim vazdušnim prostorom. |
| **PCM slabo oslobađa toplotu uprkos hlađenju** | Kod nekih hidratnih soli superhlađenje ili razdvajanje faza odlaže kristalizaciju. | Proveriti deklaraciju i stabilnost gotovog proizvoda; u ugrađene sisteme ne dodavati samostalno boraks ili druge nukleatore. |

## Istorijski razvoj: Od Marije Telkes (1946) do modernih zgrada

Naučne osnove primene PCM-a u zgradarstvu postavila je **dr Maria Telkes** (poznata kao „Kraljica Sunca“) radeći na Tehnološkom institutu u Masačusetsu (MIT) u okviru *Godfrey L. Cabot Solar Energy* programa.

Godine **1946.** Telkesova je započela sistematska istraživanja Glauberove soli (natrijum-sulfat dekahidrat, $\text{Na}_2\text{SO}_4 \cdot 10\text{H}_2\text{O}$), koja se topi na pogodnih **32,4 °C** i poseduje impresivnu latentnu toplotu od $251\text{ kJ/kg}$.

Čuvena **Dover Sun House** izgrađena je u Masačusetsu 1948. po projektu Marije Telkes i arhitektice Elinor Rejmond. Solarni sistem je punio velike posude Glauberove soli, a istorijski izvori navode približno **20–21 tonu**. Eksperiment je bio pionirski, ali je kasnije imao probleme sa razdvajanjem faza i pouzdanošću; tvrdnja o deset garantovanih uzastopnih dana grejanja bez sunca nije potvrđena.

Iako je eksperiment u Doveru nakon nekoliko godina pokazao praktične mane neorganskih soli — koroziju metalnih kutija, raslojavanje faza i pad efikasnosti usled gubitka vode — on je postavio postulate savremenog termalnog inženjerstva: **materijal sa faznom promenom je funkcionalan samo onoliko koliko je savršena njegova kapsulacija i kontrola prelaznog ciklusa**.

Današnji komercijalni PCM sistemi koriste napredne mikrokapsule i grafitne kompozite integrisane u spuštene plafone i fasadne sendvič panele, ostvarujući viziju Marije Telkes o energetski pasivnim zgradama sa minimalnim ugljeničnim otiskom.

## Izvori

- [U.S. Patent and Trademark Office — A Solar Life](https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life)
- [U.S. Department of Energy — Thermal Energy Storage](https://www.energy.gov/cmei/buildings/thermal-energy-storage)
- [U.S. Department of Energy — Multipurpose Latent Heat Storage System for Building Applications](https://www.energy.gov/cmei/buildings/articles/multipurpose-latent-heat-storage-system-building-applications)
- [U.S. Department of Energy — Novel Materials in Thermal Energy Storage for Buildings](https://www.energy.gov/cmei/buildings/articles/thermal-energy-storage-webinar-series-novel-materials-thermal-energy)
- [NIST — Phase Change Thermal Energy Storage and the Model Building Codes](https://www.nist.gov/publications/phase-change-thermal-energy-storage-and-model-building-codes)
- [Han & Lu — Phase Change Materials Integrated into Building Envelopes for Thermal Management](https://doi.org/10.1016/j.jobe.2025.112063)
- [Zhao et al. — Application Research and Effectiveness Analysis of Phase Change Materials in Building Envelope](https://doi.org/10.1016/j.enbuild.2024.114923)
- [MIT OpenCourseWare — Latent Heat](https://ocw.mit.edu/courses/res-tll-004-stem-concept-videos-fall-2013/resources/latent-heat/)
- [Phase Change Materials in Residential Buildings — review](https://pmc.ncbi.nlm.nih.gov/articles/PMC12072427/)
- [MIT Libraries — Dover Sun House](https://libguides.mit.edu/c.php?g=175920&p=1160875)
