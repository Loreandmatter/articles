---
title: "Suivi solaire imprimé en 3D"
slug: "fr-suivi-solaire-imprime-en-3d"
conceptId: "3d-stampani-solarni-tracker"
description: "Un petit suiveur solaire utilise un support motorisé et un contrôleur pour mieux orienter un panneau photovoltaïque vers le soleil. Les pièces imprimées en 3D peuvent servir à un prototype de faible puissance, mais elles ne remplacent ni une structure résistante aux intempéries ni une conception électrique adaptée."
excerpt: "Une présentation pratique des petits suiveurs solaires : ce que peut apporter un support mobile, le rôle du contrôleur et l'importance des charges de vent, du câblage et des mesures faites sur place."
legacyCategory: "gradnja"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2015
yearDisplay: "2015 — prototype de recherche documenté d'une plateforme de suivi solaire imprimée en 3D à l'Université Nazarbayev ; ce n'est pas la date d'invention du suivi solaire ni de l'impression 3D"
region: "Asia"
country: "Kazakhstan"
originDisplay: "Kazakhstan — prototype de recherche documenté d'un suiveur solaire imprimé en 3D de l'Université Nazarbayev, présenté à l'IEEE/SICE 2015 au Japon"
originBasis: "research-context"
originCountries: ["Kazakhstan"]
originCanonical: true
tags: ["construction", "énergie", "méthodes modernes", "sécurité", "bricolage", "suivi solaire"]
coverImage: "/images/fr/lab/gradnja-energija/fr-suivi-solaire-imprime-en-3d/cover.webp"
coverImageAlt: "Suiveur solaire imprimé en 3D"
gallery: []
sources:
  - title: "IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design"
    url: "https://tasbolat.com/assets/pdf/omarali2015.pdf"
  - title: "VIII CBENS — Printed Solar Tracker: An Open Source Project"
    url: "https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "NREL — PVWatts Calculator"
    url: "https://pvwatts.nlr.gov/"
  - title: "NREL — Solar Position and Intensity (SOLPOS)"
    url: "https://www.nlr.gov/grid/solar-resource/solpos"
  - title: "NREL — Bifacial PV Trackers: Weather Resilience Responses"
    url: "https://docs.nlr.gov/docs/fy24osti/85262.pdf"
language: "fr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "DKfOjN8vaLY"
  title: "How to Make a Dual-Axis Solar Tracker with Arduino"
  description: "Vidéo liée à un prototype de suiveur solaire imprimé en 3D ; les images d'origine, le câblage, les capteurs, le programme et le rendement mesuré n'ont pas été vérifiés indépendamment. Les supports mobiles risquent de pincer ou de basculer au vent ; les panneaux éclairés produisent du courant continu. Un essai sur table ne prouve ni sécurité en toiture ou sur réseau ni gain énergétique net."
  url: "https://www.youtube.com/watch?v=DKfOjN8vaLY"
featured: false
related: ["solarni-panel-diy"]
---


<aside class="article-warning" role="note"><strong>Sécurité :</strong> Gardez un petit suiveur expérimental sur un banc d'essai stable et séparé du câblage du bâtiment, des batteries, de l'onduleur et du réseau. Un support mobile peut pincer, basculer ou être entraîné par le vent, tandis qu'un module photovoltaïque éclairé peut produire du courant continu. Les systèmes permanents, installés en toiture ou raccordés au réseau exigent une conception structurelle et électrique adaptée au site.</aside>

Un panneau photovoltaïque fixe accepte un compromis géométrique : il est orienté dans une direction choisie et ne bouge plus. Un suiveur renonce à cette simplicité pour garder le panneau mieux orienté vers le soleil au fil de la journée. La question utile n'est donc pas de savoir si le suivi peut capter davantage de lumière solaire. Il le peut. La question est de savoir si l'énergie supplémentaire justifie les articulations mobiles, la commande, l'exposition au vent, le mouvement des câbles et l'entretien nécessaires pour l'obtenir.

L'impression 3D rend ce compromis plus facile à étudier, car les supports, engrenages, fixations de capteurs et liaisons cinématiques peuvent être modifiés rapidement. Elle ne fait pas disparaître le reste du système.

## Réduire l'erreur d'angle ajoute de la mécanique

La production photovoltaïque commence par la lumière qui atteint le module. Lorsque le rayonnement solaire direct arrive sur une surface plane sous un angle de plus en plus oblique, moins d'irradiance directe est interceptée par unité de surface. Un suiveur fait pivoter le module afin que la normale à sa surface suive mieux le soleil. Un mécanisme à un axe corrige une grande partie de l'écart quotidien est-ouest avec une seule rotation commandée ; deux axes peuvent aussi corriger la seconde orientation, mais ajoutent une articulation, un entraînement et de nouvelles contraintes.

Le Department of Energy américain présente le suivi comme un moyen d'augmenter l'énergie produite par les installations photovoltaïques au sol, tout en rappelant son coût initial et son entretien supérieurs à ceux d'une structure fixe. C'est également la bonne limite de système pour un petit suiveur imprimé en 3D : le mécanisme mobile n'a d'intérêt que si le gain de captation dépasse ses propres pertes et sa complexité.

Un jalon directement documenté pour cette combinaison précise apparaît dans un article IEEE/SICE de 2015 rédigé par des chercheurs de l'Université Nazarbayev, au Kazakhstan. Leur plateforme expérimentale utilisait un prototype imprimé en 3D de manipulateur parallèle sphérique, équipé de capteurs solaires et d'orientation. Le travail a été présenté en 2015 à Nagoya, au Japon. Il constitue un jalon documenté de prototype de recherche, et non une affirmation selon laquelle le suivi solaire ou l'impression 3D auraient été inventés à cet endroit.

## L'énergie et le mouvement suivent deux chemins liés

La machine se comprend plus facilement comme deux chaînes couplées.

Le **chemin de l'énergie** est lumière solaire → module photovoltaïque → sortie électrique en courant continu → charge, stockage ou électronique de puissance. Le suivi modifie la première étape en changeant la géométrie d'incidence. Un suiveur actif prélève ensuite une partie de l'énergie pour son contrôleur et ses actionneurs. Le moteur ne crée pas d'énergie solaire : il consomme de l'énergie et use le mécanisme pour placer le module là où il peut recevoir davantage d'irradiance utile.

Le **chemin du mouvement** est contrôleur → moteur ou actionneur → transmission → articulation ou axe de rotation → support du panneau. Chaque interface peut modifier le résultat. Le jeu d'un engrenage peut faire différer l'angle réel de l'angle commandé. La flexion d'un support imprimé peut laisser le vent déplacer le panneau même lorsque le moteur tient sa position. Un mauvais équilibrage augmente le couple requis. Un câble mal guidé autour d'un axe peut devenir, sans le vouloir, une butée de course.

La commande peut elle aussi suivre des logiques différentes. Un système à capteurs lumineux compare l'éclairement et se déplace vers un meilleur alignement. Un système à position calculée utilise l'heure et le lieu pour estimer la position du soleil ; SOLPOS de NREL illustre ce principe en calculant la position solaire apparente à partir de la date, de l'heure et du lieu. Aucune de ces méthodes ne remplace des limites mécaniques ni une position de référence connue.

## Ce que les pièces imprimées changent réellement

L'expression « suiveur solaire imprimé en 3D » peut laisser croire que toute la machine sort de l'imprimante. Les prototypes documentés montrent quelque chose de plus intéressant : la fabrication additive est surtout utile lorsque la géométrie doit pouvoir évoluer rapidement et à faible coût.

Le prototype de 2015 de l'Université Nazarbayev utilisait de l'ABS pour la partie mécanique imprimée, associé à trois servomoteurs du commerce, des capteurs, des contrôleurs et du matériel de communication. Un prototype open source à deux axes présenté en 2020 au Congrès brésilien de l'énergie solaire rendait cette répartition encore plus visible : 23 de ses 67 pièces étaient imprimées en 3D, tandis que 44 étaient des éléments commerciaux tels que moteurs, roulements, vis et écrous. L'impression formait la structure et la transmission ; elle ne remplaçait ni les roulements, ni les actionneurs, ni l'électronique, ni le module photovoltaïque.

Cette distinction compte parce que chaque matériau accomplit un travail différent. Un polymère imprimé peut former rapidement un support ou un engrenage léger et complexe, mais sa rigidité, l'orientation des couches, la température, le fluage dans le temps et l'exposition extérieure déterminent s'il conserve sa géométrie sous charge. Une fixation en acier transmet une force de serrage concentrée autrement qu'un filetage imprimé. Un roulement localise la rotation plutôt que de faire frotter deux surfaces imprimées. Une base rigide transforme le couple moteur en mouvement voulu plutôt qu'en déformation du châssis.

Sur un prototype de banc, ces relations comptent davantage que le choix du filament à la mode. Sur un suiveur extérieur permanent, une pièce imprimée ne doit pas être considérée comme résistante aux intempéries ou aux charges uniquement parce qu'une petite version intérieure fonctionnait correctement.

## Du mécanisme CAO au prototype contrôlé

Une séquence de fabrication utile commence par le mouvement que l'expérience doit étudier, et non par une liste d'achats.

1. **Définir la limite du système.** Utilisez un petit module et un montage d'essai isolé en basse tension. Décidez si l'expérience porte sur une géométrie à un axe, une commande à deux axes, un retour par capteurs ou une position solaire calculée. Gardez batteries, onduleurs, toiture et raccordement au réseau hors du prototype, sauf s'ils font l'objet d'une conception séparée par des personnes qualifiées.
2. **Tracer le chemin des efforts.** Dans la CAO, placez le support du panneau, l'axe de rotation, les roulements ou pivots, la liaison de l'actionneur et les limites mécaniques de course. Placez la masse mobile aussi près que raisonnablement possible de l'équilibre afin que l'actionneur ne lutte pas en permanence contre un grand moment gravitaire.
3. **Imprimer et monter à blanc la mécanique avant d'ajouter le panneau.** Vérifiez l'ajustement des axes, le serrage sur des surfaces capables de reprendre l'effort, l'engrènement sur toute la course et l'absence de point dur.
4. **Ajouter l'actionneur et le contrôleur comme sous-systèmes distincts.** Le contrôleur génère les ordres ; le pilote moteur ou l'électronique du servo fournit la puissance à l'actionneur. Vérifiez d'abord le sens, la référence et les limites de course à vide.
5. **Monter le petit panneau et guider le câble pour qu'il accompagne le mouvement.** Il faut assez de mou contrôlé pour toute la course, sans enroulement autour d'un axe ni traction sur un connecteur. Parcourez lentement toute l'amplitude avant d'activer le suivi automatique.
6. **Mettre la logique de suivi en service, puis mesurer.** Vérifiez qu'un système à capteurs se déplace vers un meilleur alignement, ou qu'un système fondé sur l'heure et le lieu concorde avec une référence indépendante de position solaire. Une comparaison énergétique n'a de sens que lorsque la mécanique retrouve ses positions de manière répétable.

Le prototype open source de 2020 suivait cette même architecture générale : mécanisme imprimé à deux axes, fixations et roulements commerciaux, entraînements séparés par moteur pas à pas et servo, microcontrôleur et commande fondée sur la position solaire calculée. Ses dimensions, moteurs et intervalles de mise à jour appartiennent à ce prototype particulier ; ce ne sont pas des valeurs universelles de conception.

## Le gain se mesure à la limite du système complet

La puissance instantanée est séduisante parce que le chiffre peut changer dès que le panneau tourne. Elle est aussi facile à surinterpréter. Un suiveur peut afficher davantage de watts à un instant donné sans fournir un avantage énergétique suffisant sur une journée, une saison ou une année.

Une comparaison équitable maintient la même fonction et des conditions comparables : modules équivalents, charges électriques comparables ou suivi du point de puissance maximale, même période de mesure et même site. Mesurez l'énergie, pas seulement une puissance de pointe. Notez l'ombrage, les nuages, les arrêts et l'énergie consommée par le mécanisme de suivi. Si les deux systèmes sont mesurés des jours différents, la météo peut produire un écart plus important que l'effet étudié.

Pour les estimations de systèmes plus grands, le PVWatts actuel de NREL distingue les configurations de champ et calcule la production à partir des données de site et de système, au lieu d'appliquer un « gain de tracker » universel. Un pourcentage issu d'une grande installation à un axe ne doit donc pas être appliqué à un petit prototype à deux axes. Latitude, proportion de rayonnement direct et diffus, ombrage entre rangées, backtracking (réglage de l'angle pour limiter l'ombrage entre rangées), température, durée en position de protection et disponibilité mécanique influencent le résultat.

Une expérience utile pose donc deux questions en même temps : **quelle énergie électrique supplémentaire le panneau mobile a-t-il fournie ?** et **quel effort mécanique et électrique supplémentaire a été nécessaire pour l'obtenir ?**

## Vent, jeu et câbles fixent la limite pratique

Le soleil se déplace lentement ; la météo, non. Lorsque la surface du panneau augmente, la pression du vent peut produire une sollicitation mécanique beaucoup plus forte et rapide que le mouvement normal de suivi. C'est précisément pourquoi les grands suiveurs utilisent des stratégies de mise en position de protection. NREL documente des contrôleurs recevant des signaux de vent ou de grêle et déplaçant les structures vers des positions défensives. Un petit prototype imprimé n'est pas une preuve à échelle réduite que la même structure serait sûre à l'extérieur.

À l'échelle du prototype, les premiers signes de limite sont souvent plus ordinaires : une articulation prend du jeu, un engrenage saute, un support ramollit ou flue, la référence dérive, un moteur cale ou un câble commence à se torsader. Ces défauts modifient à la fois la précision de pointage et les efforts. Augmenter le courant moteur ne corrige pas un mécanisme qui coince ; recalibrer le logiciel ne répare pas une articulation desserrée.

C'est aussi pourquoi un seul axe peut rendre une expérience plus lisible que deux. Avec moins d'interfaces mobiles, il est plus facile de distinguer l'effet du suivi lui-même de celui du jeu, de la flexion et des erreurs de commande. Le second axe doit être ajouté lorsque l'expérience en a besoin, et non parce que deux axes feraient automatiquement une meilleure machine.

## Quand le mécanisme supplémentaire se justifie

Un suiveur imprimé en 3D est particulièrement pertinent comme petite plateforme mécatronique : il transforme la géométrie solaire en mouvement visible, relie la CAO aux chemins d'efforts réels et permet de confronter la logique de commande à une production photovoltaïque mesurée. Il est particulièrement utile pour comparer des stratégies de suivi ou itérer rapidement une mécanique.

Un support fixe reste souvent le meilleur choix d'ingénierie lorsque le panneau est petit, que la lumière diffuse domine, que l'accès pour l'entretien est mauvais, que l'exposition au vent est forte ou que l'énergie supplémentaire a peu de valeur. L'absence de moteurs, de câbles mobiles et de logique de commande est elle-même une caractéristique de performance : il y a moins d'éléments susceptibles de consommer de l'énergie, de dériver, de se bloquer ou de nécessiter un entretien.

La leçon ne se résume donc pas à « le suivi produit plus ». Un suiveur solaire est un système mobile complet. L'impression 3D rend sa géométrie accessible, mais le résultat réel vient de l'interaction entre lumière solaire, orientation du panneau, travail des actionneurs, rigidité de la structure, précision de la commande, météo et temps.

## Sources

- [IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design](https://tasbolat.com/assets/pdf/omarali2015.pdf)
- [VIII CBENS — Printed Solar Tracker: An Open Source Project](https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [NREL — PVWatts Calculator](https://pvwatts.nlr.gov/)
- [NREL — Solar Position and Intensity (SOLPOS)](https://www.nlr.gov/grid/solar-resource/solpos)
- [NREL — Bifacial PV Trackers: Weather Resilience Responses](https://docs.nlr.gov/docs/fy24osti/85262.pdf)
