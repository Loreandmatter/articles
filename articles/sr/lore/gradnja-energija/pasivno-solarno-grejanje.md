---
title: "Pasivno solarno grejanje — dokazi, fizika projektovanja i ograničenja"
slug: "pasivno-solarno-grejanje"
conceptId: "pasivno-solarno-grejanje"
description: "Vodič kroz pasivno solarno grejanje: starogrčka arhitektura Olinta, fizika toplotne mase i faznog kašnjenja, Trombeov zid, proračun nadstrešnica i zaštita od letnjeg pregrevanja."
excerpt: "Pasivno solarno grejanje koristi geometriju zgrade, selektivno staklo i toplotnu masu za prijem i čuvanje zimske toplote bez mehaničkih pumpi. Saznajte kako radi toplotno kašnjenje i zašto više stakla često donosi veće gubitke."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
yearDisplay: "oko 430. p. n. e. · skup starogrčkih dokaza iz 5. veka p. n. e. za kuće orijentisane prema suncu u Olintu i savremenoj književnosti; nije datum izuma"
year: -430
region: "Europe"
country: "Greece"
originCountries: ["Greece"]
originBasis: "research-context"
originDisplay: "Grčka · oko 430. p. n. e. skup dokaza za namerno solarno orijentisanu arhitekturu · najraniji odbranjivi direktni kontekst u citiranim dokazima, ne tvrdnja o jedinstvenom poreklu"
originCanonical: true
tags: ["gradnja", "energija", "pasivno solarno grejanje", "toplotni komfor", "projektovanje zgrada", "istorija", "dokazi"]
coverImage: "/images/sr/lore/gradnja-energija/pasivno-solarno-grejanje/cover.webp"
coverImageAlt: "Ilustracija pasivnog solarnog grejanja"
gallery: []
related: []
video:
  youtubeId: "RxMDJINgbHc"
  title: "Pasivno solarno grejanje — video prikaz"
  description: "Povezani video o pasivnom solarnom grejanju; originalni snimak, geometrija zgrade, energetske uštede i temperature nisu nezavisno provereni. Učinak zavisi od klime, orijentacije, zastakljenja, zasenjivanja, izolacije, zaptivenosti i toplotne mase. Previše sunčevih dobitaka može pregrejati prostor; velike izmene prozora ili zidova zahtevaju stručni projekat."
  url: "https://www.youtube.com/watch?v=RxMDJINgbHc"
sources:
  - title: "Fitzjohn & Wilson — Climate-responsive earthen architecture at Classical Olynthos"
    url: "https://www.tandfonline.com/doi/full/10.1080/00438243.2026.2680492"
  - title: "Perseus Digital Library — Prometheus Bound, lines 436–453"
    url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0010%3Acard%3D436"
  - title: "Perseus Digital Library — Xenophon, Memorabilia 3.8"
    url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D3%3Achapter%3D8"
  - title: "WBDG — Passive Solar Heating"
    url: "https://www.wbdg.org/resources/passive-solar-heating"
  - title: "U.S. DOE — Consumer Guide to Passive Solar Home Design"
    url: "https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf"
  - title: "NREL — Passive Solar Design Strategies: Guidelines for Home Builders"
    url: "https://www.nrel.gov/docs/legosti/old/17365.pdf"
  - title: "NREL — President Carter's Vision Helped Launch SERI and NREL"
    url: "https://www.nrel.gov/news/program/2024/president-carter-vision-helped-launch-seri-and-nrel.html"
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-26T00:00:00.000Z"
featured: false
readTime: 12
---

<aside class="article-warning" role="note">
**Upozorenje o građevinskoj fizici i pregrevanju:** Pasivno solarno grejanje je strategija integralnog projektovanja omotača zgrade, a ne garancija „besplatnog grejanja“. Ugradnja prevelikih staklenih površina bez odgovarajuće toplotne mase i proračunatog letnjeg senčenja stvara zimske noćne toplotne gubitke i nepodnošljivo letnje pregrevanje. Otvaranje novih fasadnih otvora i dodavanje teških zidova menja statiku objekta i zahteva profesionalni proračun građevinske fizike.
</aside>

Pasivno solarno grejanje je umetnost i nauka korišćenja same zgrade kao solarnog kolektora, akumulatora i radijatora. Za razliku od aktivnih solarnih sistema, čisto pasivna zgrada nema pumpe, ventilatore, cevi niti elektronske kontrolere za distribuciju prikupljene toplote: ona funkcioniše isključivo na osnovu nepromenljivih zakona termodinamike — zračenja, provođenja, prirodne konvekcije i toplotnog kapaciteta materijala.

Međutim, pasivni solarni dizajn često pati od pojednostavljenih zabluda. Najopasnija među njima glasi: „što više stakla na južnoj strani, to je kuća toplija“. U stvarnosti, staklo je termički najslabiji element fasade: bez proračunate toplotne mase koja će apsorbovati višak energije i bez odgovarajuće noćne izolacije, preveliki prozori pretvaraju kuću u staklenik tokom sunčanog dana i u zamrzivač tokom vedre zimske noći.

Prava pasivna solarna arhitektura balansira pet međusobno povezanih elemenata: **otvor (kolektor), apsorber, toplotnu masu, raspodelu i kontrolu (senčenje)**.

```
   LETO: Visoko Sunce (zasenčeno krovom)          ZIMA: Nisko Sunce (prodire u dubinu)
               \                                            \
                \ [Prepust / Nadstrešnica]                   \ [Zimsko zračenje]
                 \                                            \
      ════════════╗                                ════════════╗
                  ║                                            ║
                  ║ [Staklo odbija                             ║ [Staklo propušta
                  ║  strmi zrak]                               ║  okomiti zrak]
                  ║                                            ║         │
                  ║                                            ║         ▼
                  ║                                            ║   [Toplotna masa:
                  ║                                            ║    pod i zidovi]
                  ║                                            ║   (Akumulacija toplote
                  ║                                            ║    i noćno zračenje)
```

## Solarna geometrija: zašto je vertikalno staklo prirodni regulator

Ključ pasivnog solarnog grejanja leži u kretanju Zemlje oko Sunca. Na severnoj hemisferi, visina Sunca na nebu (solarni ugao visine $\alpha$) drastično se menja tokom godišnjih doba:
- U podne na **zimski solsticij** (21. decembar), Sunce je nisko na horizontu (u umerenom pojasu između $15^\circ$ i $25^\circ$).
- U podne na **letnji solsticij** (21. jun), Sunce se penje visoko na nebo (između $60^\circ$ i $75^\circ$).

Južno zastakljenje može pomoći da se iskoristi niže zimsko i više letnje Sunce na severnoj hemisferi, ali **nije savršen sezonski regulator**. Rezultat zavisi od lokacije, stakla, orijentacije i senčenja.
1. Zimi niže Sunce može dublje prodreti u prostoriju. Stvarni upadni ugao zavisi od geografske širine, sata, azimuta fasade i vrste prozora; nije uvek 70–80°.
2. Leti je sunce na južnoj strani često lakše zasenčiti prepustom, ali **nije tačno** da se većina letnjeg zračenja automatski odbija od vertikalnog stakla.
3. U pojednostavljenom slučaju kada je Sunce ispred fasade, $P=(H+G)/\tan\alpha$, gde su $H$ visina prozora, a $G$ razmak do prepusta. Stvarni proračun zahteva **profilni ugao**, azimut i vremensku analizu: nije garantovana 100% letnja senka.

## Istorijski koreni: Olint i Sokratova kuća (oko 430. p. n. e.)

Svest o sezonskoj solarnoj geometriji nije tekovina moderne nauke. Arheološki i književni nalazi iz klasične Grčke 5. veka p. n. e. svedoče o planskoj primeni solarnih principa na nivou čitavih gradova.

U gradu **Olintu na Halkidikiju (severna Grčka)**, obnovljenom i planski proširenom oko **432. p. n. e.**, primenjen je ortogonalni hipodamski urbanistički plan:
- Planski raster i slični tipovi kuća poznati su u Olintu, ali **nisu sve zgrade bile identične**, niti im je potvrđen isti toplotni učinak.
- Tipična kuća iz Olinta (tzv. *pastas* kuća) imala je unutrašnje dvorište (*aulē*) na južnoj strani, koje je hvatalo zimsko sunce.
- Severno od dvorišta nalazio se natkriveni trem sa stubovima (*pastas*), iza koga su se nalazile glavne stambene odaje (*oikos*). Trem je leti bacao duboku senku na ulaze, sprečavajući pregrevanje zemljanih i kamenih zidova, dok su zimi kosi zraci sunca prolazili ispod trema i grejali unutrašnjost.
- Severni zidovi kuća bili su debeli, građeni od ćerpiča i kamena, bez prozora, služeći kao štit protiv ledenih severnih vetrova (*Boreas*).

Ksenofont u *Uspomenama na Sokrata* (3.8) opisuje zimsko osunčanje južnih tremova i letnju senku. To je **književno svedočanstvo**, a ne energetsko merenje Olinta.
Opis pokazuje poznavanje sezonske promene osunčanja, ali ne uspostavlja savremenu tehničku normu niti dokazuje jednak učinak svih kuća.

Tragedija *Okovani Prometej* govori o napretku graditeljskog znanja, ali ne dokazuje tehničke pojedinosti o orijentaciji ili potrošnji energije grčkih kuća.

## Četiri osnovna sistema pasivnog grejanja

Savremeni inženjerski priručnici (NREL i WBDG) razvrstavaju pasivne sisteme prema načinu prijema i akumulacije toplote:

```
[1. Direktni dobitak]      [2. Indirektni dobitak: Trombe]   [3. Odvojeni dobitak]
   Prozor ──► Pod/Zid         Staklo ──► Zid ──► Soba           Staklenik ──► Zid ──► Soba
  (Brzo grejanje,            (Odloženo noćno zračenje,         (Tampon zona,
   odsjaj i gubici)           prigušene oscilacije)             višenamenski prostor)
```

### 1. Umereni solarni dobitak (*sun-tempering*)
Najekonomičniji pristup: blago povećanje južnih prozorskih površina (do 7–10% ukupne korisne površine poda) uz smanjenje otvora na severu, istoku i zapadu. Koristi uobičajenu unutrašnju masu zgrade (standardne malterisane zidove i košuljice) bez potrebe za teškim dodatnim konstrukcijama.

### 2. Direktni solarni dobitak (*direct gain*)
Sunčevo zračenje ulazi direktno kroz južno staklo u stambeni prostor i pada na izloženu toplotnu masu — betonski pod sa keramičkim pločicama ili masivne pregradne zidove od pune opeke ili kamena.
- **Prednost:** Trenutno dnevno zagrevanje vazduha i visoka efikasnost.
- **Mane:** Odsjaj (*glare*), bledenje nameštaja pod UV zracima i rizik od dnevnog pregrevanja ukoliko je površina stakla prevelika u odnosu na masu.

### 3. Indirektni dobitak: Trombeov zid
Trombeov zid je masivna površina iza zastakljenja. Feliks Trombe i Žak Mišel razvijali su savremene varijante u 20. veku, uz starije prethodnike poput Morsovog patenta iz 1881. Debljina zida i vazdušni razmak zavise od projekta.
- Tamni apsorber može povećati dobitak, ali **preko 90% apsorpcije** nije garantovano za svaku boju, staklo i ugao upada.
- **Toplotno kašnjenje:** Provod toplote je difuzioni proces, a ne kretanje konstantnom brzinom od 2–3 cm/h. Fazno kašnjenje zavisi od difuzivnosti, materijala, debljine i ciklusa; 30 cm zida ne garantuje 6–8 sati.
- **Otvori, ako postoje:** Ventilisani Trombeovi zidovi mogu danju koristiti prirodnu cirkulaciju; noću se otvori zatvaraju ili štite od obrnutog strujanja. Postoje i **neventilisane** varijante.

### 4. Odvojeni dobitak (Solarijum / sunčani prostor)
Zastakljeni staklenik ili zimska bašta prigrađena uz južnu fasadu. Toplota se prikuplja u međuprostoru i preko zajedničkog masivnog zida ili kontrolisanih vrata prenosi u kuću. Prednost je što solarijum deluje kao toplotna tampon-zona koja ublažava zimske gubitke i može se izolovati tokom hladnih noći.

## Fizika toplotne mase: dubina prodiranja i kapacitet

Toplotna masa nije samo „bilo kakav težak materijal“. Da bi bila efikasna, ona mora zadovoljiti zakone difuzivnosti toplote:

- **Zapreminski toplotni kapacitet:** $C_v=\rho c_p$ izražava se u J/(m³K); vrednosti za vodu, beton, opeku i zemlju zavise od sastava, gustine i vlažnosti.
- **Dubina dnevnog odziva:** Za sinusoidalni ciklus karakteristična dubina difuzije je $\delta=\sqrt{2a/\omega}$. **10–15 cm može biti korisna orijentacija**, ali ne univerzalna granica ispod koje se toplota ne skladišti.
- **Obloge:** Debeo tepih i izolaciona podloga smanjuju toplotnu razmenu sa podom, ali je ne svode na nulu. Izložena površina, izolacija i komfor projektuju se zajedno.

## Zastakljenje: solarni dobitak naspram noćnih gubitaka

Toplotni bilans prozora definisan je jednačinom:
$$\dot Q_{\text{prozor}}\approx A[\mathrm{SHGC}\,I_{\text{staklo}}-U(T_i-T_e)]\quad[\mathrm{W}]$$

- **SHGC:** Udeo upadne solarne energije primljen kroz staklo. Vrednost birati prema klimi, zasenčenju, orijentaciji i odnosu zimskih dobitaka i letnjeg hlađenja; visok SHGC nije obavezan svuda.
- **U-vrednost:** Koeficijent prenosa toplote prozora u W/(m²K). Razlikovati $U_g$ samog stakla i $U_w$ celog prozora; koristiti deklarisane vrednosti proizvoda.
- **Granice proračuna:** Jednačina daje pojednostavljen **trenutni toplotni tok**, a ne godišnji energetski bilans. Potrebno je uključiti promenljivo Sunce, senčenje, ramove, infiltraciju i unutrašnje dobitke.

## Dijagnostika i najčešće inženjerske greške

| Simptom u objektu | Fizički uzrok | Inženjersko rešenje |
| --- | --- | --- |
| **Prostorija je nepodnošljivo vruća zimi u podne, a ledena u ponoć** | Prevelika staklena površina bez dovoljne izložene toplotne mase | Smanjiti staklo ili uneti punu opeku/keramičke pločice na pod |
| **Zimi se gubi više toplote nego što se dobija** | Staklo ima visok $U$-faktor (loša izolacija) i promaju na spojevima | Zameniti prozore niskopropusnim Low-E staklom i zaptiti spojeve |
| **Letnje pregrevanje** | Mogući uzroci: loše spoljašnje senčenje, zapadni prozori, ventilacija i unutrašnji dobici | Analizirati profilni ugao Sunca, dimenzionisati spoljašnja senila i proveriti provetravanje |
| **Sunce sija na pod, ali pod ostaje hladan** | Pod je prekriven tepihom, parketom ili nema izolaciju ka tlu | Ukloniti tepihe sa osunčanog poda; termoizolovati temeljnu ploču |

## Moderna istorija: od energetske krize do SERI i NREL (1977–1991)

Iako su principi pasivne gradnje stari milenijumima, njihova rigorozna matematička i termodinamička formulacija razvijena je tokom globalne energetske krize 1970-ih godina:
- Američki institut za istraživanje solarne energije (**SERI — Solar Energy Research Institute**) osnovan je **1977. godine** pod administracijom predsednika Džimija Kartera.
- SERI, osnovan 1977. godine, dao je značajan doprinos solarnoj tehnici, ali nije izumeo sve prve metode energetskog bilansa zgrada.
- Godine **1991.** SERI je podignut na nivo nacionalne laboratorije i preimenovan u **NREL (National Renewable Energy Laboratory)**.

Standard *Passivhaus* ima sopstveni razvoj i kriterijume. Pasivni solarni dobici mogu pomoći, ali **nisu njegova jedina osnova ni garancija energetskog učinka**.

## Zaključak

Pasivno solarno grejanje nije magična tehnologija niti izgovor za zidove od stakla. To je disciplina harmonije između geometrije zgrade, fizike materijala i kretanja Sunca:
- prihvatanje zimskog Sunca na odgovarajućim površinama, pri čemu dubina akumulacije zavisi od materijala i trajanja ciklusa;
- noću se skladištena toplota oslobađa zračenjem i konvekcijom uz zatvorene termo-prekide;
- ograničavanje letnjih dobitaka senilima proračunatim za lokaciju, uz mere za istočne i zapadne otvore;

Zajedno sa izolacijom i zaptivenošću, ove mere mogu smanjiti potrošnju, ali bez proračuna konkretne zgrade nema garancije automatske regulacije ili uštede.

## Izvori

- [Fitzjohn & Wilson — Climate-responsive earthen architecture at Classical Olynthos](https://www.tandfonline.com/doi/full/10.1080/00438243.2026.2680492)
- [Perseus Digital Library — Prometheus Bound, lines 436–453](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0010%3Acard%3D436)
- [Perseus Digital Library — Xenophon, Memorabilia 3.8](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D3%3Achapter%3D8)
- [WBDG — Passive Solar Heating](https://www.wbdg.org/resources/passive-solar-heating)
- [U.S. DOE — Consumer Guide to Passive Solar Home Design](https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf)
- [NREL — Passive Solar Design Strategies: Guidelines for Home Builders](https://www.nrel.gov/docs/legosti/old/17365.pdf)
- [NREL — President Carter's Vision Helped Launch SERI and NREL](https://www.nrel.gov/news/program/2024/president-carter-vision-helped-launch-seri-and-nrel.html)
