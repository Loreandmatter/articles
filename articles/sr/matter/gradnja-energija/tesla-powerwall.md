---
title: "Tesla Powerwall i kućne baterije"
slug: "tesla-powerwall"
conceptId: "tesla-powerwall"
description: "Vodič zasnovan na dokazima o kućnim baterijskim sistemima: razlika snage (kW) i energije (kWh), LFP naspram NMC hemije, otočni rad i ekonomska realnost."
excerpt: "Kućna baterija premešta solarnu električnu energiju kroz vreme i obezbeđuje rezervno napajanje. Razumevanje razlike između kapaciteta (kWh) i snage pretvarača (kW), struje zaletanja motora i efikasnosti prenosa ključno je za realnu procenu sistema."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2015
yearDisplay: "2015. — dokumentovana prva instalacija Powerwall-a u maju 2015; nije godina izuma kućnih baterija ili litijum-jonskih ćelija"
region: "North America"
country: "United States"
originBasis: "documented-context"
originCountries: ["United States"]
originDisplay: "Sjedinjene Države · 2015. · dokumentovani kontekst Teslinog proizvoda Powerwall · kućno skladištenje energije i razvoj litijum-jonskih baterija međunarodni su procesi"
originCanonical: true
tags: ["gradnja", "energija", "savremene metode", "kucne baterije", "skladistenje energije", "bezbednost"]
coverImage: "/images/sr/lab/gradnja-energija/tesla-powerwall/cover.webp"
coverImageAlt: "Tesla Powerwall jedinica montirana na zid sa solarnim panelima vidljivim napolju"
language: "sr"
dateCreated: "2026-06-23T23:01:10.684Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "FHswxauDGVg"
  title: "Tesla Powerwall Home Battery: The Basics"
  description: "Povezani video o kućnoj bateriji Tesla Powerwall; izvorni autor, objašnjenje, verzija proizvoda i tvrdnje nisu nezavisno provereni. Kapacitet, rezervno napajanje, povezivanje sa solarnim sistemom i rad pri nestanku struje zavise od modela i ugrađene opreme. Neophodni su stručna elektroinstalacija, protivpožarne mere i dozvoljeno priključenje."
  url: "https://www.youtube.com/watch?v=FHswxauDGVg"
featured: false
related: ["solarni-panel-diy"]
sources:
  - title: "Tesla — Powerwall Home Battery and Product Timeline"
    url: "https://www.tesla.com/powerwall"
  - title: "Tesla UK — Powerwall models and region-dependent ratings"
    url: "https://www.tesla.com/en_gb/support/energy/powerwall/learn/how-powerwall-works"
  - title: "Tesla — Powerwall 3 Datasheet"
    url: "https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-us/Powerwall-3-Datasheet.pdf"
  - title: "Tesla — Powerwall 3 Owner's Manual & Safety Instructions"
    url: "https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/OwnerManual/Print/en-us/Powerwall-3-Owner-Manual-EN-US.pdf"
  - title: "Tesla — Powerwall Limited Warranty (USA)"
    url: "https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/General/Warranty/en-us/Powerwall-Warranty-EN.pdf"
  - title: "Tesla — Powerwall System Design"
    url: "https://www.tesla.com/support/energy/powerwall/learn/system-design"
  - title: "UL Solutions — UL 9540A battery fire propagation test method"
    url: "https://www.ul.com/services/ul-9540a-test-method"
  - title: "NREL — Residential Battery Storage, 2024b ATB"
    url: "https://atb.nlr.gov/electricity/2024b/residential_battery_storage"
  - title: "U.S. Department of Energy — Homeowner's Guide to Solar"
    url: "https://www.energy.gov/cmei/systems/homeowners-guide-solar"
gallery: []
readTime: 11
---

<aside class="article-warning" role="note">
**Električna i protivpožarna bezbednost:** Kućni baterijski sistem zahteva stručan projekat, sertifikovanu opremu, pravilno odvajanje od mreže i lokalne dozvole. **UL 9540A je metoda ispitivanja širenja termičkog otkaza, a ne samostalni sertifikat za instalaciju.** UL 9540 za opremu i lokalni propisi za ugradnju imaju drugačije uloge. Ne otvarati bateriju niti menjati zaštitne prekidače. Kod dima, poplave ili pregrevanja udaljiti se i zvati službe.
</aside>

Kućni baterijski sistem obavlja zadatak koji deluje jednostavno: pomera električnu energiju kroz **vreme**. Umesto da se višak solarnih kilovat-sati u podne jeftino pošalje u distributivnu mrežu, baterija ih čuva za večernje sate ili za slučaj nestanka mrežnog napajanja.

Međutim, marketinški prikazi često stvaraju iluziju da jedna zidna baterija može bezuslovno napajati celu kuću danima. Stvarnost baterijskog skladištenja određena je zakonima elektrotehnike i termodinamike: odnosom raspoložive energije (kWh) i trenutne snage (kW), strujama zaletanja motora, gubicima u pretvaračima i ponašanjem elektrohemijskih ćelija na različitim temperaturama.

Tesla je prvu generaciju Powerwall-a predstavila u maju 2015. godine. Taj datum označava važnu tačku u komercijalizaciji integrisanih kućnih sistema, ali ne i izum stacionarnih baterija, koje su u obliku olovnih i nikl-kadmijumskih sklopova korišćene decenijama unazad u autonomnim objektima.

## Pratite put energije: efikasnost i gubici

Da biste razumeli mogućnosti kućne baterije, neophodno je pratiti tok električne energije od sunčevog zraka do kućnih uređaja. U savremenim instalacijama (poput Powerwall 3 sistema sa integrisanim solarnim pretvaračem), tok energije ima dve osnovne putanje:

```
Putanja direktne potrošnje:
Sunčeva svetlost ──► Fotonaponski paneli ──► DC struja ──► Solarni pretvarač ──► AC struja ──► Kućni potrošači
(Efikasnost: ~97,5%)

Putanja kroz baterijsko skladište:
Sunčeva svetlost ──► Solarni paneli ──► DC struja ──► Punjenje ćelija (DC-DC) ──► Elektrohemijsko skladištenje
                                                                                       │
                                                                                       ▼
Kućni potrošači / Mreža ◄── AC struja ◄── Inverter baterije ◄── Pražnjenje ćelija (DC)
(Ukupna efikasnost povratnog ciklusa: ~89%)
```

Svako energetsko pretvaranje stvara toplotne gubitke. Kada se solarna energija odmah troši u kući, pretvara se samo jednom (iz jednosmerne u naizmeničnu struju), uz efikasnost od oko 97,5%. Međutim, kada energija ide u bateriju pa se kasnije troši, ona prolazi kroz hemijsko skladištenje i ponovno pretvaranje. Ukupna efikasnost tog povratnog ciklusa (*round-trip efficiency*) iznosi oko 89%. To znači da se na svakih 10 kWh uskladištene solarne energije gubi više od 1 kWh u obliku toplote.

### AC-spregnuti naspram DC-spregnutih sistema

Stariji sistemi (poput Powerwall 2) koristili su **AC-spregnutu arhitekturu**: solarni paneli imali su sopstveni pretvarač (DC u AC), baterija je tu struju ponovo pretvarala u DC radi punjenja, a zatim treći put u AC radi pražnjenja. Ova trostruka konverzija spuštala je efikasnost na 85–88%, ali je omogućavala laku naknadnu ugradnju na bilo koji postojeći solarni krov.

Savremeni sistemi (poput Powerwall 3) koriste **DC-spregnutu arhitekturu**: solarni paneli se povezuju direktno na visokonaponske MPPT ulaze u samom kućištu baterije. Baterija se puni direktno jednosmernom strujom bez međupretvaranja, što povećava ukupnu efikasnost i smanjuje broj potrebnih uređaja na zidu.

## Energija, snaga i struja zaletanja

Najčešća zabluda vlasnika kuća jeste mešanje pojmova **energije** i **snage**.

| Parametar | Jedinica | Šta tačno predstavlja | Praktični primer |
|---|---|---|---|
| **Kapacitet energije** | Kilovat-čas (kWh) | Ukupna zapremina rezervoara | Koliko dugo sijalice i frižider mogu da rade (npr. 13,5 kWh) |
| **Kontinuirana snaga** | Kilovat (kW) | Širina izlazne cevi | Koliko uređaja može da radi u istom trenutku (npr. 5 kW do 11,5 kW) |
| **Vršna snaga / zalet** | Amperi (LRA) / kW | Sposobnost pokretanja teških motora | Da li toplotna pumpa ili hidrofor mogu da startuju bez pada sistema |

Jedna baterija kapaciteta 13,5 kWh nominalno može napajati potrošača snage 1 kW tokom približno 13,5 sati (pre nego što se uračunaju gubici i bezbednosna rezerva). Ali ako u isto vreme uključite rernu (3 kW), bojler (2 kW) i toplotnu pumpu (4 kW), ukupna snaga iznosi 9 kW. Stariji pretvarač ograničen na 5 kW trajne snage odmah bi se isključio zbog preopterećenja, iako u bateriji ima još mnogo neiskorišćene energije.

### Struja zaletanja motora (Locked Rotor Amps — LRA)

Kompresori klima-uređaja, toplotnih pumpi i bunarskih pumpi u prvih 100 milisekundi pokretanja povuku između 3 i 6 puta veću struju od svoje nazivne radne snage. Ovaj udar naziva se struja zakočenog rotora (*Locked Rotor Amps* — LRA).

Tesla Powerwall 3 nema iste specifikacije na svakom tržištu: američka dokumentacija navodi do 11,5 kW, 185 A LRA i šest solarnih MPPT ulaza, a britanska do 11,04 kW i tri ulaza. To nije garancija za svaku mrežu, verziju ili motor.

## Hemija ćelija: LFP naspram NMC

Rane generacije kućnih baterija koristile su nikl-mangan-kobalt (NMC) hemiju u cilindričnim ćelijama, preuzetu iz automobilske industrije. Savremeni stacionarni sistemi velikom većinom prelaze na **litijum-gvožđe-fosfat (LFP / $\text{LiFePO}_4$)** tehnologiju.

| Osobina | NMC (Nikl-Mangan-Kobalt) | LFP (Litijum-Gvožđe-Fosfat) |
|---|---|---|
| **Termičko otkazivanje ćelije** | Zavisi od konstrukcije i testa | LFP često stabilniji, ali nema univerzalno bezbednog praga >270 °C |
| **Gasovi i požar** | Moguće oslobađanje zapaljivih gasova i širenje požara | Moguće oslobađanje zapaljivih gasova i širenje požara |
| **Broj ciklusa** | Zavisi od temperature, režima i proizvoda | Može biti veliki, ali 6.000–10.000 ciklusa nije univerzalna garancija |
| **Gustina energije** | Veća (manja težina i dimenzije) | Umerena (kućište je neznatno teže) |
| **Punjenje ispod nule** | Prema proizvođaču i BMS-u | Prema proizvođaču i BMS-u; ne zaobilaziti zaštitu |

LFP hemija često ima veću termičku stabilnost od nekih NMC ćelija, ali **termičko otkazivanje, oslobađanje zapaljivih gasova i širenje požara i dalje su mogući**. Bezbednost se proverava za ceo ugrađeni sistem, ne samo za hemijski sastav katode.

Punjenje hladnih litijum-jonskih ćelija može izazvati taloženje metalnog litijuma, ali dozvoljena temperatura, struja i predgrevanje zavise od **proizvođača i BMS-a**. Nije svuda fiksna granica 0 °C niti svaka baterija ima ugrađene grejače; ne zaobilaziti zaštitu.

## Rad u ostrvskom režimu i prenosne sklopke

Kada nestane struje u javnoj distributivnoj mreži, kućni sistem ne sme jednostavno da nastavi sa slanjem struje u instalaciju. Baterijski sistem mora posedovati automatski razdvojni prekidač (*Gateway* ili *Backup Switch*).

```
Normalan rad (mreža prisutna):
Javna mreža ──[Zatvoren kontakt]──► Glavni razvodni ormar ◄── Solarni sistem + Baterija
                                              │
                                              ▼
                                         Kućni potrošači

Ostrvski režim (vreme prelaska zavisi od sertifikovanog sistema):
Baterija stvara lokalnu mrežu (napon i frekvencija zavise od zemlje)
(Sprečava povratni napon na mrežu)            │
                                              ▼
                                   Rezervno napajani potrošači
```

Ovo mehaničko odvajanje od javne mreže (standard IEEE 1547 / UL 1741) zakonska je obaveza. Kada bi baterija slala napon u havarisanu mrežu, nastao bi smrtonosni rizik od strujnog udara za montere koji popravljaju dalekovode (*anti-islanding* zaštita).

Nakon odvajanja, baterijski pretvarač preuzima ulogu lokalnog generatora: on sam formira referentni napon od 230 V i frekvenciju od 50 Hz.

### Regulacija frekvencije kada je baterija puna

Tokom ostrvskog rada solarna proizvodnja može biti ograničena pomeranjem frekvencije, upravljanjem invertorom ili isključivanjem, zavisno od konfiguracije. **62 Hz je primer iz severnoameričke mreže, ne univerzalna vrednost za sisteme od 50/60 Hz.** Podešavanje frekvencije i zaštite rade samo ovlašćeni instalateri.

Kada je baterija puna tokom ostrvskog rada, kompatibilni solarni invertori mogu smanjiti proizvodnju ili se isključiti. Pragovi zavise od propisa za konkretnu mrežu 50/60 Hz i ugrađene opreme, a ne od univerzalnih 62 Hz. Ne menjati parametre anti-ostrvske zaštite samostalno.

## Ekonomska isplativost i realni vek trajanja

Da li se kućna baterija finansijski isplati? Odgovor zavisi isključivo od lokalne tarifne strukture i propisa o otkupu solarne energije.

1. **Neto-merenje 1:1:** Može umanjiti finansijsku korist baterije, ali mreža nije doslovno besplatno beskonačno skladište. Potrebno je obračunati naknade, vremensku vrednost kredita, ograničenja, gubitke i vrednost rezervnog napajanja.
2. **Tarifna arbitraža:** Visoka razlika između jeftine i skupe tarife može doneti uštedu, ali ne garantuje povraćaj ulaganja posle efikasnosti, troška instalacije, održavanja i starenja.
3. **Niska otkupna cena:** Veća sopstvena potrošnja može se isplatiti, ali 30–80% i rok 10–14 godina nisu univerzalni; potreban je proračun za konkretnu kuću i zemlju.

Tesla za obuhvaćene namene u određenim zemljama daje **10 godina i najmanje 70% preostalog kapaciteta**, uz uslove korišćenja i moguće ograničenje ukupnog protoka energije u drugim režimima. Internet, ažuriranja i regionalni uslovi mogu uticati na prava iz garancije. To nije prognoza da će svaki uređaj u desetoj godini imati tačno 9,5 kWh.

## Matrica rešavanja problema u radu

| Problem | Mogući uzrok | Praktično rešenje |
|---|---|---|
| **Sistem se gasi pri nestanku struje** | Moguće preopterećenje, zaletna struja ili konfiguracija rezervnih kola | Zabeležiti grešku i potrošače; pozvati sertifikovanog instalatera, ne prevezivati razvodni ormar samostalno. |
| **Baterija ne puni po hladnoći** | Kontrola temperature ćelija ili kvar | Proveriti status prema uputstvu proizvođača; ne grejati i ne otvarati bateriju samostalno. |
| **Solar staje tokom nestanka mreže** | Moguće normalno ograničenje ili nekompatibilnost invertora | Proveriti aplikaciju; ako traje, pozvati instalatera; ne menjati frekvenciju i zaštitne parametre. |
| **Kapacitet se troši brže** | Potrošači, rezervna granica, gubici ili temperatura | Proveriti izmerenu potrošnju i podešenu rezervu pre pretpostavke da je baterija neispravna. |
| **Aplikacija gubi internet** | Wi-Fi, Ethernet ili mobilni signal | Pratiti Tesla uputstva; duži prekid može uticati na ažuriranja i regionalne uslove garancije, ali trenutni prekid ne znači automatski gubitak garancije. |

## Zaključak

Kućna baterija nije čarobni uređaj za potpunu energetsku nezavisnost, već sofisticirana elektrohemijska komponenta savremene mikromreže. Njena vrednost leži u besprekornom rezervnom napajanju i optimizaciji sopstvene solarne potrošnje. Pravilno dimenzionisanje zahteva jasno razdvajanje potreba za snagom (pokretanje uređaja) od potreba za energijom (trajanje napajanja), kao i profesionalnu instalaciju usklađenu sa svim merama zaštite od visokog napona i požara.
