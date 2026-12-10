---
title: "Machine à café diyPresso"
slug: "fr-machine-a-cafe-diypresso"
conceptId: "diypresso-masina-za-kafu"
description: "Ce que l'on assemble réellement dans un kit espresso diyPresso, pourquoi l'ordre officiel compte, comment reconnaître un montage propre et où l'expérimentation open-source doit céder la place au manuel de sécurité actuel."
excerpt: "diyPresso est plus intéressant comme machine à assembler, inspecter puis comprendre que comme raccourci vers un espresso bon marché. Le savoir-faire réside dans l'alignement, le cheminement, le montage par étapes et la vérification — pas dans l'improvisation avec le secteur ou la pression."
legacyCategory: "zanati"
era: "lab"
topic: "zanati-alati"
subcategory: "alati"
year: 2022
region: "Europe"
country: "Netherlands"
originBasis: "documented-context"
originCountries: ["Netherlands"]
originCanonical: true
yearDisplay: "2022 — Bernard Hulshof et Pieter Raat documentent publiquement le démarrage du projet diyPresso en octobre 2022 aux Pays-Bas ; c'est un jalon du projet, pas l'origine des machines à espresso ni des machines à café DIY"
originDisplay: "Pays-Bas — contexte documenté du démarrage du projet diyPresso, sans revendiquer une origine plus large des machines à espresso auto-assemblées"
tags: ["artisanat", "outils", "méthodes modernes", "bricolage", "durabilité", "machines à espresso", "sécurité"]
coverImage: "/images/fr/lab/zanati-alati/fr-machine-a-cafe-diypresso/cover.webp"
coverImageAlt: "Machine à café diyPresso"
gallery: []
sources:
  - title: "diyPresso One — Assembly Manual V1.1.4"
    url: "https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf"
  - title: "diyPresso — official website"
    url: "https://www.diypresso.com/"
  - title: "diyPresso — Quick Installation & User Guide"
    url: "https://www.diypresso.com/quick-installation-and-user-guide/"
  - title: "diyPresso/diyPresso-One — GitHub repository"
    url: "https://github.com/diyPresso/diyPresso-One"
  - title: "diyPresso-One v2.0.0 — GitHub release"
    url: "https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0"
  - title: "KoffieTcacao — diyPresso Two gets steam pipe"
    url: "https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/"
  - title: "Pieter Raat — diyPresso project launch and October 2022 start"
    url: "https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI"
language: "fr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "jITehdEHGqI"
  title: "Homemade Espresso Machine"
  description: "Vidéo associée intitulée Homemade Espresso Machine. L'auteur, les images, les composants, la commande, la pression, les températures et les protections électriques n'ont pas été vérifiés. Un montage amateur n'est ni un appareil certifié ni un plan de construction sûr et complet. Eau et vapeur brûlantes, pression, courant secteur et matériaux en contact alimentaire exigent des protections validées."
  url: "https://www.youtube.com/watch?v=jITehdEHGqI"
readTime: 10
howToHeading: "Comment aborder le diyPresso One comme un vrai travail d'assemblage"
---


<aside class="article-warning" role="note"><strong>Cette machine fonctionne sur secteur, avec eau chaude et circuit hydraulique pressurisé.</strong> Utilisez les guides officiels actuels correspondant à la révision exacte du kit. N'improvisez pas le câblage secteur, ne neutralisez pas les protections, ne modifiez pas les pièces retenant la pression et ne considérez pas les protections logicielles comme failsafe. Faites contrôler l'ensemble avant la première mise sous tension si vous ne maîtrisez pas les travaux électriques et sous pression.</aside>

L'intérêt du diyPresso n'est pas de recevoir du cuivre brut et de fabriquer une machine à espresso à partir de zéro.

C'est presque l'inverse.

Les pièces de précision existent déjà. Le travail consiste à transformer profils, panneaux, hydraulique, capteurs, électronique et fixations en **une machine alignée où systèmes mécanique, hydraulique et de commande concordent**.

Le savoir-faire est dans l'orientation, l'ajustement, le cheminement, la séquence et le contrôle avant que l'étape suivante ne cache la précédente.

## Ce que vous assemblez réellement

Le diyPresso One associe châssis en profilés aluminium, panneaux inox/acrylique, groupe E61 à levier, **chaudière cuivre de 0,6 L**, pompe vibrante ULKA, **réservoir de 1,5 L**, sonde PT1000, Arduino MKR1010, interface MAX31865, cellule de charge sous le réservoir et commutation solid-state avec son câblage.

La documentation actuelle du One indique **230 V AC, 50 Hz**, **1300 W**, **18 kg** et une pompe de **1–16 bar avec 10 bar maximum conseillé**.

Ces chiffres appartiennent au **One**.

Le Two ultérieur ajoute un système vapeur distinct et possède d'autres caractéristiques. Les mélanger est exactement le type d'erreur d'atelier à éviter.

## diyPresso One et Two ne sont pas le même montage

Le Two conserve l'auto-assemblage et le logiciel ouvert, mais ajoute la vapeur.

Le matériel actuel du fabricant indique un **thermobloc 1200 W**, **2500 W au total** et **21 kg**. KoffieTcacao a documenté sa présentation à l'Amsterdam Coffee Festival en avril 2026.

| Élément | diyPresso One | diyPresso Two |
| --- | --- | --- |
| Chauffage extraction | Chaudière cuivre 0,6 L | Chaudière cuivre 0,6 L |
| Vapeur | Pas de lance intégrée | Thermobloc 1200 W + lance |
| Puissance totale | 1300 W | 2500 W |
| Masse | 18 kg | 21 kg |
| Documentation publique | Manual One V1.1.4 disponible | Vérifier les documents du modèle |

Ne transférez pas chiffres, hypothèses de câblage ou procédures d'un modèle à l'autre sur simple ressemblance.

## Le montage officiel comprend six travaux

Le manuel One divise l'assemblage en six blocs :

| Section | Étapes | Estimation |
| --- | ---: | ---: |
| Châssis | 30 | ~60 min |
| Panneau électronique | 7 | ~20 min |
| Matériel interne | 11 | ~30 min |
| Façade et chaudière | 13 | ~60 min |
| Électronique | 11 | ~75 min |
| Panneaux latéraux/supérieur et bac | 16 | ~45 min |

Le total est d'environ **290 minutes — 4 h 50 min**.

Le site actuel parle d'**environ 7 heures**. Ce sont des repères de planification, pas des objectifs de vitesse. Le manuel additionne les blocs de travail ; l'estimation générale laisse de la place pour trier, contrôler et corriger.

**Ne transformez pas l'assemblage en course.**

## Pourquoi l'ordre compte

Le châssis vient d'abord parce que toute l'alignement ultérieur s'y réfère.

Le panneau électronique est monté pendant que l'accès est ouvert. Pompe, balance et matériel interne entrent avant les panneaux. Chaudière et façade sont alignées avant l'électronique finale et la fermeture.

Cette séquence crée des fenêtres d'inspection.

La conséquence pratique est importante : chaque étape devrait laisser visibles les éléments qui doivent encore être vérifiés. Si une zone est fermée trop tôt, une fixation manquante, un tuyau mal guidé ou une pièce inversée cesse d'être une erreur facile à voir et devient un démontage futur.

Traitez donc chaque changement d'accès comme un point de contrôle. Avant qu'un panneau ou la chaudière masque une zone, comparez-la au dessin et vérifiez que chaque pièce tient par sa position correcte, pas parce que l'étape suivante va la contraindre.

Avant qu'une pièce masque une fixation, le travail reste visible. Avant que les câbles remplissent l'arrière, le cheminement mécanique peut être contrôlé. Avant fermeture, on distingue les pièces réellement alignées de celles que l'enveloppe force à coïncider.

Le manuel contient des orientations spécifiques — cellule de charge, alignement chaudière/panneau, certains composants électroniques — car une pièce asymétrique peut sembler montée tout en étant inversée.

## Comment aborder le diyPresso One comme un vrai travail d'assemblage

1. **Figez la révision avant d'ouvrir les sachets.** Confirmez One, révision du kit, manuel actuel, Quick Guide et release firmware prévu. Ne travaillez pas depuis de vieilles captures.
2. **Inventoriez avant de serrer.** Triez profils, panneaux, fixations, hydraulique, électronique et outils par étape.
3. **Construisez le châssis comme géométrie de référence.** Suivez la séquence et vérifiez stabilité/alignment. N'utilisez pas les panneaux ultérieurs pour redresser un châssis mal monté.
4. **Montez mécaniquement le panneau électronique hors tension.** L'objectif est position et accès. La machine reste débranchée pendant l'assemblage.
5. **Installez le matériel interne dans l'orientation documentée.** Pompe, cellule, tuyaux et raccords ont des chemins définis. Repérez pincements et courbures forcées.
6. **Alignez façade, groupe et chaudière avant de fermer l'accès.** Un bon ajustement vient de la position correcte, pas d'un serrage qui force des pièces de travers.
7. **Traitez l'étape électronique comme un travail documentaire exact.** Utilisez schémas et étiquettes actuels. N'improvisez pas de câblage et ne neutralisez aucune protection.
8. **Fermez l'enceinte seulement après contrôle du cheminement.** Vérifiez fixations, câbles, tuyaux, passe-fils et absence de pièces libres.
9. **Effectuez l'inspection mécanique finale hors tension.** La machine doit être stable, les vis fixées et aucune pièce libre. Arrêtez en cas de dommage, tuyau contraint ou isolation abîmée.
10. **Séparez assemblage et commissioning.** Utilisez le Quick Installation/User Guide actuel pour remplissage, démarrage et mise en service ; obtenez une inspection qualifiée si nécessaire.

La méthode est complète comme contrôle d'assemblage, sans reproduire les instructions critiques de secteur ou de pression.

## À quoi ressemble un travail propre

Un bon assemblage donne des indices avant le premier espresso.

Le châssis ne bascule pas. Les panneaux s'alignent sans servir d'étau à une structure tordue. Chaudière et groupe occupent leur position prévue. Câbles et tuyaux suivent leurs chemins et ne sont pas pincés par la tôle. Aucune pièce inexpliquée ne reste à la fin.

Le manuel lui-même termine par une vérification des vis, de la stabilité et des pièces desserrées.

Règle de métier : **l'étape suivante ne doit pas cacher ou compenser l'erreur de la précédente**.

C'est particulièrement important avec un kit composé de pièces de précision. Le travail ne consiste pas à fabriquer chaque élément, mais à préserver la géométrie prévue à mesure que les couches s'ajoutent. Si un panneau ne se ferme qu'en poussant une pièce voisine, la machine peut sembler terminée tout en devenant plus difficile à inspecter, entretenir et diagnostiquer.

Un assemblage propre reste également lisible plusieurs mois plus tard : on comprend quel tuyau suit quel trajet, quel câble dessert quel sous-système et pourquoi une pièce possède cette orientation. Cette lisibilité fait partie de la réparabilité, pas seulement de l'esthétique.

## Où l'assemblage échoue conceptuellement

| Signe | À vérifier |
| --- | --- |
| Panneau aligné uniquement sous force | Châssis et alignement précédent |
| Câble/tuyau fortement déplacé | Chemin et orientation documentés |
| Pièce asymétrique possible dans deux sens | Illustration du manuel |
| Fixation restante après une étape | Liste de pièces avant de cacher la zone |
| Étape suivante incompatible avec le montage actuel | Revérifiez d'abord l'étape antérieure |
| Envie d'“améliorer” secteur/pression au premier build | Finissez d'abord la machine documentée |

Open source invite à expérimenter, mais démarrer simultanément un premier assemblage et une modification électrique/hydraulique complique le diagnostic et peut introduire un danger.

## Open source ne signifie pas failsafe

Le dépôt diyPresso-One rend le contrôle inspectable.

Le dépôt public du firmware diyPresso est sous licence **GPL-3.0**. Sa dernière version stable publiée, vérifiée le **12 novembre 2026**, est **v2.0.0 (29 octobre 2026)**, avec détection One/Two et prise en charge de la vapeur du Two. **Cela ne signifie pas qu'il faut l'installer automatiquement sur tous les One** : vérifier la révision du kit, la compatibilité, la sauvegarde des réglages et les consignes officielles de mise en service.

Le dépôt précise aussi que sanity checks et watchdogs offrent une protection, **mais ne constituent pas un système failsafe**.

Open source permet d'étudier et modifier la logique. Il ne garantit pas que toute modification soit sûre, qu'une branche de développement soit prête pour usage ni que le logiciel remplace les protections physiques.

Le repo distingue main des releases testés. Sachez toujours si vous expérimentez ou utilisez une version connue.

Cette séparation améliore aussi la répétabilité. Lorsqu'une machine fonctionne avec une release donnée, noter cette version fournit une référence connue. Modifier matériel et firmware simultanément supprime cette référence et rend plus difficile de distinguer un défaut d'assemblage d'un comportement logiciel.

## Le temps de montage sert à planifier, pas à rivaliser

Les six temps du manuel totalisent environ **4 h 50 min**. Le matériel produit actuel annonce **environ 7 heures**.

Aucun n'est un record à battre.

Un premier assemblage peut prendre plus de temps pour trier des fixations, vérifier une orientation, relire un dessin ou corriger un alignement.

La bonne question est : « chaque étape terminée rend-elle la suivante plus facile à monter et à inspecter ? »

L'écart entre **4 h 50 min** de blocs nominaux et **environ 7 heures** dans le matériel général évite aussi de promettre un temps universel. Les deux chiffres ne comptent pas forcément de la même façon le tri, la vérification ou les corrections. Lors d'un premier montage, s'arrêter pour distinguer deux fixations similaires ou revenir au dessin peut être un signe de bon travail.

La vitesse n'est utile que si elle ne supprime pas les points de contrôle.

## La réparabilité commence pendant l'assemblage

Une machine se répare plus facilement lorsqu'on connaît ses couches avant de les fermer.

Si vous avez monté la pompe, guidé les tuyaux, installé l'interface de sonde et vu où se trouve la commande, un futur diagnostic commence avec une carte physique plutôt qu'une boîte noire.

Cela ne rend pas toutes les réparations DIY.

Défauts électriques, fuites sous pression, protections endommagées et composants douteux du circuit chaud exigent toujours la compétence appropriée. La connaissance du montage aide à localiser le sous-système, pas à travailler automatiquement sous tension.

L'avantage pratique apparaît lorsqu'il faut rouvrir la machine : l'ordre des couches est déjà connu. Il est utile de conserver la révision du kit, le release du firmware et ses propres notes ou photos du montage terminé, toujours en complément — jamais à la place — du manuel actuel. Si une pièce approuvée est remplacée, noter la modification évite qu'une future réparation commence avec une configuration inconnue.

Conservez révision du kit, release firmware, manuels actuels et historique des remplacements, et restaurez cheminement/protections après ouverture.

## Le projet commence en 2022 ; le Two est une évolution ultérieure

Pieter Raat et Bernard Hulshof ont documenté publiquement le début de diyPresso en **octobre 2022** aux Pays-Bas.

C'est un repère défendable pour **ce projet**, pas pour l'espresso DIY en général.

Le One est ensuite devenu le kit espresso auto-assemblé établi. Le Two a été présenté en **avril 2026** à l'Amsterdam Coffee Festival avec vapeur intégrée.

L'histoire utile est celle d'un projet évoluant d'une machine espresso assemblable vers une plateforme barista plus large tout en gardant auto-assemblage et logiciel ouvert.

## Ce qu'il faut retenir

diyPresso a surtout du sens comme exercice de construction de machine, pas comme raccourci.

Les pièces de précision fournies évitent de fabriquer chaudière, groupe ou contrôleur depuis la matière brute. Il reste un vrai travail d'atelier : géométrie de référence, orientation, cheminement, fermeture par étapes et séparation assemblage/commissioning.

Pour diyPresso One, utilisez **230 V AC / 1300 W / 18 kg**. N'importez pas les 2500 W du Two.

Et gardez la limite centrale : le firmware ouvert invite à apprendre, mais secteur, chaleur et pression ne deviennent pas anodins parce que le code est visible.

## Sources

- [diyPresso One — Assembly Manual V1.1.4](https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf)
- [diyPresso — official website](https://www.diypresso.com/)
- [diyPresso — Quick Installation & User Guide](https://www.diypresso.com/quick-installation-and-user-guide/)
- [diyPresso/diyPresso-One — GitHub repository](https://github.com/diyPresso/diyPresso-One)
- [diyPresso-One v2.0.0 — GitHub release](https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0)
- [KoffieTcacao — diyPresso Two gets steam pipe](https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/)
- [Pieter Raat — diyPresso project launch and October 2022 start](https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI)
