---
title: "Irrigation automatique sans électricité"
slug: "fr-irrigation-automatique-sans-electricite"
conceptId: "automatsko-navodnjavanje-bez-struje"
description: "Une pompe à bélier hydraulique peut élever l'eau sans moteur externe et un réservoir surélevé peut alimenter l'irrigation par gravité. Il faut mesurer débit, chute et élévation, estimer le débit réel, dimensionner le stockage comme tampon et distinguer un système purement hydromécanique d'une automatisation intelligente sur batterie."
excerpt: "Le bélier hydraulique peut fonctionner sans énergie motrice externe ; une vanne Zigbee ne le peut pas. Un système off-grid fiable sépare pompage, stockage, hydraulique de zone et programmation de l'irrigation."
legacyCategory: "poljoprivreda"
era: "lore"
topic: "poljoprivreda"
subcategory: "navodnjavanje"
year: 1906
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
yearDisplay: "1906 — John Emery Lester dépose au Nebraska un brevet américain de bélier hydraulique mentionnant explicitement l'usage dans des travaux d'irrigation ; un contexte ancien et précisément daté lié à l'irrigation, pas la date d'invention de l'irrigation ni du bélier lui-même"
originDisplay: "États-Unis — un brevet du Nebraska de 1906 documente un bélier hydraulique actionné par l'eau destiné à l'irrigation ; le noyau auto-agissant est plus ancien et remonte au modèle français de Joseph-Michel Montgolfier de 1796"
originCanonical: true
tags: ["automatisation", "irrigation", "bélier hydraulique", "irrigation gravitaire", "off-grid", "stockage d'eau", "programmation de l'irrigation"]
coverImage: "/images/fr/lore/poljoprivreda/fr-irrigation-automatique-sans-electricite/cover.webp"
coverImageAlt: "Schéma d'un système d'irrigation avec pompe à bélier hydraulique, réservoir et vannes Zigbee"
gallery: []
sources:
  - title: "NC State Extension — Hydraulic Ram Pumps"
    url: "https://content.ces.ncsu.edu/hydraulic-ram-pumps"
  - title: "Clemson Extension — Homemade Hydraulic Ram Pump for Livestock Water"
    url: "https://lgpress.clemson.edu/publication/homemade-hydraulic-ram-pump-for-livestock-water/"
  - title: "Colorado State University Extension — Drip Irrigation for Home Gardens"
    url: "https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/"
  - title: "USDA ARS — Irrigation Scheduling"
    url: "https://www.ars.usda.gov/research/publications/publication/?seqNo115=193569"
  - title: "Google Patents — US868194A Hydraulic Ram"
    url: "https://patents.google.com/patent/US868194A/en"
  - title: "University of Houston — Hydraulic Ram"
    url: "https://engines.egr.uh.edu/episode/2116"
related: ["kap-po-kap-navodnjavanje-diy", "porone-navodnjavanje-glinene-kapsule"]
language: "fr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-23T00:00:00.000Z"
video:
  youtubeId: "mpOE3XfoT5U"
  title: "How to Build a Hydraulic Ram Pump"
  description: "Vidéo associée à une pompe à bélier hydraulique sans moteur électrique; conduites, débit de source et rendement non vérifiés. Elle utilise l'énergie de l'eau descendante et des coups de bélier répétés : sans moteur ne signifie ni sans pression ni sans énergie. Employer des pièces adaptées à la pression, isoler et dépressuriser avant entretien, vérifier autorisations et trop-plein et dimensionner les supports d'un réservoir plein."
  url: "https://www.youtube.com/watch?v=mpOE3XfoT5U"
featured: false
readTime: 14
---


<aside class="article-warning" role="note">
<strong>Le bélier hydraulique est sans moteur, pas sans surpressions.</strong> Son cycle produit volontairement des coups de bélier répétés. Utilisez tuyaux, vannes et raccords adaptés aux pressions réelles et respectez les limites du fabricant. Isolez et dépressurisez avant toute maintenance. Un réservoir surélevé constitue aussi une charge structurelle importante : son support doit être dimensionné pour la masse pleine et les charges locales de vent, gel et autres contraintes. Prévoyez un trop-plein et un drainage maîtrisés et vérifiez les règles locales avant de dériver l'eau d'un ruisseau, d'une source ou d'un autre captage.
</aside>

« Irrigation automatique sans électricité » semble désigner une seule technologie. En réalité, plusieurs systèmes sont empilés. Un bélier hydraulique peut élever l'eau sans moteur électrique. Un réservoir surélevé peut créer de la pression par gravité. Mais une vanne sur batterie, une radio Zigbee ou un hub consomme toujours de l'énergie électrique.

La bonne question n'est donc pas :

**Le système utilise-t-il de l'électricité ?**

Mais :

**Quelle partie utilise l'énergie de l'eau et de la gravité, quelle partie demande des batteries, et toute la chaîne peut-elle fournir à la culture la bonne quantité d'eau au bon moment ?**

## « Sans électricité » peut vouloir dire trois choses

| Architecture | Élévation de l'eau | Contrôle de zone | Description précise |
|---|---|---|---|
| Bélier + réservoir + sortie manuelle/mécanique | Eau en mouvement / coup de bélier | Manuel ou mécanique | Pas d'énergie externe de pompage ; éventuellement aucune électricité |
| Bélier + réservoir + minuterie/vanne à batterie | Eau en mouvement | Électronique sur batterie | Automatisation sans réseau, **mais pas sans énergie électrique** |
| Bélier + vannes Zigbee + hub alimenté | Eau en mouvement | Batteries + radio/hub | Irrigation intelligente off-grid ou à faible dépendance au réseau |

L'illustration actuelle correspond surtout à la troisième variante.

Le bélier est la pompe sans énergie motrice externe ; l'électronique est une autre couche.

## Le site décide si le bélier est viable

La présence d'un ruisseau ne suffit pas.

Il faut :
- un débit continu ;
- une chute verticale utile jusqu'à la pompe ;
- un exutoire sûr pour l'eau rejetée ;
- une hauteur de refoulement réaliste jusqu'au réservoir ;
- un débit livré suffisant pour reconstituer le stockage entre les arrosages.

NC State Extension indique qu'un bélier est utile avec un débit continu et une chute exploitable d'au moins environ **0,91 m**. Le débit le plus faible survient souvent en été, au moment où les besoins augmentent. Mesurez alors.

## Le bélier échange débit et chute contre hauteur de refoulement

L'eau accélère dans la conduite motrice et sort par la vanne de décharge. Sa fermeture rapide crée un coup de bélier qui pousse une partie de l'eau à travers le clapet de refoulement vers la chambre à air et la conduite de livraison. La pression redescend, la vanne se rouvre et le cycle recommence. NC State indique environ **20–100 cycles par minute**. Aucun moteur n'est nécessaire.

Mais seule une partie de l'eau entrante est élevée.

## « 80–90 % de pertes » n'est pas une constante universelle

NC State utilise :

**Q = 1440 × E × S × F / L**

avec :
- **Q** = débit livré par jour ;
- **E** = rendement de l'installation ;
- **S** = débit de la source ;
- **F** = chute ;
- **L** = hauteur de refoulement.

Exemple :
- 20 gpm de source ;
- 4 ft de chute ;
- 24 ft de refoulement ;
- E = 0,6.

Résultat :

**2 880 gal/jour = 2 gpm**

Dans cet exemple, 10 % du débit source est livré.

Changez L/F et cette fraction change.

La bonne question est :

**Combien d'eau atteint le réservoir avec mon débit, ma chute et ma hauteur de refoulement ?**

L'eau rejetée n'est pas détruite ; son statut de « perte » dépend de son exutoire.

## Mesurez quatre nombres avant d'acheter le matériel

1. **Débit de saison sèche.**
2. **Chute verticale source→pompe.**
3. **Élévation verticale pompe→réservoir.**
4. **Demande de la zone par événement d'irrigation.**

NC State recommande comme base une conduite motrice d'au moins environ **cinq fois la chute verticale**.

Un gros réservoir ne compense pas une source incapable de le remplir.

## Le réservoir relie la pompe à la culture

Le bélier préfère fonctionner en continu lorsque la source le permet. La culture n'a généralement pas besoin d'un apport continu. Le réservoir sépare ces deux rythmes.

Exemple :
- bélier : 2 L/min ;
- zone : 10 L/min ;
- durée : 45 min.

Besoin :

**10 × 45 = 450 L**

Apport du bélier :

**2 × 45 = 90 L**

Le réservoir fournit :

**450 − 90 = 360 L**

avant réserve, volume inutilisable et niveau minimal nécessaire à la pression.

Une capacité universelle de réservoir n'est donc pas une méthode de dimensionnement.

## Dimensionnez le stockage à partir du cycle réel

Pour une zone :

**tampon utile ≈ débit de zone × durée − apport du bélier pendant l'événement + réserve**

Puis demandez :
- combien de temps avant la zone suivante ;
- quel niveau minimal conserve assez de pression ;
- comment les besoins évoluent dans la saison ;
- ce qui se passe au minimum estival de la source ;
- où va le trop-plein.

Le réservoir doit venir d'un bilan d'eau.

## La hauteur crée de la pression, mais souvent moins qu'attendu

Approximation utile :

**1 m de colonne d'eau ≈ 9,8 kPa ≈ 1,42 psi**

Si la surface d'eau n'est que 2 m au-dessus d'un goutteur, il reste environ 2,8 psi avant pertes. Beaucoup de produits goutte-à-goutte demandent davantage. Colorado State University Extension explique que les goutteurs sensibles à la pression changent de débit avec la pression et que les modèles compensants ne fonctionnent correctement que dans leur plage spécifiée.

« Goutte-à-goutte » ne veut pas dire « compatible avec n'importe quel réservoir gravitaire ».

## La pression baisse avec le niveau du réservoir

Une baisse de 1 m du niveau signifie environ 1 m de charge disponible en moins.

Conséquences possibles :
- débit plus fort au début ;
- plus faible à la fin ;
- davantage d'eau aux points bas ;
- moins aux extrémités longues.

Testez une zone et mesurez premier, milieu et dernier émetteur, ainsi que points hauts et bas.

Une application ne corrige pas une hydraulique qu'elle ne mesure pas.

## La filtration a deux fonctions

**À la source :** une grille grossière protège le bélier des branches, feuilles et gros débris.

**Avant les petits goutteurs :** un filtre fin protège du sable, des sédiments, des algues et des dépôts du réservoir.

Colorado State souligne l'importance de la filtration, surtout avec une eau non municipale.

Une entrée de bélier grillagée ne garantit pas une eau adaptée aux micro-émetteurs.

## L'automatisation ne sait pas si la plante a soif

Ouvrir automatiquement une vanne n'est pas la même chose qu'établir un bon calendrier d'irrigation.

USDA ARS résume la planification à deux questions :

**quand irriguer** et **combien appliquer**

On peut utiliser bilan hydrique du sol, capteurs, état de la plante, stade de culture, météo et évapotranspiration.

Une minuterie sait seulement quand elle a reçu l'ordre d'ouvrir.

## Deux architectures sont cohérentes

### 1. Noyau strictement hydromécanique

- source continue ;
- bélier ;
- conduite de refoulement ;
- réservoir surélevé ;
- distribution gravitaire compatible avec la charge ;
- contrôle manuel ou mécanique documenté.

Cela peut fonctionner sans électricité.

Si les zones sont ouvertes manuellement, l'irrigation n'est pas entièrement automatique.

### 2. Automatisation intelligente sans réseau

Ajoutez :
- vannes sur batterie ;
- minuterie/contrôleur ;
- hub sans fil facultatif.

Cela correspond à l'illustration.

C'est sans réseau électrique, mais **pas sans énergie électrique**.

## Construisez depuis la source vers la plante

1. **Confirmez la source et le droit d'accès.**
2. **Mesurez le débit de saison sèche.**
3. **Mesurez séparément chute et refoulement.**
4. **Estimez le débit du bélier.**
5. **Choisissez bélier et conduite motrice selon les données documentées.**
6. **Fixez la hauteur du réservoir selon la pression nécessaire.**
7. **Dimensionnez le stockage par demande versus recharge.**
8. **Choisissez une distribution basse pression compatible.**
9. **Installez grille, trop-plein et filtre accessibles.**
10. **Choisissez la couche de contrôle.**
11. **Testez fuites, trop-plein, cycle et remplissage.**
12. **Mesurez le débit réel vers le réservoir.**
13. **Mesurez le débit réel de zone en plusieurs points.**
14. **Programmez selon culture et sol.**
15. **Recontrôlez source, filtres, besoin, gel et batteries pendant la saison.**

## Exemple de bilan du système

Supposons :
- bélier : 4 L/min ;
- zone : 12 L/min ;
- durée : 60 min.

Consommation :

**12 × 60 = 720 L**

Apport du bélier :

**4 × 60 = 240 L**

Prélèvement net dans le réservoir :

**480 L**

Si 200 L doivent rester pour la pression et la réserve, le volume utile initial doit dépasser :

**480 + 200 = 680 L**

Reconstituer 480 L à 4 L/min demande :

**120 minutes**

La zone suivante ne peut donc pas démarrer immédiatement sans capacité supplémentaire.

## Diagnostiquez toute la chaîne

| Observation | Couche probable | Vérifier d'abord |
|---|---|---|
| Bélier fonctionne, réservoir se remplit lentement | Source/pompe | Débit, chute, refoulement, fuites, rendement |
| Bélier s'arrête souvent | Source/bélier | Débris, variation de débit, conduite, vanne, drainage |
| Réservoir plein, derniers goutteurs faibles | Distribution | Charge, frottement, longueur, taille de zone, émetteur |
| Réservoir vide avant la fin | Stockage | Demande, durée, apport, réserve |
| Minuterie fonctionne, sol trop humide | Agronomie | Humidité racinaire, pluie, stade, durée |
| Ordre de vanne sans eau | Contrôle/hydraulique | Batterie, vanne, niveau, filtre |
| Colmatages fréquents | Qualité de l'eau | Sédiment, algues, filtre, rinçage |
| Fonctionne au printemps, échoue en été | Saisonnier | Débit minimum et demande accrue |

## Les vannes intelligentes doivent échouer en sécurité

Il est souhaitable que :
- une batterie vide ne laisse pas un débit continu incontrôlé ;
- l'état après reset soit connu ;
- une commande manuelle existe ;
- l'amont puisse être isolé ;
- le trop-plein ait un chemin sûr.

N'inventez pas de durée de batterie générique.

Elle dépend du matériel, de l'actionneur, de la radio, de la température et de la fréquence.

## La formule de pompe n'est pas un calendrier d'irrigation

L'équation hydraulique estime **l'offre**. Elle ne détermine pas **le besoin de la culture**. Un débit source plus élevé ne signifie pas qu'il faut irriguer davantage.

Un réservoir plein n'est pas non plus un ordre d'arroser.

USDA recommande d'adapter au sol et à la culture :
- réduire ou sauter après pluie efficace ;
- ajuster selon la saison ;
- vérifier la zone racinaire ;
- mesurer périodiquement le volume réellement appliqué.

## Différence avec d'autres systèmes basse énergie

Cette architecture résout :

**l'eau est plus bas et doit être élevée vers un réservoir ou une parcelle.**

Si la source est déjà au-dessus du champ, le bélier peut être inutile et la gravité directe plus simple. Des capsules poreuses en argile répondent à un autre besoin : une distribution lente et localisée sous le sol. La conception détaillée du réseau goutte-à-goutte constitue aussi un autre sujet.

Le bélier ne justifie sa complexité que lorsque le site offre réellement débit et chute utilisables.

## Du bélier auto-agissant au contrôle off-grid moderne

Joseph-Michel Montgolfier développe en **1796 en France** un bélier hydraulique auto-agissant. L'University of Houston souligne l'amélioration décisive : le cycle se répète automatiquement grâce à l'énergie de l'eau. Un repère explicitement lié à l'irrigation apparaît aux États-Unis en **1906**. John Emery Lester, de Beatrice au Nebraska, dépose un brevet mentionnant le relevage de l'eau « as in irrigation works ».

Ainsi, **Nebraska, 1906** constitue un contexte documenté utile d'application du bélier à l'irrigation. Ce n'est pas la date d'invention de l'irrigation, du bélier, du goutte-à-goutte ni du contrôle sans fil.

## La meilleure automatisation commence par un bilan d'eau

Le système ne réussit pas parce que le bélier pulse et que le téléphone ouvre une vanne.

Il réussit lorsque :

**la source peut recharger le réservoir, le réservoir peut tamponner l'événement, la charge disponible peut faire fonctionner la distribution et le calendrier correspond à la culture.**

La chaîne est :

**source → chute → bélier → refoulement → stockage → pression → zone → sol → culture**

Automatisez après avoir rendu cette chaîne fiable.

## Sources

- [NC State Extension — Hydraulic Ram Pumps](https://content.ces.ncsu.edu/hydraulic-ram-pumps)
- [Clemson Extension — Homemade Hydraulic Ram Pump for Livestock Water](https://lgpress.clemson.edu/publication/homemade-hydraulic-ram-pump-for-livestock-water/)
- [Colorado State University Extension — Drip Irrigation for Home Gardens](https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/)
- [USDA ARS — Irrigation Scheduling](https://www.ars.usda.gov/research/publications/publication/?seqNo115=193569)
- [Google Patents — US868194A Hydraulic Ram](https://patents.google.com/patent/US868194A/en)
- [University of Houston — Hydraulic Ram](https://engines.egr.uh.edu/episode/2116)
