---
slug: "solarni-tus"
conceptId: "solarni-tus"
title: "Solarni tuš — fizika, termika, legionela i hidrostatički pritisak"
description: "Kako funkcioniše gravitacioni solarni tuš: toplotni bilans apsorbera, hidrostatički pritisak, dinamika protoka, prevencija opekotina i mikrobiološki rizici od legionele."
excerpt: "Solarni tuš objedinjuje solarni apsorber, rezervoar i gravitacioni stub pritiska u jednom telu. Saznajte fiziku zagrevanja vode, rizik od opekotina na 60 °C, opasnost od bakterije Legionella pneumophila i pravila bezbednog korišćenja."
coverImage: "/images/sr/lab/gradnja-energija/solarni-tus/cover.webp"
coverImageAlt: "Sistem solarnog tuša sa crnim crevima postavljenim na krovu"
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1977
yearDisplay: "1977 — nemačka prijava za mobilnu tuš-jedinicu sa solarno zagrevanom vodom, kolektorskim cevima, staklenim poklopcem i mešanjem tople i hladne vode; rani dokumentovani solarni tuš, ne početak solarnog zagrevanja vode"
region: "Europe"
country: "Germany"
originDisplay: "Nemačka — patentna prijava iz 1977. dokumentuje mobilni tuš koji direktno koristi Sunčevu energiju za zagrevanje vode; prenosive vreće i drugi outdoor sistemi razvijaju se kasnije"
originCountries: ["Germany"]
originBasis: "documented-context"
originCanonical: true
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "JC0oKbPmpsQ"
  title: "Building a Homemade Solar Shower"
  description: "Povezani video o domaćem solarnom tušu; originalni snimak, rezervoar i tačni koraci izrade nisu nezavisno provereni. Voda može da se pregreje ili ustaja, uz rizike od opekotina i mikroorganizama; važni su bezbedno mešanje, održavanje i higijena. Snimak nije potvrda ispravnosti vodovoda, pritiska ili pitke vode."
  url: "https://www.youtube.com/watch?v=JC0oKbPmpsQ"
readTime: 11
tags: ["gradnja", "energija", "solarna termika", "spoljni tuš", "kampovanje", "bezbednost vode"]
gallery: []
related: ["solarni-bojler", "solarni-kolektor-rast"]
sources:
  - title: "Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating"
    url: "https://patents.google.com/patent/DE2724513A1/en"
  - title: "FSEC/UCF — Showering in the Sun"
    url: "https://stars.library.ucf.edu/fsec/517/"
  - title: "U.S. Department of Energy — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "CDC — Public Health Strategies for Legionella Control"
    url: "https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html"
  - title: "CDC — How Legionella Spreads"
    url: "https://www.cdc.gov/legionella/causes/index.html"
  - title: "U.S. National Park Service — How to Maintain Personal Hygiene While Camping"
    url: "https://www.nps.gov/articles/hygienewhilecamping.htm"
  - title: "Kendrick et al. — Preventing Childhood Scalds Within the Home"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/"
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja: termičke opekotine, infekcija legionelom i mehaničko kidanje nosača:**
1. **Opekotine vrelom vodom:** Voda u solarnoj vreći može se zagrejati preko bezbedne temperature za kožu, ali **55–65 °C nije zagarantovan temperaturni raspon**. Izmeriti temperaturu i proveriti izlaznu vodu pre kontakta s kožom, posebno kod dece.
2. **Rizik od legionele:** Ustajala voda, biofilm i tople površine mogu pogodovati bakterijama. CDC navodi najbolji rast legionele oko **25–45 °C**, a moguć rast i blizu 20 °C; iz temperature jedne vreće ne može se izračunati verovatnoća infekcije.
3. **Nosivost:** Voda od 20 L ima masu približno 20 kg, a vreća od 30 L sadrži približno 30 kg vode, plus masa opreme. Koristiti stabilan oslonac i pričvršćenje **predviđeno za stvarno opterećenje**; ne oslanjati se na neproverene grane, šatorske nosače i improvizovane kuke.
</aside>

Prenosivi solarni tuš naizgled je najjednostavniji uređaj za kampovanje i boravak u prirodi: crna plastična vreća sa crevom i slavinom. Međutim, sa stanovišta mehanike fluida i termodinamike, ta vreća istovremeno vrši tri potpuno različite funkcije:
1. **Solarni kolektor:** apsorbuje sunčevo zračenje i pretvara ga u toplotnu energiju.
2. **Toplotni rezervoar:** akumulira senzibilnu toplotu u unutrašnjoj masi vode.
3. **Gravitacioni hidrostatički stub:** visinskom razlikom između nivoa vode i glave tuša stvara pritisak neophodan za isticanje fluida bez pumpe.

Kada se razume fizika koja stoji iza ovog sistema, postaje jasno zašto isti tuš jednog dana može dati mlak mlaz koji jedva curi, dok drugog dana može isporučiti vodu vrele temperature opasne po kožu.

## Termodinamika solarnog zagrevanja: Toplotni bilans apsorbera

Zagrevanje vode u solarnom tušu zasniva se na dovođenju senzibilne toplote masi vode ($M$):

$$Q = M \cdot C_p \cdot \Delta T$$

gde je:
- $M$ — masa vode ($\text{kg}$, gde je $1\text{ L} \approx 1\text{ kg}$),
- $C_p$ — specifični toplotni kapacitet vode ($4186\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T$ — željeni porast temperature ($T_{\text{krajnje}} - T_{\text{početno}}$, u $\text{K}$ ili $^\circ\text{C}$).

Za standardnu vreću od $20\text{ L}$ koju treba zagrejati sa početnih $18\,^\circ\text{C}$ na prijatnih $42\,^\circ\text{C}$ ($\Delta T = 24\,^\circ\text{C}$), potrebno je dovesti:

$$Q = 20\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 24\text{ K} \approx 2{,}01 \times 10^6\text{ J} \approx 0{,}56\text{ kWh}$$

### Bilans toplotnih tokova
Stvarna brzina zagrevanja zavisi od neto toplotnog fluksa:

$$\dot{Q}_{\text{neto}} = \dot{Q}_{\text{apsorbovano}} - \dot{Q}_{\text{konvekcija}} - \dot{Q}_{\text{radijacija}} - \dot{Q}_{\text{kondukcija}}$$

1. **Apsorbovano zračenje ($\dot{Q}_{\text{apsorbovano}} = I \cdot A \cdot \alpha$):**
   Crna površina vreće od PVC-a ili termoplastičnog poliuretana (TPU) sa dodatkom čađi (carbon black) ima koeficijent apsorpcije $\alpha \ge 0{,}90$. Vreća od 20 L položena na tlo ima projekcionu površinu $A \approx 0{,}25\text{ m}^2$. Na punom suncu sa insolacijom $I = 800\text{ W/m}^2$, ulazna solarna snaga iznosi oko $180\text{ W}$.
2. **Kondukcija ka podlozi ($\dot{Q}_{\text{kondukcija}} = k \cdot A \cdot \frac{\Delta T}{\Delta x}$):**
   Hladna ili vlažna podloga može odvoditi toplotu iz vreće. Odgovarajuća izolaciona podloga može smanjiti taj gubitak, ali ne garantuje određenu temperaturu niti zagrevanje za tri sata: rezultat zavisi i od sunca, vetra, količine vode i materijala vreće.
3. **Gubici usled vetra:** Vetar obično povećava konvektivne gubitke toplote, ali porast koeficijenta zavisi od površine, geometrije i brzine vetra; brzina 5 m/s **ne znači uvek tačno dvostruki gubitak**.

## Mehanika fluida i gravitacioni pritisak

Prenosivi solarni tuš nema električnu pumpu. Njegov pogonski pritisak stvara isključivo hidrostatički stub tečnosti u skladu sa Toričelijevim zakonom:

$$\Delta P = \rho \cdot g \cdot \Delta h$$

gde je:
- $\rho \approx 1000\text{ kg/m}^3$ (gustina vode),
- $g = 9{,}81\text{ m/s}^2$ (gravitaciono ubrzanje),
- $\Delta h$ — vertikalna visinska razlika između nivoa vode u vreći i glave tuša ($\text{m}$).

```
       [Tačka vešanja (nosivost > 50 kg)]
                     |
               +-----------+
               |  VREĆA    |  Nivo vode (h1)
               |  20 L     |
               +-----+-----+
                     |
                     |  Δh = Visinska razlika (h1 - h2) ≈ 1,5–2,0 m
                     |  ΔP = ρ·g·Δh ≈ 0,15–0,20 bar
                     |
               +-----+-----+
               | SLAVINA   |  Glava tuša (h2)
               +-----------+
                     |
                     v  Mlaz vode (protok zavisi od visine i nastavka)
```

Za vreću okačenu tako da je nivo vode $1{,}5\text{ m}$ iznad glave tuša, raspoloživi statički pritisak iznosi:

$$\Delta P = 1000\text{ kg/m}^3 \cdot 9{,}81\text{ m/s}^2 \cdot 1{,}5\text{ m} \approx 14\,715\text{ Pa} \approx 0{,}15\text{ bar}$$

Poređenja radi, kućni vodovodni pritisak iznosi **2 do 4 bara** (petnaest do trideset puta više!).

### Zašto je mlaz slab i zašto se prekida
U primeru gde je nivo vode **1,5 m iznad izlaza**, idealna hidrostatička razlika pritiska iznosi oko **0,15 bar**; kod drugih visina vrednost se menja. Trenje u crevu i otpor ventila dodatno smanjuju stvarni protok.
- **Prečnik creva:** Crevo unutrašnjeg prečnika od samo 6 mm ima višestruko veći hidraulički otpor od creva prečnika 10–12 mm.
- **Prelamanje creva (Kinking):** Blago savijanje mekog PVC creva stvara lokalni otpor koji u potpunosti zaustavlja gravitacioni tok pri tako niskom pritisku.
- **Glava tuša:** Izabrati nastavak koji radi pri malom gravitacionom pritisku. Stvarni protok i trajanje tuširanja zavise od visinske razlike, creva, ventila i preostalih litara vode; **2,5–3,5 L/min nije univerzalno garantovano**.

## Mikrobiologija: Legionela i higijena tople vode

Najveća zdravstvena zabluda u vezi sa solarnim tušem jeste uverenje da sunčeva svetlost automatski dezinfikuje vodu.

1. **Mikrobiološki uslovi:** Legionela se može razmnožavati u vodi i biofilmu. Prema CDC-u, povoljan opseg je približno **25–45 °C**, a rast je moguć i na oko 20 °C. Mala vreća nije automatski kontaminirana, ali dugo čuvanje ustajale vode povećava rizik.
2. **Put izlaganja:** Inficirane kapljice vode mogu se udahnuti iz raspršivača, a moguća je i aspiracija vode. Infekcija ne zahteva da **sve kapljice budu manje od 5 µm**. Izbegavati aerosolizaciju vode koja je dugo stajala, naročito kod osetljivih osoba.
3. **Pravila mikrobiološke prevencije:**
   - Uvek punite tuš čistom vodom iz bezbednog vodovoda ili bunara pogodnog za kupanje.
   - Ne ostavljati iskorišćenu vodu da stoji u toploj vreći preko noći ili više dana. Vreme i temperatura povećavaju mogućnost stvaranja biofilma, ali se **prisustvo legionele ne može ustanoviti mirisom ili izgledom**.
   - Posle upotrebe isprazniti vreću, crevo i nastavak i ostaviti ih otvorene da se osuše prema uputstvu proizvođača; ne duvati ustima u priključke za vodu.
   - Vreću, crevo i nastavak čistiti ili dezinfikovati samo sredstvom i postupkom koje proizvođač odobrava za te materijale, uz propisano kontaktno vreme. Ne koristiti univerzalni recept sa izbeljivačem niti mešati sredstva za čišćenje; ako se biofilm ne može pouzdano ukloniti, zameniti opremu.

## Protokol: Pravilna priprema i bezbedna upotreba solarnog tuša

1. **Pregled pre punjenja:** Proverite integritet šavova, ručke za vešanje, zaptivke čepa i spoj creva. Odbacite vreće čija je plastika postala krhka, lepljiva ili ispucala pod dejstvom UV zračenja.
2. **Punjenje:** Koristiti čistu vodu iz pouzdanog izvora, poštovati maksimalnu zapreminu i uputstvo proizvođača; **80–90% nije univerzalna zapreminska specifikacija**.
3. **Zagrevanje:** Vreću postaviti na stabilnu, čistu površinu osunčanu tokom dana. Izolaciona podloga može smanjiti odvođenje toplote ka hladnoj podlozi, ali **nije uvek neophodna**.
4. **Osunčanost:** Postaviti vreću tako da prima direktno sunce bez rizika da sklizne. Optimum nagiba zavisi od lokacije i vremena; **20–30° i dobitak od 15–20% nisu univerzalni**.
5. **Merenje temperature pre kačenja:** Promešajte vodu unutar vreće blagim pritiskom kako bi se razbila termička stratifikacija (topla voda se prirodno penje na vrh, hladna ostaje na dnu). Izmerite temperaturu ubodnim termometrom. Ako prelazi 43 °C, obavezno dodajte hladnu vodu ili je ostavite u senci.
6. **Provera oslonca:** Koristiti namensko postolje ili zdravo, stručno provereno pričvršćenje čija je dozvoljena nosivost dovoljna za punu vreću. **Ne proveravati granu kačenjem sopstvenom telesnom težinom** i ne postavljati teško opterećenje iznad glave korisnika.
7. **Bezbedno podizanje:** Ne podizati punu tešku vreću iznad glave bez predviđenog nosača i odgovarajuće opreme. Nikad ne vući za crevo; ako podizanje nije bezbedno, koristiti manji rezervoar ili drugačiji sistem tuširanja.
8. **Pozicioniranje mesta za tuširanje:** Obezbedite drvenu rešetku ili čistu podlogu za stajanje kako ne biste stajali u blatnjavoj bari.
9. **Otpadna voda:** U prirodi se pridržavati pravila lokacije. U mnogim američkim parkovima pranje sa sapunom obavlja se najmanje **200 stopa (oko 61 m)** od izvora vode i kampa; „biorazgradiv” sapun nije bezbedan za direktno ispuštanje u potok ili jezero.
10. **Posle tuširanja:** Isprazniti vreću, crevo i nastavak, isprati prema uputstvu proizvođača i ostaviti otvoreno da se osuši. **Ne duvati ustima u crevo za vodu**; ako postoji sluzav film, obaviti preporučeno čišćenje ili zameniti vreću.

## Dijagnostika problema i uklanjanje kvarova

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **Voda ostaje mlaka** | Mogući su oblačnost, vetar, mala izložena površina i gubici u podlozi | Proveriti uslove i mesto zagrevanja; izolaciona podloga može pomoći, ali nije dokaz jedinog uzroka |
| **Slab mlaz** | Nedovoljna visinska razlika, prelomljeno crevo ili začepljen nastavak | Isključiti protok i proveriti crevo, ventil i nastavak; ne podizati vreću na nebezbedan oslonac samo radi jačeg mlaza |
| **Voda naglo menja temperaturu** | Moguće slojevito zagrevanje i mešanje tokom pražnjenja | Pre upotrebe ujednačiti temperaturu prema uputstvu i izmeriti izlaznu vodu; prekinuti ako je prevruća |
| **Neprijatan miris ili sluz** | Mogući biofilm ili nečistoća; miris nije test na legionelu | Ne koristiti. Očistiti/dezinfikovati samo postupkom i sredstvom koje proizvođač odobrava; ako nije moguće pouzdano očistiti, zameniti |
| **Ručka ili ušica za kačenje puca pod teretom** | Plastika je degradirala usled UV zračenja i zamora materijala pod teretom vode. | Ne popravljajte napuklu plastiku; zamenite vreću; skladištite opremu u mraku kada se ne koristi. |

## Istorijski kontekst: Od mobilnog kolektora iz 1977. do savremene tuš-vreće

Patent **DE2724513A1**, prijavljen u Nemačkoj 1977, dokumentuje jedan rani prenosivi sistem sa solarnim grejanjem vode. To **nije dokaz da je reč o prvom solarnom tušu na svetu** niti da su svi savremeni kamp-tuševi nastali iz tog patenta.

Nemački patent opisuje mobilnu jedinicu za tuširanje u kojoj solarni zraci zagrevaju vodu unutar cevastih kolektora ispod staklenog poklopca, pri čemu je ključna inovacija bila **ugradnja mešnog ventila**. Inženjeri su još tada shvatili osnovni termodinamički konflikt solarnog tuša: kolektor mora da prikupi maksimalnu temperaturu, dok korisnik mora dobiti prijatnu i bezbednu temperaturu za kožu.

Tokom 1980-ih godina, razvoj fleksibilnih polimera otpornih na UV zračenje (prvenstveno u Kini i SAD) omogućio je stvaranje sklopivih crnih tuš-vreća. Kineski patent za korisni model iz **1987. godine** definisao je modernu konfiguraciju sklopive solarne vreće sa integrisanom ručkom i gravitacionim crevom. Istraživanja *Florida Solar Energy Center-a* (FSEC) 2005. godine potvrdila su da ovi jednostavni sistemi predstavljaju izuzetno efikasne male solarne termičke uređaje, pod uslovom da se pravilno kontrolišu temperatura i higijena vode.

## Izvori

- [Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating](https://patents.google.com/patent/DE2724513A1/en)
- [FSEC/UCF — Showering in the Sun](https://stars.library.ucf.edu/fsec/517/)
- [U.S. Department of Energy — Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
- [CDC — Public Health Strategies for Legionella Control](https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html)
- [CDC — How Legionella Spreads](https://www.cdc.gov/legionella/causes/index.html)
- [U.S. National Park Service — How to Maintain Personal Hygiene While Camping](https://www.nps.gov/articles/hygienewhilecamping.htm)
- [Kendrick et al. — Preventing Childhood Scalds Within the Home](https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/)
