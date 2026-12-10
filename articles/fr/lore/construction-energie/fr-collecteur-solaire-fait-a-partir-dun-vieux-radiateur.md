---
slug: "fr-collecteur-solaire-fait-a-partir-dun-vieux-radiateur"
conceptId: "solarni-kolektor-rast"
title: "Capteurs solaires thermiques : courbes de rendement, mécanique des fluides et sécurité"
description: "Comment les capteurs solaires thermiques à liquide transforment le rayonnement en chaleur utile. Courbes de rendement ISO 9806, capteurs plans contre tubes sous vide, stagnation et recyclage de radiateurs."
excerpt: "Le capteur est le composant fondamental d'une installation solaire thermique. Découvrez comment le rendement optique et les coefficients de pertes fixent sa plage de travail, les risques de surpression et les règles de mise en service."
coverImage: "/images/fr/lore/gradnja-energija/fr-collecteur-solaire-fait-a-partir-dun-vieux-radiateur/cover.webp"
coverImageAlt: "Capteur solaire fabriqué à partir d'un ancien radiateur à panneaux installé sur un toit"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1908
yearDisplay: "1908 · Capteur à serpentin de cuivre en caisson isolé de William J. Bailey, jalon documenté du capteur plan moderne"
region: "North America"
country: "United States"
originDisplay: "États-Unis · capteur de Bailey de 1908 ; des pièges solaires antérieurs existaient et les chauffe-eau complets ont une lignée distincte"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "4lL6K467rgI"
  title: "Solar Thermal Copper-Pipe Water Heater: Full DIY Build"
  description: "Vidéo liée à un capteur solaire thermique plan ; assemblage des tubes en cuivre, raccordement, essais de pression et rendement n'ont pas été vérifiés indépendamment. Un essai non pressurisé au sol ne valide pas l'eau chaude sanitaire. Surchauffe à l'arrêt, vapeur, brûlures, pression, gel et charges de toiture exigent des composants certifiés et une étude qualifiée."
  url: "https://www.youtube.com/watch?v=4lL6K467rgI"
readTime: 12
tags: ["énergie", "solaire thermique", "capteurs solaires", "systèmes du bâtiment", "performance thermique"]
gallery: []
related: ["solarni-bojler", "solarni-grejac-vazduha", "solarni-panel-diy", "pasivno-solarno-grejanje"]
howToHeading: "Protocole de mise en œuvre : calcul, réalisation et mise en service"
sources:
  - title: "U.S. Department of Energy — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "ICC-SRCC — Solar Thermal Standards"
    url: "https://solar-rating.org/standards-specs/standards/"
  - title: "ICC-SRCC — Understanding OG-100 Collector Ratings"
    url: "https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/"
  - title: "ICC-SRCC — Solar Thermal Product and Collector Types"
    url: "https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/"
  - title: "FSEC/UCF — Solar Certification"
    url: "https://energyresearch.ucf.edu/solar-certification/"
  - title: "IEA Solar Heating & Cooling — Solar Heat Worldwide"
    url: "https://www.iea-shc.org/publications-category?CategoryID=101"
  - title: "DOE Building Science Education — Thermosiphon Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
---

<aside class="article-warning" role="note">
**Avertissements critiques sur les surpressions de vapeur et la chimie des fluides :**
1. **Risque de surpression explosive et brûlures par vapeur en stagnation :** En cas d'arrêt du circulateur ou de panne de secteur lors d'une chaude après-midi d'été, le capteur solaire à liquide entre en stagnation. La température d'un panneau plan monte alors entre 160 °C et 200 °C, et dépasse 250 °C dans des tubes sous vide. En circuit fermé, le fluide caloporteur se vaporise instantanément, générant des pressions de vapeur supérieures à 10–16 bar. Sans un vase d'expansion solaire dimensionné pour absorber 100 % du volume liquide du capteur et une soupape de sécurité solaire tarée à 6 bar, les tuyauteries éclatent sous la pression. L'échappement de la soupape doit être raccordé en tube rigide métallique vers un bidon de récupération étanche.
2. **Dégradation thermique du glycol et acidité :** L'antigel automobile ordinaire est hautement toxique et instable à haute température ; son usage est rigoureusement proscrit. Utilisez exclusivement du propylène glycol solaire non toxique pourvu d'inhibiteurs de corrosion et d'un tampon alcalin. Au-delà de 170 °C, le glycol se dégrade en acides glycolique et formique corrosifs pour le cuivre et l'acier. Contrôlez le pH du liquide annuellement ($\text{pH} \ge 7{,}5$).
3. **Corrosion galvanique lors du recyclage de radiateurs :** Raccorder directement des tubes en cuivre sur un vieux radiateur en acier doux crée un couple galvanique destructeur. Le cuivre provoque une corrosion caverneuse fulgurante de la tôle de 1,2 mm, perçant le radiateur en 12 à 24 mois. L'insertion de raccords diélectriques en laiton ou polymère est obligatoire.
</aside>

La fonction fondamentale d'un capteur solaire thermique est d'intercepter le rayonnement solaire incident pour en transférer la plus grande fraction possible sous forme de chaleur utile à un fluide caloporteur (eau ou mélange de propylène glycol). La véritable qualité d'un capteur ne se jauge pas à la chaleur de son vitrage à l'arrêt, mais **au niveau de température et avec quelles pertes thermiques il délivre ses kilowattheures d'énergie utile**.

Le capteur est l'élément récepteur d'une installation plus large : le ballon de stockage, le vase d'expansion, le groupe hydraulique et les mitigeurs thermostatiques de sécurité se chargent d'accumuler et de sécuriser cette énergie.

## La courbe de rendement selon les normes ISO 9806 et SRCC OG-100

Prétendre qu'un capteur affiche « 80 % de rendement » est dénué de sens sans définir le régime de fonctionnement. Plus la température moyenne du fluide s'élève par rapport à l'air ambiant, plus les déperditions thermiques par conduction, convection et rayonnement à travers le vitrage augmentent rapidement.

Conformément aux normes internationales d'essai (ISO 9806, EN 12975 et ICC-SRCC OG-100), le rendement thermique instantané ($\eta$) est représenté par une équation polynomiale du second degré en fonction de la température réduite :

$$\eta = \eta_0 - a_1 \cdot \frac{T_m - T_a}{G} - a_2 \cdot \frac{(T_m - T_a)^2}{G}$$

Où :
- $\eta_0$ — rendement optique sans pertes (lorsque $T_m = T_a$), égal au produit du facteur d'efficacité de l'absorbeur par le facteur transmission-absorption ($\eta_0 = F' \cdot (\tau \alpha)$),
- $a_1$ — coefficient de déperdition thermique linéaire ($\text{W/(m}^2\cdot\text{K)}$), intégrant les pertes par conduction et convection,
- $a_2$ — coefficient de déperdition quadratique ($\text{W/(m}^2\cdot\text{K}^2)$), caractérisant les pertes par rayonnement infrarouge,
- $T_m = \frac{T_{\text{entrée}} + T_{\text{sortie}}}{2}$ — température moyenne du fluide au sein du capteur ($^\circ\text{C}$),
- $T_a$ — température de l'air ambiant extérieur ($^\circ\text{C}$),
- $G$ — éclairement solaire global sur le plan du capteur ($\text{W/m}^2$).

### Comparatif des quatre grandes familles de capteurs solaires

| Type de capteur | Rendement optique ($\eta_0$) | Perte linéaire ($a_1$) | Perte quadratique ($a_2$) | Écart thermique optimal ($T_m - T_a$) | Application type |
| --- | --- | --- | --- | --- | --- |
| **Moquette polymère non vitrée** | $0{,}85\text{--}0{,}90$ | $12{,}0\text{--}18{,}0$ | $0{,}050$ | $0\text{ à }15\,^\circ\text{C}$ | Piscines en plein air en été, préchauffage d'eau brute |
| **Capteur plan standard (peinture noire)** | $0{,}75\text{--}0{,}78$ | $4{,}5\text{--}6{,}0$ | $0{,}020$ | $20\text{ à }45\,^\circ\text{C}$ | Eau chaude sanitaire en climat doux |
| **Capteur plan sélectif (couche TiNOX)** | $0{,}78\text{--}0{,}83$ | $3{,}2\text{--}4{,}0$ | $0{,}012$ | $30\text{ à }65\,^\circ\text{C}$ | Eau chaude sanitaire toute l'année et appoint chauffage |
| **Tubes sous vide (Heat Pipe)** | $0{,}68\text{--}0{,}74$ | $1{,}2\text{--}1{,}8$ | $0{,}006$ | $50\text{ à }110\,^\circ\text{C}$ | Climats froids hivernaux, appoint chauffage, chaleur industrielle |

Ce tableau démontre que les absorbeurs de piscine non vitrés possèdent l'efficacité optique initiale la plus élevée ($\eta_0 \approx 88\%$) en l'absence de vitrage réfléchissant. En revanche, sans isolation, leur rendement s'effondre dès que l'eau dépasse la température ambiante. À l'opposé, les capteurs à tubes sous vide possèdent une courbe de perte particulièrement plate ($a_1 \le 1{,}8$), conservant d'excellentes performances sous les températures négatives.

## Physique de l'absorbeur : revêtements sélectifs contre peinture noire mate

L'efficacité énergétique de la plaque absorbante repose sur deux propriétés radiatives :
1. **Facteur d'absorption solaire ($\alpha$) :** Capacité à piéger le spectre solaire de courtes longueurs d'onde (0,3 à 2,5 µm).
2. **Facteur d'émission thermique ($\epsilon$) :** Tendance de la plaque chaude à réémettre un rayonnement infrarouge lointain (2,5 à 25 µm) vers le vitrage.

- **Peinture noire mate classique :** Offre une bonne absortance ($\alpha \approx 0{,}90\text{--}0{,}93$), mais son émissivité thermique est tout aussi forte ($\epsilon \approx 0{,}85\text{--}0{,}90$). Dès que la plaque monte en température, elle rayonne massivement sa chaleur vers le vitrage, qui la dissipe vers l'extérieur.
- **Revêtements spectralement sélectifs (ex. TiNOX ou Chrome noir) :** Appliqués sous vide (dépôt PVD), ils absorbent $\alpha \ge 0{,}95$ tout en limitant l'émissivité à $\epsilon \le 0{,}05$. Ils se comportent comme un piège à photons unidirectionnel : ils captent le rayonnement visible sans pouvoir réémettre de chaleur infrarouge vers l'extérieur.

## Analyse technique du recyclage d'anciens radiateurs en acier

Une idée répandue en auto-construction consiste à loger un radiateur de chauffage central en tôle d'acier dans un caisson vitré :

### Points forts mécaniques
- **Surface de contact fluide maximale :** Le fluide circule à travers les canaux estampés sur toute la surface de la tôle, assurant un excellent échange convectif.
- **Tenue à la pression :** Les radiateurs sont éprouvés en usine à des pressions de 6 à 10 bar.

### Limites rédhibitoires et contraintes d'ingénierie
- **Contenance en eau excessive (forte inertie thermique) :** Un radiateur à panneaux standard ($1000 \times 600\text{ mm}$, Type 11) contient de 4 à 7 litres d'eau. Un capteur solaire professionnel à harpe de cuivre n'en contient que 1,2 litre. Cette masse d'eau importante ralentit considérablement la montée en température lors des journées à ensoleillement variable et consomme une grande part de l'énergie captée pour sa propre chauffe.
- **Corrosion fulgurante par l'oxygène dissous :** Les radiateurs en acier doux sont destinés aux circuits fermés d'eau morte désoxygénée. Si de l'eau potable renouvelée chargée d'oxygène y circule, la tôle de 1,2 mm sera perforée par la rouille en quelques mois. **Un radiateur ne doit fonctionner que dans un circuit primaire fermé traité avec du glycol solaire et un échangeur.**
- **Poids structurel :** Rempli d'eau, le radiateur pèse entre 30 et 45 kg par mètre carré (hors caisson et verre), ce qui sollicite lourdement la charpente de toiture.

## Hydraulique : raccordement selon la boucle de Tichelmann

Lorsqu'on assemble plusieurs capteurs plans en parallèle, le fluide emprunte naturellement le chemin le plus court. Le premier capteur est suralimenté tandis que le dernier manque de débit et monte en ébullition.

Le raccordement en champ de capteurs doit impérativement respecter le **principe de Tichelmann (boucle à retour inversé)** :
- La somme des longueurs des canalisations d'aller et de retour est strictement équivalente pour chaque capteur de la ligne.
- Les pertes de charge hydrauliques s'équilibrent d'elles-mêmes, garantissant une irrigation thermique parfaitement homogène sans vannes d'équilibrage manuelles.

Le débit nominal de référence pour des capteurs plans à liquide est de **$30\text{ à }50\text{ L/(h}\cdot\text{m}^2)$** en régime classique (*High-Flow*), ou de **$12\text{ à }20\text{ L/(h}\cdot\text{m}^2)$** pour un chargement lent à stratification (*Low-Flow*).

## Protocole de mise en œuvre : calcul, réalisation et mise en service

1. **Calculer la surface requise :** Compter $1{,}0\text{ à }1{,}5\text{ m}^2$ de capteur par occupant pour la production d'eau chaude sanitaire (ECS).
2. **Fabrication du châssis étanche :** Utiliser des profilés en aluminium ou en acier galvanisé de 80 à 100 mm de hauteur avec un fond en tôle d'aluminium.
3. **Mise en place de l'isolation haute température :** Tapisser le fond de 40 à 50 mm de laine de roche haute densité ($\ge 60\text{ kg/m}^3$) avec feuille d'aluminium et les côtés de 20 mm, certifiée pour résister à 200 °C de stagnation sans émission de gaz.
4. **Assemblage de l'absorbeur :** Réaliser une harpe en tubes de cuivre (tubes montants de 8–10 mm espacés de 100 mm brasés sur des collecteurs de 22 mm). Si vous réutilisez un radiateur, lessivez-le soigneusement pour éliminer toute trace d'huile et de boue.
5. **Peinture de l'absorbeur :** Appliquer une fine couche de peinture noire mate haute température spéciale poêle. Laisser étuver et sécher au soleil au moins 48 heures avant de vitrer.
6. **Pose du vitrage solaire :** Installer un verre trempé sécurit extra-clair à faible teneur en fer de 3,2 ou 4 mm (transmission solaire $\ge 91\%$). Poser sur des garnitures périphériques en caoutchouc EPDM en réservant 4 mm de jeu de dilatation.
7. **Essai de pression hydrostatique à froid :** Avant la pose du verre, mettre le registre de tuyauteries sous pression d'eau à 1,5 fois la pression de service (au moins 6 bar pendant 60 minutes) et vérifier toutes les soudures.
8. **Évacuation des condensats :** Percer au moins deux trous de 5 mm au bas du cadre, munis d'un grillage inox fin pour évacuer l'humidité sans intrusion d'insectes.
9. **Raccordement des organes de sécurité :** Installer un vase d'expansion solaire gonflé à $P_0 = P_{\text{statique}} + 0{,}3\text{ bar}$, une soupape de sécurité 6 bar et un purgeur d'air automatique doté d'une vanne d'isolement (à fermer après dégazage complet).
10. **Test d'échauffement au sol :** Raccorder le capteur à un circuit provisoire au sol avec circulateur 12V avant installation en toiture pour mesurer le débit et l'élévation thermique sous ensoleillement direct.

## Matrice de dépannage et diagnostic des anomalies

| Symptôme constaté | Cause technique | Mesure corrective |
| --- | --- | --- |
| **La soupape de sécurité crache du glycol à midi** | Vase d'expansion sous-dimensionné, membrane percée ou pression de gonflage perdue. | Vérifier et regonfler la vessie ($P_0 = P_{\text{statique}} + 0{,}3\text{ bar}$) ou remplacer par un vase couvrant 100 % du volume du capteur. |
| **Le capteur est brûlant mais l'eau du ballon ne monte pas** | Poche d'air bloquant le circuit ou circulateur en cavitation dans une bulle de vapeur. | Rincer et purger sous pression avec une station de remplissage solaire ; caler la pression à 2,0–2,5 bar. |
| **Le fluide solaire noircit et dégage une odeur acide (pH < 7)** | Craquage thermique du propylène glycol à la suite de stagnations répétées sans dissipation. | Rincer l'installation à l'eau claire et recharger avec du propylène glycol solaire neuf avec inhibiteurs. |
| **Fuite par perforation sur le radiateur acier recyclé** | Corrosion par oxygène dissous en circuit d'eau sanitaire ou couple galvanique avec le cuivre. | Remplacer le radiateur ; monter des manchons diélectriques en laiton et basculer en circuit fermé étanche. |
| **Gouttelettes de condensation continues sur la face interne du verre** | Trous de drainage du cadre obstrués ou garnitures EPDM extérieures défectueuses. | Déboucher les fentes de drainage inférieures et refaire l'étanchéité périphérique des profilés EPDM. |

## Contexte historique : le capteur de William J. Bailey (1908)

La captation de l'énergie solaire s'enracine dans la boîte chaude (*hot box*) d'Horace-Bénédict de Saussure (**1767**) et dans le premier chauffe-eau solaire commercialisé par Clarence Kemp (*Climax*, **1891**). Toutefois, le chauffe-eau de Kemp plaçait de lourdes cuves métalliques noires directement dans un caisson vitré sur le toit : pendant la nuit, l'eau chaude accumulée se refroidissait rapidement à travers la vitre.

La rupture technologique fondamentale intervient en **1908 à Monrovia, en Californie**, sous l'impulsion de l'ingénieur **William J. Bailey** :
1. **Un capteur plan léger à faible contenance d'eau :** Bailey sépare la collecte thermique du stockage. Il conçoit une boîte de bois isolée vitrée renfermant un serpentin de tubes en cuivre brasés sur une feuille de cuivre. Ce capteur très léger contenait peu d'eau, montant en température dès l'apparition du soleil.
2. **Un réservoir de stockage isolé et surélevé :** Bailey installe le ballon d'eau chaude dans les combles au-dessus du capteur, isolé de sciure et raccordé par des tuyauteries en thermosiphon. L'eau chaude s'élevait par gravité dans le ballon, où elle demeurait chaude toute la nuit.

Commercialisé sous la marque *Day and Night Solar Water Heater*, le système de Bailey de 1908 a fondé l'architecture moderne du capteur plan à registre de cuivre qui demeure, plus d'un siècle plus tard, la norme universelle de l'industrie solaire thermique.

## Sources

- [U.S. Department of Energy — The History of Solar](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [ICC-SRCC — Solar Thermal Standards (ICC 901/SRCC 100)](https://solar-rating.org/standards-specs/standards/)
- [ICC-SRCC — Understanding OG-100 Collector Ratings](https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/)
- [ICC-SRCC — Solar Thermal Product and Collector Types](https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/)
- [FSEC/UCF — Solar Certification](https://energyresearch.ucf.edu/solar-certification/)
- [IEA Solar Heating & Cooling — Solar Heat Worldwide](https://www.iea-shc.org/publications-category?CategoryID=101)
- [DOE Building Science Education — Thermosiphon Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
