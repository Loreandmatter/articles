---
title: "Thermosiphon : physique de la convection naturelle et chauffe-eau solaire sans pompe"
slug: "fr-thermosiphon"
conceptId: "termo-sifon"
description: "Guide scientifique et technique sur les systèmes thermosiphons : calcul de la pression motrice thermosiphonique, pertes de charge, prévention du thermosiphon inverse nocturne, dimensionnement des tuyauteries et histoire de Bonnemain à Bailey."
excerpt: "Le thermosiphon fait circuler un fluide sous l'effet exclusif de la différence de densité entre eau chaude et eau froide. Découvrez pourquoi les tuyaux étroits étranglent le débit, comment stopper le refroidissement nocturne et concevoir une boucle solaire."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1777
yearDisplay: "1777 — appareil de chauffage à eau chaude documenté en France ; n'est pas une revendication d'origine universelle"
region: "Europe"
country: "France"
originDisplay: "France — contexte de Bonnemain pour un appareil documenté en 1777 ; ne prouve pas que tout thermosiphon est né là"
originBasis: "documented-context"
originCountries: ["France"]
tags: ["construction", "énergie", "chauffage", "chauffe-eau solaire", "thermosiphon", "ingénierie", "sécurité"]
coverImage: "/images/fr/lore/gradnja-energija/fr-thermosiphon/cover.webp"
coverImageAlt: "Schéma d'un système de chauffage à thermosiphon"
gallery: []
related: ["solarni-bojler"]
video:
  youtubeId: "5IRLVCJ1olA"
  title: "Chauffage à thermosiphon — démonstration vidéo"
  description: "Vidéo liée à la circulation d'eau par thermosiphon ; équipement d'origine, conditions de service et résultats n'ont pas été vérifiés indépendamment. La circulation naturelle n'est pas infaillible : blocage, montée en pression, eau brûlante ou vapeur présentent des risques. Les systèmes à combustion comportent aussi des risques de fumées ; une installation pérenne exige une étude qualifiée."
  url: "https://www.youtube.com/watch?v=5IRLVCJ1olA"
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "Treccani — Riscaldamento"
    url: "https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/"
  - title: "Cnum — Bosc, Traité complet du chauffage et de la ventilation"
    url: "https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c"
  - title: "ASHRAE — Air Conditioning and Refrigeration Timeline"
    url: "https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline"
  - title: "Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
  - title: "Hawaii Energy — Solar Water Heating Program Handbook"
    url: "https://hawaiienergy.com/wp-content/uploads/solar-water-heating-handbook.pdf"
---

<aside class="article-warning" role="note">
**Avertissements critiques de sécurité et d'hydraulique : surpression de vapeur, brûlures graves, thermosiphon inverse nocturne et gel :**
1. **Stagnation et surpression :** Un capteur peut surchauffer et produire de la vapeur. Le circuit primaire sous pression exige expansion, soupape et évacuation adaptées au fluide et aux températures de stagnation. **La soupape du circuit solaire et la protection température/pression du ballon sanitaire sont distinctes** ; ni 6 bar ni 99 °C ne valent universellement. Ne jamais isoler les protections indispensables.
2. **Ébouillantage :** L'eau stockée peut entraîner des brûlures graves. Installer un mitigeur thermostatique adapté et vérifier températures de puisage, hygiène et règles locales ; 45–50 °C ne constitue pas une consigne universelle de stockage.
3. **Gel et eau potable :** Un circuit direct non protégé peut geler. Choisir un circuit indirect, une vidange automatique ou une protection validée selon le climat. Le propylène glycol solaire inhibé doit respecter la séparation sanitaire et la dilution recommandée par fabricant.
</aside>

Pour l'application précise du chauffage solaire de l'eau avec ballon surélevé et protection contre la surchauffe, consultez [Chauffe-eau solaire à thermosiphon](/fr/matter/construction-energie/fr-chauffe-eau-solaire/). Cet article décrit le principe général de circulation naturelle.

Le thermosiphon est une boucle hydraulique passive capable d'assurer la circulation continue d'un fluide caloporteur sans circulateur électrique, moteur ni commande électronique. Le mouvement résulte exclusivement de la **convection naturelle générée par la différence de masse volumique entre les colonnes de fluide chaud et de fluide froid sous l'action de la gravité**.

Bien que le principe soit d'une remarquable simplicité mécanique — exempt de pièces d'usure, de roulements et de garnitures rotatives —, un circuit thermosiphon est hydrauliquement très vulnérable. La pression motrice motrice n'est que de quelques dizaines à centaines de pascals (l'équivalent de quelques millimètres de colonne d'eau). Si les sections de tube, les pentes, les hauteurs relatives et les pertes de charge des vannes ne sont pas calculées avec minutie, la circulation se bloque totalement ou s'inverse la nuit, rayonnant la chaleur emmagasinée vers le ciel nocturne.

```
SCHÉMA: BALLON AU-DESSUS DU CAPTEUR
  [Ballon isolé]
       ^ départ chaud     | retour froid
       +---- [Capteur] ---+
Hauteur, pertes et sécurité selon étude
```

## Physique de la pression motrice et équilibre des pertes de charge

La pression motrice nette d'un thermosiphon ($\Delta P_{\text{moteur}}$) s'obtient par l'intégration des variations de masse volumique du fluide sur la hauteur verticale de la boucle :

$$\Delta P_{\text{moteur}} = \oint \rho(T) \cdot g \, dz \approx g \cdot \rho_0 \cdot \beta \cdot (T_{\text{chaud}} - T_{\text{froid}}) \cdot \Delta h$$

où :
- $g$ est l'accélération de la pesanteur ($9{,}81\text{ m/s}^2$),
- $\rho_0$ est la masse volumique de référence de l'eau ($\approx 1000\text{ kg/m}^3$),
- $\beta$ est le coefficient de dilatation thermique volumique de l'eau ($\approx 3{,}5 \times 10^{-4}\text{ K}^{-1}$ à 50 °C),
- $\Delta T = T_{\text{chaud}} - T_{\text{froid}}$ est l'écart de température entre la sortie et l'entrée du capteur ($^\circ\text{C}$),
- $\Delta h$ est la distance verticale entre le centre thermique du capteur et celui du ballon de stockage ($\text{m}$).

### Pourquoi les tuyauteries étroites paralysent le thermosiphon

Dans une installation solaire courante où $\Delta h = 1{,}2\text{ m}$ et le différentiel thermique est $\Delta T = 20\text{ K}$ ($T_{\text{chaud}} = 60\,^\circ\text{C}$, $T_{\text{froid}} = 40\,^\circ\text{C}$) :

$$\Delta P_{\text{moteur}} \approx 9{,}81 \cdot 1000 \cdot (3{,}5 \times 10^{-4}) \cdot 20 \cdot 1{,}2 \approx 82{,}4\text{ Pa}$$

La pression motrice totale disponible n'est que de **82,4 Pa (soit 8,4 mm de colonne d'eau)** !

Pour que le fluide circule, cette infime poussée doit surmonter tous les frottements linéaires et les pertes de charge singulières des raccords (équation de Darcy-Weisbach) :

$$\Delta P_{\text{moteur}} = \sum \left( f \frac{L}{D} \frac{\rho v^2}{2} \right) + \sum \left( K_L \frac{\rho v^2}{2} \right)$$

1. **Dimensionnement des tuyaux :** La poussée thermique doit couvrir les pertes des conduites, capteurs, échangeurs et raccords. DN22/DN28 illustrent une possibilité, non un minimum universel ; calculer le circuit complet.
2. **Vannes et sécurité :** Employer des composants à faible perte compatibles avec la circulation gravitaire. Ne jamais isoler une soupape ou un vase d'expansion requis ; aucune famille de vanne n'est universellement autorisée.
3. **Pente et purge :** Éviter les poches d'air et respecter la procédure de dégazage du fabricant. La pente de 2–3 % et le purgeur automatique au sommet ne sont pas universellement appropriés, surtout lors de stagnation vapeur.

## Le piège du thermosiphon inverse nocturne

Pendant la journée, le capteur chauffe et l'eau s'élève dans le réservoir. Mais dès le coucher du soleil, la surface vitrée du capteur se comporte comme un émetteur infrarouge puissant vers la nuit froide.

L'eau contenue dans le panneau refroidit, se densifie et tombe. En l'absence de parade hydraulique, le **thermosiphon inverse** s'établit :
- L'eau froide du capteur plonge vers le bas du réservoir ;
- L'eau chaude du haut du ballon est aspirée vers le capteur solaire ;
- Le panneau fonctionne la nuit comme un radiateur extérieur qui dissipe dans l'atmosphère toutes les calories captées durant le jour !

```
RETOUR NOCTURNE: BALLON -> CAPTEUR FROID
Utiliser un tracé et un antiretour validés.
Pas de lyre universelle de 15-20 cm.
```

### Dispositifs techniques anti-refoulement :
1. **Hauteur du ballon :** La position supérieure soutient la circulation naturelle, mais la hauteur découle des centres thermiques et des pertes. Un écart de 300–600 mm n'est ni minimum universel ni barrière absolue au retour nocturne.
2. **Contre-circulation nocturne :** Employer un tracé ou un dispositif antiretour validé pour la circulation naturelle. Un siphon de 150–200 mm créé sur la montée chaude peut réduire la circulation utile ; ne pas le prescrire sans projet.
3. **Clapets :** Vérifier la pression d'ouverture et les pertes sous le faible tirage disponible. Ni 30 Pa ni 2 000–5 000 Pa ne sont des valeurs universelles pour toutes les conceptions.

## Stagnation estivale, surpression et résistance au gel

Sans pilotage électronique, le système doit intégrer des défenses physiques autonomes :

1. **Stagnation estivale :** Température, ébullition et vapeur dépendent du capteur, de la pression et du soutirage. Le système doit supporter la stagnation ; ne pas ouvrir ni purger une boucle chaude sous pression.
   - **Systèmes ouverts :** La mise à l'air libre demande une évacuation de vapeur sûre et une protection contre l'ébouillantage ; la vapeur n'est pas inoffensive.
   - **Systèmes pressurisés :** Dimensionner vase d'expansion et soupape primaires selon fluide, volume déplacé, limites des composants et stagnation, avec protection séparée du ballon sanitaire. Ne pas imposer 10 % ni 6 bar à tous les systèmes.
2. **Protection contre le gel :**
   - **Directs :** L'exposition au gel dépend des températures locales et des protections validées, non d'un simple statut tropical.
   - **Indirects :** Choisir fluide caloporteur solaire inhibé, dilution et entretien selon fiche fabricant, climat, viscosité et séparation sanitaire ; 35–40 % ne garantit pas partout −25 °C.

## Diagnostic des pannes et anomalies

| Symptôme | Cause première | Remède d'ingénierie |
| --- | --- | --- |
| **Capteur chaud, ballon froid** | Air, blocage ou mauvaise hydraulique | Laisser refroidir, consulter un professionnel; ne pas purger à chaud sous pression. |
| **Ballon refroidi la nuit** | Retour possible ou perte d'isolation | Faire vérifier isolation et circulation; protection agréée uniquement. |
| **Chocs ou vapeur** | Possible stagnation/surpression | S'éloigner, ne pas ouvrir; demander une aide urgente. |
| **Tubes gelés fissurés** | Protection insuffisante | Ne pas remettre en pression avant réparation et contrôle. |
| **Eau sanitaire brûlante** | Défaut de mitigeur | Éviter l'utilisation avant vérification des températures et du mitigeur agréé. |

## Histoire et patrimoine : De Bonnemain (1777) à Bailey (1909)

L'épopée du thermosiphon relie les innovations zootechniques de l'Ancien Régime à la naissance de l'énergie solaire moderne :

En **1777**, le savant et inventeur français **Jean-Simon Bonnemain** met au point près de Paris le premier dispositif documenté de chauffage à eau chaude en circuit fermé par convection naturelle. L'installation de Bonnemain était destinée à réguler avec précision la température d'une couveuse artificielle pour l'aviculture. Sa chaudière comportait un régulateur de tirage bimétallique et un vase d'expansion ouvert en toiture, l'eau circulant sans aucune pompe grâce au thermosiphon.

Dans les années 1820 et 1830, le marquis de Chabannes et des pionniers britanniques adaptent le procédé pour chauffer hôpitaux, serres et édifices publics à Londres et à Paris au moyen de lourdes tuyauteries en fonte.

Le tournant vers le solaire s'opère en Californie du Sud :
- En **1891**, Clarence Kemp fait breveter le chauffe-eau solaire "Climax" (des cuves cylindriques noires dans une boîte vitrée posée sur le toit). Cependant, le réservoir perdait toute sa chaleur sitôt la nuit tombée.
- En **1909**, l'ingénieur **William J. Bailey** transforme le marché en brevetant le système **"Day and Night"**. L'intuition de Bailey consista à **séparer physiquement le capteur du ballon de stockage** : il fixa un capteur plan à tubes de cuivre sur le toit ensoleillé et logea un ballon fortement isolé au-dessus de lui, dans les combles.

Reliée par une boucle en thermosiphon, l'eau chaude montait naturellement au grenier durant le jour, où l'isolation la conservait intacte pour la douche du matin. Le schéma conçu par Bailey en 1909 demeure aujourd'hui encore la matrice universelle de centaines de millions de chauffe-eau solaires en service autour de la Méditerranée, en Australie, en Amérique latine et en Asie.

## Sources

- [Treccani — Riscaldamento](https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/)
- [Cnum — Bosc, Traité complet du chauffage et de la ventilation](https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c)
- [ASHRAE — Air Conditioning and Refrigeration Timeline](https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline)
- [Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon](https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon)
- [U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems](https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf)
- [Solar Victoria — Section 5: Planning a solar hot water system](https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system)
