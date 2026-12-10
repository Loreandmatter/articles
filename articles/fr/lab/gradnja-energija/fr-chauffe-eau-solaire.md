---
title: "Chauffe-eau solaire à thermosiphon : physique des flux, dimensionnement et sécurité"
slug: "fr-chauffe-eau-solaire"
conceptId: "solarni-bojler"
description: "Comment un chauffe-eau solaire à thermosiphon chauffe l'eau sans pompe par différence de densité. Calcul de la poussée convective, antigel, stagnation et prévention des brûlures."
excerpt: "Le chauffe-eau solaire à thermosiphon exploite la circulation naturelle par gravité thermique. Découvrez comment la géométrie de dénivelé, les mitigeurs thermostatiques et la gestion de la stagnation assurent un fonctionnement sûr."
legacyCategory: "nauka-otkrica"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2003
yearDisplay: "2003 — contexte documenté NREL/PNNL pour le chauffe-eau solaire et les thermosiphons ; pas de revendication d'origine exclusive"
region: "North America"
country: "United States"
originDisplay: "United States — contexte documenté NREL/PNNL d'eau chaude solaire ; les systèmes à thermosiphon possèdent une histoire internationale antérieure"
originBasis: "documented-context"
originCountries: ["United States"]
tags: ["science", "connaissance", "méthodes modernes", "solaire thermique", "thermosiphon", "énergie", "sécurité"]
coverImage: "/images/fr/lab/gradnja-energija/fr-chauffe-eau-solaire/cover.webp"
coverImageAlt: "Chauffe-eau solaire à thermosiphon"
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
language: "fr"
dateCreated: "2026-06-23T23:22:55.349Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "eDj6TjqWfv8"
  title: "Working of an Evacuated Tube Solar Water Heater"
  description: "Vidéo liée sur les capteurs solaires à tubes sous vide et la circulation par thermosiphon ; les images, étapes de montage et résultats n'ont pas été vérifiés de façon indépendante. Hautes températures, dilatation thermique, surpression, gel et charges sur la toiture requièrent un dimensionnement professionnel."
  url: "https://www.youtube.com/watch?v=eDj6TjqWfv8"
featured: false
readTime: 11
howToHeading: "Protocole pratique pour une installation sécurisée du thermosiphon"
---

<aside class="article-warning" role="note">
**Avertissements critiques de sécurité pour les installations solaires thermiques :**
1. **Risque de brûlure grave par ébouillantage (eau jusqu'à 90 °C) :** Lors des journées ensoleillées d'été, les capteurs solaires chauffent l'eau bien au-delà des seuils de sécurité sanitaire. Une eau à 60 °C cause des brûlures au troisième degré en 5 secondes ; à 68 °C, en moins d'une seconde. L'installation d'un **mitigeur thermostatique de sécurité (vanne mélangeuse thermostatique)** en sortie de ballon est obligatoire : elle mélange automatiquement l'eau froide du réseau pour limiter l'eau chaude aux robinets à 48–50 °C.
2. **Surpression, stagnation et vaporisation :** En l'absence de puisage (par exemple pendant les vacances estivales), le capteur entre en stagnation : le fluide caloporteur bout et produit de la vapeur sous forte pression. L'installation doit être équipée d'une soupape combinée de décharge température et pression (soupape T&P calibrée à 99 °C et 6–10 bars) raccordée à une évacuation rigide en cuivre. Ne bouchez jamais une conduite de décharge de sécurité.
3. **Charge statique sur la toiture :** Un chauffe-eau monobloc à thermosiphon de 300 litres rempli d'eau pèse entre **400 kg et 450 kg** avec son châssis et ses capteurs. Avant tout montage sur charpente, un bureau d'études ou un artisan qualifié doit valider la capacité portante des chevrons et la résistance aux vents violents.
</aside>

Le chauffe-eau solaire à thermosiphon représente l'une des applications les plus pures de la thermodynamique appliquée au bâtiment : il produit et stocke des centaines de litres d'eau chaude sanitaire en utilisant uniquement le rayonnement solaire et la gravité terrestre, sans aucune pompe de circulation, régulateur électronique ni consommation électrique.

Cependant, la simplicité apparente de son principe engendre souvent l'illusion qu'il s'agit d'un simple bricolage de plomberie. En réalité, la pression motrice générée par la poussée thermique dans un thermosiphon est minime — souvent inférieure à 200 Pascals. Le moindre défaut de pente, un coude trop serré ou une section de tuyau inadaptée peuvent bloquer le flux par poche d'air, provoquer la surchauffe destructrice du capteur ou faire éclater les conduites en cuivre sous l'effet du gel hivernal.

Pour comprendre le principe général de circulation par différence de densité et ses limites au-delà du chauffe-eau solaire, consultez [le guide du thermosiphon](/fr/lore/construction-energie/fr-thermosiphon/).

## La mécanique des fluides de la circulation par thermosiphon

Le fonctionnement d'un thermosiphon repose sur la variation de la masse volumique des fluides en fonction de la température, modélisée en mécanique des fluides par l'**approximation de Boussinesq**.

Lorsque le rayonnement solaire frappe l'absorbeur du capteur, la chaleur se transmet par conduction au fluide circulant dans les tubes de cuivre. Le fluide s'échauffe, se dilate et sa masse volumique diminue :

$$\Delta \rho = \rho_{\text{froid}} - \rho_{\text{chaud}} = \rho_0 \beta \Delta T$$

où $\beta$ est le coefficient de dilatation volumique thermique de l'eau ($\beta \approx 3{,}5 \times 10^{-4} \text{ K}^{-1}$ à 50 °C) et $\Delta T$ l'écart de température entre l'entrée et la sortie du capteur.

Le fluide plus chaud et plus léger monte naturellement dans le tuyau ascendant (*riser*), tandis que le fluide plus froid et plus dense situé au fond du ballon descend par gravité dans la tuyauterie de retour (*downcomer*) pour prendre sa place.

La pression motrice ascensionnelle totale ($\Delta P_{\text{poussée}}$) dans la boucle hydraulique fermée dépend directement de la distance verticale ($\Delta H$) entre le centre thermique du capteur et celui du ballon de stockage :

$$\Delta P_{\text{poussée}} = g \cdot \Delta \rho \cdot \Delta H = g \cdot \rho_0 \beta \Delta T \cdot \Delta H$$

Pour un écart de température de fonctionnement de $\Delta T = 20 \text{ °C}$ et une élévation verticale de $\Delta H = 1{,}0 \text{ m}$, la pression motrice disponible est extrêmement faible :

$$\Delta P_{\text{poussée}} \approx 9{,}81 \times 7 \times 1{,}0 \approx 70 \text{ Pa} \quad (0{,}7 \text{ mbar})$$

Cette valeur impose une contrainte hydraulique absolue : **la perte de charge par frottement dans les tuyaux doit impérativement rester inférieure à cette poussée infime**. Une installation à thermosiphon exige donc :
- Des diamètres intérieurs généreux (cuivre d'au moins $\ge 18\text{--}22\text{ mm}$ ou 3/4" à 1").
- Des coudes grand rayon à 45° à la place des coudes vifs à 90°.
- Une pente ascendante continue d'au moins **1:10 (10 cm de dénivelé par mètre de tuyau)** sans aucun fléchissement, pour éviter les poches d'air qui arrêteraient net la circulation.

### Prévention du thermosiphon nocturne inversé
Lorsque le soleil se couche, le capteur en toiture rayonne sa chaleur vers le ciel nocturne froid. L'eau contenue dans le capteur se refroidit rapidement et devient plus dense.
Si le ballon était placé au même niveau ou en dessous du capteur, l'eau froide descendrait dans le ballon tandis que l'eau chaude monterait vers le capteur pour s'y refroidir. Au petit matin, toute l'énergie accumulée dans la journée serait perdue.

Pour neutraliser ce siphon thermique inversé :
- **Le bas du ballon de stockage doit être surélevé d'au moins 300 mm par rapport au sommet du capteur**.
- Lorsque cette disposition n'est pas possible pour des motifs d'intégration visuelle, on installe un clapet anti-retour battant à très faible résistance d'ouverture ou un siphon thermique en boucle inversée.

## Systèmes directs contre systèmes indirects

Selon le climat et le risque de gel en hiver, les chauffe-eaux solaires à thermosiphon se déclinent en deux architectures fondamentales :

| Paramètre | Système direct (Circuit ouvert) | Système indirect (Circuit fermé) |
|---|---|---|
| **Fluide caloporteur** | Eau potable du réseau de distribution | Mélange 40/60 d'eau déminéralisée et de propylène glycol |
| **Échangeur de chaleur** | Aucun ; l'eau potable traverse les tubes du capteur | Double enveloppe entourant le ballon ou serpentin immergé |
| **Résistance au gel** | Nulle ; l'eau gèle à 0 °C et fait éclater les tubes en cuivre | Totale (jusqu'à -25 °C ou -35 °C selon la concentration) |
| **Rendement thermique** | Légèrement supérieur (pas de perte à l'échangeur) | Légèrement inférieur (perte de 5 à 10 % au transfert de paroi) |
| **Entartrage** | Risque très élevé en région d'eau calcaire | Nul dans le capteur ; le fluide caloporteur est en boucle fermée |
| **Zone climatique** | Exclusivement régions tropicales ou littorales sans gel | Régions tempérées, continentales et zones de montagne |

En zone de gel, **les systèmes directs sont techniquement proscrits**. Une seule nuit à -3 °C dilate l'eau de 9 % en gelant, détruisant instantanément l'absorbeur en cuivre. Pour un usage annuel en climat tempéré, l'installation d'un circuit fermé garni de **propylène glycol** de qualité alimentaire non toxique (jamais d'éthylène glycol automobile toxique) est indispensable.

## Stratification thermique et sécurité sanitaire (*Légionellose*)

Dans un ballon d'eau chaude vertical, l'eau chaude s'accumule naturellement en haut par flottabilité tandis que l'eau froide stagne en bas, délimitant une zone de gradient thermique marquée : la thermocline.

Le respect de cette stratification conditionne la performance :
1. L'eau froide de renouvellement est injectée au bas du ballon via un brise-jet pour limiter les turbulences.
2. Le départ vers le capteur s'effectue au point le plus froid, garantissant le $\Delta T$ le plus grand et la meilleure poussée.
3. Le puisage d'eau chaude sanitaire pour la maison se fait au sommet du ballon.

### Prévention de la bactérie *Legionella pneumophila*
Les légionelles prolifèrent dans les eaux tièdes entre **20 °C et 45 °C**, provoquant des infections pulmonaires sévères par inhalation de gouttelettes sous la douche.

Pour garantir la sécurité sanitaire :
- En période estivale ensoleillée, le solaire pasteurise naturellement l'eau à plus de 60 °C (température détruisant les légionelles en quelques minutes).
- Durant les périodes hivernales couvertes, un appoint électrique ou une chaudière d'appoint doit porter périodiquement l'eau du ballon à **60 °C** au moins une fois par semaine.

## Protocole pratique pour une installation sécurisée du thermosiphon

La réalisation sur chantier requiert une séquence technique précise :

1. **Fixation mécanique en toiture :** Ancrer les châssis directement dans la charpente (pannes ou chevrons) avec des tirefonds en inox munis de collerettes d'étanchéité en EPDM. Orienter les capteurs au Sud avec une inclinaison égale à la latitude + 10° à 15° pour optimiser le captage hivernal.
2. **Installation du ballon :** Fixer le ballon en partie haute de sorte que son raccord inférieur soit surélevé de 30 cm par rapport à la sortie haute du capteur.
3. **Tuyauteries :** Raccorder en cuivre rigide avec une pente ascendante continue vers le ballon. Isoler avec un manchon élastomère EPDM haute température (type Armaflex Solar, 19 mm d'épaisseur minimum) résistant aux UV et aux oiseaux.
4. **Organes de sécurité :**
   - Monter un clapet anti-retour et une soupape de sécurité sanitaire de 6 bars sur l'arrivée d'eau froide.
   - Poser une soupape de sécurité température et pression (T&P 99 °C / 10 bars) au sommet du ballon.
   - Installer un mitigeur thermostatique de sécurité réglé à 48 °C sur le départ d'eau chaude vers le réseau intérieur.
5. **Remplissage du circuit primaire (systèmes indirects) :** Injecter le mélange caloporteur glycolé à l'aide d'une pompe manuelle jusqu'à une pression statique de 1,5 à 2 bars. Évacuer l'air par le purgeur solaire automatique, puis fermer sa vanne d'isolement.
6. **Épreuve sous pression :** Tester la tenue hydraulique de l'ensemble à 1,5 fois la pression de service pendant 24 heures avant d'enclore l'isolation thermique.

## Diagnostic des pannes sur chauffe-eau à thermosiphon

| Symptôme constaté | Cause première | Mesure corrective |
|---|---|---|
| **Le capteur est brûlant, mais le ballon reste froid** | Poche d'air dans la tuyauterie montante ou pente ascendante insuffisante | Contrôler la pente (min. 10 %) ; purger soigneusement au purgeur haut |
| **Le ballon est chaud le soir, mais froid au réveil** | Thermosiphon inversé nocturne ; ballon placé trop bas par rapport au capteur | Rehausser le ballon de 30–40 cm ou installer un clapet anti-retour à battant |
| **Eau bouillante et jets de vapeur aux robinets** | Mitigeur thermostatique manquant ou entartré | Poser ou remplacer sans délai le mitigeur thermostatique ; consigner les douches |
| **La soupape T&P crache régulièrement de l'eau chaude** | Surchauffe de stagnation par manque de puisage ; vase d'expansion dégonflé | Contrôler la pression du vase d'expansion ; bâcher partiellement le capteur en vacances |
| **Tuyaux de capteur éclatés en hiver** | Système direct exploité en zone de gel ou concentration de glycol trop faible | Mesurer la protection au réfractomètre (min. -25 °C) ; remplacer la harpe de capteur |

## Bilan énergétique et pérennité

Dans une région bien ensoleillée, un chauffe-eau à thermosiphon couvre **65 % à 80 % des besoins annuels en eau chaude** d'une famille de quatre personnes, évitant la consommation de 2 000 à 3 000 kWh d'électricité par an.

Son intérêt majeur par rapport aux systèmes solaires à circulation forcée réside dans son autonomie absolue : aucun circulateur électrique qui tombe en panne lors d'un orage, aucune sonde électronique sujette aux surtensions et zéro consommation électrique auxiliaire. Lorsqu'il est dimensionné selon les règles de l'art, le chauffe-eau à thermosiphon assure des décennies de service silencieux et durable.
