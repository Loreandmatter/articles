---
title: "Chauffage solaire de l'air : thermodynamique des flux, géométrie de l'absorbeur et sécurité"
slug: "fr-chauffage-solaire-de-lair"
conceptId: "solarni-grejac-vazduha"
description: "Comment un capteur solaire à air transforme le rayonnement en puissance thermique utile. Calcul du débit massique, aérodynamique, régulation différentielle et prévention des émanations toxiques."
excerpt: "Une température de sortie très élevée dissimule souvent un piètre rendement thermique. Découvrez l'équation de transfert de chaleur, la supériorité de la circulation arrière et les règles d'intégration sécurisée au bâtiment."
legacyCategory: "gradnja"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1881
yearDisplay: "1881 · Edward S. Morse brevète à Salem, Massachusetts, un capteur solaire à air vitré mural"
region: "North America"
country: "United States"
originDisplay: "Salem, Massachusetts, États-Unis · brevet d'Edward S. Morse de 1881 pour un capteur à air vitré mural · jalon documenté du chauffage solaire à air, sans prétendre que le chauffage solaire y est né"
originCountries: ["United States"]
originBasis: "research-context"
originCanonical: true
tags: ["énergie", "chauffage", "solaire thermique", "ventilation", "sécurité"]
coverImage: "/images/fr/lore/gradnja-energija/fr-chauffage-solaire-de-lair/cover.webp"
coverImageAlt: "Chauffage solaire de l'air"
gallery: []
related: ["solarni-kolektor-rast", "pasivno-solarno-grejanje", "solarni-dimnjak", "solarni-bojler"]
howToHeading: "Protocole de mise en œuvre : dimensionnement, fabrication et pose"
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
language: "fr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "VhhJt-ZzRwI"
  title: "DIY Solar Air Heater: Step-by-Step Building Guide"
  description: "Vidéo liée sur les capteurs solaires à air ; l'auteur original, les composants, l'assemblage et la sécurité n'ont pas été vérifiés de façon indépendante. Une température de soufflage élevée n'est pas la preuve d'un fort apport thermique. Les risques de surchauffe en stagnation et la qualité de l'air intérieur exigent une conception soignée."
  url: "https://www.youtube.com/watch?v=VhhJt-ZzRwI"
featured: false
readTime: 12
---

<aside class="article-warning" role="note">
**Avertissements critiques sur la qualité de l'air intérieur et la sécurité incendie :**
1. **Dégagements gazeux toxiques en stagnation thermique :** En cas d'arrêt du ventilateur ou de coupure d'électricité sous un soleil radieux, la température à l'intérieur du caisson vitré atteint rapidement 130 °C à plus de 160 °C (stagnation). À ces températures, les bombes de peinture classiques, le polystyrène expansé (EPS), le polystyrène extrudé (XPS) et les mousses polyuréthane se décomposent thermiquement en émettant des vapeurs cancérogènes de styrène, de benzène et de formaldéhyde. Si le capteur est raccordé à la maison, ces toxiques sont soufflés directement dans l'air respirable. Pour l'isolation, utilisez impérativement de la laine de roche haute densité sans liant organique surfacée aluminium, et appliquez sur l'absorbeur une peinture haute température pour poêle étuvée au soleil avant montage.
2. **Refroidissement nocturne inversé et moisissures :** Sans clapet anti-retour étanche à fermeture par gravité ou motorisé, le capteur se comporte la nuit comme un radiateur refroidissant la maison. L'air extérieur glacial plonge dans la pièce, tandis que l'humidité intérieure condense sur la vitre gelée, entraînant le développement de moisissures dans les gaines.
3. **Franchissement des parois et sécurité incendie :** Les traversées de murs doivent être gainées d'acier rigide et dotées de clapets coupe-feu à déclenchement thermique (72 °C) pour interdire toute propagation du feu par les canalisations de ventilation.
</aside>

Il est fréquent en auto-construction d'admirer un thermomètre affichant fièrement 65 °C en sortie de capteur alors que la pièce reste désespérément froide. Le paramètre physique fondamental oublié est le **débit massique d'air**.

Réchauffer un mince filet d'air de 45 °C n'apporte qu'une quantité dérisoire d'énergie thermique par rapport à un débit cinq fois plus élevé réchauffé de 15 °C. Quand un capteur fonctionne à des températures intérieures excessives, les pertes thermiques par rayonnement et convection à travers la vitre avant explosent, et le rendement global s'effondre.

Un capteur solaire à air n'est pas une simple caisse chaude statique : c'est un **échangeur thermique à convection forcée**. Son efficacité s'évalue aux kilowattheures d'énergie utile injectés dans l'habitat, et non à un chiffre sensationnel sur le thermomètre de sortie.

## Thermodynamique du transfert de chaleur : puissance contre température

La puissance thermique utile transférée à la veine d'air ($\dot{Q}_u$, en Watts) est régie par l'équation de la chaleur sensible :

$$\dot{Q}_u = \dot{m} \cdot C_p \cdot (T_{\text{sortie}} - T_{\text{entrée}}) = \rho \cdot \dot{V} \cdot C_p \cdot \Delta T$$

Où :
- $\dot{m}$ — débit massique d'air ($\text{kg/s}$),
- $\dot{V}$ — débit volumique ($\text{m}^3\text{/s}$),
- $\rho$ — masse volumique de l'air (environ $1{,}20\text{ kg/m}^3$ à température et pression ordinaires),
- $C_p$ — capacité thermique massique de l'air sec ($1005\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T = T_{\text{sortie}} - T_{\text{entrée}}$ — élévation de température à travers le capteur ($\text{K}$ ou $^\circ\text{C}$).

### Comparaison des régimes de fonctionnement pour un panneau de $2\text{ m}^2$

| Régime de fonctionnement | Débit volumique ($\dot{V}$) | Température de sortie ($T_{\text{sortie}}$) | Échauffement ($\Delta T$) | Puissance utile délivrée ($\dot{Q}_u$) | Rendement instantané ($\eta$) |
| --- | --- | --- | --- | --- | --- |
| **Débit étranglé (« course à la température »)** | $20\text{ m}^3\text{/h}$ ($0{,}0056\text{ m}^3\text{/s}$) | $65\,^\circ\text{C}$ | $45\,^\circ\text{C}$ | **$303\text{ W}$** | ~**19%** |
| **Débit nominal optimisé** | $120\text{ m}^3\text{/h}$ ($0{,}0333\text{ m}^3\text{/s}$) | $38\,^\circ\text{C}$ | $18\,^\circ\text{C}$ | **$724\text{ W}$** | ~**45%** |

Dans la seconde situation, bien que l'air paraisse « moins brûlant » au ressenti, la pièce reçoit **2,4 fois plus de chaleur chaque seconde**.

Ce résultat s'éclaire par l'équation de Hottel-Whillier-Bliss : les déperditions thermiques à travers le vitrage avant croissent proportionnellement à l'écart de température entre l'absorbeur et l'air extérieur ($U_L \cdot [T_{\text{absorbeur}} - T_{\text{extérieur}}]$). Un débit d'air soutenu refroidit continuellement l'absorbeur, abaisse la température de la vitre et retient l'énergie solaire récoltée au sein de la veine d'air.

La valeur d'ingénierie préconisée pour les capteurs à air vitrés est de **$35\text{ à }65\text{ m}^3\text{/h}$ d'air par mètre carré de surface de capteur**.

## Topologies internes d'écoulement de l'air

L'architecture interne de la veine d'air régit les pertes de charge aérauliques et le coefficient de transfert thermique convectif ($h_c$) :

```
1. Écoulement avant (Front-pass)
[ VITRE ] === L'air circule directement ici ===> [ ABSORBEUR ] [ ISOLANT ]

2. Écoulement arrière (Back-pass)
[ VITRE ] --- Lame d'air calme isolante --- [ ABSORBEUR ] === L'air circule ici ===> [ ISOLANT ]

3. Écoulement matriciel ou perforé (Through-pass)
[ VITRE ] --- [ ABSORBEUR PERFORÉ / GRILLAGE ] ===> L'air traverse la tôle ===> [ ISOLANT ]
```

1. **Écoulement avant (Front-pass) :** L'air circule entre le vitrage et l'absorbeur. Simple à construire, mais thermiquement déplorable : l'air chaud léchant le vitrage froid extérieur démultiplie les pertes convectives vers l'extérieur.
2. **Écoulement arrière (Back-pass) :** L'air circule exclusivement derrière la tôle absorbante, entre l'absorbeur et l'isolant de fond. L'espace avant entre le verre et le métal constitue un matelas d'air calme isolant qui diminue les déperditions de façade de 25 à 35 %.
3. **Écoulement matriciel ou perforé (Through-pass / Transpiré) :** L'air est aspiré à travers des milliers de micro-trous ménagés dans la tôle d'aluminium ou à travers un tamis métallique foncé. Le passage à travers les fentes brise la couche limite laminaire, génère des micro-tourbillons et décuple la surface d'échange thermique.

### Le mythe des capteurs en canettes de boisson

Dans les tutoriels en ligne, l'empilement de canettes percées est souvent glorifié.
- **La réalité :** Bien que les canettes créent de la turbulence, elles provoquent une perte de charge prohibitive ($\Delta P > 150\text{--}250\text{ Pa}$). Les ventilateurs capables de forcer un débit utile à travers un tel conduit sont bruyants et très gourmands en électricité. De plus, les centaines de joints au mastic silicone finissent inévitablement par fissurer sous les dilatations thermiques.
- **L'alternative éprouvée :** Les tôles d'aluminium perforées ou le métal déployé offrent un échange thermique supérieur pour une perte de charge inférieure à 40 Pa, autorisant l'usage de ventilateurs axiaux 12V DC sans balais, silencieux et économiques.

## Typologies : recirculation intérieure contre préchauffage de l'air neuf

Les capteurs solaires à air répondent à deux modes d'exploitation distincts :

| Paramètre | Capteur à recirculation (boucle fermée) | Préchauffeur d'air neuf (boucle ouverte / Transpiré) |
| --- | --- | --- |
| **Origine de l'air** | Aspire l'air intérieur tempéré ($20\,^\circ\text{C}$). | Aspire l'air extérieur froid ($0\,^\circ\text{C}$). |
| **Régime thermique** | Température de soufflage plus élevée ($35\text{--}45\,^\circ\text{C}$) ; appoint de chauffage pur. | Température de soufflage plus modérée, mais rendement thermique exceptionnel (65 %–75 %). |
| **Hygiène de l'air** | N'apporte aucun air neuf ; recycle les polluants intérieurs. | Insuffle un air neuf hygiénique préchauffé, allégeant la facture du chauffage principal. |
| **Domaine de prédilection** | Résidences secondaires, ateliers, chauffage d'appoint pièce par pièce. | Entrepôts industriels, gymnases, établissements scolaires et bâtiments agricoles. |

## Régulation : thermostat différentiel et clapet anti-retour

Un capteur laissé sans automatisme transforme la maison en glacière par temps couvert. Deux organes sont strictement obligatoires :

1. **Régulateur différentiel ($\Delta T$) :** Ne jamais utiliser une simple minuterie ou un thermostat ambiant classique. Le régulateur différentiel compare en permanence deux sondes : température du capteur ($T_c$) et température de la pièce ($T_p$). Le ventilateur démarre uniquement lorsque $T_c \ge T_p + 5\,^\circ\text{C}$. Dès qu'un nuage fait chuter le capteur sous $T_c \le T_p + 2\,^\circ\text{C}$, le ventilateur s'arrête instantanément pour éviter d'insuffler un air ressenti comme froid.
2. **Clapet anti-retour de gravité :** Sur la conduite d'entrée et de sortie, placez des clapets battants ultralégers en feuille d'aluminium ou membrane silicone. La nuit, dès que le capteur extérieur passe sous zéro, les battants retombent par gravité pour verrouiller le conduit contre le thermosiphon inversé.
3. **Volet d'échappement estival (Bypass) :** L'été, le capteur doit être isolé de l'intérieur. Un volet haut est ouvert vers l'extérieur pour évacuer l'air brûlant par tirage naturel dans l'atmosphère, protégeant le mur et le caisson de la surchauffe.

## Protocole de mise en œuvre : dimensionnement, fabrication et pose

1. **Calculer la surface requise :** Compter $1\text{ m}^2$ de capteur pour $10\text{ à }15\text{ m}^2$ de surface habitable bien isolée en appoint thermique.
2. **Implantation et orientation :** Fixer le capteur verticalement sur un mur extérieur plein Sud ($\pm 15^\circ$ sous nos latitudes). La pose verticale à $90^\circ$ est idéale en hiver (soleil bas sur l'horizon) et limite la surchauffe estivale (soleil haut).
3. **Construction du caisson :** Fabriquer un cadre rigide en tôle d'acier galvanisé, profilés d'aluminium ou contreplaqué marine ignifugé (profondeur de 12 à 18 cm).
4. **Isolation thermique sans COV :** Garnir le fond et les côtés avec 30 à 50 mm de laine de roche haute densité ($\ge 50\text{ kg/m}^3$) surfacée d'un pare-vapeur aluminium. Proscrire formellement polystyrène et mousses PU.
5. **Fabrication de l'absorbeur :** Utiliser une tôle d'aluminium de 0,8 à 1,2 mm en circulation arrière ou du métal déployé pour un flux matriciel. Dégraisser et peindre à la peinture noire mate spéciale poêle (600 °C). Exposer l'absorbeur au soleil pendant au moins 48 heures pour éliminer tout solvant avant fermeture.
6. **Pose du vitrage :** Installer un verre de sécurité trempé à faible teneur en fer (4 mm, transmission solaire $\ge 91\%$). Étancher la périphérie avec des profilés en EPDM résistant à 85 °C.
7. **Ventilation et conduits :** Choisir un ventilateur hélicoïde sans balais (12V DC) avec roulements endurants jusqu'à 70 °C. Traverser la paroi avec des gaines rigides en acier spiralé de 125 ou 150 mm.
8. **Étanchéité périphérique :** Mastiquer tous les assemblages au silicone neutre haute température (250 °C).
9. **Câblage du différentiel :** Poser les sondes PT1000/NTC et étalonner les seuils de consigne ($\Delta T_{\text{en}} = 6\,^\circ\text{C}$, $\Delta T_{\text{hors}} = 2\,^\circ\text{C}$).
10. **Mesure aéraulique :** Contrôler la vitesse d'insufflation à l'anémomètre et caler le ventilateur pour garantir au moins $40\text{ m}^3\text{/h}$ par mètre carré de panneau.

## Tableau d'aide au diagnostic des dysfonctionnements

| Symptôme constaté | Cause technique | Mesure corrective |
| --- | --- | --- |
| **Odeur âcre de solvant ou de plastique chaud** | Dégradation de l'isolant synthétique ou peinture d'absorbeur non étuvée. | Stopper le ventilateur. Remplacer l'isolant par de la laine de roche et réappliquer une peinture poêle étuvée à l'extérieur. |
| **Courant d'air glacial sortant de la bouche la nuit** | Clapet de gravité bloqué ouvert ou manquant ; thermosiphon inversé. | Installer un clapet anti-retour à membrane légère en feuille d'aluminium ou un registre motorisé à rappel par ressort. |
| **Air de sortie brûlant ($>70\,^\circ\text{C}$) mais la pièce ne chauffe pas** | Débit d'air largement insuffisant ; fortes déperditions à travers la vitre. | Augmenter la vitesse du ventilateur, nettoyer les filtres et passer les gaines en diamètre 125 ou 150 mm. |
| **Le ventilateur souffle de l'air frais lors d'un voile nuageux** | Système piloté par un thermostat fixe au lieu d'un régulateur différentiel. | Installer un régulateur différentiel $\Delta T$ programmé pour couper dès que $\Delta T \le 2\,^\circ\text{C}$. |
| **Condensation excessive ruisselant sur la face interne du verre** | Infiltration d'humidité extérieure ou fuite d'air humide de la maison à l'arrêt. | Déboucher les fentes d'évacuation d'eau en bas de cadre et renouveler les joints EPDM du vitrage. |

## Contexte historique : le brevet d'Edward S. Morse (1881)

Le capteur solaire à air moderne plonge directement ses racines dans l'ingéniosité américaine de la fin du XIXe siècle. Le naturaliste et inventeur **Edward Sylvester Morse, originaire de Salem (Massachusetts)**, dépose et obtient en 1881 le brevet [US246626A](https://patents.google.com/patent/US246626A/en) intitulé *« Warming and ventilating apartments by the sun's rays »* (« Chauffage et ventilation d'appartements par les rayons solaires »).

Morse installa un caisson de bois peu profond vitré contre la façade sud de son habitation, doublé à l'arrière d'une plaque de tôle peinte en noir. L'appareil disposait de registres réglables en partie basse et haute, offrant aux occupants le choix entre un recyclage d'air intérieur pour chauffer la pièce ou l'introduction d'air frais extérieur pour ventiler en hiver.

Le programme Solar Heating and Cooling de l'Agence Internationale de l'Énergie (AIE) reconnaît officiellement le dispositif de Morse de 1881 comme le premier capteur solaire à air breveté de l'histoire. Sa conception architecturale constitue encore aujourd'hui la référence fonctionnelle des capteurs muraux à air chaud.

## Sources

- [IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems](https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf)
- [U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays](https://patents.google.com/patent/US246626A/en)
- [DOE/NREL — Solar Ventilation Preheating](https://www.nrel.gov/docs/fy99osti/26012.pdf)
- [DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System](https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf)
- [IEA SHC Task 73 — Testing transpired air collectors](https://pubs.iea-shc.org/article?NewsID=607)
- [Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat](https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm)
