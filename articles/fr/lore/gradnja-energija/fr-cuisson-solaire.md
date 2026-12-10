---
slug: "fr-cuisson-solaire"
conceptId: "sunceva-pec"
title: "Four solaire à caisson : physique de l'enveloppe thermique, matériaux et fabrication"
description: "Comment concevoir, fabriquer et tester un four solaire à caisson performant (hot box) : thermodynamique du piège à chaleur, calcul de température de stagnation, isolation saine et test ASAE S580.1."
excerpt: "Un four solaire à caisson piège la chaleur par effet de serre et isolation thermique. Découvrez pourquoi le polystyrène empoisonne les repas, comment le double vitrage divise les pertes et comment mesurer sa puissance."
coverImage: "/images/fr/lore/gradnja-energija/fr-cuisson-solaire/cover.webp"
coverImageAlt: "Four solaire à caisson isolé avec vitrage et réflecteur réglable en plein soleil"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1767
yearDisplay: "1767 · contexte suisse documenté de caisson solaire thermique"
region: "Europe"
country: "Switzerland"
originDisplay: "Suisse · expériences documentées de de Saussure avec un caisson solaire thermique ; il ne s’agit pas d’une origine unique revendiquée pour tous les cuiseurs solaires"
originBasis: "documented-context"
originCountries: ["Switzerland"]
originCanonical: true
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
tags: ["construction", "énergie", "méthodes traditionnelles", "cuisson solaire", "four solaire", "histoire", "sécurité alimentaire"]
gallery: []
related: ["solarni-sporet-za-kuvanje"]
howToHeading: "Construction étape par étape, vérification des matériaux et essai indicatif avec de l'eau"
video:
  youtubeId: "hOOs0TB6F3Y"
  title: "Cuisson solaire — démonstration vidéo"
  description: "Vidéo liée à un four solaire à caisson ; équipement, cuisson, températures et résultats n'ont pas été vérifiés indépendamment. Vitrage, ustensiles et vapeur peuvent brûler ; vent et ensoleillement variable modifient la chauffe. La sécurité alimentaire exige un thermomètre et des températures à cœur validées selon l'aliment, que la vidéo ne prouve pas."
  url: "https://www.youtube.com/watch?v=hOOs0TB6F3Y"
sources:
  - title: "U.S. Department of Energy / EERE — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "Solar Cookers International — Solar Cookers: How to Make, Use and Enjoy"
    url: "https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf"
  - title: "University of Central Florida, Florida Solar Energy Center — Solar Cookers"
    url: "https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/"
  - title: "Solar Energy — Evaluation of Performance of Household Solar Cookers"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/"
  - title: "USDA FSIS — Safe Minimum Internal Temperature Chart"
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart"
  - title: "ASAE S580.1 — Testing and Reporting Solar Cooker Performance"
    url: "https://www.solarcookers.org/files/7814/2422/1265/ASAE-standard-s-5801-aug13.pdf"
  - title: "Solar Cookers International — Approved construction materials and insulation"
    url: "https://www.solarcookers.org/files/7914/5687/8521/How_to_make_use_understand_English_Update.pdf"
---

<aside class="article-warning" role="note">
**Avertissements critiques de sécurité : pyrolyse des matériaux synthétiques, brûlures et choc thermique du vitrage :**
1. **Isolants et colles sensibles à la chaleur :** Évitez PSE/XPS, mousses PU non évaluées et adhésifs de construction ordinaires sur les surfaces internes chaudes. Certains matériaux ramollissent ou dégagent des vapeurs lorsqu'ils chauffent, selon leur composition et la température. Choisissez des matériaux adaptés à la température de service et séparez l'isolant des aliments.
2. **Revêtements et sécurité alimentaire :** N'utilisez pas de peintures en bombe ordinaires ni de revêtements non homologués dans la cavité chaude. Préférez un habillage métallique adapté, non peint, et un récipient foncé résistant à la chaleur. Une peinture pour barbecue ou un chauffage à vide à 200 °C ne garantit ni l'aptitude près des aliments ni l'élimination de résidus ; respectez les instructions du fabricant.
3. **Choc thermique et éclatement du verre :** N'aspergez jamais d'eau froide un vitrage chaud et proscrivez le verre à vitre mince non trempé. Utilisez un verre trempé solaire à faible teneur en fer de 3,2 mm à 4,0 mm. Portez systématiquement des gants de cuisine ignifugés : le récipient, la grille et la face interne du verre dépassent largement 140 °C.
</aside>

Cet article porte sur le four solaire à caisson isolé. Pour comparer les cuiseurs à panneaux et paraboliques et choisir les récipients, consultez [Four solaire pour la cuisson](/fr/lore/construction-energie/fr-four-solaire-de-cuisson/).

Un four solaire à caisson (appelé historiquement *hot box*) est un modèle remarquable de piège thermique passif. Contrairement aux concentrateurs paraboliques qui exigent un pointage solaire continu et présentent des risques graves d'éblouissement rétinien, le four à caisson fonctionne à la manière d'un four domestique conventionnel. Il capte le rayonnement direct et diffus, élève progressivement la température intérieure et permet de cuire du pain, de mijoter des viandes et de cuire des légumineuses sans danger de carbonisation.

Un four solaire à caisson peut atteindre 120–160 °C lorsque les conditions le permettent, mais cette plage n'est ni garantie ni indispensable à toute cuisson sûre. La sécurité dépend des températures à cœur propres aux aliments, du temps passé en zone de risque et de la performance mesurée du four.

## Physique du piège thermique : Température de stagnation

Lorsqu'un four à caisson fermé et vide est exposé à un ensoleillement direct, il atteint un équilibre thermique stationnaire. La température dans la cavité grimpe jusqu'à ce que la puissance solaire absorbée compense exactement les déperditions thermiques globales à travers les parois.

Cette température maximale d'équilibre est nommée **température de stagnation ($T_{\text{stag}}$)** :

$$T_{\text{stag}} = T_{\text{amb}} + \frac{I \cdot C_{\text{opt}} \cdot \eta_0}{U_L}$$

où :
- $I$ est l'éclairement solaire direct sur le plan d'ouverture ($\text{W/m}^2$, généralement $750\text{--}900\text{ W/m}^2$),
- $C_{\text{opt}}$ est le facteur de concentration optique effectif ($C_{\text{opt}} = \frac{A_{\text{ouverture}} + A_{\text{refl}} \cdot \rho \cdot \cos\theta}{A_{\text{absorbeur}}} \approx 1{,}5\text{--}2{,}2$),
- $\eta_0$ est le rendement optique global ($\eta_0 = \tau_{\text{verre}} \cdot \alpha_{\text{absorbeur}} \approx 0{,}80 \cdot 0{,}92 \approx 0{,}74$),
- $U_L$ est le coefficient global de pertes thermiques de l'enveloppe ($\text{W/(m}^2\cdot\text{K)}$),
- $T_{\text{amb}}$ est la température de l'air ambiant ($^\circ\text{C}$).

L'enjeu de conception est immédiat : pour garantir des températures de cuisson élevées ($T_{\text{stag}} > 140\,^\circ\text{C}$), la priorité ne réside pas dans l'ajout de miroirs gigantesques, mais dans la **réduction drastique du coefficient de déperdition globale ($U_L$)**.

```
              FLUX THERMIQUES DANS UN FOUR SOLAIRE À CAISSON

                 Rayonnement solaire à ondes courtes (λ = 0,3–2,5 µm)
                      \                 |                 /
                       \   Réflecteur   |                /
                        \  (ρ ≈ 0,85)   |               /
                         \              |              /
      +-------------------v-------------v-------------v-------------------+
      | Double vitrage (Bloque les infrarouges lointains, λ = 8–15 µm)    |
      | [Lame d'air 12–15 mm : Freine la convection, divise les pertes]   |
      +-------------------------------------------------------------------+
      |                                                                   |
      |   Cavité du four / Air intérieur                                  |
      |   +-----------------------------------------------------------+   |
      |   | Cocotte en acier émaillé noir mat (α ≥ 0,92)              |   |
      |   | Absorption thermique des aliments : Q = M·Cp·ΔT           |   |
      |   +-----------------------------------------------------------+   |
      |   ================ FOND MÉTALLIQUE NOIR MAT ================= |
      +-------------------------------------------------------------------+
      | ISOLATION ÉPAISSE : Laine de roche / Liège naturel (50–75 mm)     |
      | Faible conductivité k ≤ 0,04 W/(m·K) -> Minimise les fuites       |
      +-------------------------------------------------------------------+
```

### Décomposition des déperditions de l'enveloppe ($U_L$)

Les fuites calorifiques s'organisent selon trois voies principales :

$$U_L = \frac{U_{\mathrm{top}}A_{\mathrm{top}} + U_{\mathrm{bottom}}A_{\mathrm{bottom}} + U_{\mathrm{edges}}A_{\mathrm{edges}}}{A_{\mathrm{ref}}}$$

Les coefficients de perte partiels doivent être pondérés par leurs surfaces et rapportés à une aire commune (ici $A_{\mathrm{ref}}$, surface absorbante). Cette formule reste une approximation stationnaire simplifiée.

1. **Pertes par le vitrage :** Rayonnement et convection peuvent être importants, mais leur proportion dépend des surfaces, de l'isolation, des joints et du vent ; 60–70 % n'est pas universel.
   - **Simple vitrage :** Présente un coefficient de déperdition très défavorable ($U \approx 5{,}5\text{ W/(m}^2\cdot\text{K)}$). Par temps venteux ou frais, un four simple vitrage franchit difficilement les 100 °C.
   - **Double vitrage avec lame d'air appropriée :** Peut réduire les pertes par le couvercle. Le gain et la température atteinte dépendent des verres, du joint, de l'ensoleillement et du vent ; 140–160 °C n'est pas garanti.
2. **Déperditions par conduction par le fond et les parois ($U_{\text{fond}} + U_{\text{parois}}$) :** Régies par l'épaisseur et la conductivité thermique de l'isolant :

   $$U = \frac{k}{d_{\text{isolant}}}$$

   Pour 60 mm d'isolant avec $k \approx 0{,}038\text{ W/(m}\cdot\text{K)}$, le calcul d'une seule couche donne $U_{\mathrm{couche}} \approx 0{,}63\text{ W/(m}^2\cdot\text{K)}$. Il ne s'agit **pas** du coefficient global mesuré du four : ponts thermiques, joints, rayonnement, échanges en surface et infiltrations d'air interviennent aussi.

## Optique du vitrage et piège à infrarouges

Le vitrage se comporte comme une valve optique sélective :
- **Rayonnement solaire incident à ondes courtes ($\lambda = 0{,}3\text{--}2{,}5\ \mu\text{m}$) :** Le verre trempé solaire à faible teneur en fer transmet plus de 88 % des rayons solaires vers l'intérieur.
- **Conversion thermique sur l'absorbeur :** Les photons frappent la plaque réceptrice et la cocotte, dont l'absorptivité est supérieure à $\alpha \ge 0{,}92$.
- **Rayonnement thermique infrarouge à grandes longueurs d'onde ($\lambda \approx 8\text{--}15\ \mu\text{m}$) :** Le verre silicaté courant transmet peu ce rayonnement directement. Il en absorbe une partie importante puis réémet de la chaleur **vers l'intérieur comme vers l'extérieur** ; il n'en renvoie donc pas systématiquement 95 % dans le four. Le vitrage réduit aussi les échanges d'air, sans supprimer les pertes.
- **Couvertures plastiques :** Le film PE ordinaire ne remplace pas automatiquement un vitrage adapté aux températures. Transmission IR et stabilité varient selon la matière et son épaisseur ; une perte fixe de 70 % n'est pas démontrée.

## Choix des matériaux : Sécurité sanitaire et résistance thermique

Le choix des matériaux d'un four solaire doit satisfaire à des exigences d'hygiène et de durabilité thermique rigoureuses :

1. **Caisson extérieur :** Contreplaqué extérieur ou marine de 10–12 mm, panneaux OSB ou tôle pliée pour former une structure résistante aux intempéries.
2. **Cuve intérieure :** Tôle d'aluminium pur de 0,8 mm ou acier galvanisé pour répartir rapidement le flux thermique.
3. **Isolation thermique :**
   - **Autorisés :** Laine de roche minérale sans liant organique résineux ($>50\text{ kg/m}^3$), panneaux de liège expansé pur, perlite expansée ou carton ondulé multicouche brut.
   - **Formellement interdits :** Polystyrène expansé (PSE), polystyrène extrudé (XPS), mousses expansives polyuréthane et isolants caoutchoutés pour tuyauteries.
4. **Joints d'étanchéité du couvercle :** Doivent confiner l'air chaud sans se détériorer ni coller au verre. Utilisez des **joints tubulaires en silicone alimentaire** certifiés jusqu'à 250 °C ou du feutre de laine naturelle dense. Les joints d'isolation de portes en mousse polyuréthane fondent et collent dès 80 °C.
5. **Réflecteur d'appoint :** Volet rabattable en contreplaqué garni d'aluminium anodisé brillant (de type Alanod Miro avec réflectivité $>85\%$) ou d'une feuille d'aluminium épais tendue sans plis.

## Construction étape par étape, vérification des matériaux et essai indicatif avec de l'eau

1. **Dimensionnement selon la cocotte :** Mesurez votre ustensile (une cocotte ovale en acier émaillé noir mat de 3 à 4 litres avec couvercle ajusté est idéale). Dimensionnez la cuve intérieure en laissant seulement 5 à 10 cm d'espace autour du plat pour réduire les surfaces de perte.
2. **Construction des deux caissons :** Assemblez les boîtes intérieure et extérieure en réservant une cavité isolante continue de 50 à 75 mm au fond et sur les quatre parois verticales.
3. **Pose de l'isolant :** Comblez la cavité avec de la laine de roche ou des plaques de liège. Supprimez tout pont thermique : la cuve métallique interne ne doit avoir aucun point de contact direct avec le bois extérieur (utilisez des cales d'arrêt en bois dur ou en silicone).
4. **Pose de l'absorbeur et du joint :** Privilégiez un revêtement métallique intérieur adapté et non peint, ainsi qu'une cocotte sombre résistante à la chaleur pour absorber le rayonnement ; ne pulvérisez pas de peinture de poêle ordinaire dans le compartiment chaud. Installez un joint certifié pour la température de service selon sa notice.
5. **Confection du cadre à double vitrage :** Réalisez un cadre en bois recevant deux verres trempés solaires de 3,2 mm espacés de 12 à 15 mm par un intercalaire en bois ou aluminium. Étanchéifiez le pourtour avec du mastic silicone neutre haute température.
6. **Fixation du réflecteur articulé :** Fixez le réflecteur sur le bord arrière à l'aide d'une charnière à piano. Installez des biellettes crantées ou des compas de maintien à molette pour verrouiller fermement l'angle entre 60° et 110° par rapport à la vitre.
7. **Vérification des matériaux et des odeurs :** Testez le four vide en extérieur et sous surveillance en contrôlant la température et toute odeur inhabituelle. Ne tentez pas de rendre sûrs des vernis ou colles inadaptés par une prétendue opération de dégazage. En présence d'odeur chimique, cessez l'utilisation et remplacez les matériaux suspects.
8. **Contrôle de température :** Relevez régulièrement la température du four vide avec une sonde appropriée et notez l'heure, le soleil et la météo. Aucun seuil universel ne prescrit 120 °C en 45 minutes ni un plateau à 140–155 °C pour tous les fours.
9. **Essai indicatif de chauffage de l'eau (pas un essai complet ASAE S580.1) :** Mesurez par exemple le temps pour faire passer 2,0 kg d'eau de 20 °C à 80 °C ($\Delta T = 60\,^\circ\text{C}$). La norme ASAE requiert des intervalles de mesure, des données d'ensoleillement et d'autres conditions définies.

   $$\dot{Q} = \frac{2{,}0\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 60\text{ K}}{\Delta t\text{ (secondes)}}$$

   Si cette élévation prend effectivement 90 à 120 minutes, le calcul donne environ 70 à 93 W de **puissance thermique moyenne non normalisée** transmise à l'eau. Il ne s'agit ni d'une puissance ASAE normalisée ni d'une performance garantie.
10. **Pratique de cuisson et sécurité sanitaire :** Laissez le couvercle vitré fermé ; réorientez le four vers le soleil toutes les 60 à 90 minutes. Avant de consommer des viandes, contrôlez systématiquement la température à cœur avec un thermomètre sonde ($>74\ ^\circ\text{C}$ pour les volailles, $>71\ ^\circ\text{C}$ pour les viandes hachées).

## Diagnostic des pannes et dysfonctionnements

| Symptôme | Cause principale | Mesure corrective |
| --- | --- | --- |
| **Le four stagne sous 100 °C en plein soleil** | Fortes pertes supérieures dues au simple vitrage, joint de couvercle fuyard ou isolant gorgé d'humidité. | Poser un double vitrage avec lame d'air de 12–15 mm ; changer le joint en silicone ; sécher intégralement l'isolant. |
| **Gouttes de condensation abondantes sous le verre** | Couvercle de la cocotte mal ajusté ; la vapeur libérée condense sur le verre plus froid et bloque les rayons solaires. | Utiliser un récipient à bord plat avec couvercle lourd ; essuyer le vitrage avec un linge propre avant de reprendre. |
| **Les aliments dégagent une odeur chimique ou plastique** | Isolants, colles ou peintures inadaptés à la chaleur. | Arrêter l'utilisation, jeter les aliments concernés et remplacer les matériaux suspects. Un nouvel étuvage ne garantit pas leur sécurité. |
| **Le réflecteur vibre et bouge sous l'effet du vent** | Visserie de charnière desserrée ou serrage insuffisant des bras de maintien. | Remplacer par des compas rigides à crans avec écrous papillon ou goupilles traversantes. |
| **Le verre se fend sans impact mécanique** | Choc thermique lors d'une aspersion d'eau froide ou contraintes thermiques sur verre flotté ordinaire. | Remplacer par un verre trempé solaire de 3,2 mm posé librement sur un cordon souple de silicone. |

## Histoire et évolution : Du caisson chaud de de Saussure (1767) aux fours solaires modernes

Le socle scientifique du four solaire à caisson a été posé en **1767 à Genève, en Suisse**.

Le savant et naturaliste genevois **Horace-Bénédict de Saussure**, professeur à l'Académie de Genève, fabriqua le tout premier caisson thermique documenté (*hot box*) pour explorer l'effet calorifique du soleil selon les altitudes alpines. Son dispositif se composait de cinq boîtes gigognes en sapin isolées par du liège concassé et surmontées de trois épaisseurs de verre. De Saussure mesura dans ce caisson des températures s'élevant jusqu'à **110 °C**, constatant que la chaleur accumulée permettait de faire bouillir de l'eau et de cuire des fruits et des viandes.

Les travaux de de Saussure inspirèrent au XIXe siècle l'astronome britannique Sir John Herschel, qui utilisa un caisson analogue lors de son expédition au cap de Bonne-Espérance dans les années 1830 pour cuire de la viande et faire durcir des œufs sous le soleil austral.

À la fin du XXe siècle, des organisations humanitaires telles que *Solar Cookers International* ainsi que des pionnières comme Barbara Kerr et Sherry Cole ont standardisé des modèles économiques en carton ondulé et aluminium. Elles ont transformé l'expérience de laboratoire de 1767 en un outil d'émancipation écologique mondial, freinant la déforestation et offrant une cuisson saine aux populations des régions très ensoleillées.

## Sources

- [U.S. Department of Energy / EERE — *The History of Solar*](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [Solar Cookers International — *Solar Cookers: How to Make, Use and Enjoy*](https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf)
- [University of Central Florida, Florida Solar Energy Center — *Solar Cookers*](https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/)
- [*Solar Energy* — Evaluation of Performance of Household Solar Cookers](https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/)
- [USDA FSIS — Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart)
- [ASAE S580.1 — Testing and Reporting Solar Cooker Performance](https://www.solarcookers.org/files/7814/2422/1265/ASAE-standard-s-5801-aug13.pdf)
- [Solar Cookers International — Construction materials and insulation guidance](https://www.solarcookers.org/files/7914/5687/8521/How_to_make_use_understand_English_Update.pdf)
