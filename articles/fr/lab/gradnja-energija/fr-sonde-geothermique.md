---
title: "Sonde géothermique — pompes à chaleur géothermiques et limites"
slug: "fr-sonde-geothermique"
conceptId: "geotermalna-sonda"
description: "Les pompes à chaleur géothermiques échangent de la chaleur avec le sol ou les eaux souterraines au moyen d'un circuit source conçu pour le site. Ce guide explique forages, charges, COP contre performance saisonnière, protection des aquifères et vérifications avant forage."
excerpt: "Un système géothermique est plus qu'une boucle enterrée : charge du bâtiment, géologie, température de boucle, pompage, coulis, régulation et bilan thermique du sol déterminent ensemble le résultat."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1948
yearDisplay: "1948 · Commonwealth Building de Portland, système commercial précoce documenté de pompe à chaleur sur eau souterraine ; pas l'invention de la sonde verticale en boucle fermée"
region: "North America"
country: "United States"
originDisplay: "États-Unis · Portland 1948, jalon documenté de pompe à chaleur sur eau souterraine dans la lignée moderne plus large des systèmes ground-source"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construction", "énergie", "pompes à chaleur géothermiques", "géothermie", "confort thermique", "eaux souterraines"]
coverImage: "/images/fr/lab/gradnja-energija/fr-sonde-geothermique/cover.webp"
coverImageAlt: "Illustration d’une sonde géothermique"
gallery: []
sources:
  - title: "U.S. Department of Energy — Geothermal Heat Pumps"
    url: "https://www.energy.gov/hgeo/geothermal/geothermal-heat-pumps"
  - title: "U.S. Department of Energy — Consumer Guide to Geothermal Heat Pumps"
    url: "https://www.energy.gov/sites/default/files/2021-08/ES-Geothermal%20heat%20pumps_080221.pdf"
  - title: "ENERGY STAR — Geothermal Heat Pumps Key Product Criteria"
    url: "https://www.energystar.gov/products/geothermal_heat_pumps/key_product_criteria"
  - title: "ASHRAE Handbook — Ground-Source Heat Pumps and Geothermal Energy"
    url: "https://handbook.ashrae.org/Handbooks/A23/SI/A23_Ch35/a23_ch35_si.aspx"
  - title: "U.S. DOE FEMP — Purchasing Energy-Efficient Geothermal Heat Pumps"
    url: "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-geothermal-heat-pumps"
  - title: "U.S. EPA — Manual on Environmental Issues Related to Geothermal Heat Pump Systems"
    url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=7000040Q.TXT"
  - title: "ASME — Commonwealth Building Heat Pump"
    url: "https://www.asme.org/about-asme/engineering-history/landmarks/46-commonwealth-building-heat-pump"
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
featured: false
video:
  youtubeId: "SSwAhEdUITs"
  title: "Ground Loop Installation for a Ground-Source Heat Pump"
  description: "Vidéo liée aux boucles enterrées de pompes à chaleur géothermiques ; les images d'origine, l'organisme cité, la pose et les résultats n'ont pas été vérifiés indépendamment. Forage, protection des nappes, scellement du puits, essais de pression et choix du fluide exigent une étude professionnelle locale. Le clip ne prouve ni la protection des eaux souterraines ni le rendement."
  url: "https://www.youtube.com/watch?v=SSwAhEdUITs"
readTime: 13
related: ["zemljani-tuberi", "diy-hrv"]
---


<aside class="article-warning" role="note">
<strong>Un forage géothermique n'est pas un projet DIY.</strong> Il peut traverser des réseaux enterrés, des sols contaminés ou plusieurs aquifères et devenir une liaison permanente entre eux s'il est mal scellé. Assemblage de boucle, essai de pression, coulis, fluide caloporteur, circuit frigorifique et électricité exigent conception et exécution qualifiées. La méthode pratique ci-dessous s'arrête à l'étude avant forage et aux exigences de mise en service.
</aside>

Une pompe à chaleur géothermique part d'une idée séduisante : plutôt que de prendre l'air extérieur comme source de chaleur lors d'une vague de froid ou comme puits pendant une canicule, elle échange de l'énergie avec un sol dont la température évolue beaucoup plus lentement. La conduite enterrée rend cet échange possible.

Mais la conduite n'est pas le système. Une bonne installation relie quatre éléments qui réagissent à des échelles de temps différentes :

**charge du bâtiment → pompe à chaleur → boucle de sol → terrain**

Le bâtiment peut modifier sa demande de minute en minute. La pompe réagit à chaque cycle. La température du fluide évolue sur des heures et des jours. Le terrain autour d'un champ de sondes peut garder pendant des années la mémoire d'un déséquilibre thermique annuel. Copier la profondeur d'un autre projet n'est donc pas une conception solide, même si les équipements semblent similaires.

<span id="ce-que-fait-réellement-une-sonde-géothermique" class="article-fragment-alias" aria-hidden="true"></span>

## Comment fonctionne une sonde géothermique

Dans un système vertical fermé, un ou plusieurs forages contiennent des boucles étanches où circule de l'eau ou un mélange eau-antigel approuvé. La pompe à chaleur ne pompe généralement pas une eau géothermale chaude à grande profondeur. Elle élève ou abaisse le niveau de température de la chaleur échangée par la boucle.

En chauffage :

**terrain → fluide → pompe à chaleur → bâtiment**

En refroidissement :

**bâtiment → pompe à chaleur → fluide → terrain**

Le même principe peut utiliser des boucles horizontales, une boucle fermée dans un plan d'eau adapté ou une source ouverte d'eau souterraine. Le DOE regroupe ces solutions sous ground-source/geothermal heat pumps, mais leurs risques et limites ne sont pas les mêmes. La sonde verticale est intéressante lorsque la surface disponible est limitée : beaucoup de longueur d'échange tient sur peu d'emprise. En contrepartie viennent le coût du forage, la géologie et l'obligation d'un scellement correct.

<span id="ne-pas-confondre-trois-systèmes-souterrains" class="article-fragment-alias" aria-hidden="true"></span>

### Trois systèmes souterrains

| Système | Qu'est-ce qui va sous terre ? | Comment la chaleur est-elle déplacée ? | Enjeu principal |
| --- | --- | --- | --- |
| GSHP vertical fermé | Tube étanche avec fluide caloporteur | Pompe à chaleur + circulation | champ de sondes, coulis, sol, température de boucle |
| GSHP ouvert sur eau souterraine | Puits de prélèvement et rejet/réinjection | Eau souterraine + pompe à chaleur | quantité/qualité d'eau, aquifères, autorisations |
| Tube de terre / EATEX | Air de ventilation | Air dans une conduite enterrée | condensats, radon, hygiène, pression du ventilateur |

Un tube de terre fait circuler sous terre l'air qui entrera ensuite dans le bâtiment. Une sonde fermée ne fait pas circuler cet air : le bâtiment échange de la chaleur avec une boucle hydraulique étanche. Un système ouvert n'est pas non plus une sonde verticale sans tube plastique. Prélèvement, chimie de l'eau, rejet, réinjection et réglementation sont différents.

<span id="commencer-par-le-bâtiment-pas-par-le-forage" class="article-fragment-alias" aria-hidden="true"></span>

## Commencer par le bâtiment

L'échangeur géothermique ne peut pas être dimensionné sérieusement tant que la demande du bâtiment n'est pas connue. Il faut au minimum :

- charges de chauffage et de refroidissement de calcul ;
- énergie mensuelle et annuelle attendue ;
- horaires d'occupation ;
- eau chaude sanitaire si elle est incluse ;
- températures requises par radiateurs, ventilo-convecteurs, plancher chauffant ou réseaux d'air ;
- améliorations prévues de l'enveloppe avant remplacement du HVAC.

Pompe et terrain forment un ensemble. Réduire la charge peut diminuer à la fois la puissance de la pompe et la taille du champ. Une distribution fonctionnant à température plus basse facilite le travail de la pompe. Un champ surdimensionné augmente l'investissement ; un champ trop court peut pousser les températures de boucle vers une zone qui réduit capacité et rendement.

Le mètre de forage le moins cher peut être celui qui devient inutile après réduction de la charge du bâtiment.

<span id="létude-du-site-décide-de-ce-qui-peut-être-conçu" class="article-fragment-alias" aria-hidden="true"></span>

### Étudier le site

Avant de forer, il faut davantage qu'une adresse et une facture de chauffage.

Il faut connaître :

- réseaux enterrés et servitudes ;
- accès et espace de travail de la foreuse ;
- géologie et conditions probables de forage ;
- niveau des eaux souterraines, aquifères et captages protégés ;
- sols contaminés ;
- règles locales sur forage, puits, coulis et distances ;
- risque d'inondation et drainage ;
- champs voisins lorsque l'interaction thermique est possible.

Pour les grands champs ou les géologies incertaines, mesurer les propriétés thermiques peut être justifié. DOE/FEMP considère conductivité et stabilité de température comme des paramètres essentiels et indique que les grands projets les mesurent souvent directement. Un test de réponse thermique répond alors à une question pratique : **avec quelle facilité ce terrain transporte-t-il la chaleur autour d'un forage d'essai sous conditions contrôlées ?**

<span id="le-terrain-fait-partie-du-circuit-thermique" class="article-fragment-alias" aria-hidden="true"></span>

## Le terrain et le champ de sondes

La « température du sol » n'est qu'un début. L'ASHRAE intègre température non perturbée, conductivité et diffusivité, résistance thermique du forage, charges du bâtiment, températures du fluide et interférence entre sondes.

La chaleur traverse :

**fluide → paroi du tube → coulis → roche/sol → terrain environnant**

Chaque couche ajoute une résistance thermique. Le coulis a donc deux fonctions : sceller le forage contre les mouvements verticaux d'eau ou de contaminants et former une partie du lien thermique entre tube et terrain.

Un matériau acceptable écologiquement mais mauvais conducteur peut imposer davantage de forage. Une solution thermiquement performante qui relie des aquifères reste inacceptable.

<span id="la-longueur-du-forage-nest-pas-seulement-une-charge-de-pointe" class="article-fragment-alias" aria-hidden="true"></span>

### Dimensionner pour le long terme

Un champ doit répondre aux pointes courtes, aux charges mensuelles et au bilan annuel à long terme. L'ASHRAE sépare effets thermiques courts, mensuels et annuels. Le terrain garde l'historique thermique du bâtiment.

Un bâtiment dominé par le chauffage peut retirer plus de chaleur chaque année qu'il n'en restitue l'été. Un bâtiment dominé par le refroidissement peut faire l'inverse. Dans un champ dense, les sondes s'influencent aussi mutuellement. Si le déséquilibre persiste, les températures de boucle peuvent dériver au fil des années.

Cela ne signifie pas qu'il faut un bilan annuel parfaitement nul. Cela signifie que la température future de la source doit faire partie du calcul. Un système hybride peut être pertinent précisément parce qu'un petit équipement complémentaire réduit une pointe saisonnière qui demanderait sinon beaucoup plus de forage.

<span id="la-température-importante-est-celle-du-fluide-à-lentrée-de-la-pompe" class="article-fragment-alias" aria-hidden="true"></span>

### Vérifier la température de la boucle

Le marketing parle souvent de « température constante du sol ». La pompe à chaleur ne fonctionne pas directement sur une moyenne annuelle abstraite. Elle voit la température du fluide qui entre dans son échangeur côté source.

Cette température dépend de :

- charge actuelle ;
- fonctionnement récent ;
- taille du champ ;
- propriétés du sol/roche ;
- interaction des sondes ;
- débit ;
- saison ;
- bilan thermique à long terme.

Lorsque la température source s'éloigne des conditions favorables, capacité et efficacité évoluent. Un projet sérieux fournit donc une **plage attendue de températures d'entrée et de sortie du fluide**, pas seulement « le terrain est autour de 12°C ».

<span id="le-cop-est-une-note-déquipement-pas-une-facture-délectricité" class="article-fragment-alias" aria-hidden="true"></span>

## COP de l'appareil et performance du système

En chauffage :

**COP = chaleur utile fournie / électricité consommée**

COP 4 signifie quatre unités de chaleur pour une unité d'électricité comptée dans la frontière de l'essai.

Cette frontière est essentielle.

ENERGY STAR utilise des conditions ISO normalisées pour classer les équipements géothermiques. Elles permettent de comparer des machines, mais ne sont pas automatiquement le COP saisonnier de l'installation réelle. Consomment aussi de l'électricité :

- pompes de boucle géothermique ;
- pompes de distribution ;
- ventilateurs ;
- commandes ;
- chauffages auxiliaires ;
- appoint électrique ou chaudière ;
- auxiliaires d'eau chaude.

L'ASHRAE montre explicitement que pompes et ventilateurs peuvent réduire nettement le COP système par rapport au COP nominal de l'unité. Deux phrases peuvent donc être vraies à la fois :

**« La pompe a un COP nominal supérieur à 4. »**

et

**« Le système installé fonctionne saisonnièrement nettement en dessous de 4. »**

Les frontières ne sont pas les mêmes.

<span id="le-pompage-peut-effacer-un-bon-avantage-thermique" class="article-fragment-alias" aria-hidden="true"></span>

### Compter la consommation des pompes

Un excellent contact avec le terrain ne garantit pas l'efficacité s'il exige trop de pompage. La perte de charge dépend de longueur, diamètre, raccords, collecteurs, échangeurs, viscosité et débit visé. L'antigel modifie aussi les propriétés du fluide.

Il faut équilibrer :

**débit suffisant pour l'échange et le fonctionnement stable**

sans

**électricité de pompage inutile**

La pompe de boucle fait partie de la consommation annuelle.

<span id="le-fluide-est-aussi-une-décision-environnementale" class="article-fragment-alias" aria-hidden="true"></span>

## Choisir le fluide et le scellement

Les boucles fermées utilisent de l'eau ou un mélange avec antigel lorsque la protection contre le gel est nécessaire. Produit et concentration dépendent de l'équipement, du climat, des températures de calcul et des règles locales. « Plus d'antigel par sécurité » n'est pas automatiquement mieux : cela change viscosité, pompage et échange thermique, et les produits n'ont pas le même profil environnemental.

L'EPA considère une fuite d'antigel comme un risque potentiel pour les eaux souterraines et insiste sur une installation, des essais et une fermeture corrects. Il n'y a donc ici ni recette maison ni concentration universelle.

Le dossier de mise en service doit identifier exactement le fluide utilisé.

<span id="un-forage-mal-scellé-peut-relier-des-aquifères" class="article-fragment-alias" aria-hidden="true"></span>

### Protéger les aquifères

Le forage peut traverser plusieurs couches aquifères. Un espace annulaire non scellé crée une voie verticale nouvelle, permettant à une pollution de surface ou à l'eau d'un aquifère d'en atteindre un autre.

L'EPA traite donc le coulis à la fois comme protection environnementale et comme composant thermique. « Remettre dans le trou ce qui en est sorti » n'est pas un raccourci innocent. Matériau, méthode de placement et hydrogéologie locale comptent.

Même logique en fin de vie : un forage abandonné ne doit pas rester une liaison permanente entre couches.

<span id="revue-pratique-avant-forage" class="article-fragment-alias" aria-hidden="true"></span>

## Vérifier le projet avant le forage

Le travail utile du propriétaire se fait avant l'arrivée de la foreuse. Préparez un dossier qu'un concepteur qualifié puisse valider ou rejeter.

1. **Établir d'abord la charge du bâtiment.** Charges de calcul et profil mensuel/annuel après les travaux d'enveloppe prévus.
2. **Documenter les températures de distribution.** Quelles températures d'eau ou d'air faut-il réellement aux conditions de calcul ?
3. **Comparer les sources.** Vertical fermé, horizontal, plan d'eau adapté et option ouverte légalement possible avant de supposer que le forage est obligatoire.
4. **Cartographier les contraintes.** Réseaux, accès, géologie, eau souterraine, contamination, inondation, distances et permis sur un même plan.
5. **Exiger un modèle préliminaire de source.** Les propriétés du sol, charges et hypothèses de champ doivent être explicites ; grands projets ou sites incertains peuvent justifier un test thermique.
6. **Demander la plage de températures de boucle.** Inclure entrée/sortie attendues aux conditions de calcul et en saison.
7. **Séparer nominal et système.** COP/EER de l'unité d'un côté ; pompes, ventilateurs et appoint inclus dans la métrique annuelle de l'autre.
8. **Vérifier le bilan à long terme.** Extraction/rejet net annuel et interaction entre sondes sur la durée de vie.
9. **Comparer les alternatives avec la même frontière.** Pompe à chaleur aérothermique, hybride, réseau ou amélioration d'enveloppe avec les mêmes hypothèses d'énergie.
10. **Définir la mise en service avant forage.** Dossiers de forages/boucles, coulis, essai de pression, fluide/concentration, débit, températures entrée/sortie, puissance électrique, commandes, alarmes et valeurs initiales.

Si une proposition n'explique pas ces dix points avant de forer, davantage de profondeur ne remplace pas la conception.

<span id="la-mise-en-service-rend-vérifiable-ce-qui-disparaît-sous-terre" class="article-fragment-alias" aria-hidden="true"></span>

## Conserver les relevés de mise en service

Une grande partie de l'installation devient invisible. Le propriétaire doit recevoir l'état réellement construit : implantation des forages ou tranchées, identification des boucles, dossiers d'assemblage, essais de pression, coulis, fluide, débit de calcul, réglages de pompes, températures initiales, modèle de pompe, commandes et autorisations.

Cette référence sert au diagnostic des années plus tard. Une baisse de débit peut pointer vers pompe, air, vanne ou encrassement. Une pression anormale peut indiquer fuite ou problème d'expansion. Des températures hors plage peuvent révéler changement de charge, régulation ou champ géothermique.

Sans valeurs initiales, « ça chauffe moins bien qu'avant » est beaucoup plus difficile à diagnostiquer.

<span id="quand-ground-source-nest-pas-la-meilleure-réponse" class="article-fragment-alias" aria-hidden="true"></span>

## Comparer les autres solutions

Les systèmes ground-source peuvent fonctionner dans des climats très froids ou très chauds, mais leur pertinence reste spécifique au projet. Forage difficile, petite charge, bonnes pompes à chaleur aérothermiques modernes, mise à niveau électrique coûteuse, règles strictes sur l'eau ou durée de possession courte peuvent changer l'économie.

La comparaison juste n'est pas :

**« COP géothermique contre COP aérothermique de brochure. »**

Mais :

**coût installé complet + électricité saisonnière + entretien + durée de vie du circuit + risque du site + modification de la distribution + financement**

pour des systèmes procurant le même confort. La solution ground-source est la plus convaincante lorsque bâtiment, champ et longue durée de service justifient l'infrastructure souterraine supplémentaire.

<span id="portland-1948-utilisait-leau-souterraine-pas-une-sonde-fermée-moderne" class="article-fragment-alias" aria-hidden="true"></span>

### Le système à eau souterraine de Portland

Le Commonwealth Building de Portland est une référence historique importante. L'ASME documente un chauffage/refroidissement par pompe à chaleur à partir de 1948 et quatre unités alimentées par l'eau de deux puits tempérés. Ce système historique appartient donc à la branche **groundwater/open-loop**.

1948 constitue ainsi un jalon commercial précoce documenté de la lignée ground-source aux États-Unis. Ce n'est pas la date d'invention de la pompe à chaleur, de la sonde verticale fermée ni de toute la géothermie de chauffage.

La distinction compte parce que le mot « géothermie » rassemble aujourd'hui des technologies techniquement différentes.

## Sources

- [U.S. Department of Energy — Geothermal Heat Pumps](https://www.energy.gov/hgeo/geothermal/geothermal-heat-pumps)
- [U.S. Department of Energy — Consumer Guide to Geothermal Heat Pumps](https://www.energy.gov/sites/default/files/2021-08/ES-Geothermal%20heat%20pumps_080221.pdf)
- [ENERGY STAR — Geothermal Heat Pumps Key Product Criteria](https://www.energystar.gov/products/geothermal_heat_pumps/key_product_criteria)
- [ASHRAE Handbook — Ground-Source Heat Pumps and Geothermal Energy](https://handbook.ashrae.org/Handbooks/A23/SI/A23_Ch35/a23_ch35_si.aspx)
- [U.S. DOE FEMP — Purchasing Energy-Efficient Geothermal Heat Pumps](https://www.energy.gov/cmei/femp/purchasing-energy-efficient-geothermal-heat-pumps)
- [U.S. EPA — Manual on Environmental Issues Related to Geothermal Heat Pump Systems](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=7000040Q.TXT)
- [ASME — Commonwealth Building Heat Pump](https://www.asme.org/about-asme/engineering-history/landmarks/46-commonwealth-building-heat-pump)
