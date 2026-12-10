---
title: "Solarni grejač vazduha: termodinamika protoka, apsorberska geometrija i bezbednost"
slug: "solarni-grejac-vazduha"
conceptId: "solarni-grejac-vazduha"
description: "Kako solarni grejač vazduha pretvara sunčevo zračenje u korisnu toplotnu snagu. Proračun masenog protoka, aerodinamika kolektora, diferencijalna regulacija i zaštita od toksičnih isparenja."
excerpt: "Visoka izlazna temperatura solarnog kolektora često krije slab toplotni učinak. Otkrijte jednačinu prenosa toplote, razliku između prednjeg i zadnjeg strujanja, i pravila za bezbednu integraciju u zgradu."
legacyCategory: "gradnja"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1881
yearDisplay: "1881 · Edward S. Morse patentira zastakljeni zidni solarni grejač vazduha u Salemu, Massachusetts"
region: "North America"
country: "United States"
originDisplay: "Salem, Massachusetts, Sjedinjene Države · patent Edwarda S. Morsea iz 1881. za zastakljeni zidni grejač vazduha · dokumentovana prekretnica solarnih grejača vazduha, a ne tvrdnja da je solarno grejanje tamo nastalo"
originCountries: ["United States"]
originBasis: "research-context"
originCanonical: true
tags: ["energija", "grejanje", "solarna toplota", "ventilacija", "bezbednost"]
coverImage: "/images/sr/lore/gradnja-energija/solarni-grejac-vazduha/cover.webp"
coverImageAlt: "Solarni grejač vazduha"
gallery: []
related: ["solarni-kolektor-rast", "pasivno-solarno-grejanje", "solarni-dimnjak", "solarni-bojler"]
howToHeading: "Korak po korak: Projektovanje, izrada i ugradnja"
sources:
  - title: "IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems"
    url: "https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf"
  - title: "U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays"
    url: "https://patents.google.com/patent/US246626A/en"
  - title: "DOE/NREL — Solar Ventilation Preheating"
    url: "https://www.nrel.gov/docs/fy99osti/26012.pdf"
  - title: "DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System"
    url: "https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf"
  - title: "IEA SHC Task 73 — Testing transpired air collectors"
    url: "https://pubs.iea-shc.org/article?NewsID=607"
  - title: "Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat"
    url: "https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm"
language: "sr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "VhhJt-ZzRwI"
  title: "DIY Solar Air Heater: Step-by-Step Building Guide"
  description: "Povezani video o solarnom grejaču vazduha; originalni autor, delovi, sastavljanje, izmereni učinak i bezbednost nisu nezavisno provereni. Temperatura vazduha na izlazu nije dokaz stvarno isporučene toplote. Vruće površine, pregrevanje bez protoka, požar, vlaga i kvalitet vazduha zahtevaju stručan projekat pre povezivanja sa prostorijama."
  url: "https://www.youtube.com/watch?v=VhhJt-ZzRwI"
featured: false
readTime: 12
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja za kvalitet unutrašnjeg vazduha i požar:**
1. **Toksična isparenja i degradacija materijala u stagnaciji:** Kada ventilator stane ili nestane struje tokom sunčanog dana, temperatura unutar zatvorenog kolektora brzo dostiže između 130 °C i 160 °C (režim stagnacije). Na tim temperaturama standardne akrilne ili uljane boje u spreju, ekspandirani polistiren (stiropor/EPS), ekstrudirani polistiren (stirodur/XPS) i poliuretanske pene u kućištu trpe termičku razgradnju i ispuštaju kancerogene pare stirena, benzena i formaldehida. Ako je kolektor povezan sa prostorijom, ovi otrovi se uduvavaju direktno u prostor za disanje. Za termoizolaciju koristite isključivo mineralnu (kamenu) vunu visoke gustine bez organskih veziva, kaširanu aluminijumskom folijom, a apsorber premažite pečenom vatrostalnom bojom za peći (termoprekidna pečenja na otvorenom pre montaže).
2. **Povratno noćno hlađenje i kondenzacija:** Bez zaptivene nepovratne gravitacione ili motorizovane klapne, solarni grejač noću deluje kao radijator koji hladi kuću. Težak hladan spoljašnji vazduh pada niz kolektor i ulazi u sobu, dok se unutrašnja vlaga kondenzuje na hladnom staklu, stvarajući buđ u kanalima.
3. **Zaštita od požara i prodori kroz omotač zgrade:** Zidni i krovni prodori moraju biti opremljeni metalnim protivpožarnim pregradama i klapnama sa topljivim elementom (72 °C) kako se požar ne bi širio kroz ventilacione vodove.
</aside>

Česta je pojava da amaterski solarni grejač vazduha na termometru pokazuje impresivnih 65 °C, a da prostorija i dalje ostaje hladna. Razlog leži u zanemarivanju osnovne termodinamičke veličine: **masenog protoka vazduha**.

Zagrevanje male količine vazduha za 45 °C donosi zanemarljivo malo toplotne energije u poređenju sa zagrevanjem pet puta većeg protoka za 15 °C. Kada kolektor radi na ekstremno visokim unutrašnjim temperaturama, toplotni gubici kroz staklo prema hladnom spoljašnjem vazduhu dramatično rastu, a stepen korisnog dejstva pada na minimum.

Solarni grejač vazduha nije „topla kutija“, već **uređaj za prinudni prenos toplote i mase**. Njegov inženjerski uspeh meri se količinom kilovat-sati toplote isporučenih u prostor, a ne rekordnom temperaturom na izduvnoj rešetki.

## Termodinamika prenosa toplote: snaga protiv temperature

Korisna toplotna snaga koju solarni grejač predaje vazduhu ($\dot{Q}_u$, u vatima) određena je osnovnom jednačinom razmene toplote:

$$\dot{Q}_u = \dot{m} \cdot C_p \cdot (T_{\text{izlaz}} - T_{\text{ulaz}}) = \rho \cdot \dot{V} \cdot C_p \cdot \Delta T$$

gde je:
- $\dot{m}$ — maseni protok vazduha ($\text{kg/s}$),
- $\dot{V}$ — zapreminski protok vazduha ($\text{m}^3\text{/s}$),
- $\rho$ — gustina vazduha (oko $1{,}20\text{ kg/m}^3$ pri normalnom pritisku i temperaturi),
- $C_p$ — specifični toplotni kapacitet vazduha pri konstantnom pritisku ($1005\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T = T_{\text{izlaz}} - T_{\text{ulaz}}$ — razlika temperature između izlaza i ulaza kolektora ($\text{K}$ ili $^\circ\text{C}$).

### Poređenje radnih režima na istom kolektoru površine $2\text{ m}^2$

| Radni režim | Zapreminski protok ($\dot{V}$) | Temperatura izduva ($T_{\text{izlaz}}$) | Porast temperature ($\Delta T$) | Korisna toplotna snaga ($\dot{Q}_u$) | Efikasnost kolektora ($\eta$) |
| --- | --- | --- | --- | --- | --- |
| **Prigušen protok (lov na temperaturu)** | $20\text{ m}^3\text{/h}$ ($0{,}0056\text{ m}^3\text{/s}$) | $65\,^\circ\text{C}$ | $45\,^\circ\text{C}$ | **$303\text{ W}$** | ~**19%** |
| **Optimalan inženjerski protok** | $120\text{ m}^3\text{/h}$ ($0{,}0333\text{ m}^3\text{/s}$) | $38\,^\circ\text{C}$ | $18\,^\circ\text{C}$ | **$724\text{ W}$** | ~**45%** |

U drugom režimu, iako je vazduh na dodir „manje vreo“, prostorija prima **2,4 puta više toplote svake sekunde**. Razlog leži u Hottel-Whillier-Bliss jednačini: gubici toplote kolektora kroz prednje staklo rastu proporcionalno razlici temperature apsorbera i spoljašnjeg vazduha ($U_L \cdot [T_{\text{apsorber}} - T_{\text{spolja}}]$). Veći protok hladi apsorber, smanjuje temperaturu stakla i drži toplotu unutar vazdušne struje.

Preporučeni specifični protok za zastakljene grejače vazduha iznosi **$35\text{ do }65\text{ m}^3\text{/h}$ po kvadratnom metru površine kolektora**.

## Topologije strujanja vazduha kroz kolektor

Konstrukcija unutrašnjeg kanala presudno određuje hidraulički otpor i koeficijent prelaza toplote sa apsorbera na vazduh ($h_c$):

```
1. Prednje strujanje (Front-pass)
[ STAKLO ] === Vazduh struji ovde ===> [ APSORBER ] [ IZOLACIJA ]

2. Zadnje strujanje (Back-pass)
[ STAKLO ] --- Miran vazdušni sloj --- [ APSORBER ] === Vazduh struji ovde ===> [ IZOLACIJA ]

3. Matrično / Perforirano strujanje (Through-pass)
[ STAKLO ] --- [ PERFORIRANI APSORBER / MREŽA ] ===> Vazduh prolazi KROZ lim ===> [ IZOLACIJA ]
```

1. **Prednje strujanje (Front-pass):** Vazduh struji između stakla i apsorbera. Ovo je najjednostavnija, ali termički najlošija konstrukcija. Strujanje toplog vazduha tik uz unutrašnju površinu stakla drastično povećava toplotne gubitke ka hladnoj spoljašnjoj okolini.
2. **Zadnje strujanje (Back-pass):** Vazduh struji isključivo iza metalnog apsorbera, u kanalu između apsorbera i zadnje izolacije. Prostor između stakla i apsorbera je hermetički zatvoren mirujući vazdušni jastuk. Ovaj jastuk deluje kao dodatna termoizolacija, smanjujući toplotne gubitke kroz staklo za 25–35%.
3. **Matrično i perforirano strujanje (Through-pass / Transpired):** Vazduh se uvlači kroz hiljade sitnih perforacija na crnom aluminijumskom limu ili kroz višeslojnu finu metalnu mrežicu. Prolazak vazduha kroz otvore razbija laminarni granični sloj vazduha, stvara mikro-vrtloge i višestruko povećava površinu razmene toplote.

### Zabluda o „grejačima od limenki za pivo“

U samogradnji su izuzetno popularni kolektori napravljeni od naslaganih aluminijumskih limenki od piva ili sokova sa izbušenim dnom.
- **Prednost:** Jeftin reciklažni materijal i solidna turbulencija.
- **Ozbiljni nedostaci:** Unutrašnje neravnine limenki stvaraju ogroman aerodinamički otpor (pad pritiska $\Delta P > 150\text{--}250\text{ Pa}$). Da bi progurao potreban protok vazduha kroz takve cevi, potreban je snažan i bučan centrifugalni ventilator koji troši znatnu električnu energiju. Pored toga, spojevi stotina limenki lepljeni silikonom vremenom pucaju usled toplotnog širenja, što dovodi do masivnog curenja vazduha u kućište.
- **Inženjerska alternativa:** Ravna ili talasasta perforirana aluminijumska ploča ili istegnuti aluminijumski metal (ekspandirani lim) nude superioran prenos toplote uz pad pritiska manji od 40 Pa, omogućavajući korišćenje tihih, štedljivih 12V ventilatora.

## Dva osnovna sistema: Recirkulacija naspram svežeg ventilacionog vazduha

Solarni grejači vazduha primenjuju se u dve osnovne konfiguracije zavisno od namene:

| Parametar | Recirkulacioni kolektor (zatvorena petlja) | Ventilacioni predgrejač (otvorena petlja / Transpired) |
| --- | --- | --- |
| **Poreklo vazduha** | Usisava se već ugrejan vazduh iz sobe ($20\,^\circ\text{C}$). | Usisava se hladan spoljašnji svež vazduh (npr. $0\,^\circ\text{C}$). |
| **Karakteristika rada** | Brzo podiže temperaturu na $35\text{--}45\,^\circ\text{C}$; služi isključivo kao grejno telo. | Radi na nižoj temperaturi, ali sa znatno većom efikasnošću (~65–75%). |
| **Kvalitet vazduha** | Ne unosi svež vazduh; vrti postojeći unutrašnji vazduh. | Obezbeđuje higijensku ventilaciju zgrade uz drastično smanjenje računa za grejanje. |
| **Glavna primena** | Vikendice, radionice, dopunsko grejanje pojedinačnih soba. | Škole, skladišta, sportske hale, farme i industrijski pogoni. |

## Automatizacija: diferencijalni termostat i nepovratna klapna

Solarni kolektor bez adekvatnog upravljanja može zimi da ohladi kuću umesto da je ugreje. Dve komponente su obavezne:

1. **Diferencijalni termostat ($\Delta T$ kontroler):** Ventilator ne sme raditi na jednostavan vremenski relej ili fiksni temperaturni prekidač. Diferencijalni regulator poseduje dva senzora: jedan u kolektoru ($T_k$), a drugi u sobi ($T_s$). Ventilator se uključuje tek kada je kolektor topliji od sobe za najmanje 5–6 °C ($T_k \ge T_s + 5\,^\circ\text{C}$). Ako se navuku oblaci i temperatura u kolektoru padne na $T_k \le T_s + 2\,^\circ\text{C}$, kontroler momentalno gasi ventilator, sprečavajući uduvavanje mlakog vazduha koji deluje hladno.
2. **Nepovratna gravitaciona klapna (Backdraft damper):** Na usisnom i izduvnom kanalu montiraju se izuzetno lagane klapne od aluminijumske folije ili silikonske opne. Noću, kada se spoljašnji kolektor smrzne na temperaturi ispod nule, klapna se hermetički zatvara i onemogućava obrnuto strujanje hladnog vazduha u kuću.
3. **Letnji odzračni ventil (Bypass):** Tokom letnjih meseci solarni grejač se mora isključiti iz ventilacije objekta. Na vrhu kolektora otvara se spoljašnji otvor koji omogućava da se vruć vazduh prirodnim uzgonom izbacuje direktno u atmosferu, sprečavajući toplotni udar i pregrevanje fasade.

## Korak po korak: Projektovanje, izrada i ugradnja

1. **Proračun potrebne površine:** Kao pravilo za dopunsko grejanje, računa se $1\text{ m}^2$ površine kolektora na svakih $10\text{ do }15\text{ m}^2$ dobro izolovane stambene površine.
2. **Izbor lokacije:** Postavite kolektor na vertikalni južni zid (odstupanje do $\pm 15^\circ$). Zidna vertikalna montaža ($90^\circ$) je idealna za grejanje vazduha: maksimizuje zahvat niskog zimskog sunca (kada je grejanje najpotrebnije), a minimizuje pregrevanje tokom leta kada je sunce visoko na nebu.
3. **Konstrukcija kućišta:** Izradite čvrsto kućište od pocinkovanog čeličnog ili aluminijumskog lima, ili vlagootpornog drveta premazanog vatrostalnim sredstvom. Dubina kućišta treba da bude između 12 i 18 cm.
4. **Toplotna izolacija bez VOC materijala:** Dno i bočne stranice kućišta obložite kamenom vunom debljine 30–50 mm (gustine $\ge 50\text{ kg/m}^3$) kaširanom aluminijumskom folijom. Strogo izbegavajte stiropor ili pur-penu.
5. **Izrada apsorberske ploče:** Upotrebite aluminijumski lim debljine 0,8–1,2 mm sa zadnjim strujanjem, ili istegnuti perforirani aluminijumski metal za matrično strujanje. Očistite površinu od masnoća i premažite je mat crnom bojom otpornom na temperature do 600 °C. Ostavite apsorber na suncu najmanje 48 sati da se potpuno ispeče i izvetri pre ugradnje.
6. **Zastakljenje:** Ugradite kaljeno solarno staklo debljine 4 mm sa niskim sadržajem gvožđa (ekstra-čisto staklo sa propusnošću svetla $\ge 91\%$). Ne koristite standardni pleksiglas ili jeftini polikarbonat, koji pod toplotom žute, krive se i gube prozirnost.
7. **Montaža ventilatora i kanala:** Koristite energetski efikasne ventilatore sa ležajevima otpornim na temperaturu do 70 °C (npr. visokokvalitetni 12V DC ventilatori sa promenljivom brzinom i PWM kontrolom). Zidne prodore izvedite kroz čvrste metalne ili spiralne ventilacione cevi prečnika 125 ili 150 mm.
8. **Zaptivanje i toplotni mostovi:** Sve spojeve kućišta zaptijte visokotemperaturnim neutralnim silikonom (do 250 °C) i EPDM gumenim zaptivkama. Cevne prodore kroz zid izolujte mineralnom vunom.
9. **Ugradnja upravljanja:** Povežite diferencijalni termostat sa temperaturnim sondama (PT1000 ili NTC) i kalibrišite parametre uključenja ($\Delta T_{\text{on}} = 6\,^\circ\text{C}$, $\Delta T_{\text{off}} = 2\,^\circ\text{C}$).
10. **Puštanje u rad i merenje:** Izmerite izlaznu temperaturu i brzinu strujanja anemometrom. Izračunajte realnu toplotnu snagu i podesite brzinu ventilatora tako da postignete stabilan protok od najmanje $40\text{ m}^3\text{/h}$ po kvadratu kolektora.

## Dijagnostika kvarova i rešavanje problema

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **Jak miris hemikalija ili plastike u sobi** | Termičko raspadanje izolacije ili neispečene boje na apsorberu. | Odmah isključite ventilator. Zamenite stiropor/EPS kamenom vunom i prefarbajte apsorber namenskom bojom za peći. |
| **Noću se oseća ledena promaja iz ventilacionog otvora** | Otkazala nepovratna klapna; kolektor hladi kuću obrnutim termosifonom. | Ugradite novu gravitacionu klapnu sa laganom aluminijumskom membranom ili motorizovanu zaptivnu klapnu. |
| **Izlazni vazduh je vreo ($>70\,^\circ\text{C}$), ali soba se ne greje** | Protok vazduha je drastično premali; visoki toplotni gubici kroz staklo. | Povećajte snagu ili brzinu ventilatora; očistite usisne filtere i povećajte prečnik cevi na 125–150 mm. |
| **Ventilator duva hladan vazduh tokom prolaska oblaka** | Kontroler radi na fiksni termostat umesto na diferencijalni regulator. | Zamenite termostat diferencijalnim $\Delta T$ kontrolerom sa pragom gašenja na $\Delta T \le 2\,^\circ\text{C}$. |
| **Staklo je iznutra zamagljeno ili se na dnu skuplja voda** | Kućište nije zaptiveno prema spoljašnjosti ili vlažan vazduh iz sobe curi u kolektor. | Otvorite drenažne otvore za kondenzat na dnu rama i predihtujte spoj stakla EPDM gumom. |

## Istorijski kontekst: Patent Edvarda S. Morsa (1881)

Savremeni solarni grejači vazduha direktno vode poreklo od patenata s kraja 19. veka. Američki pronalazač i prirodnjak **Edward Sylvester Morse iz Salema u Masačusetsu** prijavio je i dobio patent [US246626A](https://patents.google.com/patent/US246626A/en) 1881. godine pod nazivom *„Warming and ventilating apartments by the sun's rays“* („Zagrevanje i provetravanje stanova sunčevim zracima“).

Morse je konstruisao plitku drvenu kutiju pričvršćenu na južnu fasadu zgrade, sa prednje strane zatvorenu staklom, dok je zadnju stranu činio crno obojeni gvozdeni lim. Uređaj je posedovao podesive klapne na dnu i vrhu koje su omogućavale dva režima rada: recirkulaciju sobnog vazduha radi grejanja ili uvođenje spoljašnjeg svežeg vazduha radi zimske ventilacije.

Međunarodna agencija za energiju (IEA Solar Heating and Cooling Programme) zvanično priznaje Morseov patent iz 1881. kao prvu dokumentovanu prekretnicu namenskog solarnog grejača vazduha. Iako su postojali raniji eksperimenti sa solarnim pećima i akumulatorima toplote (poput Hittell–Deitzlerovog sistema iz 1877), Morseov pronalazak je definisao modernu arhitekturu zidnog solarnog vazdušnog kolektora koja se primenjuje i danas.

## Izvori

- [IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems](https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf)
- [U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays](https://patents.google.com/patent/US246626A/en)
- [DOE/NREL — Solar Ventilation Preheating](https://www.nrel.gov/docs/fy99osti/26012.pdf)
- [DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System](https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf)
- [IEA SHC Task 73 — Testing transpired air collectors](https://pubs.iea-shc.org/article?NewsID=607)
- [Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat](https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm)
