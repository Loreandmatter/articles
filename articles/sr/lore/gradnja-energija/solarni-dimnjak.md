---
title: "Solarni dimnjak: fizika uzgona, aerodinamika zgrade i pasivno hlađenje"
slug: "solarni-dimnjak"
conceptId: "solarni-dimnjak"
description: "Kako solarni dimnjak koristi sunčevu toplotu za pojačavanje prirodne ventilacije uzgonom. Dinamika fluida, ravan neutralnog pritiska, zaštita od povratnog toka i bezbednost ložišta."
excerpt: "Solarni dimnjak je toplotni i vazdušni motor integrisan u omotač zgrade. Saznajte kako razlika gustine vazduha, visina stuba i pritisak vetra obezbeđuju kontinuirano provetravanje bez potrošnje električne energije."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1834
yearDisplay: "1834 · kuća Tabatabaei, Kašan"
region: "Asia"
country: "Iran"
originDisplay: "Kašan, Iran · najraniji direktno datiran primer solarnog dimnjaka u citiranim izvorima; nije tvrdnja o mestu izuma"
originCountries: ["Iran"]
originBasis: "documented-context"
originCanonical: true
language: "sr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 12
tags: ["gradnja", "energija", "prirodna ventilacija", "toplotni komfor", "bezbednost", "istorija"]
coverImage: "/images/sr/lore/gradnja-energija/solarni-dimnjak/cover.webp"
coverImageAlt: "Solarni dimnjak na krovu objekta"
gallery: []
related: ["vetrohvat", "trombov-zid"]
howToHeading: "Korak po korak: Projektovanje, dimenzionisanje i puštanje u rad"
video:
  youtubeId: "UpEZHhC5uHA"
  title: "Solarni dimnjak — video prikaz"
  description: "Povezani video o ventilaciji solarnim dimnjakom; originalni snimak, izmereni protok i hlađenje nisu nezavisno provereni. Učinak zavisi od ulaznog i izlaznog toka vazduha, vremena, geometrije i regulacije. Promene pritiska mogu izazvati povrat dimnih gasova, širenje dima, vlagu i nebezbedne prodore kroz krov ili zid; trajna ugradnja zahteva stručni projekat."
  url: "https://www.youtube.com/watch?v=UpEZHhC5uHA"
sources:
  - title: "Solar chimney—A passive strategy for natural ventilation"
    author: "Rakesh Khanal and Chengwang Lei, Energy and Buildings"
    url: "https://doi.org/10.1016/j.enbuild.2011.03.035"
  - title: "Determining the influencing factors on the performance of solar chimney in buildings"
    author: "Long Shi et al., Renewable and Sustainable Energy Reviews"
    url: "https://doi.org/10.1016/rser.2018.02.033"
  - title: "Solar Chimney — Enhanced Stack Ventilation"
    author: "Oak Ridge National Laboratory"
    url: "https://www.ornl.gov/publication/solar-chimney-enhanced-stack-ventilation"
  - title: "Lessons from Sustainable and Vernacular Passive Cooling Strategies Used in Traditional Iranian Houses"
    author: "Journal of Sustainability Research"
    url: "https://doi.org/10.20900/jsr20210014"
  - title: "Tabatabaei House, Kashan (1834)"
    author: "Texas Tech University Libraries"
    url: "https://exhibits.lib.ttu.edu/s/haq/item/14156"
  - title: "U.S. EPA — najbolje prakse za kvalitet unutrašnjeg vazduha pri renoviranju"
    url: "https://www.epa.gov/indoor-air-quality-iaq/best-practices-indoor-air-quality-when-remodeling-your-home"
  - title: "U.S. EPA — kvalitet unutrašnjeg vazduha i promenljivi spoljašnji uslovi"
    url: "https://www.epa.gov/indoor-air-quality-iaq/indoor-air-quality-and-changing-outdoor-environments"
---

<aside class="article-warning" role="note">
**Kritična bezbednosna upozorenja za izmene na zgradi i potpritisak:**
1. **Opasnost od povrata smrtonosnog ugljen-monoksida (CO):** Solarni dimnjak stvara stalni uzgonski potpritisak u objektu. Ako u kući postoje uređaji za grejanje sa prirodnom vučom (plinski bojleri, peći na drva ili pelet, otvoreni kamini), solarni dimnjak može nadjačati dimnjak ložišta i povući produkte sagorevanja nazad u boravišne prostorije. Klasični dimnjaci sa prirodnom vučom mogu popustiti već pri potpritisku od samo 3 do 5 Pa. Pre puštanja u rad solarnog dimnjaka obavezno ugradite sertifikovane elektronske detektore ugljen-monoksida i obezbedite direktan, nezavisan dovod spoljašnjeg vazduha za svako ložište.
2. **Zaštita od širenja požara i dima:** Vertikalni vazdušni kanal deluje kao idealan put za širenje požara između spratova i krova. Na svim mestima gde kanal prolazi kroz protivpožarne zone ili međuspratne konstrukcije moraju se ugraditi sertifikovane protivpožarne i dimne klapne sa termičkim osiguračem.
3. **Konstruktivni spojevi, termičko širenje i hidroizolacija:** Unutrašnjost solarnog dimnjaka tokom leta dostiže temperature od 70 °C do preko 85 °C. Standardne bitumenske trake i jeftini silikoni pucaju i cure pod ovim toplotnim naprezanjem. Koristite visokotemperaturne EPDM zaptivke, limene opšivke sa kliznim spojnicama za termičku dilataciju i kaljeno solarno staklo otporno na toplotne šokove.
</aside>

Solarni dimnjak je lako zamisliti kao običan crni limeni kanal postavljen na osunčanu fasadu ili krov. Međutim, u građevinskoj fizici on funkcioniše kao **termofluidni toplotni motor bez pokretnih delova**. Njegov rad ne zavisi samo od toplote apsorbera, već od hidrauličkog balansa celokupne zgrade.

Vazduh koji dimnjak izbaci u atmosferu mora odnekud da se nadoknadi. Ako u zgradi nema pravilno dimenzionisanih otvora za svež vazduh, dimnjak će stvoriti potpritisak koji usisava prašinu kroz pukotine, uvlači vlagu iz podruma ili izaziva opasan povrat dimnih gasova iz peći. Koristan solarni dimnjak je zatvoren aerodinamički lanac:

$$\text{Ulaz svežeg vazduha} \longrightarrow \text{Boravišni prostor} \longrightarrow \text{Transferni otvori} \longrightarrow \text{Apsorberski kanal} \longrightarrow \text{Aspiracioni krovni izlaz}$$

Kada se pravilno projektuje, solarni dimnjak obezbeđuje besplatnu ventilaciju, izvlači pregrejan vazduh iz potkrovlja i snižava temperaturu zgrade tokom letnjih žega.

## Fizika uzgona: kako sunčeva toplota pokreće vazduh

Rad solarnog dimnjaka zasniva se na termičkom uzgonu (efektu dimnjaka), koji nastaje usled razlike u gustini toplog i hladnog vazduha. Kada sunčevo zračenje prođe kroz staklo i zagreje tamni apsorber, vazduh u kanalu prima toplotu konvekcijom.

Prema zakonu idealnog gasa, sa porastom temperature gustina vazduha opada ($\rho \propto 1/T$). Topli, razređeni vazduh postaje lakši od okolnog spoljašnjeg vazduha, što stvara razliku u statičkom pritisku na dnu i vrhu dimnjaka.

Teorijski uzgonski pritisak ($\Delta P$) računa se preko izraza:

$$\Delta P = g \cdot (\rho_o - \rho_i) \cdot H \approx \rho_0 \cdot g \cdot H \cdot \frac{T_i - T_o}{T_o}$$

gde je:
- $g$ — gravitaciono ubrzanje ($9{,}81\text{ m/s}^2$),
- $\rho_o$ i $\rho_i$ — gustina spoljašnjeg i unutrašnjeg zagrejanog vazduha ($\text{kg/m}^3$),
- $H$ — efektivna vertikalna visina solarnog dimnjaka ($\text{m}$),
- $T_i$ i $T_o$ — apsolutna prosečna temperatura vazduha u kanalu i spoljašnjeg vazduha ($\text{K}$).

Iz ove jednačine proističu dva ključna inženjerska pravila:
1. **Visina stuba je presudna:** Uzgonski pritisak linearno raste sa vertikalnom visinom ($H$). Vertikalni dimnjak visine 4 metra stvara dvostruko jači potisak od kanala visine 2 metra pri istoj temperaturi.
2. **Korisni protok vazduha:** Zapreminski protok ($Q$, u $\text{m}^3\text{/s}$) zavisi od raspoloživog pritiska i hidrauličkog otpora celog sistema:

$$Q = C_d \cdot A \cdot \sqrt{\frac{2 \cdot \Delta P}{\rho_0}}$$

gde je $C_d$ koeficijent isticanja otvora (tipično $0{,}60\text{--}0{,}65$ za oštre ivice i rešetke), a $A$ efektivna slobodna površina poprečnog preseka.

### Geometrijski odnos dubine i visine kanala

Jedna od najčešćih grešaka u samogradnji je pravljenje preširokog ili preuskog kanala:
- **Preuzak kanal (dubina $< 10\text{ cm}$):** Frikcioni otpor zidova kanala guši protok vazduha. Granični slojevi vazduha sa apsorbera i stakla se spajaju, stvarajući veliki hidraulički pad pritiska.
- **Preširok kanal (dubina $> 35\text{--}40\text{ cm}$):** Dolazi do unutrašnje recirkulacije. Topao vazduh se penje uz vreli apsorber, ali se u kontaktu sa hladnijim staklom hladi i pada nazad naniže, stvarajući zatvoreni vrtlog koji blokira izbacivanje vazduha iz zgrade.
- **Optimalni inženjerski odnos:** Odnos dubine kanala i visine ($W/H$) treba da bude između **$1:10$ i $1:15$**. Za dimnjak visine 3 metra optimalna dubina vazdušnog kanala iznosi između 20 i 30 cm.

## Ravan neutralnog pritiska i dinamika vetra

Da bi solarni dimnjak efikasno izvlačio vazduh iz prostorija, zgrada mora imati jasan pritisni profil.

U svakoj prirodno ventilisanoj zgradi postoji **ravan neutralnog pritiska (NPP — Neutral Pressure Plane)**. To je horizontalna visina na kojoj je unutrašnji statički pritisak jednak spoljašnjem atmosferskom pritisku:
- **Ispod NPP-a:** Unutrašnji pritisak je niži od spoljašnjeg (potpritisak), pa vazduh prirodno ulazi kroz prozore i otvore.
- **Iznad NPP-a:** Unutrašnji pritisak je viši od spoljašnjeg (nadpritisak), pa vazduh teži da izađe napolje.

Solarni dimnjak namerno podiže ravan neutralnog pritiska visoko u zgradi, iznad boravišnih prostora. Time se obezbeđuje da svi prozori i usisni otvori u zoni boravka ostanu u režimu usisavanja svežeg vazduha.

### Pritisak vetra na krovu: pomoć ili opstrukcija

Vetar stvara dinamičko polje pritiska oko zgrade koje može drastično pojačati ili potpuno poništiti rad solarnog dimnjaka:
- **Navetna strana (pozitivan pritisak):** Ako se izlaz dimnjaka nalazi u zoni gde vetar udara direktno u krov ili parapet, stvara se nadpritisak koji gura vazduh nazad niz dimnjak (*backdrafting*).
- **Zavetna strana i sleme (negativan pritisak):** Strujanje vetra preko slemena stvara usisavanje (Bernulijev efekat).
- **Rešenje za krovni izlaz:** Na vrhu dimnjaka obavezno se postavlja aerodinamička kapa — rotirajući deflektor, kapa tipa H-pot ili statički aspirator. Ove kape pretvaraju kinetičku energiju vetra iz bilo kog pravca u negativan pritisak, sprečavajući udare vetra da blokiraju uzgon.

## Noćni rad i problem obrnutog termosifona

Česta zabluda je da solarni dimnjak može nesmetano da hladi kuću tokom cele noći. Nakon zalaska sunca fizika sistema se radikalno menja:
1. **Obrnuti termosifon:** Noću staklena površina dimnjaka zrači toplotu ka vedrom nebu i brzo se hladi ispod temperature vazduha u kući. Vazduh u kanalu se hladi, postaje gust i težak, te počinje da propada naniže. Hladan vazduh se vraća u sobu, a izlaz dimnjaka počinje da usisava spoljašnji vazduh.
2. **Kondenzacija:** Hlađenje stakla izaziva kondenzaciju unutrašnje vlage na hladnim površinama, što dovodi do truljenja drvene podkonstrukcije i pojave plesni.

### Kako sprečiti povratni noćni tok
- **Gravitacione lake klapne (backdraft dampers):** Na ulazu vazduha iz prostorije u dimnjak ugrađuju se izuzetno lagane klapne od tanke aluminijumske folije ili silikonske membrane. One se otvaraju pri najmanjem uzgonskom potisku (već od 1 Pa), ali gravitaciono padaju i hermetički zatvaraju prolaz čim se smer strujanja preokrene.
- **Izolovane noćne i zimske klapne:** Za zimske mesece i hladne noći neophodno je imati termoizolovanu ručnu ili motorizovanu klapnu sa dihtunzima koja u potpunosti isključuje dimnjak iz ventilacionog kola zgrade i sprečava gubitak toplote.

## Klimatske strategije i hlađenje

Solarni dimnjak sam po sebi ne može da ohladi vazduh ispod spoljašnje temperature — on samo pomera vazduh. Ako je napolju 38 °C sa visokom vlažnošću, uvođenje takvog vazduha u prostoriju neće doneti toplotno olakšanje.

Efikasno pasivno hlađenje postiže se kombinovanjem dimnjaka sa drugim sistemima:

| Sistem u sprezi sa dimnjakom | Način funkcionisanja | Ograničenja i napomene |
| --- | --- | --- |
| **Kanadski bunar (zemljani izmenjivač)** | Dimnjak usisava spoljašnji vazduh kroz ukopane cevi (dubina 1,8–2,5 m). Vazduh se u tlu hladi sa 35 °C na 20–23 °C pre ulaska u sobe. | Zahteva drenažu kondenzata u cevima i antibakterijske materijale za cevi. |
| **Noćno ispiranje termalne mase** | Tokom hladnijih noći (u suvim klimama sa visokom dnevno-noćnom temperaturnom razlikom) dimnjak radi na prirodni uzgon i noćni povetarac, rashlađujući masivne betonske ili kamene podove. | Deluje samo ako noćna temperatura padne ispod 22 °C i ako su zidovi dobro izolovani sa spoljašnje strane. |
| **Isparavajuće hlađenje (evaporacija)** | Vazduh pre ulaska u prostoriju prolazi preko vlažnih poroznih glinenih posuda ili vodenog bazena u zasenčenom unutrašnjem dvorištu. | Izuzetno efikasno u suvim i polupustinjskim klimama; nepogodno za vlažna područja. |

## Korak po korak: Projektovanje, dimenzionisanje i puštanje u rad

Ovaj vodič pruža sistematski pregled za inženjersku specifikaciju i puštanje u rad solarnog dimnjaka:

1. **Određivanje ciljne količine izmene vazduha:** Izračunajte potrebnu ventilaciju prema zapremini prostora i broju korisnika (standardno $0{,}5$ do $1{,}5$ izmena vazduha na sat — ACH). Za stambeni prostor od $60\text{ m}^2$ (zapremina oko $150\text{ m}^3$), ciljni protok iznosi između 75 i $225\text{ m}^3\text{/h}$ ($0{,}02\text{--}0{,}06\text{ m}^3\text{/s}$).
2. **Odabir lokacije i orijentacije:** Apsorbersku površinu postavite na južnu fasadu ili krovnu kosinu (u rasponu od jugoistoka do jugozapada, unutar 15° od pravog geografskog juga).
3. **Proračun nagiba i visine:** Vertikalni kanali ($90^\circ$) nude najveću efektivnu visinu uzgona po metru dužine, dok kanali nagnuti pod uglom od $45^\circ\text{--}60^\circ$ hvataju više sunčevog zračenja tokom leta. Za nagnute dimnjake vertikalna visina $H$ meri se strogo između ulaznog i izlaznog otvora.
4. **Izbor materijala apsorbera:** Koristite perforirani aluminijumski lim debljine 1–1,5 mm premazan mat crnom solarnom bojom bez VOC isparenja. Perforacija omogućava vazduhu da struji sa obe strane lima, čime se površina prenosa toplote udvostručuje.
5. **Zastakljenje i zaptivanje:** Ugradite kaljeno solarno staklo niske emisije (debljine 4–6 mm). Zaptivanje izvedite UV-stabilnim i visokotemperaturnim EPDM profilima; izbegavajte standardne plastične lajsne koje se krive na temperaturama iznad 60 °C.
6. **Dimenzionisanje ulaza i transfernih otvora:** Slobodna površina ulaznih otvora za svež vazduh u zgradi mora biti najmanje jednaka površini poprečnog preseka dimnjaka ($A_{\text{ulaz}} \ge A_{\text{kanal}}$). Unutrašnja vrata u boravišnim zonama moraju imati transferne rešetke sa prigušivačima zvuka.
7. **Montaža nepovratnih i sigurnosnih klapni:** Na dnu kanala postavite gravitacionu nepovratnu klapnu, a na prodorima kroz krov protivpožarnu klapnu sa topljivim elementom (koji se aktivira na 72 °C).
8. **Instalacija aspiracione kape i zaštitnih mreža:** Na vrhu izlaza ugradite aerodinamičku H-kapu i prohromsku zaštitnu mrežu sa otvorima od 2–3 mm (AISI 304) protiv ptica, glodara i insekata.
9. **Funkcionalni test ventilacije dimnim ampulama:** Pre useljenja aktivirajte bezopasnu dimnu ampulu na ulazu u sobu tokom sunčanog dana. Pratite kretanje dima: dim mora ravnomerno proći kroz zonu disanja bez stvaranja mrtvih uglova, ući u dimnjak i biti potpuno izbačen na krovu u roku od nekoliko minuta.
10. **Ispitivanje sigurnosti ložišta:** Uključite sve kuhinjske aspiratore, ventilatore u kupatilima i solarni dimnjak istovremeno. Profesionalnim mikromanometrom izmerite potpritisak u prostoriji sa peći ili bojlerom: razlika pritiska ne sme preći 3 Pa.

## Dijagnostika kvarova i rešavanje problema

| Simptom | Uzrok problema | Inženjerska korekcija |
| --- | --- | --- |
| **Miris dima iz peći ili kamina** | Opasan potpritisak u kući; dimnjak vuče vazduh kroz dimovod ložišta. | Odmah zatvorite dimnjak. Obezbedite zaptiveno, direktno spoljašnje ložišno napajanje vazduhom i ugradite CO detektore. |
| **Hladan vazduh duva iz dimnjaka noću** | Obrnuti termosifon usled noćnog hlađenja stakla na krovu. | Ugradite ili zamenite gravitacionu laku nepovratnu klapnu na dnu kanala; zatvorite izolovanu noćnu klapnu. |
| **Dimnjak je vreo, ali vazduh u sobi stoji** | Premali ulazni otvori ili zatvorena unutrašnja vrata blokiraju pritisni put. | Povećajte slobodnu površinu usisnih rešetki ($A \ge A_{\text{kanal}}$) i ugradite transferne rešetke na sobnim vratima. |
| **Kondenzacija i kapljanje vode niz staklo** | Unutrašnji vlažan vazduh udara u hladno staklo tokom jutra ili proleća. | Proverite nagib kanala i očistite kanale za odvod kondenzata na dnu rama; poboljšajte toplotnu izolaciju leđa dimnjaka. |
| **Povremeni udari vetra vraćaju vazduh unutra** | Krovni izlaz se nalazi u zoni turbulentnog nadpritiska vetra. | Podignite izlaz iznad zone slemena ili zamenite ravnu rešetku aerodinamičkom H-kapom ili rotirajućim deflektorom. |

## Istorijski kontekst: Kuća Tabatabaei u Kašanu (1834)

Iako je princip prirodnog uzgona korišćen vekovima kroz tradicionalne vetrohvate (*badgir*) i rimske hipokauste, solarno pojačana ventilacija gde se kanal namerno orijentiše i greje radi povećanja uzgona ima jasan istorijski trag u vernakularnoj arhitekturi Irana.

Recenzirana istraživanja tradicionalnog pasivnog hlađenja u pustinjskim predelima dokumentuju **kuću Tabatabaei u Kašanu** kao izuzetan primer gde su vertikalni kanali osunčanih zidova korišćeni kao solarni dimnjaci za usisavanje hladnog vazduha iz zasenčenih podzemnih podruma (*sardab*) i unutrašnjih dvorišta sa vodenim bazenima (*howz*).

Arhivski podaci Texas Tech University Libraries datiraju izgradnju kuće Tabatabaei u **1834. godinu**. Ovaj primer potvrđuje kako su graditelji pre skoro dva veka precizno balansirali pritisne puteve i termodinamički uzgon bez ijednog pokretnog mehaničkog dela.

## Izvori

- [Khanal & Lei — *Solar chimney—A passive strategy for natural ventilation*](https://doi.org/10.1016/j.enbuild.2011.03.035)
- [Shi et al. — *Determining the influencing factors on the performance of solar chimney in buildings*](https://doi.org/10.1016/j.rser.2018.02.033)
- [Oak Ridge National Laboratory — *Solar Chimney — Enhanced Stack Ventilation*](https://www.ornl.gov/publication/solar-chimney-enhanced-stack-ventilation)
- [*Journal of Sustainability Research* — Lessons from Sustainable and Vernacular Passive Cooling Strategies Used in Traditional Iranian Houses](https://doi.org/10.20900/jsr20210014)
- [Texas Tech University Libraries — kuća Tabatabaei, Kašan (1834)](https://exhibits.lib.ttu.edu/s/haq/item/14156)
- [U.S. EPA — najbolje prakse za kvalitet unutrašnjeg vazduha pri renoviranju](https://www.epa.gov/indoor-air-quality-iaq/best-practices-indoor-air-quality-when-remodeling-your-home)
- [U.S. EPA — kvalitet unutrašnjeg vazduha i promenljivi spoljašnji uslovi](https://www.epa.gov/indoor-air-quality-iaq/indoor-air-quality-and-changing-outdoor-environments)
