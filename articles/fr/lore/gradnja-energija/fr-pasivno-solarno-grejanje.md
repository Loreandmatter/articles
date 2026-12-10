---
slug: "fr-pasivno-solarno-grejanje"
conceptId: "pasivno-solarno-grejanje"
title: "Chauffage solaire passif : données historiques, physique du bâtiment et limites"
description: "Guide complet du chauffage solaire passif : architecture grecque d'Olynthe, physique de la masse thermique, déphasage, mur Trombe et protection contre la surchauffe estivale."
excerpt: "Le chauffage solaire passif tire parti de la géométrie du bâti, de vitrages sélectifs et de la masse thermique pour capter la chaleur hivernale sans machines mécaniques. Découvrez pourquoi plus de vitrage engendre souvent plus de pertes."
coverImage: "/images/fr/lore/gradnja-energija/fr-pasivno-solarno-grejanje/cover.webp"
coverImageAlt: "Illustration du chauffage solaire passif"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
yearDisplay: "vers 430 av. J.-C. · ensemble de preuves grecques du Ve siècle av. J.-C. pour l'habitat orienté vers le soleil à Olynthe et dans la littérature ; pas une date d'invention"
year: -430
region: "Europe"
country: "Greece"
originCountries: ["Greece"]
originBasis: "research-context"
originDisplay: "Grèce · vers 430 av. J.-C. ensemble de preuves pour l'architecture solaire délibérée · repère le plus ancien vérifiable dans les sources, sans revendication d'origine unique"
originCanonical: true
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-26T00:00:00.000Z"
featured: false
readTime: 12
tags: ["construction", "énergie", "chauffage solaire passif", "confort thermique", "conception de bâtiments", "histoire", "preuves"]
gallery: []
related: []
video:
  youtubeId: "RxMDJINgbHc"
  title: "Chauffage solaire passif — démonstration vidéo"
  description: "La vidéo illustre le chauffage solaire passif ; les séquences, la géométrie du bâti, les bilans thermiques et les températures n'ont pas été vérifiés de façon indépendante. La performance dépend du climat, de l'orientation, des vitrages, de l'inertie et de l'isolation. Toute modification lourde requiert un calcul thermique."
  url: "https://www.youtube.com/watch?v=RxMDJINgbHc"
sources:
  - title: "Fitzjohn & Wilson — Climate-responsive earthen architecture at Classical Olynthos"
    url: "https://www.tandfonline.com/doi/full/10.1080/00438243.2026.2680492"
  - title: "Perseus Digital Library — Prometheus Bound, lines 436–453"
    url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0010%3Acard%3D436"
  - title: "Perseus Digital Library — Xenophon, Memorabilia 3.8"
    url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D3%3Achapter%3D8"
  - title: "WBDG — Passive Solar Heating"
    url: "https://www.wbdg.org/resources/passive-solar-heating"
  - title: "U.S. DOE — Consumer Guide to Passive Solar Home Design"
    url: "https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf"
  - title: "NREL — Passive Solar Design Strategies: Guidelines for Home Builders"
    url: "https://www.nrel.gov/docs/legosti/old/17365.pdf"
  - title: "NREL — President Carter's Vision Helped Launch SERI and NREL"
    url: "https://www.nrel.gov/news/program/2024/president-carter-vision-helped-launch-seri-and-nrel.html"
---

<aside class="article-warning" role="note">
**Avertissement de thermique du bâtiment et de surchauffe :** Le chauffage solaire passif est une stratégie globale de conception de l'enveloppe, et non la promesse d'une « chaleur gratuite ». Multiplier les surfaces vitrées sans inertie thermique correspondante ni protection solaire estivale crée de lourdes déperditions nocturnes en hiver et une surchauffe intolérable en été. Modifier des ouvertures ou ajouter des parois massives modifie les descentes de charges et l'hygrothermie, nécessitant une étude technique préalable.
</aside>

Le chauffage solaire passif est l'art et la science de concevoir le bâtiment lui-même comme capteur, accumulateur et émetteur de chaleur solaire. À la différence des systèmes actifs, un bâtiment passif pur ne fait appel à aucune pompe, ventilateur mécanique, réseau de tuyauteries ou automate électronique pour déplacer l'énergie : il s'appuie exclusivement sur les lois universelles de la thermodynamique — le rayonnement, la conduction, la convection naturelle par flottabilité et la capacité thermique volumique des matériaux de construction.

Cependant, le solaire passif est souvent victime d'idées reçues simplistes. La plus trompeuse affirme que « plus on met de vitrage au sud, plus la maison sera chaude ». En thermique du bâtiment, le verre constitue le point le plus déperditif de l'enveloppe. Sans une masse thermique précisément dimensionnée pour absorber le rayonnement diurne excédentaire et sans volets isolants de nuit, une surface vitrée démesurée transforme une pièce en serre étouffante à midi et en glacière à minuit.

Une architecture solaire passive équilibrée coordonne cinq fonctions inséparables : **le capteur (baie vitrée), l'absorbeur, la masse thermique, la distribution et le contrôle (ombrage)**.

```
   ÉTÉ : Soleil haut (masqué par le débord de toiture)       HIVER : Soleil bas (pénètre au cœur des pièces)
               \                                                        \
                \ [Casquette / Débord de toit]                           \ [Rayons solaires d'hiver]
                 \                                                        \
      ════════════╗                                            ════════════╗
                  ║                                                        ║
                  ║ [Le vitrage réfléchit                                  ║ [Le vitrage transmet
                  ║  les rayons rasants d'été]                             ║  les rayons d'incidence normale]
                  ║                                                        ║         │
                  ║                                                        ║         ▼
                  ║                                                        ║   [Masse thermique :
                  ║                                                        ║    dalle et murs]
                  ║                                                        ║   (Stockage de chaleur et
                  ║                                                        ║    rayonnement nocturne)
```

## Géométrie solaire : pourquoi le vitrage vertical est un régulateur naturel

Le principe fondamental repose sur la mécanique céleste. Dans l'hémisphère nord, la hauteur du soleil au zénith ($\alpha$) fluctue considérablement selon la saison :
- À midi au **solstice d'hiver** (21 décembre), le soleil est bas sur l'horizon (entre $15^\circ$ et $25^\circ$ sous nos latitudes moyennes).
- À midi au **solstice d'été** (21 juin), le soleil monte très haut dans le ciel (entre $60^\circ$ et $75^\circ$).

Cette course céleste fait du **vitrage vertical orienté au sud** un régulateur thermique automatique remarquable :
1. En hiver, les rayons bas frappent la vitre sous une incidence presque perpendiculaire ($70^\circ\text{--}80^\circ$ par rapport au plan vitré). La réflexion optique est minimale et la transmission thermique est maximale, inondant les pièces de lumière et de chaleur.
2. En été, les rayons frappent la vitre sous un angle très aigu et rasant. La majeure partie du flux énergétique est naturellement réfléchie vers l'extérieur.
3. En ajoutant un débord de toit horizontal calculé ($P = H / \tan\alpha_{\text{été}}$), le soleil d'été est bloqué à 100 % par l'ombre géométrique, tandis que le soleil d'hiver passe librement sous l'auvent.

## Racines classiques : Olynthe et la maison socratique (vers 430 av. J.-C.)

Le recours réfléchi à la géométrie solaire ne date pas de la crise énergétique moderne. Des données archéologiques et textuelles de la Grèce classique du Ve siècle av. J.-C. attestent d'une conception solaire pensée à l'échelle de villes entières.

Dans la cité planifiée d'**Olynthe en Chalcidique (nord de la Grèce)**, rebâtie sur la colline nord vers **432 av. J.-C.**, les urbanistes ont déployé un tracé orthogonal hippodamien rigoureux :
- Tous les îlots d'habitation (*insulae*) étaient orientés scrupuleusement selon un axe nord-sud afin d'offrir à chaque foyer un accès solaire équitable.
- La maison olynthienne type (maison à *pastas*) s'articulait autour d'une cour intérieure (*aulē*) placée au sud pour recueillir les rayons d'hiver.
- Au nord de la cour s'étendait une galerie couverte à colonnes (*pastas*), derrière laquelle s'ouvraient les pièces de séjour principales (*oikos*). En été, cette galerie ombrageait profondément les pièces et protégeait les murs en pisé de la surchauffe ; en hiver, le soleil bas pénétrait sous le porche et réchauffait les espaces de vie.
- La disposition des murs et des ouvertures variait entre les maisons d'Olynthe : **des murs nord toujours sans fenêtres ne sont pas établis**.

Cette intelligence vernaculaire a été immortalisée par Xénophon dans les *Mémorables* (3.8), où Socrate énonce la règle d'or :
> *« Quand on veut construire une maison, ne doit-on pas la rendre à la fois très agréable à habiter et très utile ? Or, dans les maisons orientées au midi, le soleil n'entre-t-il pas sous les portiques en hiver, tandis qu'en été il passe au-dessus de nos têtes et du toit, nous donnant de l'ombre ? »*

À la même époque, la tragédie *Prométhée enchaîné* (attribuée à Eschyle) rappelle qu'avant l'éveil des techniques, les hommes vivaient terrés dans des grottes obscures, ignorant comment bâtir **des maisons de briques séchées au soleil tournées vers la lumière**.

## Les quatre grandes stratégies du solaire passif

Les manuels contemporains du National Renewable Energy Laboratory (NREL) et du Whole Building Design Guide (WBDG) classent les systèmes passifs en quatre grandes typologies :

```
[1. Gain direct]           [2. Gain indirect : Mur Trombe]    [3. Gain séparé : Serre adossée]
   Baie ──► Dalle/Mur         Vitrage ──► Mur ──► Pièce          Serre vitrée ──► Mur ──► Pièce
  (Chaleur diurne,           (Retard thermique variable,         (Zone tampon,
   éblouissement et pertes)   rayonnement régulier le soir)      usage polyvalent)
```

### 1. La captation solaire tempérée (*Sun-Tempering*)
La stratégie la plus économique et courante : augmenter modestement les surfaces vitrées au sud (jusqu'à 7 à 10 % de la surface habitable) tout en réduisant au strict minimum les fenêtres au nord, à l'est et à l'ouest. Elle mobilise l'inertie intérieure standard (chapes, enduits en plâtre) sans modification structurelle des fondations.

### 2. Le gain direct (*Direct Gain*)
Le rayonnement solaire traverse directement les baies vitrées orientées au sud et frappe la masse thermique apparente du bâtiment — une dalle de béton carrelée de dalles sombres ou des refends lourds en briques pleines ou pierres de taille.
- **Avantages :** Montée en température rapide de l'air en journée et excellent rendement.
- **Inconvénients :** Éblouissement optique (*glare*), décoloration des tissus par les ultraviolets et risque de surchauffe diurne si la surface vitrée excède la capacité d'absorption de la masse.

### 3. Le gain indirect : Le mur Trombe
Mis au point par l'ingénieur Félix Trombe et l'architecte Jacques Michel dans les années 1960 (sur la base d'un brevet d'Edward Morse de 1881) : un mur lourd (20 à 40 cm de béton, pierre ou pisé) est édifié juste derrière un vitrage sud, laissant une lame d'air de 5 à 10 cm.
- La face externe du mur est peinte en noir mat pour absorber plus de 90 % de l'énergie solaire.
- **Déphasage thermique (*Thermal Lag*) :** La chaleur traverse les matériaux denses à une vitesse d'environ 2 à 3 cm par heure. Dans un mur de 30 cm, l'onde de chaleur met **6 à 8 heures** pour atteindre la paroi intérieure : l'énergie emmagasinée à midi arrive dans la pièce entre 18 h et 20 h, diffusant une chaleur douce par rayonnement au moment précis où la nuit tombe et où l'extérieur gèle.
- **Ouïes de thermocirculation :** Des clapets haut et bas permettent une boucle convective pendant les journées ensoleillées. La nuit, ces clapets **doivent être hermétiquement fermés** pour éviter le thermosiphon inverse (qui aspirerait la chaleur de la pièce pour la dissiper sur le vitrage froid).

### 4. Le gain séparé (Serre bioclimatique adossée)
Une serre vitrée attenante à la façade sud. L'énergie s'y accumule et pénètre dans la maison à travers le mur mitoyen lourd ou par des ouvrants contrôlés. Elle agit comme un espace tampon thermique limitant les déperditions du logis.

## Physique de la masse thermique : profondeur utile et capacité de stockage

La masse thermique ne se résume pas à empiler des matériaux lourds : son efficacité obéit à la diffusivité thermique des matériaux :

- **Capacité thermique volumique ($C_v = \rho \cdot c_p$) :** L'eau arrive en tête ($4,18\text{ MJ/(m}^3\cdot\text{K)}$), suivie du béton armé ($2,1\text{ MJ/(m}^3\cdot\text{K)}$), de la brique pleine ($1,8\text{ MJ/(m}^3\cdot\text{K)}$) et du pisé tassé ($1,6\text{ MJ/(m}^3\cdot\text{K)}$).
- **Profondeur de pénétration journalière :** Sur un cycle d'alternance jour-nuit de 24 heures, l'onde thermique ne pénètre efficacement dans le béton ou la pierre que sur **10 à 15 cm** d'épaisseur. Couler une dalle de 30 cm ne double pas le stockage utile, car le cœur profond reste à température constante. Il est bien plus performant de répartir la masse sur de grandes surfaces intérieures que d'augmenter son épaisseur au-delà de 12 cm.
- **Proscription des isolants de surface :** Si un sol ensoleillé est recouvert d'une moquette épaisse ou d'un parquet flottant sur sous-couche en mousse, cette résistance thermique fait écran. La chaleur stagne dans l'air, surchauffe la pièce à midi et prive le logement de rayonnement nocturne.

## Performance des vitrages : gains solaires contre déperditions nocturnes

Le bilan énergétique d'une fenêtre s'établit selon l'équation fondamentale :
$$\text{Bilan net} = (\text{SHGC} \times I_{\text{sol}}) - (U \times \Delta T)$$

- **Facteur solaire (SHGC ou facteur g) :** Fraction du rayonnement solaire traversant le vitrage (entre 0 et 1). Les baies passives au sud réclament un facteur g élevé ($> 0,55\text{--}0,65$).
- **Coefficient de transmission thermique (valeur U) :** Mesure les fuites thermiques par conduction. Un simple vitrage perd énormément ($U \approx 5,8\text{ W/(m}^2\cdot\text{K)}$), un double vitrage standard avoisine $2,8\text{ W/(m}^2\cdot\text{K)}$, tandis qu'un triple vitrage performant à gaz argon et couches basse émissivité (Low-E) atteint $U \le 0,7\text{--}0,9\text{ W/(m}^2\cdot\text{K)}$.
- **Le piège du verre ordinaire :** Par temps couvert d'hiver, un vitrage mal isolé perd bien plus de calories par conduction vers l'air extérieur qu'il n'en gagne par rayonnement diffus. Le solaire passif n'est viable qu'avec des menuiseries très performantes, des rupteurs de ponts thermiques et des volets isolants roulants fermés la nuit.

## Diagnostic et erreurs classiques de conception

| Symptôme constaté | Cause physique sous-jacente | Correction technique |
| --- | --- | --- |
| **Pièce étouffante à midi en hiver, glaciale à minuit** | Surface vitrée disproportionnée sans masse thermique réceptrice | Réduire les baies ou poser un carrelage sombre sur dalle béton |
| **Le bâtiment perd en hiver plus d'énergie qu'il n'en gagne** | Vitrages à coefficient U médiocre et fuites d'air aux menuiseries | Remplacer par des vitrages Low-E étanches et poser des joints |
| **Surchauffe insoutenable en juin, juillet et août** | Absence de casquette d'ombrage et baies vitrées exposées à l'ouest | Installer un auvent ($P = H / \tan\alpha$) et des brise-soleil extérieurs à l'ouest |
| **Le soleil inonde le sol mais la pièce reste froide la nuit** | Dalle recouverte de tapis isolants ou non isolée en sous-face | Dégager la dalle ; poser une isolation thermique sous la dalle et en rive |

## Histoire contemporaine : des chocs pétroliers au SERI et au NREL (1977–1991)

Bien que les bâtisseurs antiques aient maîtrisé ces règles de manière empirique, la modélisation mathématique du solaire passif s'est formalisée lors des chocs pétroliers des années 1970 :
- En **1977**, sous l'impulsion du président américain Jimmy Carter, est fondé le **SERI (Solar Energy Research Institute)**.
- Le SERI est devenu le centre névralgique mondial de la recherche bioclimatique, publiant les premières méthodes de calcul thermique dynamique et les normes d'ingénierie pour les murs Trombe.
- En **1991**, l'institution a été élevée au rang de laboratoire national sous le nom de **NREL (National Renewable Energy Laboratory)**.

Ces travaux ont permis le passage d'un empirisme traditionnel aux exigences scientifiques modernes du label *Passivhaus*, où l'optimisation des apports passifs se combine à une isolation renforcée et une ventilation double flux.

## Conclusion

Le chauffage solaire passif n'est ni un gadget technologique ni un alibi pour ériger des façades entièrement vitrées. C'est l'harmonie rigoureuse entre la géométrie du bâtiment, la physique des matériaux et le cycle astronomique du Soleil :
- capter le soleil bas d'hiver et l'emmagasiner dans les 10 à 15 premiers centimètres de la masse thermique ;
- restituer cette chaleur la nuit de manière déphasée par rayonnement et convection douce ;
- bloquer géométriquement le soleil zénithal d'été grâce à des débords de toiture calculés.

Associé à une isolation irréprochable et à une étanchéité à l'air soignée, le bâtiment devient un organisme thermique autonome offrant un confort d'habiter remarquable pour une consommation d'énergie minime.

## Sources

- [Fitzjohn & Wilson — Climate-responsive earthen architecture at Classical Olynthos](https://www.tandfonline.com/doi/full/10.1080/00438243.2026.2680492)
- [Perseus Digital Library — Prometheus Bound, lines 436–453](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0010%3Acard%3D436)
- [Perseus Digital Library — Xenophon, Memorabilia 3.8](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D3%3Achapter%3D8)
- [WBDG — Passive Solar Heating](https://www.wbdg.org/resources/passive-solar-heating)
- [U.S. DOE — Consumer Guide to Passive Solar Home Design](https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf)
- [NREL — Passive Solar Design Strategies: Guidelines for Home Builders](https://www.nrel.gov/docs/legosti/old/17365.pdf)
- [NREL — President Carter's Vision Helped Launch SERI and NREL](https://www.nrel.gov/news/program/2024/president-carter-vision-helped-launch-seri-and-nrel.html)
