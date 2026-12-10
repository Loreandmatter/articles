---
title: "Masse thermique à MCP : stockage de chaleur latente dans les bâtiments"
slug: "fr-masse-thermique"
conceptId: "termalna-masa-pcm"
description: "Guide technique et scientifique sur les matériaux à changement de phase (MCP/PCM) dans le bâtiment : thermodynamique de la chaleur latente, problème de Stefan, paraffines contre hydrates de sel, régénération nocturne et sécurité incendie."
excerpt: "Un MCP peut emmagasiner beaucoup de chaleur latente, mais son efficacité réelle dépend du cycle thermique, de la fraction active, des échanges et de sa régénération."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1946
yearDisplay: "1946 — Maria Telkes et le projet d'énergie solaire du MIT testent le sulfate de sodium (sel de Glauber) comme stockage de chaleur latente dans une maison solaire aux États-Unis ; jalon historique de recherche, pas l'invention de tous les MCP"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "research-context"
originDisplay: "États-Unis — l'expérience solaire du MIT de 1946 avec le sel de Glauber sert de jalon de recherche sur l'énergie des bâtiments ; la physique du changement de phase et le stockage thermique ont une histoire internationale plus large"
originCanonical: true
tags: ["construction", "énergie", "PCM", "masse thermique", "stockage thermique", "enveloppe du bâtiment"]
coverImage: "/images/fr/lore/gradnja-energija/fr-masse-thermique/cover.webp"
coverImageAlt: "Illustration de la masse thermique"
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
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "jeKgmCOtifo"
  title: "Orange Climate - PCM in a Climate Ceiling"
  description: "Vidéo liée aux matériaux à changement de phase dans un plafond climatique ; fabricant, pose, mesures de température et résultats n'ont pas été vérifiés indépendamment. Le MCP stocke et libère de la chaleur latente uniquement dans un cycle thermique adapté ; il ne remplace ni l'isolation ni la climatisation. L'encapsulation, les fuites, le comportement au feu et les avis techniques exigent une étude spécialisée."
  url: "https://www.youtube.com/watch?v=jeKgmCOtifo"
readTime: 12
related: []
---

<aside class="article-warning" role="note">
**Avertissements critiques de sécurité et de conception : inflammabilité des paraffines, fuites de liquide et risque de « batterie morte » :**
1. **Sécurité incendie des MCP à paraffine :** Les paraffines constituent une charge combustible, notamment en cas de fuite. La microencapsulation ou une classe d'essai prise isolément ne démontrent pas la conformité au feu de l'ensemble plafond/mur. Utiliser des produits et assemblages approuvés pour leur emploi, avec justificatifs de réaction au feu, fumées et consignes de pose.
2. **Régénération nocturne incomplète :** Un MCP stocke la chaleur sans la détruire. Il doit céder assez d'énergie pour se resolidifier avant le cycle suivant. Température de solidification, transfert, durée et exploitation commandent le résultat ; ni un écart de 3–5 °C ni 4–6 renouvellements d'air par heure ne sont des obligations universelles.
3. **Interdiction de percer ou découper les macrocapsules :** Ne percez, ne découpez et ne vissez jamais dans des cassettes hermétiques industrielles renfermant du MCP. L'écoulement de liquide dans les cavités murales ruine les isolants en laine minérale, tâche les doublages et engendre une corrosion agressive des rails métalliques.
</aside>

La masse thermique traditionnelle — voiles de béton armé, maçonneries de pierre ou briques pleines — régule le confort intérieur par **chaleur sensible**. Sous l'effet des apports solaires ou de l'occupation, la température du matériau s'élève en stockant des calories ; lorsque l'air fraîchit, la masse restitue lentement cette chaleur. Ce mode opératoire impose toutefois de lourdes charges structurelles et implique des oscillations thermiques intérieures de 4 °C à 8 °C pour emmagasiner une énergie significative.

Les matériaux à changement de phase (MCP ou PCM) emmagasinent de la chaleur lors de la fusion et la restituent à la solidification. La transition s'étale sur une plage propre à chaque formulation, pas nécessairement 1–2 °C ni à température parfaitement constante. L'effet sur le bâtiment dépend des échanges, de la pose et de la régénération.

```
          DYNAMIQUE DE CHANGEMENT DE PHASE ET STOCKAGE LATENT

     Température (°C)
          ^
          |                        /  Phase liquide (chaleur sensible)
          |                       /   Cp,l ≈ 2,1 kJ/(kg·K)
    T2 ---+----------------------/
          |                     +-----------------------------+
          |                     | TRANSITION DE PHASE (Fusion)|
    Tm ---+---------------------+ Chaleur latente ΔHf         +--------
          |                     | 150–240 kJ/kg à T constante |
          |                    /+-----------------------------+
    T1 ---+-------------------/
          |                  /  Phase solide (chaleur sensible)
          |                 /   Cp,s ≈ 1,8 kJ/(kg·K)
          +------------------------------------------------------------>
                                                        Énergie thermique Q
```

## Thermodynamique de la chaleur latente : Comparatif MCP et béton

L'enthalpie totale accumulée par un matériau à changement de phase lorsqu'il s'échauffe d'une température initiale $T_1$ (solide) à une température finale $T_2$ (liquide) correspond à la somme des composantes sensibles et de la chaleur latente de fusion :

$$Q = m \cdot \left[ \int_{T_1}^{T_m} C_{p,s}(T)\,dT + \Delta H_f + \int_{T_m}^{T_2} C_{p,l}(T)\,dT \right]$$

où :
- $m$ est la masse du MCP ($\text{kg}$),
- $C_{p,s}$ et $C_{p,l}$ sont les capacités thermiques massiques dans les états solide et liquide ($\text{kJ/(kg}\cdot\text{K)}$),
- $T_m$ est la température nominale de fusion ($^\circ\text{C}$),
- $\Delta H_f$ est l'enthalpie massique de fusion ($\text{kJ/kg}$, généralement $150\text{--}240\text{ kJ/kg}$).

### Analyse quantitative : Une compacité 45 fois supérieure au béton

Considérons une plage de confort thermique restreinte autorisant une dérive journalière de seulement **4 °C** (de 20 °C à 24 °C) :
- **Béton armé :** $C_p \approx 1{,}0\text{ kJ/(kg}\cdot\text{K)}$. Pour une hausse de $\Delta T = 4\text{ K}$, un kilogramme de béton emmagasine :
  $$Q_{\text{béton}} = 1\text{ kg} \cdot 1{,}0\text{ kJ/(kg}\cdot\text{K)} \cdot 4\text{ K} = 4\text{ kJ}$$
- **MCP paraffinique ($T_m = 22\,^\circ\text{C}$, $\Delta H_f = 180\text{ kJ/kg}$) :** Sur ce même intervalle de 4 °C, un kilogramme de paraffine stocke sa chaleur sensible solide ($2\text{ K} \cdot 1{,}8 = 3{,}6\text{ kJ}$), l'intégralité de sa chaleur latente de fusion ($180\text{ kJ}$) et sa chaleur sensible liquide ($2\text{ K} \cdot 2{,}1 = 4{,}2\text{ kJ}$) :
  $$Q_{\text{MCP}} = 3{,}6 + 180 + 4{,}2 = 187{,}8\text{ kJ}$$

Dans cet **exemple idéalisé par kilogramme**, la fusion complète de la paraffine pure permet environ **47 fois** l'énergie emmagasinée par 1 kg de béton réchauffé de 4 K. Cela ne signifie pas qu'une plaque de plâtre mince remplace universellement un mur épais : masse des capsules, fraction active, plage thermique et transferts modifient le résultat.

## Le verrou de la conductivité thermique : Problème de Stefan et cinétique d'échange

En dépit de leur exceptionnelle densité de stockage, les MCP organiques partagent une limitation physique majeure : **une très faible conductivité thermique** ($k \approx 0{,}15\text{--}0{,}25\text{ W/(m}\cdot\text{K)}$ pour les paraffines, contre $k \approx 1{,}5\text{ W/(m}\cdot\text{K)}$ pour le béton).

Dès que la face externe fond, la pellicule liquide agit comme un isolant thermique, entravant la pénétration de la chaleur vers le cœur resté solide. D'après le problème de Stefan relatif à la progression du front de changement de phase, la durée de fusion complète d'un panneau d'épaisseur $L$ est proportionnelle au carré de cette épaisseur :

$$t_{\text{fusion}} \approx \frac{\rho \cdot \Delta H_f \cdot L^2}{2 \cdot k \cdot \Delta T}$$

Une couche de paraffine de 50 mm peut fondre lentement, mais une durée universelle de **15 heures** ne peut se déduire de sa seule épaisseur. Écart thermique, échanges superficiels, géométrie et données du matériau déterminent la durée.

### Dispositifs pour accélérer les transferts thermiques :
1. **Microencapsulation :** Emprisonnement du MCP dans des microbilles de 2 à 20 µm en polymère synthétique (mélamine ou acrylique). Le ratio surface/volume ($A/V$) colossal ramène les distances de diffusion thermique à l'échelle du micromètre, assurant une fusion instantanée.
2. **Matrices de graphite naturel expansé (ENG) :** L'adjonction d'une structure poreuse en graphite fait bondir la conductivité thermique de $0{,}2$ à plus de $3{,}0\text{ à }5{,}0\text{ W/(m}\cdot\text{K)}$, autorisant des régimes de charge et décharge très dynamiques.
3. **Aillettes et alvéoles en aluminium :** Les macrocassettes sont pourvues d'ailettes internes conduisant la chaleur au cœur du fluide.

## Familles de matériaux : Paraffines organiques contre sels hydratés inorganiques

| Caractéristique | MCP organiques (Paraffines et acides gras) | MCP inorganiques (Hydrates de sels, ex. sel de Glauber) |
| --- | --- | --- |
| **Chaleur latente de fusion ($\Delta H_f$)** | $150\text{--}220\text{ kJ/kg}$ | **$180\text{--}280\text{ kJ/kg}$** (densité volumique plus haute) |
| **Conductivité thermique ($k$)** | Faible ($0{,}15\text{--}0{,}25\text{ W/(m}\cdot\text{K)}$) | **Moyenne ($0{,}5\text{--}1{,}0\text{ W/(m}\cdot\text{K)}$)** |
| **Dilatation volumique à la fusion** | Élevée (jusqu'à 10–15 % d'expansion) | Modérée (~5 %) |
| **Stabilité au cyclage (>10 000 cycles)** | **Remarquable (fusion congruente)** | Forte propension à la séparation de phases sans gélifiant |
| **Tendance au sous-refroidissement** | Quasi nulle | **Critique ($5\text{--}15\,^\circ\text{C}$ sans agent nucléant)** |
| **Comportement au feu** | **Combustibles (hydrocarbures)** | **Incombustibles (sels minéraux)** |
| **Agressivité corrosive** | Non corrosifs | **Très corrosifs sur l'acier et l'aluminium** |

## L'impératif de régénération nocturne et le risque de « batterie morte »

L'erreur technique la plus fréquente réside dans la sous-estimation du refroidissement de nuit. Le MCP se comporte comme un accumulateur électrique : **il ne peut emmagasiner d'énergie que s'il a été préalablement déchargé**.

1. **Absorption diurne :** Lorsque le MCP atteint sa plage de transition, il peut fondre partiellement ou complètement. Des baisses de température de pointe de 2–4 °C sont rapportées dans certains essais mais ne sont pas garanties pour chaque bâtiment.
2. **Cycle nocturne (décharge / solidification) :** Pour redevenir solide avant le lendemain, le MCP doit obligatoirement évacuer ses calories vers un puits de fraîcheur :
   - **Refroidissement nocturne passif :** Utile si l'air extérieur et les surfaces sont assez frais pour extraire la chaleur du MCP choisi ; 18 °C n'est pas un seuil général.
   - **Ventilation ou refroidissement actifs :** Débits, durée et commande sont à dimensionner selon le produit, le climat et le bâtiment ; 4–6 volumes par heure ne sont pas un minimum universel.
3. **Décharge incomplète :** Si le MCP demeure largement liquide durant la nuit, la capacité latente disponible le lendemain diminue. Ce sont la température réelle du matériau et sa courbe de solidification qui comptent, non un seuil universel de 22 °C ; une capacité sensible subsiste.

## Diagnostic des pannes et désordres

| Constat visuel / Mesure | Cause d'origine | Remède préconisé |
| --- | --- | --- |
| **Le MCP ne fond jamais par forte chaleur** | Température de changement de phase trop haute, ou MCP installé côté extérieur d'un isolant épais. | Remplacer par un MCP à point de fusion plus bas (ex. 21 °C au lieu de 26 °C) ; repositionner côté intérieur chauffé. |
| **L'effet tampon diminue au fil des jours** | Le MCP ne se resolidifie peut-être pas complètement entre les épisodes chauds. | Vérifier la plage de cristallisation, les températures mesurées et le refroidissement disponible avant de choisir une ventilation ou une stratégie active. |
| **Perte progressive de capacité du sel hydraté** | Fusion incongruente et stratification (le sel anhydre s'est déposé au fond de la cartouche sans se réhydrater). | Remplacer par une solution thixotrope additionnée d'argile bentonitique ou de silice pyrogénée anti-sédimentation. |
| **Taches grasses sur plaques de plâtre ou odeur de cire** | Perforation accidentelle, fatigue mécanique ou microfissure sur macrocassette. | Basculer vers des plaques de plâtre à MCP microencapsulé ou employer des panneaux en aluminium monoblocs sous vide. |
| **Peu de chaleur libérée malgré le refroidissement** | Certains hydrates salins peuvent présenter surfusion ou séparation de phases. | Contrôler le produit et sa fiche technique ; ne pas incorporer soi-même de borax ou de nucléants dans une installation. |

## Évolution historique : De Maria Telkes (1946) aux façades modernes

L'application des matériaux à changement de phase au génie climatique est l'œuvre de la biophysicienne américano-hongroise **Dr Maria Telkes** (« La Reine du Soleil ») au Massachusetts Institute of Technology (MIT), dans le cadre du *Godfrey L. Cabot Solar Energy Research Project*.

En **1946**, Maria Telkes initia les premiers travaux d'envergure sur le sulfate de sodium décahydraté ($\text{Na}_2\text{SO}_4 \cdot 10\text{H}_2\text{O}$, sel de Glauber). Elle identifia que sa température de fusion de **32,4 °C** et son enthalpie latente très élevée ($251\text{ kJ/kg}$) en faisaient un fluide idéal pour la capture solaire passive.

La **Dover Sun House**, conçue en 1948 au Massachusetts par Maria Telkes et l'architecte Eleanor Raymond, stockait la chaleur solaire dans des récipients de sel de Glauber. Les sources évoquent environ **20 à 21 tonnes**. Le projet a été pionnier mais a connu des limites de séparation de phases et de fiabilité ; dix journées consécutives de chauffage garanti sans soleil ne sont pas démontrées.

Bien que le chantier de Dover ait mis en lumière les écueils des sels minéraux — corrosion des contenants, stratification des phases et perte d'étanchéité —, il posa les lois fondamentales du génie thermique : **la performance d'un MCP dépend entièrement de la fiabilité de son confinement et de la maîtrise de sa cinétique de charge/décharge**.

Aujourd'hui, les fabricants intègrent des microcapsules et des mousses de graphite dans les dalles de faux plafonds et les parements légers, concrétisant la vision pionnière de Maria Telkes d'une architecture décarbonée et thermiquement autorégulée.

## Sources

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
