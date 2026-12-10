---
title: "Moniteur solaire d'eau — mesure autonome du niveau"
slug: "fr-moniteur-solaire-deau"
conceptId: "solarni-monitor-vode"
description: "Comment construire et mettre en service un moniteur solaire de niveau pour un réservoir distant : choisir le capteur, définir la référence, étalonner, mesurer le budget d'énergie, rendre visibles les données périmées et séparer surveillance et commande de pompe."
excerpt: "Un bon moniteur solaire n'est pas seulement un capteur sur batterie. C'est une chaîne de la surface de l'eau à la mesure, à l'enregistreur de données, au solaire, à l'horodatage et à l'alerte, avec étalonnage et pannes visibles."
legacyCategory: "voda"
era: "lab"
topic: "voda-sistemi"
subcategory: "monitoring"
year: 1996
yearDisplay: "1996 — une station marégraphique NOAA à Yaupon Beach, Caroline du Nord, documente panneau solaire, jauge Sutron 8200 et capteur de niveau connecté ; installation de terrain ancienne directement documentée, pas invention de la surveillance solaire du niveau de l'eau"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "États-Unis — l'enregistrement NOAA de Yaupon Beach en 1996 documente directement une installation solaire de mesure du niveau ; l'hydrométrie et l'enregistrement de données environnementales alimenté au solaire existaient déjà dans d'autres contextes"
originCanonical: true
tags: ["eau", "systèmes d'eau", "niveau d'eau", "énergie solaire", "surveillance distante", "capteurs", "enregistrement de données"]
coverImage: "/images/fr/lab/voda-sistemi/fr-moniteur-solaire-deau/cover.webp"
coverImageAlt: "Moniteur solaire d'eau"
gallery: []
sources:
  - title: "NOAA — Yaupon Beach Tide Station Note, 1996"
    url: "https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf"
  - title: "NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide"
    url: "https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf"
  - title: "NOAA — Guidance for Capturing Water Levels, 2025"
    url: "https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf"
  - title: "U.S. Geological Survey — How the USGS Monitors Water"
    url: "https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water"
  - title: "U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment"
    url: "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf"
  - title: "Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System"
    url: "https://www.sciencedirect.com/science/article/pii/S0920548922000113"
  - title: "U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "fr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
featured: false
video:
  youtubeId: "qbyozevxLK4"
  title: "I Built a Solar-Powered Water Tank Level Sensor"
  description: "Vidéo de référence sur un moniteur solaire de niveau de réservoir ; les images, composants et performances n'ont pas été vérifiés indépendamment. Les capteurs nécessitent étalonnage et entretien, et l'électronique extérieure une protection contre les intempéries et les défauts électriques. Une mesure de niveau ne prouve ni la potabilité ni une sécurité anti-débordement."
  url: "https://www.youtube.com/watch?v=qbyozevxLK4"
readTime: 12
related: []
---


<aside class="article-warning" role="note">
<strong>Ce moniteur sert à l'observation et aux alertes testées, pas comme unique protection contre le débordement, le fonctionnement à sec d'une pompe ou la perte d'une alimentation en eau potable.</strong> Gardez le montage en basse tension, utilisez un pack batterie protégé et un régulateur de charge compatible, et maintenez l'électronique hors de l'eau sauf si elle est spécifiquement conçue pour cette installation. N'entrez pas dans une cuve, une citerne ou un espace confiné pour installer ou entretenir un capteur. La commande automatique d'une pompe ou d'une vanne exige des protections indépendantes fail-safe et une étude séparée.
</aside>

Une cuve éloignée peut tomber en panne silencieusement.

Le niveau baisse, mais personne ne le voit. Un flotteur se bloque. La radio se déconnecte. Une petite batterie passe trois jours nuageux à se décharger. Le tableau de bord affiche encore la valeur d'hier et paraît parfaitement normal.

C'est pourquoi un moniteur solaire utile n'est pas simplement un capteur plus un panneau.

C'est une chaîne :

**surface de l'eau → capteur → valeur brute → référence/calibrage → enregistreur → batterie/alimentation solaire → enregistrement local → communication → horodatage/état → décision humaine**

Si un maillon échoue, le moniteur doit rendre cette panne visible au lieu de la transformer en niveau d'eau crédible.

<span id="ce-que-couvre-cet-article"></span>

## Ce que peut faire un moniteur de niveau

Un **moniteur autonome du niveau d’eau** fournit des mesures et des informations sur son état.

Une chaîne de mesure utile comprend :
- mesure du niveau dans une cuve, citerne, un puits ou un réservoir ;
- choix entre capteur sans contact, capteur de pression et solution mécanique ;
- conversion d'une distance ou pression brute en niveau utile ;
- calibrage par rapport à une référence physique ;
- alimentation d'un enregistreur par solaire + batterie ;
- enregistrement local et communication distante optionnelle ;
- états de données périmées, batterie faible et panne capteur ;
- mise en service et entretien pratiques.

Des systèmes distincts sont nécessaires pour :
- pompage solaire ;
- commande d'irrigation ;
- mesure de qualité de l'eau ;
- traitement d'eau potable ;
- câblage automatique de pompe ;
- protection contre les crues.

Un moniteur de niveau peut informer ces systèmes, mais ce n'est pas le même système.

## Commencer par la question sur l'eau, pas par l'électronique

Avant de choisir un capteur, décidez ce que vous devez réellement savoir.

Pour une cuve, la question utile peut être :
- « Y a-t-il assez d'eau pour demain ? »
- « La cuve a-t-elle cessé de se remplir ? »
- « Le niveau approche-t-il du trop-plein ? »
- « À quelle vitesse le stockage diminue-t-il ? »

Ces questions ne nécessitent pas toujours une précision millimétrique.

Pour un puits, une rivière ou un réservoir, la mesure peut au contraire nécessiter un datum fixe et une cote de surface traçable.

Cette distinction modifie le capteur, la pose et la méthode de calibrage.

Un affichage amateur indiquant **63 %** peut être utile pour une cuve domestique et rester inadapté à des archives hydrologiques.

## Trois familles pratiques de capteurs

### Ultrason ou acoustique sans contact

Un capteur placé au-dessus de l'eau mesure la distance jusqu'à la surface.

**Utile lorsque :**
- la cuve offre un trajet vertical dégagé ;
- le contact avec l'eau est indésirable ;
- l'espace supérieur est accessible.

**À surveiller :**
- condensation sur la face du capteur ;
- mousse ;
- turbulence ;
- traverses ou tuyaux internes ;
- cuves étroites provoquant des réflexions parasites ;
- distance minimale/maximale ;
- effets de température.

Les projets de terrain montrent souvent qu'un capteur stable sur un banc sec peut devenir erratique dans l'atmosphère humide d'une cuve. Il faut traiter cela comme une question de conception à tester, pas comme quelque chose à masquer plus tard par un moyennage aveugle.

### Transducteur de pression immergé

Un capteur près du fond estime la profondeur depuis la pression hydrostatique.

**Utile lorsque :**
- la surface est difficile à observer par le haut ;
- le puits ou la cuve est profond ;
- une installation immergée protégée est praticable.

**À surveiller :**
- compensation ventilée ou absolue ;
- traction sur le câble ;
- sédiments ;
- encrassement ;
- dérive ;
- compatibilité avec l'eau ;
- correction de pression atmosphérique si nécessaire.

### Flotteur, encodeur d'axe ou interrupteur de seuil

Un flotteur suit mécaniquement la surface.

**Utile lorsque :**
- un simple état haut/bas suffit ;
- la surface est calme et le mouvement reste libre ;
- la simplicité mécanique est prioritaire.

**À surveiller :**
- débris ;
- blocage ;
- usure du câble ou du guide ;
- obstacle mécanique.

Le « meilleur » capteur est celui dont les modes de panne correspondent à la vraie cuve.

## Le point de référence fait partie de l'instrument

Une valeur brute n'est pas encore un niveau utile.

Pour un capteur ultrasonique, définissez deux distances physiques :

- **d_empty** = distance entre la face du capteur et le niveau utile le plus bas ;
- **d_full** = distance entre la face du capteur et le niveau utile le plus haut.

Pour une distance mesurée **d**, une cuve simple à parois droites peut utiliser :

**fraction full = (d_empty − d) / (d_empty − d_full)**

puis :

**percent full = 100 × fraction full**

Ne limitez à 0–100 % qu'après avoir vérifié que la mesure brute est physiquement plausible. Un capteur défaillant qui renvoie une valeur absurde doit produire **FAULT**, pas « 0 % ».

Dans une cuve irrégulière, le niveau n'est pas proportionnel au volume. Utilisez une table fabricant, une courbe de calibrage mesurée ou une autre relation vérifiée.

## Construire un moniteur capable de dire « je ne sais pas »

Chaque enregistrement doit contenir plus que le niveau.

Un paquet utile comprend :
- niveau mesuré ou distance/pression brute ;
- horodatage ;
- tension ou état de batterie ;
- état du capteur ;
- état de communication ;
- éventuellement état du panneau/de la charge ;
- identifiant firmware/appareil s'il existe plusieurs nœuds.

Définissez des états visibles :

| État | Signification |
|---|---|
| VALID | la mesure a passé les contrôles de plage et de fraîcheur |
| STALE | la dernière bonne mesure est plus ancienne que l'intervalle autorisé |
| SENSOR_FAULT | valeur absente, invraisemblable ou hors plage |
| LOW_BATTERY | réserve énergétique sous le seuil choisi |
| COMMS_LOST | des données locales peuvent exister, mais la livraison distante a échoué |

C'est essentiel car **le silence n'est pas un niveau d'eau**.

## Un montage basse tension représentatif

Un premier système pratique peut utiliser :

- un capteur de niveau adapté au site ;
- un enregistreur ou microcontrôleur basse consommation ;
- une mémoire locale non volatile ;
- une liaison radio/LoRa/cellulaire optionnelle ;
- un régulateur solaire du commerce compatible avec la batterie ;
- un pack rechargeable protégé ;
- un panneau photovoltaïque ;
- un fusible adapté au circuit basse tension et aux conducteurs ;
- un boîtier résistant aux intempéries et des presse-étoupes ;
- un support de capteur rigide ;
- un moyen manuel indépendant de vérifier le niveau.

Connexion conceptuelle :

**panneau solaire → régulateur de charge → batterie protégée → moniteur basse tension protégé par fusible**

et séparément :

**capteur de niveau → enregistreur → stockage local → radio optionnelle**

Ne raccordez ni pompe ni vanne lors de la première mise en service.

## Mesurer le budget énergétique avant de dimensionner le solaire

L'erreur la plus fréquente est de choisir le panneau à l'intuition.

Mesurez d'abord le moniteur.

Un nœud distant a plusieurs états :
- veille ;
- préchauffage du capteur ;
- mesure ;
- enregistrement local ;
- émission radio ;
- réception/écoute ;
- indication d'état.

L'énergie quotidienne est la somme de ces états.

Si le courant est mesuré directement :

**énergie (Wh) = tension × courant (A) × temps (h)**

Sur un système réel, un compteur d'énergie DC en ligne peut être plus simple que d'estimer séparément chaque état du firmware.

Dimensionnez ensuite batterie et panneau à partir de :
- énergie quotidienne mesurée ;
- autonomie souhaitée sans soleil ;
- profondeur de décharge admise par le fabricant ;
- pertes du régulateur ;
- pires conditions solaires saisonnières pertinentes ;
- restrictions de charge à basse température ;
- ombrage et orientation.

Il n'existe pas de réponse universelle « panneau 5 W + 18650 ».

Les guides USGS décrivent des systèmes professionnels 12 V où capteurs et enregistreurs sont alimentés par batterie rechargée au solaire. Cela valide l'architecture, pas une taille hobby particulière.

## Pourquoi la communication consomme souvent plus que la mesure

Mesurer un niveau peut prendre des millisecondes ou quelques secondes.

La radio peut dominer la consommation si elle :
- reste connectée en permanence ;
- réessaie souvent ;
- utilise un réseau cellulaire à mauvais signal ;
- garde le Wi-Fi éveillé ;
- transmet bien plus souvent que nécessaire.

Séparez **l'intervalle d'échantillonnage** de **l'intervalle de transmission**.

Par exemple, un moniteur peut enregistrer localement plus souvent qu'il ne transmet. Le calendrier doit suivre la vitesse à laquelle l'eau change réellement et les conséquences d'une information retardée.

Les systèmes professionnels USGS donnent un modèle utile : mesures locales fréquentes et télémétrie moins fréquente. C'est un principe d'architecture, pas un planning universel.

## Mise en service sur banc avant toiture ou terrain

### 1. Définir la référence

Mesurez la position du capteur, le niveau utile minimum et maximum.

Consignez-les physiquement, pas seulement dans le firmware.

### 2. Tester des points connus

Testez plusieurs distances ou niveaux connus sur toute la plage.

Au minimum :
- près du bas ;
- vers le milieu ;
- près du haut.

Consignez :
- valeur de référence ;
- valeur capteur ;
- écart ;
- température/conditions si pertinentes.

### 3. Tester les valeurs impossibles

Déconnectez ou obstruez le capteur.

Le logiciel doit afficher **FAULT**, pas un pourcentage crédible.

### 4. Tester les données périmées

Coupez la communication en laissant l'enregistreur fonctionner.

L'affichage distant doit conserver le dernier horodatage et montrer un avertissement de donnée périmée/communication.

### 5. Tester la batterie faible

Utilisez un mode sûr du régulateur ou une alimentation de laboratoire contrôlée si c'est approprié ; ne sur-déchargez pas volontairement la batterie.

Vérifiez que la basse tension devient visible et que les données restent sûres.

### 6. Tester la récupération

Rétablissez capteur, alimentation et communication.

Le système doit revenir à VALID sans combler silencieusement les trous avec des données inventées.

## Installer sans rendre le système d'eau difficile à entretenir

Le moniteur ne doit pas compliquer la maintenance de la cuve.

Pour un capteur supérieur sans contact :
- utiliser un support rigide ;
- garder libre le trajet acoustique/radar ;
- éviter si possible la turbulence directe de l'arrivée ;
- rendre la face du capteur inspectable sans entrer dans la cuve ;
- prévoir des boucles anti-goutte si utile ;
- étancher les passages sans piéger d'eau dans le boîtier.

Pour un capteur de pression :
- protéger le câble contre traction et abrasion ;
- éloigner le capteur des sédiments importants si possible ;
- préserver la ventilation/référence exigée par le capteur ;
- permettre son retrait depuis l'extérieur sans entrer dans l'espace confiné.

Les guides NOAA et USGS traitent contrôle du repère, géométrie d'installation et vérifications indépendantes comme faisant partie de la mesure elle-même.

## Calibrer après installation

La précision sur banc n'est pas la précision sur le terrain.

Une fois installé :
1. faire une mesure manuelle indépendante depuis un repère répétable ;
2. noter au même moment la valeur du moniteur ;
3. répéter à plusieurs niveaux ;
4. calculer l'écart ;
5. rechercher offset systématique, non-linéarité ou valeurs aberrantes intermittentes.

Si le capteur bouge, que la géométrie change, qu'un transducteur est remplacé ou que des dépôts sont nettoyés, revérifiez le calibrage.

Un moniteur distant doit avoir un registre d'entretien comme le système d'eau qu'il observe.

## Le niveau n'est pas le volume

Une cuve verticale rectangulaire peut avoir une relation presque linéaire niveau-volume.

Un cylindre horizontal, une citerne conique ou un réservoir irrégulier non.

Si le tableau de bord affiche des litres, il faut une relation niveau-volume vérifiée pour cette géométrie précise.

Sinon affichez **niveau** ou **pourcentage de la plage utile calibrée**.

Cela évite une fausse précision.

## L'alimentation solaire a besoin de son propre signal de santé

Le moniteur peut mesurer correctement l'eau alors que son alimentation se dégrade lentement.

Enregistrez au moins un indicateur :
- tension batterie ;
- état de charge lorsqu'il est fiable ;
- état du régulateur ;
- courant du panneau lorsque c'est utile.

Demandez-vous :
- La batterie récupère-t-elle après le lever du soleil ?
- La baisse nocturne augmente-t-elle au fil des semaines ?
- L'ombre hivernale empêche-t-elle une recharge complète ?
- Une panne radio coïncide-t-elle avec une tension basse ?
- Un nouveau firmware a-t-il augmenté la consommation ?

Le sous-système solaire n'est pas « installer et oublier ».

## Batterie : utiliser un pack, pas des cellules libres

Pour un petit moniteur distant, utilisez un pack rechargeable complet prévu pour cet usage, avec protection adaptée et chargeur/régulateur compatible avec sa chimie.

Ne concevez pas le système autour de cellules 18650 libres et d'origine inconnue.

La CPSC avertit que des cellules lithium-ion libres peuvent se mettre en court-circuit, surchauffer et entrer en emballement thermique, surtout avec des chargeurs inadaptés.

Les limites de température comptent aussi. Respectez les documentations batterie/régulateur pour la charge en dehors de la plage autorisée.

## Le stockage local est plus important qu'un beau tableau de bord

Un système distant devrait idéalement continuer à enregistrer lorsque le réseau tombe.

Si chaque mesure n'existe que dans le cloud, perdre le Wi-Fi, la passerelle LoRa, le cellulaire ou l'accès au compte signifie perdre l'historique de l'eau.

Une architecture plus robuste est :

**capteur → enregistrement local horodaté → transmission optionnelle → affichage distant**

L'affichage peut alors distinguer :
- aucune nouvelle mesure ;
- mesure présente localement mais non transmise ;
- capteur lui-même défaillant.

C'est un modèle de panne beaucoup plus utile.

## Une alerte n'est pas une commande

Une alerte « cuve sous 20 % » est de l'information.

Démarrer une pompe est une commande.

Le second système ajoute :
- panne de relais/contacteur ;
- risque de marche à sec ;
- risque de débordement ;
- capteur bloqué ;
- communication perdue ;
- cycles de pompe ;
- secteur ou tension plus élevée ;
- conséquences d'un crash logiciel.

C'est pourquoi le périmètre technique s'arrête au logging et aux alertes testées.

Une pompe ou vanne doit disposer de protections locales indépendantes et d'une conception adaptée à l'équipement, à la tension et aux conséquences d'une panne.

## Pannes courantes

| Observation | Première question |
|---|---|
| Le niveau saute brièvement | réflexion, condensation, turbulence, interférence ou support desserré ? |
| La valeur dérive lentement | dérive capteur, référence de pression, dépôt ou support déplacé ? |
| Le tableau de bord se fige sur une valeur crédible | manque-t-il une logique d’horodatage et de détection des données périmées ? |
| La batterie ne récupère jamais complètement | ombrage, ressource hivernale, batterie vieillissante ou charge plus forte ? |
| La radio fonctionne seulement les jours ensoleillés | réserve énergétique ou chute de tension à l'émission ? |
| La cuve indique 60 %, mais les litres sont faux | conversion géométrique incorrecte ? |
| Capteur débranché indique plein | la gestion des défauts transforme-t-elle une absence de donnée en valeur valide ? |

Un bon moniteur est conçu autour de ces modes de panne avant d'être considéré comme fiable.

## Pourquoi 1996 est le jalon historique

La mesure des niveaux d'eau est bien plus ancienne que l'électronique photovoltaïque.

Pour la combinaison précise **capteur de niveau + acquisition distante + recharge solaire**, la note NOAA de Yaupon Beach fournit un exemple de terrain directement documenté.

La station a été installée le **16 mai 1996** et la note décrit :
- panneau solaire ;
- marégraphe Sutron 8200 ;
- capteur de niveau connecté ;
- station de mesure côtière distante.

Le manuel acoustique NOAA d'août 1998 documente ensuite plus explicitement la même famille : mesure acoustique, enregistrement numérique, télémétrie GOES, batterie interne et recharge solaire.

C'est une lignée opérationnelle documentée, pas une revendication d'invention.

<span id="où-cet-article-sarrête"></span>

## Surveillance et protection indépendante

Une **surveillance distante du niveau d’eau alimentée au solaire** fiable nécessite :
- choix du capteur ;
- datum/référence ;
- calibrage ;
- conversion niveau/volume ;
- budget énergétique solaire/batterie ;
- stockage local et télémétrie ;
- états de données périmées et de panne ;
- mise en service ;
- maintenance ;
- frontière avec une automatisation limitée aux alertes.

Elle ne remplace pas :
- conception d'un contrôleur de pompe ;
- ingénierie anti-crue ;
- évaluation de potabilité ;
- instrumentation de qualité d'eau ;
- dimensionnement de pompe solaire.

## Conclusion

Un moniteur solaire fiable est construit autour de **la vérité de mesure et de la panne visible**, pas autour du tableau de bord.

La séquence pratique est :

**définir la question sur l'eau → choisir le capteur → établir la référence → tester des niveaux connus → mesurer le budget énergétique → installer solaire/enregistreur → calibrer sur site → rendre visibles les données périmées et les pannes → enregistrer localement → entretenir et revérifier**

Si le moniteur peut dire clairement à la fois **« la cuve est à ce niveau »** et **« je ne peux pas faire confiance à cette mesure actuellement »**, il remplit sa véritable fonction.

## Sources

- [NOAA — Yaupon Beach Tide Station Note, 1996](https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf)
- [NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide](https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf)
- [NOAA — Guidance for Capturing Water Levels, 2025](https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf)
- [U.S. Geological Survey — How the USGS Monitors Water](https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water)
- [U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment](https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf)
- [Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System](https://www.sciencedirect.com/science/article/pii/S0920548922000113)
- [U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
