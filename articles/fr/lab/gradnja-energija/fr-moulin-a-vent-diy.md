---
title: "Éoliennes à partir de pièces de vélo — potentiel, limites et réalité mécanique"
slug: "fr-moulin-a-vent-diy"
conceptId: "vetrenjaca-bicikl"
description: "Comment utiliser des pièces de vélo pour explorer le petit éolien, ce que le circuit électrique doit gérer et pourquoi la sécurité exige une conception d'ensemble."
excerpt: "Une éolienne bricolée avec des pièces de vélo illustre la transformation de l'énergie du vent, mais rotor, mât, batterie, câblage et protection doivent former un système cohérent."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1975
yearDisplay: "1975 · éolienne à géométrie de roue de bicyclette testée à Boulder (Colorado) ; ne marque ni l'invention de l'éolien ni le premier réemploi de pièces"
region: "North America"
country: "United States"
originDisplay: "États-Unis · essai documenté en 1975 d'une éolienne à roue de vélo à Boulder, Colorado, dans le cadre des recherches expérimentales des années 1970"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construction", "énergie", "méthodes modernes", "DIY", "sécurité"]
coverImage: "/images/fr/lab/gradnja-energija/fr-moulin-a-vent-diy/cover.webp"
coverImageAlt: "Petite éolienne expérimentale assemblée à partir de pièces de vélo récupérées"
gallery: []
related: ["vetar-turbina-diy"]
sources:
  - title: "U.S. Department of Energy — Small Wind Guidebook"
    url: "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook"
  - title: "Shutter Precision — hub dynamo testing, wheel size and speed"
    url: "https://sp-dynamo.com/series9"
  - title: "NREL — Tutorial of Wind Turbine Control"
    url: "https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/"
  - title: "Engineering for Change — Piggott Axial Flux Alternator Wind Turbine"
    url: "https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/"
  - title: "Re-Alliance — Wind Mobiles for Phone Charging"
    url: "https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps"
  - title: "Virginia Tech — Application of Wind in Large-Scale Electric Power Production"
    url: "https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1"
  - title: "Colorado State University — Energy from the Wind annotated bibliography"
    url: "https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content"
  - title: "ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines"
    url: "https://www.osti.gov/servlets/purl/7315651/"
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "TMhd3NPBtnU"
  title: "Build Your Own Vertical Wind Turbine with a Bicycle Rim"
  description: "Vidéo de référence sur une éolienne expérimentale avec jante de vélo ; les images originales, les matériaux des pales, l'assemblage et la puissance électrique n'ont pas fait l'objet d'un contrôle indépendant. Un essai d'atelier ne prouve pas la tenue en extérieur : survitesse, rupture des pales, mât et freinage exigent un système calculé."
  url: "https://www.youtube.com/watch?v=TMhd3NPBtnU"
featured: false
readTime: 10
---

<aside class="article-warning" role="note">
<strong>Commencer par un générateur d'essai à faible tension, fixe et sous capot, pas par une roue de vélo exposée au vent.</strong> Jantes, rayons et moyeux ne sont pas certifiés pour la poussée, fatigue et survitesse d'une éolienne. Rotor, tour, périmètre de sécurité et protection demandent étude. Ne pas exposer des pales bricolées ni accoupler une rotation ouverte à une perceuse manuelle.
</aside>

Une roue de bicyclette semble taillée sur mesure pour fabriquer un rotor d'éolienne : jante aluminium légère, roulements à faible frottement, rayonnage symétrique et moyeu éprouvé sur des milliers de kilomètres. Cette ressemblance visuelle est séduisante, mais elle est techniquement trompeuse.

La roue de vélo fournit d'excellents composants pour l'expérimentation pédagogique, mais ne constitue en aucun cas une éolienne fonctionnelle et sécurisée.

La divergence devient flagrante dès qu'une charge électrique est connectée au générateur. Un rotor qui tourne à vide à vive allure sous une brise de 3 m/s s'arrête net ou ralentit drastiquement dès que l'on raccorde une ampoule, une résistance ou un circuit de charge. Le vent n'a pas faibli : le générateur a simplement produit un contre-couple électromagnétique, car toute puissance électrique prélevée doit être compensée par un couple mécanique à l'arbre de rotation.

Comprendre cette chaîne cinématique et électromagnétique est la leçon indispensable de tout projet éolien DIY.

<span id="pourquoi-les-pieces-trompent-et-ou-elles-rompent"></span>

## Pourquoi les pièces trompent (et où se situent les ruptures mécaniques)

Pour comprendre la vulnérabilité des pièces de vélo face au vent, il convient d'analyser les vecteurs de force pour lesquels elles ont été créées :

1. **Charges radiales et axiales :** Les moyeux supportent en usage cycliste des efforts radiaux et certains efforts latéraux en virage, selon le type de roulement. L'éolienne peut ajouter poussée axiale et flexion hors domaine prévu; **un axe de 9/10 mm ne prouve pas une rupture automatique**.
2. **Fatigue des rayons :** Les rayons travaillent surtout en tension mais une roue tendue accepte certaines forces latérales. Les pales ajoutées peuvent créer des efforts alternés, flottement ou rupture; **ce sont des risques variables, non des certitudes à date fixe**.
3. **Moment gyroscopique :** En changement d'orientation, $\boldsymbol{\tau}=\boldsymbol{\Omega}_{yaw}\times\mathbf L$, $\mathbf L=I\boldsymbol{\omega}$; le maximum approche $I\omega\Omega_{yaw}$ pour des axes perpendiculaires. Résultat propre à la structure, **pas rupture instantanée certaine**.

| Pièce de vélo | Fonction expérimentale | Limite mécanique et physique réelle |
| --- | --- | --- |
| **Jante et rayons** | Support de pales ou géométrie d'essai | Vulnérabilité aux flexions hors-plan et casse de rayons par fatigue vibratoire |
| **Moyeu et roulements** | Rotation d'essai protégée | Capacité sous poussée et flexion dépend du modèle, essai nécessaire |
| **Fourche et cadre** | Bâti d'établi ou support de montage | Ne résiste pas aux couples de torsion dynamiques au sommet d'un mât |
| **Dynamo (moyeu ou bouteille)** | Source de courant alternatif basse tension | Tension insuffisante à bas régime éolien ; frottement mécanique pénalisant |
| **Chaîne et pignons** | Démonstration de démultiplication | Couple transmis, carter, pertes et rapport propres au montage; pas de 5–15 % fixes |

<span id="resistance-electromagnetique-et-decrochage"></span>

## Résistance électromagnétique : Pourquoi le rotor cale sous charge

Le paradoxe à vide n'est pas systématique: **ni forte rotation garantie à 3 m/s, ni arrêt universel à la connexion d'une lampe**. Vérifier courbes de couple et charge.

Pour génératrice à aimants permanents simplifiée $T_{em}\approx k_t I$ avec unités cohérentes; **pas une formule universelle exacte pour toute dynamo de moyeu AC**.

$$\text{Puissance mécanique sur l'arbre : } P_{meca} = T_{aero} \cdot \omega$$

Sans charge, courant externe quasi nul mais pertes de fer, roulements et air subsistent. En charge, le couple résistant augmente, sans immobilisation automatique.

L'excès de couple électrique peut ralentir le rotor; **le décrochage aérodynamique n'est pas systématique**. Mesurer tension, courant, régime et charge réelle.

<span id="choix-du-generateur-et-regimes-de-rotation"></span>

## Choix du générateur : Dynamo de moyeu contre moteur à courant continu

Adapter la vitesse de rotation (tr/min) aux caractéristiques du générateur est le cœur du problème :

### 1. Dynamo de moyeu (ex. Shimano Nexus)
Une **dynamo de moyeu 6 V / 3 W** est caractérisée avec une charge d'éclairage et une vitesse d'essai déterminées, **non comme source de 6 V constante**. Pour un pneu d'environ **0,71 m de diamètre**, **15–20 km/h donnent environ 112–149 tr/min** ($n=60v/(\pi D)$), **pas 180–220 tr/min**. Le SON 28 atteint sa puissance nominale autour de 16 km/h sur roue adaptée.
- **En éolienne :** Un rotor d'un mètre sous 4 m/s **n'a pas automatiquement 80–120 tr/min en charge**. La vitesse et la tension de dynamo dépendent du TSR, de la charge et du modèle; **2–3 V CA ne sont pas universels**.
- **Redresseur et charge :** Le pont silicium conduit par deux diodes avec pertes dépendantes du courant. **1,2–1,4 V ne signifient pas directement 33–50 % de l'énergie perdue**. Mesurer sous charge, prévoir régulation et protection de surtension; pas de liaison directe à batterie lithium.

### 2. Multiplicateurs à chaîne et moteurs à courant continu
Pour produire la tension nécessaire, un moteur DC à aimants permanents exige une vitesse selon sa **constante de tension mesurée, résistance et charge**. Ni 800–1 500 tr/min ni transmission 1:4–1:10 ne sont des besoins universels.
- **Couple et crantage :** Une transmission rapide reflète du couple résistant sur le rotor, sans garantir que le vent de démarrage passe de 3 à plus de 8 m/s. Dépend du moteur, des pertes et de l'électronique.
- Une chaîne extérieure peut s'user et exige un carter, mais **elle ne casse pas automatiquement les écrous de rayons**. Ensemble rotor/transmission à vérifier séparément.

<span id="perspective-historique-les-eoliennes-a-rayons-des-annees-1970"></span>

## Perspective historique : La lignée des éoliennes à rayons des années 1970

L'expression « éolienne à roue de bicyclette » puise ses origines dans les recherches des années 1970 liées aux chocs pétroliers, mais elle est souvent mal comprise :

- **1974 Éolienne Clyde :** Analysée par Virginia Tech comme une structure à rayons tendus pour le pompage d'eau et la petite production électrique.
- **1975 Essais de Boulder (Colorado) :** J. Saylor et E. Stein ont testé des éoliennes à géométrie de roue de vélo à Boulder, travail documenté par la Colorado State University.
Les turbines à rayons tendus historiques étaient **conçues pour l'énergie du vent**, pas des roues de vélo récupérées démontrées sûres.

Des projets humanitaires réutilisent parfois du matériel avec divers générateurs ; **ils n'utilisent pas toujours un axial sans fer de type Piggott**.

<span id="matrice-de-defaillance-et-diagnostic"></span>

## Matrice méthodique de défaillance et diagnostics

| Symptôme constaté | Cause physique fondamentale | Solution technique corrective |
| --- | --- | --- |
| **Rotor ralentit sous charge** | Couple électrique peut dépasser l'effort aérodynamique | Mesurer uniquement au banc capoté avec charge compatible; ne pas pousser les pales. |
| **Démarrage difficile** | Crantage, frottements, engrenage et charge, sans seuil fixe 7–8 m/s | Mesurer les courbes au banc protégé. |
| **Rayons cassés** | Fatigue et flexion non qualifiées | Retirer la roue endommagée; contrefiches ajoutées ne prouvent pas sa sécurité. |
| **Moyeu ou roulements endommagés** | Poussée et moment hors limites | Stopper le test, consulter pour une fixation dimensionnée. |
| **Survitesse en tempête** | Absence de protection démontrée | S'éloigner et appeler le service; **pas de court-circuit à chaud ni de prise avec cordes ou mains**. |

<span id="protocole-dessai-securise-a-letabli"></span>

## Protocole d'essai sécurisé à l'établi

Avant de fabriquer des pales ou un mât, évaluez le générateur récupéré en atelier :

1. **Banc sous capot :** Fixer un petit générateur basse tension et protéger tous les arbres tournants; éloigner mains et vêtements.
2. **Entraînement contrôlé :** Accouplement adapté, aligné et complètement protégé selon vitesse autorisée. **Pas de tuyau à colliers sur perceuse manuelle ou tour sans protections.**
3. **Régime :** Mesure sans contact dans les limites fabricant; **100–800 tr/min n'est pas un programme universel sûr**.
4. **Charge :** Résistance adaptée avec fusible et écran thermique. Une lampe 12 V/21 W ou résistance 10 Ω/50 W n'est pas automatiquement correcte; pas de branchement direct de batterie.
5. **Puissance réelle :** Mesurer tension et courant DC ou AC efficaces sur résistance; **$VI$ n'est pas toujours la puissance active en CA complexe**. Le bruit d'une perceuse ne mesure pas le couple.
6. **Température :** Mesurer sans contact derrière écran, arrêter à la limite constructeur. **Dix minutes ne prouvent pas la tenue générale**; isoler et refroidir avant examen.

L'utilisation de pièces de vélo est une excellente démarche pédagogique pour appréhender les lois de l'électromécanique. La réussite du projet ne se juge pas à l'illusion d'une autonomie électrique totale, mais à la compréhension rigoureuse des limites des matériaux et des conversions d'énergie.

## Sources

- [U.S. Department of Energy — Small Wind Guidebook](https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook)
- [NREL — Tutorial of Wind Turbine Control](https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/)
- [Engineering for Change — Piggott Axial Flux Alternator Wind Turbine](https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/)
- [Re-Alliance — Wind Mobiles for Phone Charging](https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps)
- [Virginia Tech — Application of Wind in Large-Scale Electric Power Production](https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1)
- [Colorado State University — Energy from the Wind annotated bibliography](https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content)
- [ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines](https://www.osti.gov/servlets/purl/7315651/)
