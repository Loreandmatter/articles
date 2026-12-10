---
title: "Aquaponie par gravité — ce que la gravité peut et ne peut pas faire"
slug: "fr-aquaponie-gravitationnelle"
conceptId: "akvaponika-gravitacija"
description: "Guide scientifique et technique de l'aquaponie gravitaire : architecture hydraulique CHOP, cycle de l'azote, siphon cloche et sécurité des poissons."
excerpt: "La gravité facilite l’écoulement descendant sans garantir le niveau du bassin en toute panne. Tester les retours siphonnants, les fuites et les trop-pleins bouchés, et prévoir une aération de secours."
legacyCategory: "poljoprivreda"
era: "lab"
topic: "poljoprivreda"
subcategory: "tlo-navodnjavanje"
year: 1975
yearDisplay: "1975 — publication américaine documentant l'association de l'élevage de poissons et de l'hydroponie ; un repère de la recherche aquaponique moderne, pas une date d'invention"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "États-Unis — contexte documenté de recherche moderne sur l'association poissons-hydroponie ; les pratiques intégrées antérieures ont leur propre histoire"
originCanonical: true
tags: ["agriculture", "aquaponie", "qualité de l’eau", "poissons", "plantes", "sécurité"]
coverImage: "/images/fr/lab/poljoprivreda/fr-aquaponie-gravitationnelle/cover.webp"
coverImageAlt: "Système aquaponique avec bassin de poissons et bacs de culture"
gallery: []
related: ["vertikalna-poljoprivreda"]
video:
  youtubeId: "T15gXm6ha_I"
  title: "Backyard Aquaponics — Fish and Vegetables in a Closed Loop"
  description: "Vidéo associée à l'aquaponie de jardin; bassins, filtres et circuits filmés non vérifiés. La gravité fait descendre l'eau, mais une boucle fermée doit la remonter, maintenir l'oxygénation et la biofiltration et surveiller ammoniac, nitrites et santé des poissons. L'écoulement visible ne prouve pas la qualité de l'eau; sécuriser l'électricité près des bassins et anticiper pannes de pompe et obstructions."
  url: "https://www.youtube.com/watch?v=T15gXm6ha_I"
language: "fr"
dateCreated: "2026-06-10T12:00:00.000Z"
dateUpdated: "2026-09-23T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "USGS — Fish farming and hydroponics (1975)"
    url: "https://www.usgs.gov/publications/fish-farming-and-hydroponics"
  - title: "University of the Virgin Islands — Aquaculture Research (Dr. James Rakocy UVI System)"
    url: "https://www.uvi.edu/research/agricultural-experiment-station/aquaculture-home/"
  - title: "FAO — Small-scale aquaponic food production: Integrated fish and plant farming"
    url: "https://www.fao.org/family-farming/detail/en/c/1743023/"
  - title: "Kentucky State University — Aquaponics Production Manual: Water Quality Parameters"
    url: "https://farmhub.ag/resources/library/aquaponics-production-manual/6-water-quality-parameters"
  - title: "Oklahoma State University Extension — Principles of Small-Scale Aquaponics"
    url: "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics.html"
  - title: "Southern Regional Aquaculture Center — Building a Simple At-home Aquaponics System (SRAC 5010)"
    url: "https://www.srac.msstate.edu/pdfs/Fact%20Sheets/5010.pdf"
---

<aside class="article-warning" role="note">
**Protection des poissons et électricité :** Défaillance d'aération, obstruction et siphonnage peuvent nuire rapidement aux animaux, mais **aucun délai universel de mortalité sous 60 minutes n'est établi**. Prévoir aération autonome, alarme et protection électrique différentielle conforme, installée par un professionnel. Vérifier la compatibilité alimentaire et l'historique des cuves : **le marquage PEHD seul ne suffit pas**.
</aside>

L'aquaponie associe l'élevage de poissons en circuit fermé (aquaculture) à la culture des végétaux hors-sol (hydroponie). Toutefois, l'expression « aquaponie par gravité » fait souvent naître l'illusion qu'un système complet pourrait fonctionner sans apport d'énergie mécanique.

Les lois de la physique sont formelles : la gravité entraîne l'eau vers le bas, mais dans une boucle fermée, un travail de pompage ($W = m \cdot g \cdot \Delta h$) est impératif pour remonter le fluide au point haut. L'intérêt majeur de la gravité est de réduire la puissance requise et d'empêcher physiquement la vidange accidentelle du bassin des poissons.

## Schéma hydraulique CHOP

Dans les installations mal pensées, une pompe immergée au fond du bassin de poissons alimente directement les bacs de culture. En cas de fuite ou de débordement, le bassin se vide entièrement en quelques minutes, asphyxiant les poissons.

La règle de l'art réside dans l'architecture **CHOP** (*Constant Height, One Pump*) :

1. **Bassin et trop-plein :** Bien dimensionné, le trop-plein maintient un niveau presque constant en fonctionnement normal. **Panne, obstruction, siphonnage inverse et fuite peuvent néanmoins abaisser ou vider le bassin.** Tester la coupure de courant, le niveau minimal, une prise d'air anti-siphon et le trop-plein de secours.
2. **Écoulement gravitaire vers les filtres et les bacs :** L'eau du trop-plein descend par gravité vers un filtre à décantation (décanteur à flux radial), traverse le filtre biologique, puis irrigue les bacs de culture.
3. **Puisard (*sump tank*) au point bas :** L'eau drainée des plantes s'écoule dans le bac collecteur situé au point le plus bas.
4. **Pompe de retour au puisard :** Cette disposition limite certains risques mais **ne garantit pas la vie des poissons** face à une fuite, une obstruction ou un siphonnage inverse. Prévoir arrêt à sec, détection des fuites et oxygénation de secours indépendante.

## Biochimie : le cycle de l'azote

Les poissons excrètent l'azote ammoniacal total (TAN) par les ouïes. Les bactéries aérobies transforment cet ammoniac toxique en nitrates assimilables :

$$\text{NH}_4^+ + 1,5\,\text{O}_2 \xrightarrow{\text{Nitrosomonas}} \text{NO}_2^- + \text{H}_2\text{O} + 2\,\text{H}^+$$
$$\text{NO}_2^- + 0,5\,\text{O}_2 \xrightarrow{\text{Nitrobacter / Nitrospira}} \text{NO}_3^-$$

- **Demande en oxygène :** L'oxydation d'un milligramme d'ammoniac consomme **4,57 mg d'oxygène dissous ($\text{O}_2$)**. Sans aération mécanique, poissons et bactéries périssent rapidement.
- **Acidification de l'eau :** La réaction libère des ions $\text{H}^+$ et détruit l'alcalinité (7,14 mg de $\text{CaCO}_3$ par mg de TAN). Le pH chute continuellement et doit être tamponné au carbonate de potassium ou à l'hydroxyde de calcium.

| Paramètre | Plage optimale | Seuil d'alerte | Conséquence biologique |
|---|---|---|---|
| **Oxygène dissous (DO)** | Objectif général autour de 5–8 mg/L | Selon espèce et température | Hypoxie et mortalité dépendent de l'espèce et de la durée d'exposition. |
| **pH** | Compromis indicatif FAO environ 6–7 | Suivre tendance et organismes | La nitrification ralentit à pH bas sans arrêt précis à 6,0 ; l'accès au fer dépend de la chimie de l'eau. |
| **Azote ammoniacal total (TAN) et NH₃ libre** | Mesurer TAN, calculer NH₃ selon pH et température | Toxicité selon l'espèce et les unités | Le NH₃ toxique augmente avec pH et température ; mg NH₃/L et mg NH₃-N/L diffèrent. |
| **Nitrites (NO₂⁻ ou NO₂-N)** | Rester faibles et surveiller la maturation du filtre | Selon espèce, chlorures et unités | Risque de méthémoglobinémie ; mg NO₂⁻/L et mg NO₂-N/L ne sont pas identiques. |
| **Nitrates (NO₃⁻ ou NO₃-N)** | Adapter aux plantes et poissons | Pas de seuil universellement inoffensif | Les effets chroniques dépendent des espèces et des unités déclarées. |

**Unités chimiques :** 4,57 mg d'O₂ et 7,14 mg d'alcalinité équivalente CaCO₃ correspondent **à chaque mg d'azote ammoniacal (TAN-N) entièrement nitrifié**, pas à chaque mg de molécule NH₃. Ne pas ajouter de bases concentrées dans un vivier avec poissons ; contrôler pH et alcalinité.

## Fonctionnement du siphon cloche (*Bell Siphon*)

Dans les bacs remplis de billes d'argile, le siphon cloche crée automatiquement des cycles de marée (inondation et vidange) :
1. **Montée des eaux :** L'eau monte jusqu'à déborder dans le tube central.
2. **Amorçage :** L'écoulement chasse progressivement l'air du dispositif. **La hauteur d'eau et la différence de pression** maintiennent le siphon jusqu'à l'entrée d'air. Débit, fuites et géométrie conditionnent le démarrage; rien ne garantit la vidange intégrale.
3. **Désamorçage :** Lorsque l'eau atteint le fond, l'air s'engouffre dans le tube auxiliaire (*snorkel*), cassant le vide et relançant le remplissage.

## Séparation des solides : protection du biofiltre

**Le traitement des solides dépend du système :** L'élimination mécanique protège les biofiltres en circuit fermé, mais un séparateur à vortex n'est pas une centrifugeuse et **un taux de capture de 80–90 % n'est pas une constante universelle**. Décanteurs gravitaires et séparateurs à tourbillon reposent sur le temps de séjour hydraulique et la sédimentation ; choisissez et entretenez le dispositif selon la ration alimentaire, le débit et le substrat des bacs. Les solides accumulés peuvent créer des zones anoxiques, mais les dénitrifiants ne sont pas nécessairement pathogènes et $\text{H}_2\text{S}$ ne se forme pas dans tous les bacs.

## Contexte historique : lignée de recherche moderne

La publication de 1975 *Fish farming and hydroponics* constitue un **jalon documenté de la recherche moderne**, et non la preuve que l'aquaponie à recirculation a été inventée cette année-là. Les pratiques combinées plus anciennes et les systèmes UVI ultérieurs suivent des chronologies distinctes.

Dans les années 1980, le Dr James Rakocy à l'Université des Îles Vierges (UVI) a établi la référence technique mondiale pour l'aquaponie commerciale en culture sur radeaux flottants (DWC). Le repère `year: 1975` marque cette transition vers la bioponie instrumentée moderne.

## Tableau de dépannage (5 niveaux)

| Constat | Cause | Solution |
|---|---|---|
| **Les poissons pipent l'air en surface** | Manque d'oxygène, nitrites ou eau dégradée | **Activer une aération de secours indépendante, cesser de nourrir, mesurer DO/TAN/pH/nitrites/température et demander conseil spécialisé.** Ne renouveler l'eau que si nécessaire, déchlorée, à température et pH compatibles ; 25 % n'est pas universel. |
| **Le siphon ne s'amorce pas** | Débit, géométrie, entrée d'air parasite | Sécuriser le débordement, puis ajuster débit et cloche lors d'un essai; **deux coudes à 90° ne sont pas une solution universelle**. |
| **Le siphon ne se désamorce pas** | Débit trop fort ou tube de désamorçage (*snorkel*) bouché | Réduire le débit via une vanne ou nettoyer le tuyau d'air. |
| **Chlorose des feuilles** | Fer faible, pH ou autre déséquilibre | Mesurer eau et nutriments; choisir chélate et dosage adaptés, **pas de pH ou de dose de fer automatique**. |
| **Puisard à sec et bac de culture plein** | Évacuation obstruée par les racines | Nettoyer la crépine du siphon et couper les racines invasives. |

## Foire aux questions (FAQ)

### Quel poisson choisir pour débuter ?
Le tilapia du Nil (*Oreochromis niloticus*) est l'espèce reine pour les débutants grâce à sa robustesse extrême. En climat frais, la carpe commune ou la truite arc-en-ciel sont adaptées (la truite exige toutefois une eau $< 18\,^\circ\text{C}$ et un oxygène $> 7\text{ mg/L}$).

### Faut-il vidanger l'eau du système ?
Pas toujours. L'appoint d'eau est habituel, mais un renouvellement partiel peut être nécessaire en cas de sels, maladie, pollution ou urgence. **Ni une perte quotidienne fixe de 1–3 % ni l'interdiction de changer l'eau ne sont absolues**.

### Les cuves IBC sont-elles sans danger ?
Employer des cuves dont le contenu antérieur est connu et l'aptitude au contact alimentaire vérifiée. **Le logo PEHD seul ne prouve pas la sécurité**; écarter les anciennes cuves chimiques ou d'origine inconnue.
