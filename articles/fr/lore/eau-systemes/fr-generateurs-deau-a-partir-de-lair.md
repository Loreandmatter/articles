---
title: "Générateurs d'eau à partir de l'air"
slug: "fr-generateurs-deau-a-partir-de-lair"
conceptId: "generatori-vode-iz-vazduha"
description: "Les générateurs d'eau atmosphérique récupèrent la vapeur par condensation ou sorption. Climat, énergie, air d'admission, traitement, stockage et entretien déterminent le débit utile et la qualité de l'eau."
excerpt: "Un générateur d'eau à partir de l'air n'est pas une boîte magique mais une chaîne : l'air entre, l'humidité est captée puis libérée, l'eau est recueillie et tout le parcours humide doit rester adapté à l'usage."
legacyCategory: "voda"
era: "lore"
topic: "voda-sistemi"
subcategory: "water-systems"
year: 1926
yearDisplay: "1926 — la demande de priorité belge d’Achille Knapen documente un condenseur atmosphérique qui fait circuler l’air ambiant dans une structure, condense son humidité sur des surfaces intérieures plus froides et recueille l’eau dans un réservoir ; un appareil ancien et direct d’eau à partir de l’air, et non une date d’invention de la rosée, du brouillard, de la sorption ou de toute la récupération atmosphérique"
region: "Europe"
country: "Belgium"
originDisplay: "Belgique — le condenseur atmosphérique de Knapen de 1926 documente directement la collecte d’eau à partir de l’air ambiant ; l’appareil frigorifique motorisé de Granville de 1943 est un jalon ultérieur de la condensation active"
originBasis: "documented-context"
originCountries: ["Belgium"]
originCanonical: true
tags: ["eau", "systèmes d’eau", "méthodes modernes", "récupération d’eau", "énergie", "sécurité", "durabilité"]
coverImage: "/images/fr/lore/voda-sistemi/fr-generateurs-deau-a-partir-de-lair/cover.webp"
language: "fr"
coverImageAlt: "Générateur d'eau à partir de l'air"
dateCreated: "2026-06-23T23:01:10.684Z"
dateUpdated: "2026-10-05T00:00:00.000Z"
featured: false
video:
  youtubeId: "-6T3ICXWqjc"
  title: "This Water Harvester Can Turn Desert Air into Drinkable Water"
  description: "Référence à une vidéo YouTube sur l'extraction d'eau de l'humidité atmosphérique ; images, auteur, affiliation scientifique et rendement non vérifiés indépendamment. L'eau obtenue de l'air n'est pas automatiquement potable : air ambiant, matériaux et stockage influencent sa qualité. Sa consommation exige traitement et analyses adaptés ; électricité et réfrigération relèvent de professionnels."
  url: "https://www.youtube.com/watch?v=-6T3ICXWqjc"
related: ["diy-generator-vode-iz-vazduha"]
gallery: []
sources:
  - title: "Google Patents — US1816592A Means to Recuperate the Atmospheric Moisture"
    url: "https://patents.google.com/patent/US1816592A/en"
  - title: "Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air"
    url: "https://patents.google.com/patent/US2409624A/en"
  - title: "U.S. EPA — Atmospheric Water Generation Technology: Technical Brief"
    url: "https://www.epa.gov/sites/default/files/2019-11/documents/awg_technical_brief_final_05nov19.pdf"
  - title: "U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality"
    url: "https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997"
  - title: "WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda"
    url: "https://www.who.int/publications/i/item/9789240121225"
  - title: "WHO — Guidelines for Drinking-water Quality: Small Water Supplies"
    url: "https://www.who.int/publications/i/item/9789240088740"
  - title: "MIT News — Solar-powered system extracts drinkable water from dry air"
    url: "https://news.mit.edu/2020/solar-extracts-drinkable-water-1014"
  - title: "Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems"
    url: "https://doi.org/10.1016/j.rineng.2026.110278"
  - title: "U.S. EPA — Section 608 Technician Certification"
    url: "https://www.epa.gov/section608/section-608-technician-certification"
readTime: 10
---


<aside class="article-warning" role="note">

**Limite de qualité de l'eau :** L'eau condensée ou libérée de l'humidité atmosphérique n'est pas automatiquement potable. L'air aspiré, les matériaux mouillés, les conduites, le stockage et l'entretien peuvent modifier sa qualité. Pour un usage potable, il faut un plan de traitement et de vérification adapté au système réel et aux exigences locales ; cet article ne fournit pas de recette universelle de désinfection. Les circuits frigorifiques et les travaux sur le secteur électrique doivent être confiés à des personnes qualifiées selon les règles applicables.

</aside>

« De l'eau à partir de l'air » semble presque se suffire comme explication : l'air contient de la vapeur d'eau, donc une machine la récupère. La difficulté commence juste après cette phrase.

Un générateur d'eau atmosphérique réellement utile doit déplacer assez d'air, séparer l'humidité dans les conditions du site, fournir ou rejeter de la chaleur, évacuer le liquide sans stagnation, le protéger contre la contamination, le stocker et le livrer pour un usage défini. Une machine qui produit beaucoup de litres dans une chambre d'essai chaude et humide peut se comporter très différemment par temps frais et sec. Et un condensat parfaitement clair ne dit pas si tout le parcours humide est propre.

Le moyen le plus utile de comprendre un AWG consiste donc à suivre **l'eau et l'énergie** dans tout le système :

**air ambiant → capture de l'humidité → libération de vapeur ou condensation → collecte → traitement/stockage → point d'usage → drainage et entretien**

<span id="deux-voies-principales-vers-leau-liquide"></span>

Un essai avec un appareil intact et des mesures de litres et de kWh est détaillé dans [Générateur d'eau DIY à partir de l'air — essai sûr de condensation](/fr/lore/eau-systemes/fr-generateur-deau-diy-a-partir-de-lair/) ; il évalue les performances sans présenter le condensat comme eau potable.

## Condensation et sorption

La récupération atmosphérique moderne couvre plusieurs approches, mais deux familles dominent les systèmes actifs : **la condensation** et **la sorption**.

Un AWG à condensation fonctionne comme un déshumidificateur conçu pour produire de l'eau. Un ventilateur fait passer l'air ambiant sur une surface froide. Lorsque cette surface est sous le point de rosée, une partie de la vapeur devient liquide. Les gouttes rejoignent un bac ou un collecteur, puis un drain et le reste du parcours d'eau. En parallèle, la machine doit rejeter la chaleur retirée de l'air ainsi que l'énergie consommée pour le refroidissement.

Un système à sorption capture d'abord la vapeur dans un matériau, par exemple un sorbant poreux ou un milieu hygroscopique. De la chaleur libère ensuite l'humidité captée sous forme de vapeur plus concentrée, qui est condensée puis recueillie. Séparer la capture de la condensation peut étendre le fonctionnement à des conditions plus sèches, mais ajoute d'autres limites : chaleur de régénération, durée des cycles, durabilité du sorbant et pertes thermiques.

Les deux familles répondent au même problème général, mais leurs goulets d'étranglement diffèrent. Les revues récentes sur la récupération atmosphérique considèrent le climat, le rejet thermique, le givrage, le drainage, la stratégie de commande, le cyclage des sorbants et une comptabilité énergétique cohérente comme des facteurs centraux de la performance réelle.

| Voie du système | Étape d'humidité | Tâche énergétique principale | Limite à examiner en priorité |
|---|---|---|---|
| Condensation sur surface refroidie | Refroidir l'air/la surface sous le point de rosée | Réfrigération ou refroidissement thermoélectrique et ventilateurs | Air sec/froid, rejet thermique, givre, fonctionnement du compresseur et régulation |
| Sorption + régénération | Fixer la vapeur puis la libérer avec de la chaleur | Chaleur de régénération puis condensation | Capacité/cycles du sorbant, transfert thermique, pertes de régénération, condenseur |
| Rosée ou brouillard passifs | Condensation liée à la météo ou interception de gouttes déjà présentes | Peu ou pas de refroidissement actif | Météo, refroidissement radiatif ou présence de brouillard, surface collectrice |

La collecte passive de rosée et de brouillard appartient au champ plus large de l'eau atmosphérique, mais ce n'est pas simplement un AWG à compresseur moins énergivore. Le parcours de l'eau et les contraintes de site sont différents.

<span id="commencer-par-le-climat-pas-par-la-valeur-du-catalogue"></span>

## Climat et production utile

La première question ne devrait pas être « Combien de litres par jour annonce cet appareil ? », mais « À quelle température et à quelle humidité ce chiffre a-t-il été mesuré ? »

L'humidité relative seule ne suffit pas. L'air chaud peut contenir beaucoup plus de vapeur d'eau que l'air froid ; un même pourcentage peut donc correspondre à des quantités d'eau disponible très différentes. En condensation, le point de rosée détermine aussi à quel point la surface doit refroidir avant que l'eau apparaisse.

Les mauvaises conditions imposent ainsi une double pénalité : moins d'eau est disponible et la machine doit refroidir davantage. Si la surface devient assez froide, le givre et les cycles de dégivrage peuvent limiter l'écoulement. Dans un système à sorption, une faible humidité peut rester exploitable, mais la vitesse de capture, la chaleur de régénération, la température du condenseur et la durée du cycle continuent de déterminer la production utile.

Une évaluation sérieuse du site enregistre donc **les conditions avec le résultat**. Des litres sans température, humidité, durée de fonctionnement et consommation d'énergie ne racontent qu'une partie de l'histoire.

Les données constructeur restent utiles lorsque leurs conditions d'essai sont connues et suffisamment proches du site et du mode de fonctionnement envisagés.

<span id="suivre-leau-après-sa-sortie-de-lair"></span>

## Suivre l'eau recueillie

L'atmosphère n'est que le point de départ. Dès que la vapeur devient liquide, chaque composant mouillé entre dans le système d'eau.

Pour une machine à condensation, le chemin peut être :

**air d'admission → filtre/surfaces d'entrée → échangeur froid → bac à condensats → drain → réservoir → traitement → sortie**

Dans un système à sorption, le sorbant, la chambre de régénération et le condenseur s'ajoutent avant la collecte.

Chaque étape peut modifier la qualité. Poussières et composés volatils peuvent entrer avec l'air. Des dépôts peuvent s'accumuler sur les surfaces mouillées. L'eau stagnante dans des bacs, conduites ou réservoirs peut favoriser la croissance microbienne. La corrosion ou des matériaux inadaptés peuvent apporter des contaminants après même que l'eau a été extraite de l'air.

Les travaux de l'EPA sur les générateurs atmosphériques sont précisément utiles parce qu'ils cassent l'équation « condensation = stérilisation ». Le condensat atmosphérique n'est pas stérile ; traiter de grands volumes d'air peut également concentrer certains contaminants, et une croissance microbienne peut apparaître dans les conduites et l'eau stockée. Les résultats d'une machine évaluée ne doivent pas être extrapolés automatiquement à tous les AWG.

Pour l'eau potable, l'OMS adopte la même vision de chaîne : identifier les dangers, les maîtriser tout au long de l'approvisionnement, surveiller l'efficacité des mesures de contrôle et vérifier l'eau réellement fournie par rapport aux exigences sanitaires applicables. Un filtre à charbon, une lampe UV ou une étape de minéralisation peuvent être utiles dans une conception validée, mais aucune de ces étapes, seule, ne constitue une preuve universelle de sécurité pour une source et un parcours humide inconnus.

<span id="choisir-le-système-en-fonction-de-lusage-prévu"></span>

## Choisir selon l'usage prévu

Avant de comparer les machines, il faut définir à quoi servira l'eau.

Un système destiné à l'eau de procédé, à l'irrigation ou à un autre usage non potable autorisé n'a pas les mêmes exigences qu'une alimentation domestique en eau de boisson. Une source de secours pour des coupures occasionnelles n'a pas le même cycle de service qu'un système censé couvrir une demande quotidienne pendant la saison sèche. Un appareil de recherche à régénération solaire du sorbant n'est pas interchangeable avec un AWG frigorifique commercial simplement parce que les deux publient une production en litres.

Une sélection pratique pose donc les questions suivantes :

- **Usage :** potable, non potable, secours, recherche, agriculture ou procédé ?
- **Besoin :** quelle quantité d'eau est réellement nécessaire et quels jours ?
- **Climat :** quelles température et humidité règnent pendant les heures où l'appareil fonctionnera ?
- **Qualité de l'air :** l'admission est-elle exposée à la fumée, aux solvants, aux gaz de combustion, à beaucoup de poussière ou à d'autres contaminants ?
- **Énergie :** électricité, chaleur solaire, chaleur fatale ou autre source ; avec quelle fiabilité ?
- **Rejet thermique :** où va la chaleur et le flux d'air peut-il rester dégagé ?
- **Parcours d'eau :** bacs, drains, réservoirs et traitement peuvent-ils être inspectés et entretenus ?
- **Service :** pièces, analyses d'eau et maintenance frigorifique/électrique qualifiée sont-elles réellement accessibles ?

C'est également là que les affirmations « hors réseau » doivent être lues avec soin. Un appareil à sorption solaire peut éviter l'électricité du réseau à une étape tout en restant dépendant de la surface de capteurs, de la météo, de la gestion thermique, des cycles et du condenseur. Un système à condensation électrique peut être plus simple à maintenir tout en devenant peu intéressant énergétiquement dans un air très sec. Le choix dépend du site et de la mission, pas d'un classement universel.

<span id="mettre-en-service-toute-la-chaîne-pas-seulement-la-machine"></span>

## Mettre tout le système en service

Pour un AWG commercial ou de recherche, la mise en service doit montrer que l'installation réelle fonctionne dans des conditions connues et pour l'usage prévu. Ce n'est pas un tutoriel de fabrication d'un circuit frigorifique.

1. **Définir l'usage et le critère d'acceptation.** Décider si la sortie restera non potable ou fera partie d'une alimentation en eau potable avant de choisir traitement, analyses et stockage.
2. **Caractériser le vrai point d'admission.** Relever des températures et humidités relatives représentatives et identifier les risques évidents pour l'air exactement là où la machine aspire.
3. **Vérifier la performance dans des conditions comparables.** Lire la documentation et la base d'essai du modèle. Considérer la capacité annoncée comme conditionnelle, puis mesurer sur site la production avec température, humidité, temps de marche et énergie.
4. **Tracer le parcours de l'eau liquide.** Vérifier que le condensat ou la vapeur régénérée condensée s'écoule comme prévu, qu'aucun point bas inaccessible ne retient de l'eau et que le stockage est fermé, nettoyable et adapté au service.
5. **Planifier la maîtrise de la qualité avant l'usage.** Pour l'eau potable, employer lorsque cela s'applique la configuration validée du fabricant, une évaluation compétente de la sécurité de l'eau et les analyses exigées par l'autorité ou la norme locale. Ne pas inventer une recette générique filtre/UV.
6. **Vérifier au point d'usage.** Un réservoir propre ne prouve pas que la sortie l'est, et un bon résultat de laboratoire sur un prototype ne certifie pas une autre installation. Échantillonner et inspecter le parcours réellement livré selon l'usage.
7. **Tenir un registre d'entretien.** Noter filtres, nettoyage, problèmes de drainage, alarmes, pièces, analyses d'eau et variations saisonnières de performance afin de détecter une dégradation au lieu de la deviner.

Un petit essai de condensation suit la même physique, mais poursuit un objectif plus limité : mesurer la production non potable d'un déshumidificateur intact. Un système d'approvisionnement doit aussi être évalué selon la demande, les conditions saisonnières, les contrôles de qualité de l'eau et l'entretien à long terme. Le guide DIY distinct explique ce petit essai.

<span id="là-où-production-et-qualité-se-dégradent-le-plus-souvent"></span>

## Pannes et entretien

Les pannes deviennent plus simples à diagnostiquer quand on les rattache à l'endroit où passent l'eau ou l'énergie.

| Symptôme | Première question sur le système |
|---|---|
| La production chute par temps plus frais ou plus sec | Température, humidité ou point de rosée se sont-ils éloignés des conditions derrière la capacité attendue ? |
| La machine fonctionne mais produit peu d'eau | La surface froide est-elle réellement sous le point de rosée, le givre/dégivrage limite-t-il l'écoulement ou le débit d'air est-il réduit ? |
| La consommation augmente plus vite que la production | Les conditions sont-elles défavorables, le rejet thermique insuffisant, les filtres colmatés ou la régulation impose-t-elle des cycles inefficaces ? |
| De l'eau reste dans le bac ou la conduite | Le drain a-t-il une pente et un passage libres, ou existe-t-il des poches, bouchons ou zones stagnantes ? |
| Odeur, biofilm ou résultat microbiologique récurrent | Quelle surface humide, quel réservoir, drain ou élément aval permet à la croissance de revenir ? |
| Odeur/goût chimique ou composés inattendus | L'admission reçoit-elle des polluants aériens, ou les matériaux/produits de nettoyage contribuent-ils ? |
| La production par sorption baisse au fil des cycles | Le sorbant a-t-il vieilli, été encrassé, mal régénéré ou perdu en efficacité de transfert thermique et massique ? |

La bonne question de maintenance est rarement « Quel filtre final ajouter ? ». Si contamination ou stagnation commencent en amont, ne traiter que la sortie laisse la cause en place.

<span id="lentretien-fait-partie-de-la-production-deau"></span>

### Entretenir le parcours de l'eau

Un AWG impossible à inspecter ou à nettoyer reste un mauvais système d'eau, même si sa production du premier jour impressionne.

Les filtres à air influencent le débit et la propreté de l'échangeur. Les bacs et drains doivent continuer à s'évacuer correctement. Les réservoirs doivent rester accessibles pour l'entretien prévu. Les consommables de traitement ont de vraies conditions de remplacement. Capteurs, pompes, ventilateurs et composants frigorifiques peuvent dégrader les performances bien avant une alarme évidente.

Un calendrier universel du type « remplacer tous les X mois » serait donc une fausse précision. Il vaut mieux suivre le programme validé du fabricant ou du service et utiliser l'encrassement observé, les alarmes, les contrôles de qualité de l'eau et les données de performance pour repérer le besoin d'intervention.

Si le circuit frigorifique doit être ouvert, rechargé ou réparé, on sort de l'entretien normal du parcours d'eau. La manipulation des fluides frigorigènes et le travail sur le secteur sont réglementés ou liés à une qualification dans de nombreux pays ; le circuit scellé doit être confié à un service approprié.

<span id="un-condenseur-atmosphérique-de-1926--puis-des-voies-actives-et-de-sorption"></span>

## Du condenseur de Knapen aux systèmes actuels

L’humidité atmosphérique était récoltée bien avant les machines modernes ; aucun brevet ne peut donc raisonnablement être appelé l’invention de « l’eau à partir de l’air ».

Pour la lignée large de l’eau à partir de l’air, la demande de priorité belge d’Achille Knapen du **24 novembre 1926** fournit un repère documentaire direct et antérieur. Son condenseur atmosphérique faisait circuler l’air ambiant dans une structure, favorisait la condensation de la vapeur d’eau sur les surfaces intérieures et recueillait le liquide dans un réservoir inférieur. Il s’agit bien d’une chaîne directe air ambiant → eau recueillie, même si son architecture diffère d’un AWG frigorifique moderne.

La demande américaine de Bernard Granville du **20 juillet 1943** reste un jalon ultérieur de la condensation activement motorisée : l’air passe sur des surfaces conductrices refroidies sous le point de rosée et le condensat est évacué. La récupération par sorption suit une autre trajectoire ; le prototype solaire du MIT de 2020 constitue un jalon moderne de recherche, et non l’origine de la récupération atmosphérique de l’eau.
<span id="la-bonne-question-nest-pas--peut-il-produire-de-leau--"></span>

## Peut-il couvrir les besoins ?

La plupart des technologies AWG peuvent produire une certaine quantité d'eau dans certaines conditions. La question d'ingénierie est de savoir si un système donné peut fournir **assez** d'eau avec une **énergie et un entretien acceptables**, tout en maintenant l'ensemble du parcours humide adapté à l'usage prévu.

Suivre la chaîne rend cette décision beaucoup plus claire :

**mesurer l'air → choisir la voie de capture → comptabiliser chaleur et énergie → collecter et drainer correctement → protéger/traiter/stocker pour l'usage → vérifier à la sortie → entretenir tout le parcours humide**

C'est la différence entre une machine qui se contente de condenser de l'eau et un système d'approvisionnement capable de remplir de manière fiable une fonction définie.

## Sources

- [Google Patents — US1816592A Means to Recuperate the Atmospheric Moisture](https://patents.google.com/patent/US1816592A/en)
- [Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air](https://patents.google.com/patent/US2409624A/en)
- [U.S. EPA — Atmospheric Water Generation Technology: Technical Brief](https://www.epa.gov/sites/default/files/2019-11/documents/awg_technical_brief_final_05nov19.pdf)
- [U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality](https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997)
- [WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda](https://www.who.int/publications/i/item/9789240121225)
- [WHO — Guidelines for Drinking-water Quality: Small Water Supplies](https://www.who.int/publications/i/item/9789240088740)
- [MIT News — Solar-powered system extracts drinkable water from dry air](https://news.mit.edu/2020/solar-extracts-drinkable-water-1014)
- [Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems](https://doi.org/10.1016/j.rineng.2026.110278)
- [U.S. EPA — Section 608 Technician Certification](https://www.epa.gov/section608/section-608-technician-certification)
