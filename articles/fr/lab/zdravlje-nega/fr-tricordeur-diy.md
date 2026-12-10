---
title: "Tricordeur DIY"
slug: "fr-tricordeur-diy"
conceptId: "diy-tricorder"
description: "Un tricordeur DIY peut être un instrument éducatif multisenseur utile si chaque valeur est traitée comme une mesure avec conditions et incertitude, et non comme un diagnostic de santé automatique."
excerpt: "Le plus difficile n'est pas d'ajouter des capteurs dans un boîtier. C'est de savoir quels chiffres méritent confiance, lesquels ne montrent qu'une tendance, quand le placement change le résultat et où un instrument éducatif doit s'arrêter avant une décision de santé."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "environmental-monitoring"
year: 2007
region: "North America"
country: "Canada"
originCountries: ["Canada"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2007 — Peter Jansen documente le début du développement du Science Tricorder Mark 1 au printemps 2007 alors qu'il était à McMaster University à Hamilton, Ontario ; c'est un jalon documenté du Tricorder Project, pas une revendication concernant le tout premier appareil DIY inspiré d'un tricordeur"
originDisplay: "Canada — contexte documenté du développement du Tricorder Project à McMaster University, sans revendiquer une origine universelle de tous les tricordeurs DIY"
tags: ["santé", "capteurs", "méthodes modernes", "bricolage", "sécurité"]
coverImage: "/images/fr/lab/zdravlje-nega/fr-tricordeur-diy/cover.webp"
coverImageAlt: "Tricordeur DIY"
gallery: []
sources:
  - title: "The Tricorder Project — About and Development History"
    url: "https://www.tricorderproject.org/about.html"
  - title: "The Tricorder Project — Science Tricorder Mark 2"
    url: "https://tricorderproject.org/tricorder-mark2.html"
  - title: "U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols"
    url: "https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols"
  - title: "U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors"
    url: "https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors"
  - title: "U.S. FDA — General Wellness: Policy for Low Risk Devices"
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices"
  - title: "U.S. FDA — Pulse Oximeter Basics"
    url: "https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics"
  - title: "Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist"
    url: "https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html"
  - title: "U.S. CPSC — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "fr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UQ0_3EDFNVc"
  title: "Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build"
  description: "Vidéo associée intitulée Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build. L'auteur, les images, les composants, l'étalonnage et les performances n'ont pas été vérifiés indépendamment. Le titre évoque un projet de bricolage inspiré du tricordeur, pas un scanner médical validé. Les relevés des capteurs nécessitent un étalonnage distinct et ne prouvent ni précision clinique, ni diagnostic, ni sécurité pour les patients."
  url: "https://www.youtube.com/watch?v=UQ0_3EDFNVc"
related: []
readTime: 11
howToHeading: "Comment construire et mettre en service un tricordeur éducatif"
---


<aside class="article-warning" role="note"><strong>Ce montage est un projet éducatif de mesure, pas un instrument médical, de sécurité professionnelle, radiologique ou réglementaire.</strong> Utilisez-le pour comprendre les capteurs et observer des tendances environnementales. Ne l'utilisez pas pour diagnostiquer une maladie, dépister une fièvre, décider de consulter, certifier que l'air est sûr ou prendre une décision d'exposition. Un capteur orienté vers le corps exige toujours la validation propre à son usage médical. Pour l'alimentation portable, utilisez un pack complet protégé et une charge compatible, pas des cellules lithium-ion libres.</aside>

Le plus simple dans un tricordeur DIY est de faire apparaître des chiffres à l'écran. Le plus difficile est de savoir ce qu'ils signifient. Cinq capteurs peuvent afficher cinq valeurs très précises en quelques minutes. Pourtant l'un peut s'échauffer dans le boîtier, l'autre mesurer de l'air stagnant, un troisième produire un indice dérivé et un quatrième répéter sa dernière valeur valide après une panne de communication.

Un tricordeur utile doit donc être conçu moins comme une boîte de diagnostic de science-fiction que comme un petit laboratoire de mesure. La meilleure question n'est pas **« combien de choses puis-je mesurer ? »** C'est **« qu'est-ce qui doit être vrai pour que cette lecture soit assez fiable pour la décision envisagée ? »**

## L'écran est la partie facile

Un appareil portable possède généralement quatre couches :

- capteurs répondant à une grandeur physique ou chimique ;
- contrôleur comme une carte ESP32 ;
- firmware qui convertit, étiquette, stocke ou transmet ;
- écran ou enregistreur.

L'utilisateur voit surtout la dernière. « 23,4 °C », « 612 ppm » et « 97% » peuvent s'afficher avec la même assurance graphique malgré des incertitudes, historiques d'étalonnage, temps de réponse et significations très différents. Le problème n'est donc pas seulement électronique.

C'est la **provenance de la mesure** : origine, conditions, traitement, ancienneté et usage valide.

## 2007 : un jalon documenté du Tricorder de science ouverte

Aucun « premier DIY tricorder » universel n’est établi. Un jalon solide existe néanmoins. Peter Jansen indique avoir fondé le Tricorder Project comme étudiant de cycle supérieur en calcul neuronal et modélisation cognitive à McMaster University, Hamilton, Ontario, Canada, et commencé le Science Tricorder Mark 1 au **printemps 2007**.

**2007 / Canada** constitue donc un contexte documenté défendable.

Ce n'est pas l'affirmation que personne n'avait auparavant construit un appareil inspiré d'un tricordeur. Le projet compte parce qu'il cherchait à rassembler de nombreux capteurs abordables dans un instrument portable et à visualiser température, magnétisme, pression et autres phénomènes invisibles. Le Science Tricorder Mark 2 a prolongé cette idée.

## Dix capteurs ne font toujours pas dix mesures fiables

Le prototype Mark 2 possédait **dix modalités de détection** regroupées en catégories atmosphériques, électromagnétiques et spatiales. La diversité impressionne. La documentation est également utile parce qu'elle consigne des fonctions non testées et des limites. C'est une excellente règle moderne.

Un module peut être présent sans que son canal soit aussi mature que les autres.

| Classe | Question éducative | Ce qui peut fausser |
| --- | --- | --- |
| Température / humidité / pression | Comment la pièce évolue-t-elle ? | Autochauffage, flux du boîtier, fenêtres/HVAC, condensation, calibration |
| Lumière / couleur | Comment l'éclairage varie-t-il ? | Spectre, angle, ouverture, saturation |
| Particules / gaz | Le signal change-t-il près d'une source connue ? | Sensibilité croisée, humidité, temps de chauffe, dérive, échantillonnage |
| Distance | À quelle distance est la cible ? | Matériau, angle, réflexion, champ de vision |
| Magnétique / inertiel | Comment champ ou mouvement changent-ils avec la position ? | Électronique proche, offset, orientation, hard/soft iron |
| Température IR | Comment varie la température apparente d'une surface ? | Émissivité, distance, optique, ambiance, taille de cible |

Le but n'est pas d'éviter les appareils multisenseurs.

Chaque canal doit conserver ses propres conditions et son incertitude.

## Les cinq étapes entre un capteur et une décision de santé

Il faut séparer au moins cinq niveaux :

1. **Signal du capteur** — registre, tension, compte, impulsions, spectre, image ou autre réponse brute.
2. **Mesure** — signal converti en grandeur avec unité.
3. **Mesure caractérisée** — comportement contrôlé face à une référence sous conditions définies, avec erreur, dérive, plage et interférences.
4. **Interprétation** — ce que la valeur peut signifier pour la question.
5. **Décision clinique ou de sécurité** — action liée à maladie, traitement, exposition ou sécurité.

Un tricordeur DIY peut exceller aux niveaux 1 et 2. Avec des tests rigoureux, certains canaux deviennent utiles au niveau 3 pour l'apprentissage et l'environnement. Le saut dangereux va directement du chiffre plausible au niveau 5.

Ajouter des capteurs ou les fusionner ne remplace pas la validation absente.

## Ce qui appartient à un tricordeur éducatif

Un premier montage devrait répondre à des questions environnementales utiles même sans validation clinique.

On peut choisir :
- température et humidité ambiantes ;
- pression ;
- lumière/couleur ;
- PM optionnel pour les tendances ;
- mouvement, champ magnétique ou distance optionnels ;
- écran ou enregistreur.

La documentation compte plus que le composant précis.

Pour chaque capteur, notez :
- grandeur physique réelle ;
- unité ;
- plage ;
- interface ;
- alimentation ;
- temps de chauffe/stabilisation ;
- interférences connues ;
- valeur directe ou indice dérivé ; et
- état invalide, saturé ou absent.

Si un canal n'est explicable que par la couleur d'une icône, il n'est pas prêt à guider une décision.

## Pourquoi le placement peut changer la réponse

Les recommandations EPA sur les capteurs d'air montrent que **l'emplacement fait partie du système de mesure**. Le flux d'air doit rester libre. Un capteur près d'une source locale répond à une autre question qu'un appareil destiné à représenter une pièce entière. Fenêtres, HVAC, purificateurs, murs, soleil et électronique chaude peuvent modifier la lecture. Dans un tricordeur, c'est pareil.

Un capteur température/humidité au-dessus du processeur mesure en partie l'appareil. Une entrée PM derrière une grille dense réagit plus lentement. Un capteur de lumière enfoncé dans le boîtier voit un autre champ. Le boîtier vient donc **après** le bon fonctionnement sur banc. Une même carte peut se comporter différemment une fois enfermée près d'un régulateur, d'un écran et d'une batterie. Cela ne prouve pas automatiquement que le capteur est mauvais : il peut désormais mesurer un micro-environnement créé par l'appareil lui-même. Photographier le placement, noter l'orientation et conserver la révision du boîtier permet d'enquêter sur ce changement.

Si la valeur change après montage, n'ajoutez pas immédiatement un offset. Demandez d'abord si le boîtier a changé la mesure.

## Comment construire et mettre en service un tricordeur éducatif

1. **Définissez une question non médicale avant l'achat.** Par exemple : « Comment température, humidité et PM2.5 changent-elles dans cette pièce sur une journée ? »
2. **Choisissez contrôleur et capteurs documentés.** Vérifiez tension, interface, adresse, plage, temps de chauffe, interférences et sens de la sortie dans les documents fabricant.
3. **Créez une carte des capteurs.** Notez grandeur, unité, bus/pin/adresse, intervalle, temps de chauffe, plage valide, indicateur de panne et besoin de référence.
4. **Testez d'abord par USB ou autre basse tension appropriée.** Ajoutez un capteur à la fois avant batterie et boîtier. Un module débranché doit échouer visiblement.
5. **Enregistrez valeurs brutes et unités avant interprétation.** Conservez identité, horodatage, firmware, valeur, unité et statut. Pas de « bon/mauvais/sain » au départ.
6. **Comparez à une référence adaptée lorsque possible.** Pour l'air, placement à côté d’un instrument de référence et conditions définies valent mieux que deux appareils grand public choisis au hasard. Testez plusieurs points.
7. **Intégrez le boîtier sans détruire la mesure.** Préservez flux et ouvertures, éloignez les sources de chaleur et évitez que grille, câble ou écran bloque le chemin du capteur.
8. **Rendez la qualité visible.** Affichez chauffe en cours, non étalonné, donnée périmée, saturation, déconnexion, hors plage ou contrôle de référence en retard. Un avertissement vaut mieux qu'un ancien chiffre rassurant.
9. **Effectuez une mise en service reproductible.** Avec boîtier final, refaites les vérifications, notez ID, emplacement, micrologiciel/configuration et limites, puis testez le redémarrage, stockage plein, perte réseau et capteur absent.
10. **Ajoutez la batterie en dernier.** Après stabilité en filaire, utilisez un pack protégé complet et un chargeur compatible. Refaites les tests thermiques et de dérive. Pas de cellules 18650 libres extraites de packs.

Le résultat n'est pas « validé médicalement ».

Il devient un bon projet éducatif : limites visibles et mesures reproductibles.

## Rendre l'échec visible

Une bonne interface doit parfois refuser d'afficher un nombre.

**Mauvais échec :** le capteur PM ne répond plus mais « PM2.5 = 4 µg/m³ » reste affiché.

**Mieux :** « PM2.5 — donnée périmée / communication perdue / dernière valeur valide 14:32 ».

États utiles :
- chauffe en cours ;
- capteur absent ;
- donnée périmée ;
- saturation ;
- hors plage ;
- statut de calibration inconnu ;
- horloge non synchronisée ;
- stockage plein ;
- batterie faible ; et
- algorithme indisponible faute d'entrée.

Un appareil proche de la santé ne doit pas transformer l'absence de preuve en certitude visuelle.

La même règle vaut pour les valeurs calculées. Si une entrée nécessaire est périmée, saturée ou de calibration inconnue, le résultat dérivé doit devenir indisponible ou porter le même avertissement. Ne créez pas un **score global de santé** unique à partir de canaux environnementaux ou physiologiques non validés : ce résumé cacherait justement l'entrée faible.

## Étalonner n'est pas « faire correspondre le chiffre »

Une pratique fréquente consiste à mettre le capteur près d'un autre appareil et à ajouter la différence comme offset permanent. Parfois c'est utile. Un seul point concordant ne démontre pas l'exactitude sur toute la plage, l'environnement ou le temps.

La qualité de la référence compte également. Deux appareils grand public qui affichent le même chiffre ne deviennent pas pour autant une méthode de référence. Une correction obtenue avec une certaine température, humidité ou composition de polluants peut mal fonctionner ailleurs. Caractériser un capteur consiste à connaître son comportement et ses limites, pas à le forcer à paraître juste. EPA insiste sur métriques définies, essais terrain/laboratoire, références et évaluation par application. Ses objectifs concernent la **surveillance d’appoint et d’information non destinée à des décisions réglementaires**, pas une équivalence réglementaire. Une correction créée dehors peut ne pas fonctionner dedans.

Le registre doit inclure :
- référence ;
- date ;
- conditions ;
- plage testée ;
- type de correction ;
- firmware ;
- état du boîtier/placement ; et
- prochaine vérification.

Changer capteur, firmware, échantillonnage ou boîtier peut invalider l'ancienne caractérisation.

## Ce qui change quand un capteur regarde le corps

Dès qu'un capteur vise le corps, sa valeur peut paraître médicale. L'oxymétrie de pouls est un bon exemple. La FDA explique que la précision peut être affectée par mauvaise circulation, pigmentation et épaisseur de peau, température cutanée, tabagisme actuel et vernis à ongles. Elle distingue aussi oxymètres médicaux et produits bien-être/sport non évalués de la même manière pour les décisions cliniques.

Donc :

**Ajouter un module SpO2 ne crée pas un tricordeur médical.**

Même principe pour température cutanée, signaux type ECG, fréquence optique ou scores « stress », « récupération » et « santé ».

Un projet peut afficher un signal physiologique pour apprendre, mais cela ne fournit pas de seuil de diagnostic ou de traitement.

<span id="general-wellness-nest-pas-diagnostic" aria-hidden="true"></span>

## Le bien-être général n'est pas un diagnostic

Aux États-Unis, les recommandations de la FDA de **janvier 2026** distinguent les produits de faible risque favorisant le bien-être des fonctions destinées au diagnostic, à la cure, à l'atténuation, à la prévention ou au traitement d'une maladie. C'est un contexte réglementaire américain, pas une règle mondiale. Comme limite de conception, il est utile.

Comparez :
- « La pièce a été plus chaude et humide cet après-midi. »
- « Vous êtes déshydraté. »

La première phrase est une observation.

La seconde est une conclusion médicale non établie.

De même :
- « signal optique de pouls détecté » ≠ « rythme normal » ;
- « température de surface changée » ≠ « pas de fièvre » ;
- « signal de particules plus bas qu'hier » ≠ « air sûr ».

Un bon logiciel conserve ces différences au lieu de les fusionner dans un score global de santé.

## Limites de batterie et de boîtier

Un instrument portable peut aussi échouer mécaniquement.

La CPSC met en garde contre les cellules 18650 libres séparées de packs : bornes exposées, absence de protection, court-circuit, charge incorrecte et emballement thermique.

Pour un tricordeur :
- développement d'abord sur USB ou une alimentation de laboratoire ;
- pack complet protégé ;
- chargeur compatible ;
- dispositif de retenue des câbles ;
- bornes protégées ;
- batterie éloignée des sources chaudes ; et
- arrêt d'un pack gonflé, fuyant, très chaud, odorant ou endommagé.

Le boîtier influence aussi les mesures.

Résistance à l'eau, protection contre la pénétration de poussières et de liquides, chocs, contact peau, inflammabilité et UV sont des affirmations distinctes. L'impression 3D ne les garantit pas.

## Maintenance et provenance des données

Un tricordeur perd en fiabilité lorsque son histoire disparaît.

Conservez :
- révision de carte ;
- fabricant/référence du composant ;
- ID du capteur ;
- micrologiciel/configuration ;
- révision de boîtier ;
- date du contrôle de référence ;
- notes de placement ;
- canaux invalides ; et
- remplacements.

Un CSV contenant seulement « 23,4 » apporte peu de contexte. La provenance rend aussi le dépannage possible. Si une dérive apparaît juste après un nouveau firmware, un nouveau boîtier ou un remplacement de capteur, l'historique permet de distinguer une évolution réelle du milieu d'une modification créée par l'instrument. Sans cette trace, un beau graphique peut devenir impossible à interpréter quelques semaines plus tard. « 23,4 °C, capteur X, firmware Y, lieu Z, valide, boîtier B, horodatage, date du contrôle » est bien plus utile.

La maintenance comprend nettoyage selon fabricant, connecteurs, nouvelles comparaisons après changement et dérive documentée.

## DIY Tricorder et MobileLAMP répondent à des problèmes différents

MobileLAMP est un concept distinct avec un périmètre technique différent. La frontière doit rester nette. DIY Tricorder est une **plateforme multicapteur de mesure** : mesure, étalonnage, placement, incertitude, qualité et interprétation.

MobileLAMP est une **plateforme d'incubation de test moléculaire** : amplification d'acides nucléiques, test ciblé, contamination, contrôles et validation diagnostique. Un capteur de température ne transforme pas le tricordeur en diagnostic moléculaire. Un bloc LAMP n'est pas un moniteur environnemental général.

## Ce qu'il faut retenir

Un bon tricordeur DIY doit rendre l'incertitude plus visible, pas plus facile à oublier.

Le meilleur n'est pas forcément celui qui a le plus d'icônes.

Il faut savoir :
- ce que mesure chaque canal ;
- quelles conditions le modifient ;
- quel âge a la valeur ;
- quelle référence a été utilisée ;
- à quoi ressemble une panne ; et
- quelles décisions l'appareil **n'est pas** qualifié pour prendre.

Le Tricorder Project fournit un repère documenté en **2007, Canada**.

La leçon moderne la plus utile est simple :

**un capteur peut rendre visible un phénomène invisible sans rendre automatiquement correcte son interprétation.**

## Sources

- [The Tricorder Project — About and Development History](https://www.tricorderproject.org/about.html)
- [The Tricorder Project — Science Tricorder Mark 2](https://tricorderproject.org/tricorder-mark2.html)
- [U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols](https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols)
- [U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors](https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors)
- [U.S. FDA — General Wellness: Policy for Low Risk Devices](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices)
- [U.S. FDA — Pulse Oximeter Basics](https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics)
- [Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html)
- [U.S. CPSC — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
