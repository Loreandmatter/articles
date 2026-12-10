---
title: "Test ADN MobileLAMP"
slug: "fr-mobilelamp-dna-test"
conceptId: "mobilelamp-dna-test"
description: "MobileLAMP est un incubateur isotherme open source alimenté par USB dont le BOM est de 4,98 dollars dans l'étude PLOS ONE de 2026. Le matériel peut être reproduit et contrôlé thermiquement ; un diagnostic valide exige toujours contrôles, validation, qualité et contexte clinique."
excerpt: "Le point remarquable n'est pas que le diagnostic moléculaire coûte soudain cinq dollars. Les 4,98 dollars concernent une partie étroite du système : l'incubation portable stable. Assay, échantillon, contrôles, contamination et interprétation restent séparés."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "diagnostika"
year: 2026
region: "Europe"
country: null
originCountries: ["Ireland", "United Kingdom"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2026 — l'article MobileLAMP a été publié le 16 avril 2026 avec des affiliations d'auteurs en Irlande et au Royaume-Uni ; c'est un jalon MobileLAMP, pas l'origine du LAMP lui-même"
originDisplay: "Irlande et Royaume-Uni — contexte documenté des affiliations de la collaboration MobileLAMP ; aucun pays exclusif d'invention n'est déduit des affiliations seules"
tags: ["santé", "soins", "méthodes modernes", "diagnostic", "bricolage", "sécurité", "savoir"]
coverImage: "/images/fr/lab/zdravlje-nega/fr-mobilelamp-dna-test/cover.webp"
coverImageAlt: "Test ADN MobileLAMP"
gallery: []

sources:
  - title: "Notomi T, et al. Loop-mediated isothermal amplification of DNA. Nucleic Acids Res. 2000;28(12):E63."
    url: "https://pubmed.ncbi.nlm.nih.gov/10871386/"
  - title: "Mori Y, Notomi T. Loop-mediated isothermal amplification (LAMP): a rapid, accurate, and cost-effective diagnostic method for infectious diseases. J Infect Chemother. 2009;15(2):62-69."
    url: "https://pubmed.ncbi.nlm.nih.gov/19396514/"
  - title: "Bhupathi M, et al. MobileLAMP: A low-cost, portable incubation device for isothermal nucleic acid amplification. PLOS ONE. 2026;21(4):e0346874."
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874"
  - title: "WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis"
    url: "https://www.who.int/publications/i/item/9789240107984"
  - title: "WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection"
    url: "https://tbksp.who.int/en/node/3075"
  - title: "WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics"
    url: "https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics"
  - title: "WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0"
    url: "https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual"
language: "fr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UJE9SBMrh20"
  title: "Loop Mediated Isothermal Amplification (LAMP Protocol Explained)"
  description: "Vidéo associée intitulée Loop Mediated Isothermal Amplification (LAMP Protocol Explained). L'enregistrement, l'intervenant, les détails et la démonstration n'ont pas été vérifiés indépendamment. Elle explique un principe d'amplification des acides nucléiques en laboratoire, sans valider le prototype MobileLAMP comme diagnostic domestique ou clinique. Qualité des prélèvements, contrôles de contamination, performances et autorisations réglementaires exigent des preuves distinctes."
  url: "https://www.youtube.com/watch?v=UJE9SBMrh20"
related: []
readTime: 12
howToHeading: "Comment construire et mettre en service thermiquement le matériel MobileLAMP"
---


<aside class="article-warning" role="note"><strong>MobileLAMP est un dispositif d'incubation, pas un test médical autonome.</strong> La procédure pratique ci-dessous s'arrête au montage du matériel et à la mise en service thermique avec un matériau non biologique. Elle ne décrit ni test d'échantillons humains ou animaux, ni manipulation d'agents pathogènes, ni préparation d'échantillons cliniques, ni conception d'amorces, ni mélange de réactifs diagnostiques, ni interprétation d'un changement de couleur comme diagnostic. Un test moléculaire réel exige un test validé pour la cible, des contrôles adaptés, une maîtrise de la contamination, la biosécurité, l'assurance qualité, du personnel formé et les autorisations nécessaires. Le bloc chauffant peut brûler et une mauvaise installation électrique peut surchauffer ou tomber en panne.</aside>

Le chiffre attire immédiatement l'œil :

**4,98 dollars.**

C'est le coût de composants déclaré pour le prototype MobileLAMP dans l'article PLOS ONE de 2026. C'est aussi le chiffre le plus facile à mal comprendre. L'étude n'a pas montré qu'un diagnostic moléculaire complet coûte 4,98 dollars. Elle a montré qu'une partie étroite du système — un dispositif portable maintenant un petit tube près d'une température isotherme choisie — peut être construite pour ce coût de composants.

Un chauffage peut être bon marché. Mais la température n'est qu'une condition de la réaction. L'appareil ne sait pas si l'échantillon a été correctement prélevé, si les réactifs appartiennent au bon test, si le contrôle négatif a été contaminé ni si un signal positif a une signification clinique. Un diagnostic fiable est une chaîne : matériel, chimie du test, échantillon, contrôles, gestion de la contamination, qualité, interprétation et validation.

MobileLAMP rend un seul maillon particulièrement accessible.

## Un incubateur à cinq dollars n'est pas un test diagnostique à cinq dollars

MobileLAMP est avant tout une petite source de chaleur contrôlée.

Son rôle :
- tenir un microtube ;
- le chauffer dans une plage typique du LAMP ;
- surveiller la température avec une thermistance ;
- fonctionner en USB 5 V ; et
- utiliser des composants simples.

C'est déjà utile. Le LAMP est intéressant parce que l'amplification peut se faire à température constante, sans les cycles répétés de la PCR. Mais le chauffage peu coûteux ne supprime pas le reste.

Les **4,98 dollars** n'incluent pas le test validé, les réactifs, la préparation, les contrôles, le flux anti-contamination, le système qualité, le personnel, la validation clinique, les déchets ni les exigences réglementaires.

La question n'est donc pas « puis-je construire un test ADN à cinq dollars ? », mais :

**« Quel problème le matériel à cinq dollars a-t-il réellement résolu ? »**

## Ce que MobileLAMP résout réellement

L'article de 2026 cible un goulot d'étranglement précis : même un test isotherme a besoin d'une température stable.

Le design associe :
- contrôleur W1209 ;
- thermistance ;
- USB 5 V ;
- cartouche chauffante d'imprimante FDM ;
- bloc aluminium ;
- élément de charge de 100 ohms dans l'arrangement publié avec batterie externe ;
- fixation de 3 mm ; et
- **sept pièces imprimées en 3D**.

Le bloc reçoit **un seul tube**. Le prototype **n'a pas de couvercle chauffant**. Ces choix définissent clairement sa fonction. Un emplacement unique n'automatise ni les échantillons ni les contrôles, et l'absence de couvercle chauffant signifie que le dispositif ne reproduit pas toutes les fonctions d'un système de laboratoire plus complet. Cela n'annule pas l'intérêt du projet : cela montre simplement quelle partie du problème a été simplifiée.

Il s'agit donc d'un incubateur minimal, pas d'un analyseur moléculaire intégré.

Cette distinction devient très concrète avec la capacité d'**un seul tube**. Un test diagnostique ne se résume pas au tube contenant une cible : selon le test validé, il faut des contrôles adaptés et un flux de travail qui permette de reconnaître une série d’analyses invalide. Une seule position chauffée ne fournit pas automatiquement cette architecture. Elle fournit une condition thermique à un récipient à la fois.

Le même raisonnement vaut pour l'absence de couvercle chauffant : ce n'est pas nécessairement un défaut pour la démonstration publiée, mais cela interdit de supposer que le boîtier reproduit toutes les fonctions thermiques d'un instrument de laboratoire.

## 2000 pour le LAMP et 2026 pour MobileLAMP sont deux jalons différents

Notomi et ses collègues ont décrit le LAMP en **2000**. La méthode originale utilisait quatre amorces spécialement conçues reconnaissant six régions distinctes de la cible et une polymérase à déplacement de brin. Les auteurs étaient affiliés à Eiken Chemical et à l'University of Tokyo, au Japon. MobileLAMP vient plus tard. L'article a été publié le **16 avril 2026**, avec des affiliations à Cork en Irlande et à l'University of Cambridge au Royaume-Uni.

Le contexte documenté du concept est donc **2026 / Europe / Irlande + Royaume-Uni**, sans transformer les affiliations en pays exclusif d'invention.

## Comment fonctionne le LAMP sans le sur-vendre

La PCR alterne plusieurs températures.

Le LAMP utilise une chimie de déplacement de brin et peut amplifier en conditions isothermes.

La méthode originale de 2000 utilisait :
- une polymérase à déplacement de brin ;
- quatre amorces ;
- six régions cibles ; et
- des structures en tige-boucle (stem-loop).

Des variantes ultérieures peuvent ajouter des amorces de boucle et d'autres éléments.

La bonne conclusion n'est pas « plus d'amorces = plus de spécificité ».

**La spécificité appartient au test validé dans son ensemble.**

Cible, amorces, matrice, contamination, chimie, contrôles et lecture du résultat comptent tous.

## Ce que l'article de 2026 a réellement démontré

L'étude a utilisé des **cibles synthétiques** du SARS-CoV-2 et de *Salmonella enterica* sérovar Typhi. Pour le SARS-CoV-2, **602, 6 022 et 60 221 copies/µL** ont été testées en double avec un contrôle sans matrice, en comparant MobileLAMP à un thermocycleur commercial. Pour *S. Typhi*, la démonstration utilisait la cible synthétique STY1607 à **60 221 copies/µL**.

L'incubation expérimentale durait **60 minutes**. Ces chiffres ne démontrent ni sensibilité clinique, ni spécificité clinique, ni performance dans des échantillons réels, ni LOD validé de 602 copies/µL, ni équivalence universelle avec un thermocycleur. Ils décrivent l'expérience réelle.

En particulier, **602 copies/µL était un point expérimental testé, pas une limite de détection (LOD) validée**. Une LOD exige une étude conçue pour estimer la probabilité de détection près de cette limite, avec répétitions et critères prédéfinis. Une concentration positive dans une expérience n'est pas automatiquement une LOD.

## Le matériel est volontairement simple

Le W1209 est un contrôleur sans programmation avec écran et thermistance. La cartouche chauffante est placée dans un bloc aluminium du monde des extrudeuses FDM. L'arrangement publié utilise une charge de 100 ohms parce que certaines batteries externes s'arrêtent quand le courant est trop faible. Le boîtier comporte **sept pièces imprimées**. Pas de circuit imprimé (PCB) sur mesure, pas de programmation du contrôleur.

C'est une vraie contribution. La validation moléculaire reste un problème distinct. La simplicité réduit le nombre de pièces, la fabrication et la programmation ; elle ne réduit pas automatiquement le travail qualité d'un test. Un incubateur sans PCB spécifique peut tenir correctement la température tout en ne disant rien sur la validité de la préparation d'échantillon, des amorces, des contrôles ou de l'interprétation clinique.

La capacité d'**un seul tube de réaction** compte aussi. Échantillon et contrôles ne peuvent pas occuper en même temps le même bloc. L'article scientifique discute plusieurs unités ou des passages successifs dans certains contextes, mais cette contrainte matérielle ne doit pas être transformée en stratégie clinique improvisée à domicile.

## Ce que signifient les valeurs thermiques

Pour la condition rapportée à 65 °C :
- **64,7 °C en moyenne** ;
- **0,2 °C d'écart-type** ;
- pendant **une heure** ;
- sur **trois répétitions**.

À 55 °C :
- **54,57 °C en moyenne** ;
- **0,17 °C d'écart-type** ;
- trois répétitions.

La plage fonctionnelle rapportée est **55–65 °C**. À 65 °C, le courant était **365 mA sous 5 V**. Avec une batterie externe de **10 000 mAh**, le calcul donne environ **27 heures**.

C'est un calcul d'autonomie du chauffage, pas 27 diagnostics valides. L'autonomie électrique et le débit analytique ne sont pas la même grandeur. Même si le chauffage pouvait rester alimenté pendant 27 heures, chaque analyse réelle aurait encore besoin de réactifs, de contrôles, d'une préparation appropriée, de règles permettant de déclarer une série d’analyses valide ou invalide et, en contexte clinique, d'une interprétation dans l'usage pour lequel le test a été validé.

Le calcul combine la capacité nominale de **10 000 mAh** avec une consommation d'environ **365 mA**. Il ne compte ni préparation des échantillons, ni réactifs, ni contrôles, ni répétitions d'une série d’analyses invalide, ni nettoyage, ni interprétation. L'autonomie électrique et le débit diagnostique sont deux métriques différentes.

## Comment construire et mettre en service thermiquement le matériel MobileLAMP

1. **Partir de la révision publiée.** Utiliser ensemble fichiers de conception assistée par ordinateur (CAO), liste des composants et schéma électrique, sans reconstruire depuis une photographie.
2. **Inspecter pièces et électronique.** Les sept pièces ne doivent pas être déformées et les composants basse tension doivent correspondre au design.
3. **Installer la thermistance à la position prévue.** Sa position détermine la température vue par le contrôleur.
4. **Placer le bloc aluminium et son couvercle.** Il doit être stable sans forcer le boîtier.
5. **Insérer et fixer mécaniquement la cartouche chauffante.** Respecter orientation et point de retenue de 3 mm.
6. **Monter le W1209 et seulement les connexions 5 V documentées.** Suivre le schéma. La configuration publiée avec batterie externe comprend la charge de 100 ohms ; ne pas improviser de câblage secteur ni supposer qu'une autre révision a les mêmes bornes.
7. **Installer boutons et fermer le boîtier.** Aucun fil pincé ni pièce chaude/conductrice mobile.
8. **Tester d'abord avec une source USB 5 V limitée en courant.** Vérifier écran, réponse de thermistance et chauffage ; arrêter en cas de surchauffe.
9. **Effectuer la mise en service avec un tube fictif non biologique.** Utiliser de l'eau et un thermomètre/thermistor indépendant. Enregistrer la température réelle au cours du temps au lieu de confondre écran et liquide.
10. **Documenter stabilité et pannes.** Moyenne, variation, dépassement de la consigne, courant, température du boîtier et comportement après coupure. Refaire le test après modification de l’élément chauffant, de la thermistance, du boîtier ou de l'alimentation.

La méthode s'arrête volontairement avant le test. À la condition nominale de 65 °C, l'étude rapporte aussi un intervalle de confiance à 95% de **64,2–65,2 °C**. Ce chiffre décrit le comportement du prototype dans les conditions testées ; il ne garantit pas qu'une copie différente possède le même profil et ne valide aucune réaction biologique particulière.

Le contrôleur voit sa propre thermistance. La mise en service avec une référence indépendante sert justement à comparer consigne, bloc et charge thermique. La question matérielle reste limitée : **cet appareil maintient-il une température reproductible ?** Elle ne répond ni à l'extraction, ni à l'inhibition, ni à la spécificité, ni à la performance clinique.

<span id="lassay-est-ce-que-le-chauffage-ne-peut-pas-valider" aria-hidden="true"></span>

## Le test moléculaire est ce que le chauffage ne peut pas valider

Un test moléculaire doit définir :
- cible ;
- type d'échantillon ;
- préparation ;
- amorces/réactifs ;
- contrôles ;
- critères invalides ;
- maîtrise de la contamination ;
- lecture du résultat ;
- performance analytique ; et
- en clinique, validation dans la population et le contexte prévus.

Le chauffage fournit la température. Le test fournit le sens biologique. Cette séparation aide aussi au diagnostic des pannes. Si la température réelle du tube dérive malgré une température de consigne stable, on examine thermistance, contact thermique, chauffage ou alimentation. Si la température est correcte mais que les contrôles moléculaires échouent, le problème se déplace vers les réactifs, la préparation, la contamination ou la conception du test.

## Un changement de couleur n'est pas un diagnostic

Dans l'expérience MobileLAMP, les réactions positives passent du rose vers le jaune via la chimie d'indicateur de pH durant l'amplification. Mais « jaune » ne signifie quelque chose que dans un test validé avec des contrôles valides. La couleur seule ne prouve ni bon prélèvement, ni absence de contamination/réaction croisée, ni absence d'inhibition, ni pertinence clinique.

Le visuel simplifie **la lecture**, pas **la validation**. Il faut aussi distinguer une couleur d’échantillon d'une série d’analyses valide. Si le contrôle négatif change de façon inattendue, la série peut devenir ininterprétable même si un échantillon paraît positif. Si le contrôle positif échoue, l'absence de changement dans un échantillon ne prouve pas automatiquement l'absence de cible. Cette logique appartient au test validé, pas au bloc chauffant.

## Pourquoi la contamination change la réponse

Le LAMP peut produire énormément d'amplicon. Une trace d'un produit amplifié auparavant peut contaminer une nouvelle réaction et donner un faux signal positif. Un chauffage plus stable ne règle pas cela.

La maîtrise de contamination appartient à la procédure de travail du laboratoire : séparation appropriée, contrôles, manipulation validée, décontamination et système qualité. La séparation entre matériel pré-amplification et produit déjà amplifié est particulièrement importante parce que le LAMP peut produire énormément d'amplicon. Une surface, une goutte ou un aérosol contaminé peut affecter une série d’analyses ultérieure. La petite taille du MobileLAMP ne change pas ce problème biologique ; elle réduit seulement l'équipement de chauffage. C'est pourquoi le protocole moléculaire de l'étude n'est pas transformé ici en recette domestique.

Il en va de même pour la couleur. Un tube jaune n'a de sens qu'au sein d'un essai valide avec des contrôles valides. Sans ce cadre, la couleur ne distingue pas à elle seule amplification attendue, amplification non spécifique, contamination par transfert d’amplicons ou problème chimique. La lecture du résultat peut être simple sans que la conclusion le soit.

## TB-LAMP montre pourquoi la validation est spécifique au produit

Dans le cadre WHO 2025, **Loopamp MTBC Detection Kit (TB-LAMP)** appartient à la classe low-complexity manual NAAT. La plateforme WHO actuelle précise que c'est le produit pour lequel les données éligibles satisfont les critères de classe et que ces conclusions **ne doivent pas être extrapolées à d'autres tests de marque**. Un incubateur générique n'est donc pas automatiquement un test TB-LAMP.

L'évaluation WHO du **Loopamp MTBC Detection Kit** appartient au produit et aux données examinées et **ne doit pas être extrapolée à n'importe quel test LAMP ou incubateur**. On ne peut donc pas transférer automatiquement sensibilité, spécificité, type d'échantillon ou critères d'interprétation d'un kit validé vers un incubateur générique. Une fonction thermique comparable ne recrée pas l'ensemble diagnostique évalué. Même technique et même température ne transfèrent pas automatiquement performance clinique, contrôle qualité ou autorisation d'usage.

## Le paludisme montre que la sensibilité n'est pas toute la question clinique

WHO inclut le LAMP parmi les NAAT pour le paludisme. Ces méthodes peuvent repérer des infections de faible densité manquées par microscopie ou RDT. Pourtant, WHO indique actuellement que les NAAT doivent être envisagés **à des fins de recherche** tant que l'impact de santé publique de cette détection n'est pas mieux établi. Une sensibilité analytique supérieure n'est donc pas automatiquement une meilleure stratégie de routine.

La question suivante est ce que l'on fait du résultat : quelle population est concernée, quelle action suit, quelle reproductibilité est obtenue et quel bénéfice est démontré. Dans le cas des infections palustres de faible densité, cette chaîne de preuve explique pourquoi une capacité de détection impressionnante n'est pas à elle seule une recommandation clinique générale. Il faut aussi savoir qui est testé, ce qu'un résultat positif change, si le résultat est reproductible et si l'action qui suit apporte un bénéfice démontré. C'est pourquoi l'assurance qualité externe reste importante même lorsque la technique peut détecter des quantités très faibles.

WHO maintient également un programme externe d'assurance qualité pour les laboratoires NAAT pour le paludisme. WHO est très précise : le **Loopamp MTBC Detection Kit (TB-LAMP)** est le produit dont les données éligibles satisfont actuellement les critères de la classe LC-mNAAT, et ces données ne doivent pas être extrapolées à d'autres tests de marque. L'évaluation porte sur un produit, des échantillons, une procédure de travail et des performances cliniques — pas seulement sur un bloc chauffant.

Ce test détecte MTBC mais ne fournit pas d'information sur la résistance à la rifampicine. Un résultat positif reste donc inséré dans une stratégie de suivi diagnostique. Même un produit recommandé n'est pas une boîte qui répond seule à toutes les questions cliniques. Pour le paludisme, WHO conserve un programme d'assurance qualité externe des NAAT. Une méthode très sensible peut encore varier entre laboratoires et à faible densité ; des matériaux de référence et un suivi de performance restent nécessaires.

## Pannes et entretien

Contrôlez :
- position de la thermistance ;
- fixation de la cartouche ;
- câble/prise USB ;
- connexions ;
- déformation thermique du boîtier ;
- écran face à une référence indépendante ;
- courant après changement d'alimentation ; et
- maintien du profil thermique.

Une température de consigne affichée n'est pas la température vérifiée du tube. Le placement de la thermistance, le contact thermique, l'ambiance et la source USB peuvent décaler la température réelle du liquide. Le rapport de mise en service doit donc rester lié à la révision matérielle précise. Après changement du chauffage, du capteur ou du boîtier, l'ancien profil ne doit pas être supposé identique sans nouvelle mesure indépendante.

La position de la thermistance, le contact entre cartouche et bloc, la température ambiante ou la source USB peuvent modifier la température réelle. Après une réparation ou une modification mécanique, la configuration doit être recontrôlée avec une référence indépendante avant de considérer son profil thermique inchangé. Refaites la mise en service après modification de la thermistance, du chauffage, du boîtier, du contrôleur ou de l'alimentation.


Une panne ne se traduit pas toujours par un écran noir. Une thermistance légèrement déplacée peut continuer à afficher une valeur plausible ; une cartouche desserrée peut changer le couplage thermique ; une autre source USB peut modifier le cycle ; une coque déformée peut déplacer les composants. Après changement de thermistance, chauffage, contrôleur, boîtier ou alimentation, refaites le profil thermique. Conservez avec l'unité la révision matérielle, les substitutions, les réglages, la référence utilisée, la date, la source d'alimentation et les résultats de mise en service. Une version modifiée ne doit pas hériter automatiquement de la caractérisation précédente.

## MobileLAMP et DIY Tricorder résolvent des problèmes différents

L'article **Tricordeur DIY** traite de la mesure par plusieurs capteurs, de l'étalonnage, du placement, de l'incertitude, de la qualité des données et de la frontière entre bien-être et diagnostic.

Sa question centrale concerne des signaux physiques ou environnementaux : comment les mesurer, les caractériser et les afficher sans surinterprétation.

**MobileLAMP** se situe dans une autre chaîne : une fonction thermique à l'intérieur d'un test moléculaire, avec réactifs, contrôles et risque d'amplicon. L'électronique portable est le seul chevauchement important.

L'article **MobileLAMP** traite de l'incubation isotherme, du matériel thermique pour LAMP, de la distinction entre validation du test et validation de l'incubateur, de la contamination et de la qualité moléculaire.

Ce sont deux objets différents malgré leur électronique portable.


La différence avec le Tricordeur DIY concerne aussi les preuves scientifiques nécessaires. Le tricordeur cherche à rendre des phénomènes physiques mesurables. MobileLAMP peut fournir une température d'incubation correcte, mais le sens d'une réaction moléculaire reste attaché à un test particulier, ses contrôles et sa validation. Les deux projets partagent une discipline de mesure ; ils ne portent pas le même type d'allégation de santé.

## Ce qu'il faut retenir

MobileLAMP documente :
- **4,98 dollars** de composants ;
- **USB 5 V** ;
- **sept pièces imprimées** ;
- **un tube** ;
- **sans couvercle chauffant** ;
- **55–65 °C** ;
- **64,7 °C ± 0,2 °C** pendant une heure à la condition rapportée de 65 °C ; et
- **365 mA**.

Ce sont des faits sur le matériel.

Un diagnostic exige un test, des contrôles, un échantillon, une maîtrise de la contamination, des données de performance, un système qualité, une population définie et une interprétation.

**Un incubateur bon marché peut rendre le matériel moléculaire plus accessible sans rendre la validation diagnostique facultative.**

## Sources

- [Notomi et al. — Loop-mediated isothermal amplification of DNA](https://pubmed.ncbi.nlm.nih.gov/10871386/)
- [Mori and Notomi — LAMP as a diagnostic method](https://pubmed.ncbi.nlm.nih.gov/19396514/)
- [Bhupathi et al. — MobileLAMP: A low-cost, portable incubation device](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874)
- [WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis](https://www.who.int/publications/i/item/9789240107984)
- [WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection](https://tbksp.who.int/en/node/3075)
- [WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics](https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics)
- [WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0](https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual)