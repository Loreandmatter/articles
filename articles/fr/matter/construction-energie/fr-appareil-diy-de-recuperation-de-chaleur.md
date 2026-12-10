---
title: "Ventilateur récupérateur de chaleur DIY (VRC)"
slug: "fr-appareil-diy-de-recuperation-de-chaleur"
conceptId: "diy-hrv"
description: "Un VRC échange la chaleur entre des flux séparés d'air extrait et d'air extérieur. Ce guide présente le principe, un prototype de banc basse tension sûr, les mesures, l'entretien et les limites d'une ventilation faite maison."
excerpt: "Tester le principe de récupération de chaleur sur un banc sans présenter un appareil domestique non certifié comme une ventilation résidentielle."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "ventilacija"
year: 1977
yearDisplay: "1977 · prototype artisanal d’échangeur air-air dans la Saskatchewan Conservation House à Regina ; un jalon précoce du VRC résidentiel, pas l’invention de la récupération de chaleur"
region: "North America"
country: "Canada"
originDisplay: "Canada · contexte résidentiel de ventilation avec récupération de chaleur dans la Saskatchewan Conservation House de 1977, suivi du développement canadien des VRC et des normes"
originBasis: "documented-context"
originCountries: ["Canada"]
originCanonical: true
tags: ["construction", "énergie", "ventilation", "confort thermique", "bricolage", "sécurité"]
coverImage: "/images/fr/lab/gradnja-energija/fr-appareil-diy-de-recuperation-de-chaleur/cover.webp"
coverImageAlt: "Illustration d’un ventilateur récupérateur de chaleur"
gallery: []
sources:
  - title: "CMHC — Three Decades of Innovation in Housing Technology: 1966–1996"
    url: "https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf"
  - title: "Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing"
    url: "https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards"
  - title: "Natural Resources Canada — Energy and heat recovery ventilators"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators"
  - title: "Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications"
  - title: "Natural Resources Canada — Keeping The Heat In: Operating your house"
    url: "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems"
  - title: "U.S. Department of Energy — HVAC Energy Recovery Ventilation"
    url: "https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation"
  - title: "U.S. Environmental Protection Agency — Improving Indoor Air Quality"
    url: "https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality"
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "wJB3dyHDa-8"
  title: "DIY Heat Recovery Ventilators for $50: How HRV Works"
  description: "Vidéo liée à un ventilateur récupérateur de chaleur (VRC) artisanal ; montage, débits d'air et mesures de température ou de bruit n'ont pas été vérifiés indépendamment. Un prototype basse tension sur établi n'est pas une ventilation résidentielle certifiée. Équilibrage, air intérieur, condensats, gel, refoulement des fumées et sécurité électrique exigent une étude du bâtiment."
  url: "https://www.youtube.com/watch?v=wJB3dyHDa-8"
featured: false
readTime: 12
related: ["pasivna-kuca", "zemljani-tuberi"]
---


<aside class="article-warning" role="note">
<strong>Gardez la version DIY comme prototype de banc basse tension.</strong> Un VRC résidentiel fait partie du système de ventilation, de pression, d’humidité et de sécurité de combustion du bâtiment. L’expérience ci-dessous ne fournit ni débits résidentiels, ni dimensions de gaines, ni détails coupe-feu, ni câblage secteur, ni réglages de dégivrage, ni autorisation pour des espaces occupés. Une installation permanente exige un équipement et une conception adaptés au bâtiment, au climat et aux règles locales.
</aside>

Une maison très étanche crée un paradoxe utile : en supprimant les fuites d’air incontrôlées, on perd moins de chaleur, mais les occupants ont toujours besoin d’un apport d’air extérieur contrôlé.

Un ventilateur récupérateur de chaleur résout ce problème en faisant passer deux flux d’air très près l’un de l’autre sans les mélanger volontairement. L’air intérieur vicié sort. L’air extérieur froid entre. Entre les deux, un échangeur transfère une partie de l’écart de température à travers une paroi séparatrice.

Le principe tient sur un établi. Le système du bâtiment, non.

C’est précisément ce qui rend un VRC DIY intéressant à étudier. Avec quatre bouches clairement identifiées, deux ventilateurs basse tension et un noyau amovible, on peut voir où va la chaleur, ce que produit une fuite, comment le débit modifie le résultat et pourquoi un vrai produit exige bien plus qu’une belle valeur de température.

## Penser en quatre bouches d’air, pas en une seule boîte

Un VRC à plaques possède deux trajets séparés :

**air extérieur → noyau → air soufflé vers la pièce**

et

**air intérieur/extrait → noyau → air rejeté vers l’extérieur**

Les trajets se croisent ou longent l’un l’autre dans le noyau, mais l’air doit rester séparé. La chaleur traverse la plaque ; le fonctionnement normal du VRC ne doit pas transformer l’air extrait en air soufflé recirculé.

Les quatre bouches comptent parce que chacune raconte quelque chose de différent :

- **extérieur-entrée :** température de l’air venant de l’extérieur ;
- **soufflage-sortie :** effet de la récupération sur l’air entrant ;
- **intérieur/extraction-entrée :** flux chaud de référence avant le noyau ;
- **rejet-sortie :** refroidissement de l’air sortant avant son évacuation.

Si l’on mesure seulement extérieur-entrée et soufflage-sortie, on montre un réchauffement, mais pas si le flux chaud était stable, si les deux débits étaient équilibrés ni si le résultat est reproductible.

## Le noyau échange récupération thermique contre résistance à l’écoulement

Un noyau fixe à plaques crée de la surface entre les deux flux. Davantage de contact utile peut améliorer le transfert de chaleur, mais des passages étroits et une géométrie dense augmentent aussi la perte de charge.

La vraie question n’est donc pas seulement « combien de chaleur ce noyau récupère-t-il ? »

C’est :

**Quelle récupération de température obtiens-je pour un débit mesuré, avec quelle puissance de ventilateur, quelles fuites, quel bruit et quel entretien ?**

Un noyau peut sembler excellent avec très peu d’air puis devenir restrictif à un débit utile. Des ventilateurs plus puissants franchissent la résistance, mais consomment davantage d’électricité et font plus de bruit. Un noyau mal étanché peut même donner une température de soufflage artificiellement flatteuse si de l’air chaud extrait fuit directement vers le soufflage au lieu de céder sa chaleur à travers la paroi.

Un bon VRC est donc à la fois échangeur thermique et appareil de traitement d’air.

## Flux croisé, contre-courant et roue rotative ne sont pas interchangeables

Dans un noyau à **flux croisé**, les deux courants se croisent, souvent à peu près à angle droit. La géométrie est claire mécaniquement et facile à comprendre sur un prototype.

Dans un noyau à **contre-courant**, les flux se déplacent en sens opposés sur un trajet commun plus long. Cela peut mieux exploiter l’écart de température disponible, mais la distribution des canaux et l’étanchéité deviennent plus exigeantes.

Un échangeur **rotatif** utilise une roue qui stocke puis restitue la chaleur. Certains transfèrent aussi de l’humidité et déplacent successivement le matériau à travers les deux flux. C’est une autre machine, avec d’autres questions de fuite, d’entraînement et d’entretien ; ce n’est pas un premier noyau artisanal raisonnable.

Pour une démonstration, un noyau fixe à plaques et amovible montre la physique clairement sans prétendre reproduire un appareil résidentiel certifié.

## Construire un prototype amovible basse tension

Le prototype le plus utile et le plus sûr est une boîte à quatre bouches qui peut être ouverte, inspectée et séchée après chaque essai.

Utilisez un petit noyau air-air propre et documenté ou un noyau de démonstration amovible ; une enceinte rigide ; des joints autour du noyau et du panneau de service ; deux ventilateurs basse tension protégés ; des porte-filtres accessibles ; un bac ou chemin visible pour les condensats ; et des instruments adaptés aux températures, débits et mesures électriques basse tension attendus.

Montez et testez dans cet ordre :

1. **Étiquetez les quatre bouches avant de fermer le noyau.** Marquez extérieur-entrée, soufflage-sortie, intérieur/extraction-entrée et rejet-sortie. Suivez physiquement les deux trajets afin d’éviter une liaison accidentelle entre flux.
2. **Placez le noyau dans une enceinte rigide et démontable.** Étanchéifiez son pourtour pour forcer l’air à passer dans les canaux prévus et non autour des bords. Le panneau de service doit rester amovible.
3. **Ajoutez deux ventilateurs basse tension protégés.** Un trajet assure le soufflage, l’autre l’extraction. N’introduisez pas de tension secteur dans le prototype. Fixez les ventilateurs sans faire vibrer des panneaux lâches.
4. **Ajoutez des filtres accessibles.** Les supports doivent pouvoir être retirés sans démonter le noyau. Le filtre protège l’échangeur et le ventilateur ; il ne rend pas sûre n’importe quelle prise d’air extérieur.
5. **Donnez à l’eau un trajet visible.** Si un essai froid peut créer des condensats, placez un bac amovible ou un drainage contrôlé sous la zone concernée. Ne créez pas de cavité humide cachée et gardez l’eau loin des parties électriques.
6. **Repérez quatre points de mesure de température.** Mesurez assez près du noyau pour décrire chaque flux, mais pas contre le moteur du ventilateur, un chauffage ou une surface froide qui fausserait le capteur.
7. **Faites tourner chaque ventilateur séparément, puis les deux.** Vérifiez le sens, écoutez les vibrations et recherchez un passage évident d’air contournant le cœur de l’échangeur. Mesurez ensuite soufflage et extraction avec la même méthode.
8. **Attendez la stabilisation des températures et notez les conditions.** Enregistrez les quatre températures, les deux débits, la tension/le courant ou la puissance des ventilateurs, les conditions ambiantes, l’état des filtres et le réglage des ventilateurs.
9. **Répétez à un autre débit.** Un second point de fonctionnement apprend davantage qu’une répétition identique. Observez ensemble récupération de température, bruit, puissance et équilibre.
10. **Ouvrez la boîte après l’essai.** Inspectez joints, filtres, face du noyau et trajet des condensats. Arrêtez l’utilisation si les flux se mélangent, si de l’eau atteint l’électricité, si un ventilateur chauffe anormalement, si l’enceinte se déforme ou si le débit devient instable.

On obtient ainsi une vraie expérience de physique du bâtiment, inspectable, sans la transformer en manuel de dimensionnement de gaines résidentielles.

## Quatre températures permettent de calculer un rapport utile sur banc

Pour un essai en mode hiver, on peut calculer une efficacité thermique simple :

**ε_temp = (T_soufflage,sortie − T_extérieur,entrée) / (T_intérieur/extraction,entrée − T_extérieur,entrée)**

Exemple : extérieur-entrée 5°C, intérieur/extraction-entrée 21°C et soufflage-sortie 17°C.

L’écart disponible est de 16°C. L’air entrant a gagné 12°C. L’efficacité thermique de banc vaut donc :

**12 / 16 = 0,75, soit 75%**

C’est un résultat expérimental utile, mais il faut le nommer correctement.

Ce n’est **pas automatiquement un SRE de 75%**.

Natural Resources Canada définit la Sensible Recovery Efficiency au moyen d’essais normalisés qui tiennent compte notamment de l’énergie des ventilateurs, des fuites ou transferts d’air extrait, du déséquilibre des masses/débits, du contrôle du givre et d’autres gains ou pertes internes et externes. Un SRE commercial n’est donc pas directement comparable à un calcul DIY basé sur quatre thermomètres.

Cette distinction évite une erreur fréquente : transformer une lecture flatteuse en affirmation de rendement certifié.

## L’équilibre change la mesure et le bâtiment

Un VRC est conçu comme une ventilation équilibrée, mais deux ventilateurs visuellement identiques ne garantissent pas le même débit. Filtres, gaines, perte de charge du noyau et tolérances des ventilateurs peuvent créer un écart.

Sur le banc, mesurez les deux flux avec le même instrument et la même méthode. S’ils diffèrent, indiquez l’écart au lieu de le masquer par une moyenne.

Dans un bâtiment, le déséquilibre devient plus important. Trop d’extraction peut créer une dépression ; trop de soufflage, une surpression. Ces différences modifient les chemins de fuite à travers l’enveloppe et peuvent interagir avec des appareils à combustion.

C’est pourquoi mettre les deux ventilateurs au « même pourcentage » ne remplace pas un équilibrage résidentiel.

## La puissance des ventilateurs fait partie de l’histoire énergétique

La récupération de chaleur réduit l’énergie nécessaire pour chauffer ou refroidir l’air de ventilation, mais les ventilateurs consomment de l’électricité pour pousser l’air à travers noyau, filtres et gaines.

Sur un prototype DC basse tension, on peut enregistrer la puissance électrique à chaque réglage. Si tension et courant sont mesurés correctement :

**P_ventilateur = V × I**

Ne soustrayez pas simplement cette valeur d’une estimation de « chaleur récupérée » pour l’appeler rendement certifié. L’intérêt est de comparer les points de fonctionnement.

Si un noyau plus dense donne seulement un petit gain de température tandis que puissance, bruit et résistance augmentent fortement, l’échangeur « meilleur » n’est peut-être pas le meilleur système de ventilation.

## Condensats et givre font partie de la machine

Par temps froid, l’air intérieur chaud extrait peut refroidir dans le noyau sous son point de rosée. De l’eau condense. Si le noyau refroidit davantage, du givre peut rétrécir les passages et réduire le débit.

Les VRC de climat froid ont donc besoin d’une stratégie de condensats et de gestion du givre. Le dégivrage peut modifier temporairement débits et récupération, autre raison pour laquelle un SRE normalisé vaut davantage qu’une seule lecture DIY stationnaire.

Sur le banc, gardez l’eau visible et accessible. Ne cachez pas une zone humide sous de l’isolant simplement pour donner un aspect fini. Un panneau de service facile à ouvrir est plus utile qu’une belle boîte scellée définitivement.

## Le filtre protège l’appareil ; l’emplacement de prise d’air protège les personnes

Un VRC n’est pas un purificateur universel.

Les filtres peuvent réduire les particules et garder le noyau propre, mais ils ne rendent pas sûre n’importe quelle prise d’air et ne suppriment pas automatiquement monoxyde de carbone, radon, vapeurs de solvants, fumée ou autres gaz. L’EPA traite la ventilation comme une partie de la stratégie de qualité de l’air, avec contrôle à la source et filtration adaptée.

Une prise d’air extérieur permanente doit donc rester éloignée des rejets, garages, conduits de combustion, fumée, trafic intense et autres sources locales de pollution.

C’est une décision de conception du bâtiment, pas quelque chose qu’un banc peut certifier.

## VRC et VRE se distinguent dans le noyau

Un VRC transfère surtout la chaleur sensible entre flux séparés.

Un VRE est conçu pour transférer chaleur **et humidité**. Son noyau ou sa roue possède donc des propriétés de matériau qu’un simple échangeur à plaques métalliques ou plastiques n’a pas.

La différence compte dans les climats et bâtiments réels. Production d’humidité intérieure, sécheresse hivernale, humidité estivale, givre et fonctionnement du HVAC influencent le choix.

Un noyau artisanal à plaques ne devient pas un VRE en perçant des trous, en utilisant un matériau ménager poreux ou en autorisant des fuites entre flux. Le transfert d’humidité doit se faire à travers un matériau et un système conçus pour cela.

## Pourquoi 1977 compte dans l’histoire moderne du VRC

La Saskatchewan Conservation House de Regina a été construite comme maison de démonstration basse consommation et ouverte au public en 1977. Son enveloppe très isolée et exceptionnellement étanche pour l’époque a révélé l’autre face des économies d’énergie : quand on réduit fortement les fuites aléatoires, il faut apporter de l’air frais mécaniquement sans jeter la chaleur que l’enveloppe vient de conserver.

L’histoire de la technologie résidentielle publiée par la CMHC décrit l’échangeur air-air construit à la main dans cette maison comme un précurseur des VRC. La même source retrace le passage de cette démonstration à la recherche, aux normes et à une industrie canadienne, tandis qu’il fallait résoudre des problèmes tels que le givre et le bruit des ventilateurs.

1977 constitue donc un jalon documenté de la **lignée moderne du VRC résidentiel**. Cela ne signifie pas que les échangeurs, la ventilation ou la récupération de chaleur ont été inventés au Canada cette année-là.

## De l’expérience au système du bâtiment

Sur le banc, on peut apprendre si la chaleur traverse le noyau, comment le débit modifie le résultat, si les joints fuient, si de la condensation apparaît et comment varie la puissance des ventilateurs.

Un logement pose d’autres questions :

- combien d’air extérieur chaque espace occupé nécessite ;
- d’où l’air vicié est extrait ;
- comment les gaines sont dimensionnées et équilibrées ;
- comment les traversées respectent exigences incendie et continuité de l’enveloppe ;
- comment l’appareil se comporte avec le givre et le dégivrage ;
- où les condensats s’évacuent en hiver ;
- ce qui se passe quand hotte, ventilateur de salle de bains ou appareil à combustion modifie la pression ;
- comment filtres et noyau sont réellement entretenus ;
- comment le bruit atteint les pièces occupées ;
- si l’appareil et l’installation respectent les exigences locales.

Le projet DIY doit donc se terminer par un prototype mesuré, pas par « maintenant branchez-le à la maison ».

Un VRC de banc réussi rend visibles le trajet de la chaleur, le trajet de l’air et les compromis. Un VRC résidentiel réussi est un système de bâtiment conçu et mis en service. Ils partagent la même physique, pas le même niveau de preuve.

## Sources

- [CMHC — Three Decades of Innovation in Housing Technology: 1966–1996](https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf)
- [Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing](https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards)
- [Natural Resources Canada — Energy and heat recovery ventilators](https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators)
- [Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications](https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications)
- [Natural Resources Canada — Keeping The Heat In: Operating your house](https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems)
- [U.S. Department of Energy — HVAC Energy Recovery Ventilation](https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation)
- [U.S. Environmental Protection Agency — Improving Indoor Air Quality](https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality)
