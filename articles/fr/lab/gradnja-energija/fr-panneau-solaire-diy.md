---
title: "Panneau solaire DIY : physique des cellules PV, soudure et sécurité électrique"
slug: "fr-panneau-solaire-diy"
conceptId: "solarni-panel-diy"
description: "Comment assembler un petit module photovoltaïque au silicium cristallin à partir de cellules individuelles. Schéma équivalent, soudure des rubans, prévention des points chauds et essais I-V."
excerpt: "Une cellule solaire brute est une plaquette semi-conductrice très fragile. Découvrez la physique des chaînes en série, la métallurgie du brasage, la protection par diodes by-pass et les limites d'un prototype face à un panneau certifié."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1954
yearDisplay: "1954 — Bell Laboratories démontre aux États-Unis la première cellule solaire pratique au silicium ; jalon majeur de la lignée des modules PV au silicium cristallin, pas le début de tous les dispositifs photovoltaïques"
region: "North America"
country: "United States"
originDisplay: "États-Unis — la démonstration Bell Laboratories de 1954 sert ici de jalon historique ; l’effet photovoltaïque et des dispositifs antérieurs ont une histoire internationale plus large"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construction", "énergie", "solaire PV", "module photovoltaïque", "solaire DIY"]
coverImage: "/images/fr/lab/gradnja-energija/fr-panneau-solaire-diy/cover.webp"
coverImageAlt: "Illustration d'un panneau solaire"
gallery: []
sources:
  - title: "U.S. Department of Energy — Solar Photovoltaic Manufacturing Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics"
  - title: "U.S. Department of Energy — Solar Photovoltaic Cell Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics"
  - title: "IEC 61215-1:2021 — Terrestrial PV Module Design Qualification and Type Approval"
    url: "https://webstore.iec.ch/en/publication/61345"
  - title: "IEC 61730-1:2023 — Photovoltaic Module Safety Qualification"
    url: "https://webstore.iec.ch/en/publication/59803"
  - title: "NREL — Aging Gracefully: Extending the Lifetime of Solar Modules"
    url: "https://www.nlr.gov/news/detail/features/2022/aging-gracefully-how-nrel-is-extending-the-lifetime-of-solar-modules"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "APS — April 25, 1954: Bell Labs Demonstrates the First Practical Silicon Solar Cell"
    url: "https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell"
  - title: "IEA PVPS — Review of Failures of Photovoltaic Modules (2014)"
    url: "https://iea-pvps.org/wp-content/uploads/2020/01/IEA-PVPS_T13-01_2014_Review_of_Failures_of_Photovoltaic_Modules_Final.pdf"
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "5Zy3ELxwdtE"
  title: "DIY Monocrystalline Solar Panel: Tabbing and Assembly"
  description: "Vidéo liée à l'assemblage de cellules solaires dans un petit module photovoltaïque artisanal ; les images originales, l'auteur et les étapes n'ont pas été vérifiés indépendamment. Brasage, défauts électriques, intempéries et risques d'incendie exigent des précautions. La vidéo ne valide pas la certification pour toiture."
  url: "https://www.youtube.com/watch?v=5Zy3ELxwdtE"
readTime: 12
related: ["3d-stampani-solarni-tracker", "tesla-powerwall"]
---

<aside class="article-warning" role="note">
**Avertissements critiques sur les arcs électriques en courant continu (DC), l'incendie et les résines toxiques :**
1. **Danger mortel d'arc électrique permanent en courant continu (DC Arc Fault) :** À la différence du courant alternatif (AC) qui s'annule 100 fois par seconde (à 50 Hz), éteignant ainsi spontanément les arcs, le courant continu (DC) généré par des cellules solaires entretient un arc de plasma continu d'une température supérieure à 3 000 °C dès que la tension dépasse 30 à 50 V DC. Une brasure sèche, une cellule microfissurée ou une cosse desserrée sous charge provoquent l'inflammation immédiate des châssis en bois ou des plastiques. Limitez impérativement les modules éducatifs DIY au domaine de la très basse tension de sécurité (TBTS, inférieure à 24 V DC).
2. **Destruction des contacts par flux décapants acides :** L'usage de flux décapant pour plomberie ou de pâtes acides de décapage est rigoureusement banni. Les résidus acides attaquent les collecteurs en argent par corrosion galvanique, interrompant le circuit en quelques semaines. Utilisez exclusivement du flux de colophane légèrement activée sans nettoyage (RMA). Réglez le fer à souder entre 320 °C et 340 °C : une surchauffe ou un contact de plus de 2 à 3 secondes brise instantanément le cristal de silicium de 180 µm par choc thermique.
3. **Altération et toxicité des résines non adaptées :** Ne noyez jamais les cellules dans de la résine polyester automobile, de l'époxy ordinaire ou du mastic silicone acétique. L'acide acétique dégrade la métallisation, tandis que les résines époxydes sans traitement anti-UV virent au brun foncé en 6 à 12 mois, bloquant la lumière. Utilisez uniquement des films solaires réticulants EVA, des élastomères POE ou du silicone optique bicomposant (Sylgard 184).
</aside>

Une cellule solaire individuelle au silicium cristallin est une merveille de physique du solide, mais d'une extrême vulnérabilité. Épaisse de 0,16 à 0,18 mm seulement, elle se brise sous une légère pression mécanique et ne génère à plein soleil qu'une tension à vide d'environ 0,58 à 0,62 V.

Pour transformer ces plaquettes fragiles en un générateur exploitable, il convient de les interconnecter et de les encapsuler au sein d'un **module photovoltaïque (panneau)**. La construction d'un petit panneau solaire artisanal constitue une excellente leçon pratique de physique des semi-conducteurs, de métallurgie de brasage et de science des matériaux. Sa vocation n'est pas de concurrencer les panneaux de toiture industriels, mais d'appréhender les contraintes réelles de fonctionnement.

## Physique photovoltaïque : jonction p-n et schéma équivalent

La cellule solaire convertit la lumière par effet photovoltaïque au sein d'une jonction p-n au silicium. Lorsqu'un photon d'énergie supérieure à la bande interdite du silicium ($E_g \approx 1{,}12\text{ eV}$) frappe le réseau cristallin, il libère un électron vers la bande de conduction, créant une paire électron-trou. Le champ électrique interne de la zone de déplétion sépare ces charges en dirigeant les électrons vers l'électrode avant négative et les trous vers l'électrode arrière positive.

Le comportement réel de la cellule sous charge est modélisé par le schéma équivalent à une diode :

$$I = I_{ph} - I_0 \cdot \left[ \exp\left(\frac{q \cdot (V + I \cdot R_s)}{n \cdot k \cdot T}\right) - 1 \right] - \frac{V + I \cdot R_s}{R_{sh}}$$

Où :
- $I_{ph}$ — photocourant généré, directement proportionnel à l'éclairement solaire ($\text{A}$),
- $I_0$ — courant de saturation inverse d'obscurité de la diode ($\text{A}$),
- $q$ — charge élémentaire de l'électron ($1{,}602 \times 10^{-19}\text{ C}$),
- $V$ et $I$ — tension et courant disponibles aux bornes,
- $R_s$ — résistance série interne (résistance du silicium, des grilles d'argent et des brasures ; à minimiser, idéalement $< 0{,}01\ \Omega$),
- $R_{sh}$ — résistance shunt ou parallèle (fuites sur les pourtours du wafer ; à maximiser, idéalement $> 1.000\ \Omega$),
- $n$ — facteur d'idéalité de la diode ($1{,}0\text{--}1{,}5$),
- $k$ — constante de Boltzmann ($1{,}381 \times 10^{-23}\text{ J/K}$),
- $T$ — température absolue de jonction ($\text{K}$).

### La contrainte de l'appairage en série

Lorsque les cellules sont soudées en série pour élever la tension globale ($V_{\text{chaîne}} = \sum V_i$), **le même courant traverse rigoureusement chaque cellule de la chaîne**.

Si l'on associe 35 cellules impeccables délivrant un courant de $5{,}0\text{ A}$ avec une seule cellule microfissurée ou dégradée ne laissant passer que $3{,}5\text{ A}$, l'ensemble de la chaîne est bridé à $3{,}5\text{ A}$. La cellule la plus faible fait office de goulot d'étranglement hydraulique, gaspillant un tiers de l'énergie potentielle du panneau.

## Physique de l'ombrage et formation de points chauds (Hot-Spots)

Le danger opérationnel majeur survient lorsqu'une seule cellule est partiellement occultée par une feuille ou une salissure alors que le reste du panneau est en plein soleil :

1. **Polarisation inverse :** La cellule à l'ombre cesse de générer du photocourant. Cependant, les autres cellules ensoleillées continuent de pousser le courant du circuit à travers elle. Pour que le courant circule, la tension aux bornes de la cellule masquée s'inverse violemment : elle passe en polarisation inverse et se transforme en **résistance dissipatrice de puissance**.
2. **Destruction thermique :** Toute l'énergie électrique produite par les cellules ensoleillées de la chaîne est évacuée sous forme de chaleur au cœur de cette unique plaquette occultée :

   $$P_{\text{diss}} = I_{\text{chaîne}} \cdot |V_{\text{inverse}}|$$

   Sur une série d'une trentaine de cellules, cette dissipation atteint 15 à 25 W concentrés sur une zone minuscule. La température locale s'élève à **150 °C–200 °C**, créant un **point chaud (hot-spot)**. La chaleur brûle l'encapsulant polymère, fissure le wafer de silicium et peut perforer la feuille arrière, provoquant un départ de feu.
3. **Protection par diodes by-pass :** Les modules professionnels équipent leurs sous-chaînes de 18 à 24 cellules de diodes Schottky montées en antiparallèle. Dès qu'une cellule est masquée, la diode devient passante et court-circuite la section ombragée, écartant tout échauffement dangereux. Sur un module artisanal, l'installation de diodes by-pass dans la boîte de jonction est indispensable.

## Métallurgie du brasage : Tabbing et Stringing

L'interconnexion met en œuvre deux opérations : le *tabbing* (pose des rubans de cuivre plats sur les pistes avant) et le *stringing* (raccordement de la face arrière d'une cellule à la face avant de la suivante) :

```
Mise en série des cellules (Stringing) :
       [Face avant (-)]                            [Face avant (-)]
+-----------------------------+             +-----------------------------+
|          CELLULE 1          |             |          CELLULE 2          |
+-----------------------------+             +-----------------------------+
       [Face arrière (+)]                          [Face arrière (+)]
              \                                           \
               \==== Ruban tabbing depuis face arrière 1 ====> brasé sur face avant 2
```

### Directives pour un brasage sans casse
- **Ruban d'interconnexion (Tabbing wire) :** Employer un ruban de cuivre plat recuit (largeur 1,6 à 2,0 mm, épaisseur 0,15 à 0,20 mm) étamé de façon régulière avec un alliage étain-plomb (60/40) ou sans plomb (Sn/Ag/Cu). Proscrire le fil rond qui génère des contraintes mécaniques ponctuelles mortelles pour le silicium.
- **Application du flux RMA :** Déposer une ligne fine de flux de colophane légèrement activé avec un crayon applicateur le long des pistes collectrices en argent.
- **Technique de panne :** Utiliser une panne biseautée réglée à 330 °C. Déplacer la panne sans peser à une cadence régulière d'environ 1 cm par seconde. La brasure doit napper le ruban d'un éclat métallique net sans créer d'aspérités.

## Empilement des couches et encapsulation

Un module résistant aux intempéries repose sur un complexe multicouche laminé à chaud :

1. **Vitrage avant trempé (3,2 mm) :** Verre de sécurité solaire à faible teneur en fer avec texture antireflet. Le verre à vitre ordinaire est inadapté car ses oxydes de fer absorbent jusqu'à 10 % du rayonnement.
2. **Encapsulant supérieur (EVA / POE) :** Film d'éthylène-acétate de vinyle (0,45 mm). Sous vide à 145–150 °C, il fond, réticule et devient parfaitement transparent.
3. **Chaîne de cellules interconnectées.**
4. **Encapsulant inférieur (EVA / POE).**
5. **Feuille arrière protectrice (Backsheet) :** Complexe multicouche isolant (Tedlar/PET/Tedlar) assurant une rigidité diélectrique jusqu'à 1 000 V DC et barrant le passage à la vapeur d'eau.
6. **Cadre aluminium et joint EPDM :** Confère la rigidité mécanique et assure l'étanchéité périphérique.

## Mesures et caractéristiques électriques (courbe I-V)

Les performances du module s'évaluent en traçant sa courbe Courant-Tension (I-V) sous Conditions d'Essai Normalisées (STC : $1 000\text{ W/m}^2$, température de cellule $25\,^\circ\text{C}$, spectre AM 1,5) :

- **Tension en circuit ouvert ($V_{oc}$) :** Tension mesurée à vide ($I = 0$), d'environ $0{,}58\text{--}0{,}64\text{ V}$ par cellule.
- **Courant de court-circuit ($I_{sc}$) :** Courant maximal lorsque les pôles sont court-circuités ($V = 0$), fonction directe de la surface et de l'ensoleillement ($30\text{--}38\text{ mA/cm}^2$).
- **Point de puissance maximale (MPP) :** Coordonnées de fonctionnement ($V_{mp}, I_{mp}$) où la puissance délivrée atteint son sommet : $P_{mp} = V_{mp} \cdot I_{mp}$.
- **Facteur de forme (Fill Factor — FF) :** Indicateur de pureté de la jonction :

  $$FF = \frac{V_{mp} \cdot I_{mp}}{V_{oc} \cdot I_{sc}}$$

Un bon module présente un $FF$ compris entre 0,75 et 0,82. Une valeur inférieure à 0,65 signale des résistances série excessives imputables à des brasures défectueuses.

## Protocole de réalisation : montage d'un module éducatif 6V

Ce protocole permet de réaliser un module sécurisé de 12 cellules en série (tension nominale 6 V, $V_{oc} \approx 7{,}2\text{ V}$) :

1. **Tri des plaquettes :** Sélectionner 12 cellules monocristallines de même courant. Rejeter les plaquettes présentant des amorces de fêlures sous éclairage rasant.
2. **Découpe des rubans :** Sectionner les rubans à une longueur égale à deux fois la largeur de la cellule plus 5 mm de boucle de dilatation.
3. **Brasage face avant :** Enduire de flux RMA et braser le ruban à 330 °C sur les pistes avant de chaque cellule.
4. **Assemblage de la chaîne :** Aligner les cellules sur un gabarit en laissant 2 à 3 mm de jeu. Braser les rubans libres de la face avant de la cellule 1 sur les plots arrière de la cellule suivante pour former deux chaînes de 6 cellules.
5. **Contrôle intermédiaire :** Exposer les chaînes à la lumière et relever la tension à vide au multimètre ($V_{oc} \approx 3{,}6\text{ V}$ pour 6 cellules).
6. **Liaison des chaînes :** Réunir les deux séries avec un ruban de cuivre large de 5 mm et braser les fils d'alimentation de sortie.
7. **Nettoyage et coulage :** Nettoyer le verre trempé à l'alcool isopropylique. Pour une réalisation sans laminateur à vide, employer un silicone optique bicomposant de coulage (type Sylgard 184).
8. **Enrobage sans bulles :** Verser lentement le silicone dégazé sur le circuit en évitant les poches d'air sous le silicium. Laisser polymériser 24 heures à température ambiante.
9. **Boîte de jonction et diode by-pass :** Coller une boîte de dérivation étanche au dos. Braser une diode Schottky en antiparallèle sur les sorties et serrer les presse-étoupes.
10. **Tracé de la courbe I-V :** Brancher le panneau sur un rhéostat variable et mesurer le courant et la tension pour différentes charges au soleil de midi afin de déduire la puissance crête réelle ($P_{mp}$).

## Diagnostic des dysfonctionnements et mesures correctives

| Symptôme constaté | Cause technique | Intervention requise |
| --- | --- | --- |
| **Tension $V_{oc}$ normale, mais le courant s'effondre sous charge** | Brasure sèche ou ruban fissuré s'écartant sous dilatation thermique lors du passage du courant. | Inspecter le panneau en charge à la caméra thermique ; la mauvaise brasure apparaît comme un point incandescent. |
| **Point de brûlure brun et boursouflure sur une cellule (hot-spot)** | Cellule fissurée ou masquée fonctionnant en polarisation inverse et dissipant l'énergie de la chaîne. | Installer des diodes by-pass dans la boîte de jonction ; dégager l'ombre ou remplacer la section endommagée. |
| **L'encapsulant jaunit et s'opacifie au bout de quelques mois** | Résine époxy inadaptée ou mastic silicone acétique dégageant de l'acide. | Module hors d'usage. Utiliser impérativement pour les projets futurs du film EVA solaire ou du silicone optique. |
| **Traces blanches dendritiques (« traces d'escargot ») sur les doigts d'argent** | Infiltration d'humidité réagissant avec l'argent pour former des nanoparticules de carbonate d'argent. | Améliorer l'étanchéité des joints EPDM périphériques et vérifier la feuille arrière. |
| **Courant de court-circuit inférieur de 30 à 50 % aux spécifications** | Cellule sous-dimensionnée étranglant la série, ou résistance série parasite anormale. | Tester et trier individuellement les cellules avant le montage définitif. |

## Contexte historique : les Bell Laboratories et la percée de 1954

Si la découverte de l'effet photovoltaïque remonte à **1839** avec les travaux d'Alexandre-Edmond Becquerel et les premières cellules au sélénium de Charles Fritts en 1883 au rendement inférieur à 1 %, le photovoltaïque au silicium voit véritablement le jour en **1954**.

Au sein des **Bell Telephone Laboratories de Murray Hill (New Jersey, États-Unis)**, le physicien **Gerald Pearson**, le chimiste **Calvin Fuller** et l'ingénieur **Daryl Chapin** réussissent la première diffusion contrôlée de bore dans des plaquettes de silicium monocristallin dopé n pour créer une jonction p-n efficace.

Le **25 avril 1954**, les Bell Labs présentent publiquement leur batterie solaire au silicium affichant un rendement record de **6 %** (porté ultérieurement à 11 %). Pour la première fois dans l'histoire, un dispositif solide produisait suffisamment de puissance pour faire tourner un petit moteur électrique et alimenter un émetteur radio.

Cette percée majeure a établi l'architecture des cellules au silicium cristallin à collecteurs métalliques qui génèrent aujourd'hui l'immense majorité de l'électricité solaire sur Terre.

## Sources

- [U.S. Department of Energy — Solar Photovoltaic Manufacturing Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics)
- [U.S. Department of Energy — Solar Photovoltaic Cell Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics)
- [IEC 61215-1:2021 — Terrestrial PV Module Design Qualification and Type Approval](https://webstore.iec.ch/en/publication/61345)
- [IEC 61730-1:2023 — Photovoltaic Module Safety Qualification](https://webstore.iec.ch/en/publication/59803)
- [NREL — Aging Gracefully: Extending the Lifetime of Solar Modules](https://www.nlr.gov/news/detail/features/2022/aging-gracefully-how-nrel-is-extending-the-lifetime-of-solar-modules)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [APS — April 25, 1954: Bell Labs Demonstrates the First Practical Silicon Solar Cell](https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell)
- [IEA PVPS — Review of Failures of Photovoltaic Modules (2014)](https://iea-pvps.org/wp-content/uploads/2020/01/IEA-PVPS_T13-01_2014_Review_of_Failures_of_Photovoltaic_Modules_Final.pdf)
