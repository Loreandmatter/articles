---
title: "Solarni bojler — termosifon: fizika cirkulacije, proračun i bezbednost"
slug: "solarni-bojler"
conceptId: "solarni-bojler"
description: "Kako termosifonski solarni bojler zagreva vodu bez pumpe pomoću razlike u gustini. Naučni proračun uzgonskog pritiska, zaštita od smrzavanja, pregrevanja i Legionelle."
excerpt: "Termosifonski solarni bojler koristi prirodnu cirkulaciju vođenu toplotnim uzgonom. Saznajte kako geometrija visinske razlike, termostatski mešni ventili i solarna stagnacija diktiraju bezbedan rad."
legacyCategory: "nauka-otkrica"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2003
yearDisplay: "2003 — dokumentovani NREL/PNNL kontekst za solarno grejanje vode i termosifonske sisteme; nije godina nastanka solarne tople vode"
region: "North America"
country: "United States"
originDisplay: "United States — dokumentovani NREL/PNNL kontekst solarnog grejanja vode; termosifonski sistemi imaju stariju i širu međunarodnu istoriju"
originBasis: "documented-context"
originCountries: ["United States"]
tags: ["nauka", "znanje", "savremene metode", "solarna termika", "termosifon", "energija", "bezbednost"]
coverImage: "/images/sr/lab/gradnja-energija/solarni-bojler/cover.webp"
coverImageAlt: "Solarni bojler — termosifon"
gallery: []
related: ["termo-sifon"]
sources:
  - title: "DOE — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "DOE — Estimating Cost and Energy Efficiency of a Solar Water Heater"
    url: "https://www.energy.gov/cmei/systems/homeowners-guide-solar"
  - title: "FSEC (University of Central Florida) — Solar Water Heating System Types"
    url: "https://publications.energyresearch.ucf.edu/wp-content/uploads/2018/06/FSEC-EN-5-83.pdf"
  - title: "DOE — Solar Water Heating System Maintenance and Repair"
    url: "https://www.energy.gov/cmei/femp/equipment-operations-and-maintenance-summaries"
  - title: "PNNL Building America Solution Center — Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
language: "sr"
dateCreated: "2026-06-23T23:22:55.349Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "eDj6TjqWfv8"
  title: "Working of an Evacuated Tube Solar Water Heater"
  description: "Povezani video na engleskom jeziku o vakuumskim solarnim kolektorima i termosifonskoj cirkulaciji; originalni snimak, konstrukcija i rezultati nisu nezavisno provereni. Vruća voda, širenje, pritisak, smrzavanje i opterećenje krova zahtevaju procenu sistema."
  url: "https://www.youtube.com/watch?v=eDj6TjqWfv8"
featured: false
readTime: 11
howToHeading: "Praktični sled ugradnje termosifonskog bojlera"
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja za solarne termičke sisteme:**
1. **Rizik od teških opekotina (Vrela voda do 90 °C):** Solarni kolektori tokom sunčanih letnjih dana zagrevaju vodu znatno iznad bezbednog praga. Voda na 60 °C izaziva opekotine trećeg stepena za 5 sekundi, a na 68 °C za manje od jedne sekunde. Ugradnja sertifikovanog **termostatskog mešnog ventila (ASSE 1017)** na izlazu iz rezervoara je zakonski i tehnički obavezna: on automatski meša vrelu solarnu vodu sa hladnom vodom iz mreže, ograničavajući temperaturu na slavinama na bezbednih 48–50 °C.
2. **Pritisak, pregrevanje i stagnacija:** Kada se topla voda ne troši (npr. tokom godišnjih odmora), kolektor ulazi u stanje stagnacije gde voda ključa i stvara paru visokog pritiska. Sistem mora imati ispravan kombinovani ventil za rasterećenje temperature i pritiska (T&P ventil, fabrički kalibrisan na 99 °C i 6–10 bara), sa bakarnom odvodnom cevi usmerenom ka podu. Nikada ne blokirajte i ne zatvarajte sigurnosni ventil.
3. **Konstruktivno opterećenje krova:** Termosifonski bojler zapremine 300 litara zajedno sa kolektorom i čeličnom konstrukcijom teži između **400 kg i 450 kg**. Pre montaže, statičar ili građevinski inženjer mora proveriti nosivost krovnih rogova i otpornost na udare vetra.
</aside>

Termosifonski solarni bojler je jedan od najelegantnijih primera primenjene termodinamike u domaćinstvu: on obezbeđuje stotine litara tople sanitarne vode koristeći isključivo sunčevu toplotu i gravitaciju, bez ijednog pokretnog mehaničkog dela, cirkulacione pumpe ili elektronskog senzora.

Ipak, jednostavnost principa rada često stvara opasnu zabludu da je solarni bojler jednostavan „uradi sam“ vikend projekat. U stvarnosti, cirkulacioni pritisak koji pokreće fluid u termosifonu je izuzetno mali — često manji od 200 Paskala. Najmanja greška u nagibu cevi, prečniku fitinga ili visinskoj razlici može potpuno zaustaviti cirkulaciju, dovesti do pregrevanja kolektora, ili zimi izazvati pucanje bakarnih cevi usled mraza.

Za osnovni princip cirkulacije usled razlike u gustini i njegova ograničenja izvan solarnih bojlera pogledajte [vodič o termosifonu](/sr/lore/gradnja-energija/termo-sifon/).

## Fizika termosifonske cirkulacije

Termosifonski efekat počiva na toplotnom širenju fluida i promeni njegove specifične gustine, što se u mehanici fluida opisuje **Bussenikovom aproksimacijom (Boussinesq approximation)**.

Kada sunčevi zraci zagreju apsorbersku ploču kolektora, toplota se kondukcijom prenosi na vodu u bakarnim cevima. Voda se širi i njena gustina opada:

$$\Delta \rho = \rho_{\text{hladno}} - \rho_{\text{toplo}} = \rho_0 \beta \Delta T$$

gde je $\beta$ koeficijent zapreminskog toplotnog širenja vode ($\beta \approx 3{,}5 \times 10^{-4} \text{ K}^{-1}$ na 50 °C), a $\Delta T$ temperaturna razlika između ulaza i izlaza kolektora.

Toplija, lakša voda u kolektoru teži da se podigne naviše kroz uzlazni vod (*riser*), dok hladnija, gušća voda iz donjeg dela rezervoara gravitacijom propada naniže kroz povratni vod (*downcomer*).

Ukupni pogonski uzgonski pritisak sistema ($\Delta P_{\text{uzgon}}$) zavisi od visinske razlike između termičkog centra kolektora i termičkog centra rezervoara ($\Delta H$):

$$\Delta P_{\text{uzgon}} = g \cdot \Delta \rho \cdot \Delta H = g \cdot \rho_0 \beta \Delta T \cdot \Delta H$$

Pri temperaturnoj razlici $\Delta T = 20 \text{ °C}$ i visinskoj razlici $\Delta H = 1{,}0 \text{ m}$, pogonski pritisak iznosi svega:

$$\Delta P_{\text{uzgon}} \approx 9{,}81 \times 7 \times 1{,}0 \approx 70 \text{ Pa} \quad (0{,}7 \text{ mbar})$$

Ovaj proračun otkriva ključno inženjersko pravilo: **hidraulički otpor cevi mora biti manji od ovog minijaturnog uzgonskog pritiska**. Zato se u termosifonskim sistemima koriste:
- Cevi većeg unutrašnjeg prečnika (najmanje $\ge 18\text{--}22\text{ mm}$ ili 3/4" do 1" za glavne vodove).
- Lučni prelazi pod 45° umesto oštrih kolena pod 90°.
- Minimalni uzlazni nagib od najmanje **1:10 (10 cm uspona na 1 metar dužine)** na svim horizontalnim deonicama kako bi se sprečili vazdušni čepovi koji bi trenutno blokirali protok.

### Problem noćnog obrnutog termosifona
Kada sunce zađe, kolektor na krovu počinje da zrači toplotu ka ledenom noćnom nebu. Voda u njemu se hladi i postaje gušća.
Ako bi rezervoar bio postavljen u nivou sa kolektorom ili ispod njega, hladna voda iz kolektora bi padala dole, a topla voda iz bojlera bi se penjala u kolektor i hladila. Rezervoar bi do jutra izgubio svu sakupljenu toplotu.

Da bi se sprečio ovaj obrnuti termosifonski tok:
- **Dno rezervoara mora biti najmanje 300 mm iznad najviše tačke kolektora**.
- U sistemima gde to nije moguće iz estetskih razloga, koristi se nepovratni ventil sa izuzetno lakom klapnom (minimalnog otpora otvaranja) ili sifonski termički luk.

## Direktni naspram indirektnih sistema

U zavisnosti od klimatskih uslova i rizika od mraza, termosifonski solarni bojleri se dele u dve osnovne kategorije:

| Karakteristika | Direktni sistem (Otvorena petlja) | Indirektni sistem (Zatvorena petlja) |
|---|---|---|
| **Radni fluid u kolektoru** | Sanitarna voda za piće iz vodovoda | Smeša propilen-glikola i vode (antifriz) |
| **Izmenjivač toplote** | Nema (voda direktno cirkuliše kroz cevi kolektora) | Dvostruki plašt oko rezervoara ili unutrašnja bakarna spirala |
| **Otpornost na smrzavanje** | Nema; voda mrzne na 0 °C i lomi bakarne cevi | Potpuna (do -25 °C ili -30 °C zavisno od udela glikola) |
| **Efikasnost prenosa toplote** | Veća (nema gubitaka na izmenjivaču) | Nešto niža (5–10% gubitka usled temperaturnog pada na zidu izmenjivača) |
| **Kamenac i korozija** | Visok rizik u područjima sa tvrdom vodom | Nizak u kolektoru; radni fluid je demineralizovan |
| **Klimatsko područje** | Isključivo primorje i mediteranska klima bez mraza | Kontinentalna klima, planinska područja i unutrašnjost |

U kontinentalnoj klimi, **direktni sistemi su strogo zabranjeni** osim ako se u novembru potpuno ne isprazne i isključe iz rada. Samo jedna noć sa temperaturom od -3 °C dovoljna je da led proširi zapreminu za 9% i pocepa cevi kolektora. Za celogodišnju upotrebu obavezan je indirektni sistem punjen netoksičnim **propilen-glikolom** farmaceutskog kvaliteta (nikada otrovnim etilen-glikolom).

## Termička stratifikacija i biološka bezbednost (Legionella)

U stojećem rezervoaru za vodu topla voda se prirodno sakuplja na vrhu, dok hladna ostaje na dnu, formirajući zonu naglog prelaza temperature — **termoklinu**.

Da bi termosifon radio optimalno, ova stratifikacija se mora očuvati:
1. Hladna voda iz vodovodne mreže uvodi se na samo dno rezervoara preko usporivača mlaza (difuzora), kako pritisak ne bi promešao toplu vodu na vrhu.
2. Cirkulacioni vod ka kolektoru uzima se sa najniže, najhladnije tačke, čime se obezbeđuje maksimalna temperaturna razlika $\Delta T$ i najveći uzgon.
3. Vrela voda za potrošnju u kući uzima se sa najviše tačke na vrhu rezervoara.

### Kontrola bakterije Legionella pneumophila
Bakterija *Legionella* se prirodno razmnožava u toploj vodi na temperaturama između **20 °C i 45 °C**, izazivajući tešku upalu pluća (Legionarsku bolest) udisanjem aerosola tokom tuširanja.

Da bi se sprečila kolonizacija:
- Voda u solarnom bojleru se tokom sunčanih dana prirodno pasterizuje na temperaturama preko 60 °C (gde *Legionella* umire za nekoliko minuta).
- U periodima oblačnog vremena tokom zime, pomoćni električni ili gasni grejač u gornjoj trećini rezervoara mora periodično (barem jednom nedeljno) podići temperaturu skladištenja na **60 °C**.

## Praktični sled ugradnje termosifonskog bojlera

Pravilna ugradnja zahteva poštovanje strogog tehničkog redosleda:

1. **Statička provera i montaža nosača:** Konstrukcija mora biti ankerisana direktno u krovne rogove pomoću nerđajućih vijaka sa EPDM zaptivkama protiv prokišnjavanja. Nosač mora obezbediti nagib kolektora prema jugu (ugao jednak geografskoj širini lokacije uvećanoj za 10–15° radi boljeg zimskog učinka).
2. **Pozicioniranje rezervoara:** Rezervoar se fiksira na gornji deo nosača tako da njegovo dno bude barem 30 cm iznad izlaza iz kolektora.
3. **Povezivanje cirkulacionih cevi:** Bakarne cevi se vode sa konstantnim uzlaznim padom ka rezervoaru. Izbegavajte vazdušne džepove. Cevi se izoluju visokotemperaturnom sintetičkom kaučuk izolacijom (EPDM, npr. Armaflex Solar) debljine najmanje 19 mm, otpornom na UV zračenje i ptice.
4. **Instalacija sigurnosne grupe:**
   - Na hladni ulaz montira se nepovratni ventil sa sigurnosnim ventilom od 6 bara.
   - Na vrh rezervoara postavlja se T&P ventil (kombinovani temperaturno-pritisni ventil od 99 °C / 10 bara).
   - Na izlazu tople vode ka kupatilu ugrađuje se termostatski mešni ventil podešen na 48 °C.
5. **Punjenje i odzračivanje primarnog kruga (za indirektne sisteme):** Sistem se puni smešom propilen-glikola i demineralizovane vode pomoću ručne pumpe pod pritiskom od 1,5 do 2 bara. Sav zaostali vazduh se eliminiše kroz solarni odzračni ventil na najvišoj tački, koji se nakon punjenja zatvara kapicom.
6. **Ispitivanje na pritisak:** Sistem se ostavlja pod pritiskom 24 sata radi provere zaptivenosti svih lemljenih i kompresionih spojeva pre pokrivanja izolacijom.

## Dijagnostika kvarova termosifonskih bojlera

| Simptom | Uzrok problema | Korektivna radnja |
|---|---|---|
| **Kolektor je vreo, a rezervoar ostaje hladan** | Vazdušni čep u uzlaznom vodu ili nedovoljan uzlazni nagib cevi | Proveriti pad cevi (min. 10%); odzračiti sistem na gornjem ventilu |
| **Bojler je topao uveče, a ujutru potpuno hladan** | Noćni obrnuti termosifon; rezervoar je postavljen prenisko u odnosu na kolektor | Podići rezervoar za 30–40 cm iznad kolektora ili ugraditi termički nepovratni sifon |
| **Voda na slavini je opasno vrela i izbacuje paru** | Nedostaje termostatski mešni ventil ili je u kvaru | Hitno ugraditi ili zameniti ASSE 1017 mešni ventil; ne koristiti tuš dok se ne sredi |
| **T&P sigurnosni ventil često ispušta vodu i paru** | Solarna stagnacija usled male potrošnje; ekspanziona posuda je izgubila pritisak | Zameniti/dopumpati ekspanzionu posudu; prekriti polovinu kolektora tokom odsustva |
| **Pukla cev kolektora tokom zime** | Korišćen direktan sistem na mrazu ili je u indirektnom opala koncentracija glikola | Refraktometrom izmeriti tačku smrzavanja glikola (min. -25 °C); zameniti oštećeni registar |

## Inženjerska računica i održivost

Termosifonski solarni bojler u osunčanim krajevima može pokriti **65% do 80% godišnjih potreba četvoročlane porodice za toplom vodom**, smanjujući potrošnju električne energije za 2.000 do 3.000 kWh godišnje.

Njegova najveća vrednost u poređenju sa pumpanim sistemima leži u pouzdanosti: nema elektronike koja može pregoreti pri udaru groma, nema pumpe koja se može zaglaviti pri nestanku struje, i nema potrošnje električne energije za sopstveni rad. Kada su termodinamika uzgona, cevna hidraulika i sigurnosni ventili precizno dimenzionisani, termosifon pruža decenije besprekornog i tihog rada pod suncem.
