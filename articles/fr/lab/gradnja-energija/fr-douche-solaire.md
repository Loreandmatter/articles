---
slug: "fr-douche-solaire"
conceptId: "solarni-tus"
title: "Douche solaire : physique, thermique, légionelle et pression hydrostatique"
description: "Fonctionnement d'une douche solaire par gravité : bilan thermique de l'absorbeur, colonne hydrostatique, dynamique des fluides, prévention des brûlures et légionelle."
excerpt: "Une douche solaire combine capteur, réservoir de stockage et charge hydrostatique. Découvrez la thermodynamique de chauffe, la cinétique des brûlures à 60 °C et les risques liés à Legionella pneumophila."
coverImage: "/images/fr/lab/gradnja-energija/fr-douche-solaire/cover.webp"
coverImageAlt: "Système de douche solaire avec tuyaux noirs installés sur un toit"
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1977
yearDisplay: "1977 — dépôt allemand d'une unité mobile de douche solaire avec tubes collecteurs, vitrage et mélange d'eau chaude/froide ; jalon historique documenté"
region: "Europe"
country: "Germany"
originDisplay: "Allemagne — dépôt de brevet de 1977 documentant une douche mobile chauffée à l'énergie solaire ; les poches souples et autres systèmes se développent plus tard"
originCountries: ["Germany"]
originBasis: "documented-context"
originCanonical: true
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "JC0oKbPmpsQ"
  title: "Building a Homemade Solar Shower"
  description: "Vidéo associée sur une douche solaire artisanale ; la séquence d'origine, le réservoir et les étapes précises n'ont pas été vérifiés de manière indépendante. L'eau stockée peut surchauffer ou stagner, créant des risques de brûlures et microbiens ; le mitigeage, l'entretien et l'hygiène sont essentiels. Cette vidéo ne constitue pas une validation de plomberie ou de potabilité."
  url: "https://www.youtube.com/watch?v=JC0oKbPmpsQ"
readTime: 11
tags: ["construction", "énergie", "solaire thermique", "douche extérieure", "camping", "sécurité de l'eau"]
gallery: []
related: ["solarni-bojler", "solarni-kolektor-rast"]
sources:
  - title: "Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating"
    url: "https://patents.google.com/patent/DE2724513A1/en"
  - title: "FSEC/UCF — Showering in the Sun"
    url: "https://stars.library.ucf.edu/fsec/517/"
  - title: "U.S. Department of Energy — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "CDC — Public Health Strategies for Legionella Control"
    url: "https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html"
  - title: "CDC — How Legionella Spreads"
    url: "https://www.cdc.gov/legionella/causes/index.html"
  - title: "U.S. National Park Service — How to Maintain Personal Hygiene While Camping"
    url: "https://www.nps.gov/articles/hygienewhilecamping.htm"
  - title: "Kendrick et al. — Preventing Childhood Scalds Within the Home"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/"
---

<aside class="article-warning" role="note">
**Avertissements critiques de sécurité : brûlures thermiques aiguës, légionellose et chute mécanique :**
1. **Brûlures:** Une poche solaire peut fournir une eau brûlante, mais **55–65 °C n'est pas une plage garantie** pour tous les modèles. Mesurer et vérifier la température avant contact avec la peau, surtout chez les enfants.
2. **Légionelles:** L'eau tiède stagnante et le biofilm peuvent favoriser les bactéries. Le CDC indique **25–45 °C** comme plage favorable, avec croissance possible vers 20 °C; la température seule ne prouve pas une contamination.
3. **Charge suspendue:** 20 L d'eau pèsent environ 20 kg, 30 L environ 30 kg, plus le matériel. Choisir un ancrage stable et adapté à la pleine charge; éviter les branches douteuses et arceaux de tente.
</aside>

La douche solaire de camping semble être l'équipement le plus anodin qui soit : une poche plastique noire, un flexible souple et une pomme avec vanne. Pourtant, du point de vue de la thermique et de la mécanique des fluides, cet ensemble réalise trois fonctions fondamentales couplées :
1. **Capteur solaire plan :** il absorbe le flux solaire incident et convertit le rayonnement électromagnétique en énergie calorifique.
2. **Réservoir de chaleur sensible :** il accumule et stocke l'énergie dans la capacité thermique massique de l'eau.
3. **Colonne hydrostatique gravitaire :** le dénivelé vertical entre la surface de l'eau et le diffuseur génère la charge de pression requise pour l'écoulement sans pompe.

L'analyse de ces lois physiques permet de comprendre pourquoi une douche solaire peut fournir un mince filet tiède un jour, et une eau brûlante dangereuse le lendemain.

## Thermodynamique de la chauffe solaire : Bilan thermique

L'échauffement de la masse d'eau ($M$) contenue dans la poche répond à l'équation de la chaleur sensible :

$$Q = M \cdot C_p \cdot \Delta T$$

où :
- $M$ est la masse d'eau ($\text{kg}$, sachant que $1\text{ L} \approx 1\text{ kg}$),
- $C_p$ est la capacité thermique massique de l'eau ($4186\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T$ est l'élévation thermique ($T_{\text{final}} - T_{\text{initial}}$, en $\text{K}$ ou $^\circ\text{C}$).

Pour porter une poche classique de 20 litres d'une température initiale de $18\,^\circ\text{C}$ à une température agréable de $42\,^\circ\text{C}$ ($\Delta T = 24\,^\circ\text{C}$) :

$$Q = 20\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 24\text{ K} \approx 2{,}01 \times 10^6\text{ J} \approx 0{,}56\text{ kWh}$$

### Bilan des flux calorifiques
La vitesse effective de montée en température dépend du flux net :

$$\dot{Q}_{\text{net}} = \dot{Q}_{\text{absorbé}} - \dot{Q}_{\text{convection}} - \dot{Q}_{\text{rayonnement}} - \dot{Q}_{\text{conduction}}$$

1. **Absorption du rayonnement solaire ($\dot{Q}_{\text{absorbé}} = I \cdot A \cdot \alpha$) :**
   La face en PVC ou TPU chargée en noir de carbone présente une absorptivité $\alpha \ge 0{,}90$. Une poche de 20 L déployée à plat expose une aire de captage d'environ $A \approx 0{,}25\text{ m}^2$. Par ciel dégagé avec une irradiation directe de $I = 800\text{ W/m}^2$, la puissance solaire nette reçue est d'environ $180\text{ W}$.
2. **Déperdition par conduction vers le sol ($\dot{Q}_{\text{conduction}} = k \cdot A \cdot \frac{\Delta T}{\Delta x}$) :**
   Un sol froid ou humide peut soutirer de la chaleur à la poche. Un tapis isolant adapté peut réduire cette perte, sans garantir une température finale ni un délai de trois heures : l'ensoleillement, le vent, la quantité d'eau et les matériaux interviennent.
3. **Vent:** La convection augmente souvent avec le vent, mais le coefficient dépend de la forme et de l'exposition; **5 m/s ne double pas toujours les pertes**.

## Hydrostatique et écoulement gravitaire

Une douche solaire portative fonctionne sans pompe électrique ; la pression motrice d'écoulement provient exclusivement de la colonne hydrostatique, selon le principe de Torricelli :

$$\Delta P = \rho \cdot g \cdot \Delta h$$

où :
- $\rho \approx 1000\text{ kg/m}^3$ est la masse volumique de l'eau,
- $g = 9{,}81\text{ m/s}^2$ est l'accélération de la pesanteur,
- $\Delta h$ est le dénivelé vertical entre le niveau d'eau dans la poche et la pomme de douche ($\text{m}$).

```
       [Point d'ancrage (Charge admissible > 50 kg)]
                            |
                      +-----------+
                      |   POCHE   |  Niveau d'eau (h1)
                      |   20 L    |
                      +-----+-----+
                            |
                            |  Δh = Dénivelé utile (h1 - h2) ≈ 1,5–2,0 m
                            |  ΔP = ρ·g·Δh ≈ 0,15–0,20 bar
                            |
                      +-----+-----+
                      | POMMEAU   |  Diffuseur de sortie (h2)
                      +-----------+
                            |
                            v  Jet d'eau (débit variable selon hauteur et pommeau)
```

Lorsque la poche est hissée à $1{,}5\text{ m}$ au-dessus du pommeau, la pression statique disponible est :

$$\Delta P = 1000\text{ kg/m}^3 \cdot 9{,}81\text{ m/s}^2 \cdot 1{,}5\text{ m} \approx 14\,715\text{ Pa} \approx 0{,}15\text{ bar}$$

À titre de comparaison, le réseau d'eau domestique délivre **2 à 4 bars** (soit 15 à 30 fois plus).

### Pertes de charge et étranglement du débit
Pour un **dénivelé indicatif de 1,5 m**, la pression hydrostatique idéale atteint environ **0,15 bar**; la valeur réelle dépend de la hauteur et des pertes dans les tuyaux.
- **Diamètre intérieur du tuyau :** Un flexible étroit de 6 mm génère une résistance par frottement prohibitive. Un tuyau de 10 à 12 mm de diamètre intérieur réduit considérablement ces pertes.
- **Pliure du tuyau :** Le vinyle ramolli par l'eau chaude plie facilement ; un coude marqué introduit une perte singulière ($K_{\text{coude}} \gg 10$) qui interrompt net l'écoulement sous faible charge gravitaire.
- **Pommeau basse pression:** Choisir un modèle pour écoulement gravitaire. Débit et durée varient avec hauteur, tuyau, vanne et volume restant; **2,5–3,5 L/min n'est pas garanti**.

## Microbiologie : Légionelle et risques de l'eau tiède stagnante

Penser que les rayons ultraviolets traversent la poche noire pour désinfecter l'eau est une illusion périlleuse.

1. **Conditions de croissance:** Les légionelles peuvent se développer en eau et dans les biofilms. Le CDC désigne **25–45 °C** comme plage favorable, avec croissance possible dès environ 20 °C. La poche n'est pas automatiquement contaminée.
2. **Exposition:** L'inhalation d'aérosols contaminés ou l'aspiration d'eau contaminée peuvent transmettre la maladie. **Tous les aérosols infectieux ne doivent pas avoir moins de 5 µm**. Éviter de pulvériser une eau longtemps stagnante.
3. **Règles d'hygiène préventive :**
   - Remplissez toujours la douche avec une eau de réseau potable ou issue d'un captage analysé.
   - Ne pas conserver d'eau tiède usagée pendant la nuit ou plusieurs jours. **L'absence d'odeur ne permet pas d'exclure les légionelles**.
   - Après usage, vider poche et tuyau, puis laisser sécher selon la notice; ne pas souffler avec la bouche dans un raccord d'eau.
   - Nettoyez ou désinfectez la poche, le tuyau et le pommeau uniquement avec les produits, concentrations et durées de contact autorisés par le fabricant pour ces matériaux. Ne suivez pas de recette universelle à l'eau de Javel et ne mélangez jamais les nettoyants ; remplacez le matériel si le biofilm ne peut pas être éliminé de manière fiable.

## Protocole pas à pas : Installation et utilisation sécurisée

1. **Contrôle visuel initial :** Vérifiez les thermosoudures, les sangles d'ancrage, les joints de bouchon et les raccords cannelés. Mettez au rebut les poches dont le plastique est devenu collant, rigide ou fendillé par le rayonnement UV.
2. **Remplissage:** Employer de l'eau propre et respecter la notice de capacité; **80–90% n'est pas une consigne universelle**.
3. **Exposition solaire:** Poser sur un support propre, stable et ensoleillé. Un tapis isolant peut aider par temps frais, **mais n'est pas indispensable pour tous les dispositifs**.
4. **Orientation:** Exposer au soleil sans risque de glissement. L'angle optimal dépend du lieu et de la saison; **20–30° et 15–20% de gain ne sont pas des constantes**.
5. **Mesure thermique avant hissage :** Malaxez doucement la poche pour homogénéiser la stratification thermique (l'eau la plus chaude montant en haut). Mesurez la température au thermomètre. Si elle dépasse 43 °C, rajoutez de l'eau froide ou laissez tiédir à l'ombre.
6. **Ancrage:** Utiliser un support dont la charge admissible est connue. **Ne pas tester une branche en s'y suspendant** et éviter toute charge lourde au-dessus de la tête.
7. **Levage sûr :** Ne pas hisser une poche lourde au-dessus de la tête sans support et matériel adaptés. Ne jamais tirer par le tuyau; réduire la capacité si nécessaire.
8. **Aménagement de la zone de douche :** Disposez un caillebotis en bois ou un lit de graviers propres pour éviter de patauger dans la boue.
9. **Eaux grises:** Respecter les règles du site. Le National Park Service recommande souvent la toilette avec savon à **200 pieds (environ 61 m)** des eaux et du camp; même le savon biodégradable ne doit pas entrer directement dans le cours d'eau.
10. **Après emploi:** Vider poche, tuyau et pommeau, nettoyer selon la notice et faire sécher ouverts. **Ne pas souffler avec la bouche dans le tuyau d'eau**. Remplacer en cas de dépôt impossible à enlever.

## Diagnostic et résolution des anomalies

| Symptôme constaté | Cause première | Mesure corrective |
| --- | --- | --- |
| **Eau tiède** | Nuages, vent, exposition ou support froid possibles | Vérifier les conditions, sans imposer une cause unique |
| **Faible débit** | Hauteur, pliure, vanne ou pommeau possibles | Inspecter les composants sans élever une charge sur un ancrage dangereux |
| **Température instable** | Stratification ou mélange possibles | Homogénéiser et mesurer avant usage; arrêter si l'eau est brûlante |
| **Odeur ou biofilm visqueux** | Contamination possible, non identifiable à l'odeur | Arrêter l'utilisation; nettoyer selon la notice ou remplacer si impossible |
| **La poignée ou l'œillet de suspension se déchire** | Vieillissement du polymère par photodégradation UV associé à des chocs dynamiques. | Ne pas tenter de réparation adhésive ; changer la poche ; stocker l'équipement à l'abri des UV. |

## Histoire et évolution : Du capteur mobile de 1977 aux poches actuelles

Le dépôt allemand **DE2724513A1 (1977)** décrit une douche mobile à chauffage solaire. Il **ne prouve pas l'invention de la toute première douche solaire**.

Ce brevet allemand décrivait une station mobile équipée de tubes collecteurs solaires vitrés, intégrant une **vanne mélangeuse thermostatique** pour mitiger l'eau chaude et l'eau froide. Les ingénieurs avaient déjà formulé le dilemme thermique fondateur : maximiser la température dans le capteur tout en distribuant une eau sans risque de brûlure pour l'épiderme.

Dans les années 1980, l'avènement des polymères souples et stabilisés aux UV a rendu possible la fabrication des poches déroulables. Un brevet de modèle d'utilité chinois de **1987** a figé la géométrie moderne de la poche solaire souple avec flexible par gravité. Les campagnes d'essais menées en 2005 par le *Florida Solar Energy Center* (FSEC) ont démontré la remarquable efficacité thermique de ces réservoirs souples, consacrant leur utilité dès lors que l'isolation au sol et l'hygiène de l'eau sont rigoureusement respectées.

## Sources

- [Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating](https://patents.google.com/patent/DE2724513A1/en)
- [FSEC/UCF — Showering in the Sun](https://stars.library.ucf.edu/fsec/517/)
- [U.S. Department of Energy — Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
- [CDC — Public Health Strategies for Legionella Control](https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html)
- [CDC — How Legionella Spreads](https://www.cdc.gov/legionella/causes/index.html)
- [U.S. National Park Service — How to Maintain Personal Hygiene While Camping](https://www.nps.gov/articles/hygienewhilecamping.htm)
- [Kendrick et al. — Preventing Childhood Scalds Within the Home](https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/)
