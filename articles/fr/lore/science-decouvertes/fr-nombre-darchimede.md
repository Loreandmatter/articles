---
title: "Archimède et pi — comment 96 côtés ont enfermé un cercle entre deux nombres"
slug: "fr-nombre-darchimede"
conceptId: "arhimedov-broj-pi"
description: "Archimède n'a pas affirmé que pi était égal à 22/7. Dans La Mesure du cercle, il a encadré le rapport circonférence-diamètre entre 223/71 et 22/7 à l'aide de polygones inscrits et circonscrits allant jusqu'à 96 côtés."
excerpt: "Un cercle n'a pas de coins ; Archimède l'a donc entouré de figures qui en avaient. En doublant des polygones réguliers de 6 à 96 côtés, il a transformé une circonférence courbe en deux bornes numériques rigoureuses."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: -250
yearDisplay: "vers 250 av. J.-C. — datation approximative conventionnelle de La Mesure du cercle d'Archimède ; la date exacte de composition reste incertaine"
region: "Europe"
country: "Italy"
originBasis: "documented-context"
originCountries: ["Italy"]
originDisplay: "Syracuse, Sicile, Italie actuelle — contexte de la vie et du travail mathématique d'Archimède ; des approximations du rapport du cercle existaient bien avant lui, ce n'est donc pas l'origine de pi."
originCanonical: false
tags: ["science", "mathématiques", "géométrie", "histoire", "mesure", "pi"]
coverImage: "/images/fr/lore/nauka-otkrica/fr-nombre-darchimede/cover.webp"
coverImageAlt: "Polygones géométriques s'approchant de la circonférence d'un cercle"
gallery: []
related: ["arhimedov-poluzni-zakon", "arhimedov-zavrtanj", "arhimedova-kandza"]
sources:
  - title: "Mathematical Association of America — Archimedes, as Translated by John Wallis"
    url: "https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis"
  - title: "MacTutor — Archimedes and pi"
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/"
  - title: "MacTutor — A history of Pi"
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/"
  - title: "MacTutor — Archimedes biography"
    url: "https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/"
  - title: "University of Miami — Archimedes and Pi"
    url: "https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf"
  - title: "MAA Convergence — Gaussian Guesswork"
    url: "https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf"
  - title: "SCIAMVS — Measurement of the Circle in Arabic"
    url: "https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf"
language: "fr"
dateCreated: "2026-06-20T23:46:32.273Z"
dateUpdated: "2026-09-20T00:00:00.000Z"
video:
  youtubeId: "DLZMZ-CT7YU"
  title: "Calculer pi : la méthode d’Archimède"
  description: "La vidéo pédagogique référencée par l'OEIS sous le nom mathematicsonline explique comment approcher pi à l'aide de polygones inscrits dans un cercle et circonscrits autour de celui-ci : leurs périmètres donnent des bornes inférieure et supérieure. Elle illustre le principe associé à Archimède sans prouver chaque étape de son calcul historique."
  url: "https://www.youtube.com/watch?v=DLZMZ-CT7YU"
featured: false
readTime: 12
---

Archimède n'a pas écrit 3,14159265. Il ne disposait ni de notation décimale, ni de trigonométrie moderne, ni du symbole π. Il a fait quelque chose de plus intéressant. Il a pris un cercle — une figure dont le bord courbe est difficile à mesurer directement — puis a placé un polygone régulier à l'intérieur et un autre à l'extérieur. Le périmètre intérieur devait être trop court. Le périmètre extérieur devait être trop long. Si les deux pouvaient être calculés, la vraie circonférence ne pouvait se trouver nulle part ailleurs.

Lorsqu'Archimède est arrivé à des polygones de **96 côtés**, l'intervalle était assez étroit pour le célèbre résultat conservé dans *La Mesure du cercle* :

[
223/71 < π < 22/7
]

ou, sous forme de nombres mixtes,

[
3 + 10/71 < π < 3 + 1/7.
]

Le mot essentiel est **entre**. Archimède n'a pas dit que π était égal à 22/7.

## Pi était ancien bien avant Archimède

Les humains travaillaient avec les cercles depuis de nombreux siècles avant qu'Archimède vive à Syracuse au IIIe siècle av. J.-C. Les mathématiques égyptiennes et mésopotamiennes ont conservé des approximations pratiques bien plus anciennes des rapports liés au cercle. L'histoire de π de MacTutor mentionne par exemple des valeurs équivalentes à environ 3,16 en Égypte et 25/8, soit 3,125, dans les traditions mésopotamiennes. La réussite de *La Mesure du cercle* n'a donc pas été de découvrir que les cercles possèdent un rapport caractéristique, ni d'inventer π comme concept. Ce qui changeait, c'était la nature de l'affirmation.

Au lieu de dire qu'un nombre commode constituait une bonne approximation, Archimède a construit une **borne inférieure démontrable et une borne supérieure démontrable**. Il n'avait pas besoin de connaître la valeur exacte pour savoir où elle ne pouvait pas être. Ce passage d'une estimation utile à un intervalle contrôlé paraît étonnamment moderne.

## Le cercle était pris entre deux périmètres

Imaginez un hexagone régulier inscrit dans un cercle. Ses six sommets touchent la circonférence, mais ses côtés droits coupent les arcs. Son périmètre doit donc être plus court que la circonférence.

Dessinez maintenant un autre hexagone régulier autour du même cercle, chaque côté étant tangent. Ce périmètre extérieur doit être plus long.

La logique est immédiate :

**périmètre du polygone intérieur < circonférence < périmètre du polygone extérieur**

Si le cercle a un diamètre (d), diviser toute l'inégalité par (d) donne une borne inférieure et une borne supérieure pour le rapport entre circonférence et diamètre — ce que nous appelons aujourd'hui π. Avec seulement six côtés, le piège reste large. En notation moderne, l'hexagone inscrit fournit une borne inférieure de 3, tandis que l'hexagone circonscrit donne une borne supérieure d'environ 3,4641. Mais Archimède ne s'est pas arrêté là.

Il a bissecté à plusieurs reprises les angles concernés, doublant ainsi le nombre de côtés :

**6 → 12 → 24 → 48 → 96**

À mesure que les côtés raccourcissaient, les deux périmètres épousaient le cercle de plus en plus étroitement. Le périmètre intérieur montait vers la circonférence ; le périmètre extérieur descendait vers elle.

## Quatre-vingt-seize côtés ont rendu l'intervalle étonnamment étroit

Avec la trigonométrie moderne — dont Archimède ne disposait pas — l'effet se voit facilement :

| Côtés | Borne inscrite | Borne circonscrite |
|---:|---:|---:|
| 6 | 3,000000 | 3,464102 |
| 12 | 3,105829 | 3,215390 |
| 24 | 3,132629 | 3,159660 |
| 48 | 3,139350 | 3,146086 |
| 96 | 3,141032 | 3,142715 |

Le vrai π vaut environ 3,141593. Ce tableau est une reconstruction moderne, pas la notation d'Archimède, mais il révèle admirablement la géométrie. Chaque doublement resserre davantage le nombre inconnu. Le calcul grec conservé n'affiche évidemment pas ces valeurs décimales. Archimède travaillait avec des rapports, des constructions géométriques et des estimations rationnelles. Ses bornes finales, (223/71) et (22/7), sont légèrement plus larges que les périmètres idéaux des polygones à 96 côtés calculés aujourd'hui, parce que le calcul antique devait lui aussi contrôler des approximations de racines carrées sans nos outils numériques.

Ce n'est pas une faiblesse de la méthode. C'est une partie de la prouesse.

## Le plus difficile n'était pas de dessiner les polygones

Une image de polygones de plus en plus fins peut donner l'impression que la méthode est presque triviale : ajouter des côtés jusqu'à ce que la forme ressemble à un cercle. Mais ressembler n'est pas démontrer, et tracer 96 côtés n'était pas le principal problème mathématique. Archimède devait calculer comment les longueurs changeaient lorsqu'on doublait le nombre de côtés. Ces relations faisaient apparaître à plusieurs reprises des racines carrées. Il lui fallait donc des estimations supérieures et inférieures fiables de quantités irrationnelles, en plus de la géométrie reliant un polygone au suivant.

Le calcul conservé commence de façon célèbre par des bornes pour (√3), dont l'inégalité

[
265/153 < √3 < 1351/780.
]

Ces deux bornes se vérifient en élevant des entiers au carré : `265² = 70225 < 70227 = 3 × 153²`, tandis que `1351² = 1825201 > 1825200 = 3 × 780²`. La première fraction est donc strictement inférieure à √3 et la seconde supérieure, sans connaître son développement décimal.

Il fallait ensuite préserver correctement le sens de chaque inégalité tout au long d'une chaîne de calculs. Si une estimation supérieure devenait accidentellement trop basse, ou une estimation inférieure trop haute, la preuve cessait d'être sûre : une borne supérieure doit rester au-dessus de la vraie quantité, et une borne inférieure en dessous.

C'est pourquoi *La Mesure du cercle* n'est pas seulement un exercice d'approximation. C'est un exercice de **contrôle de l'erreur**.

## Pourquoi 22/7 n'est pas « la valeur de π d'Archimède »

La fraction (22/7) est si étroitement associée à Archimède qu'on la présente souvent comme s'il avait affirmé

[
π = 22/7.
]

Cela inverse le sens de son résultat.

Archimède a démontré que

[
π < 22/7.
]

La fraction est une **borne supérieure**, pas une égalité. De même, (223/71) est une borne inférieure.

En décimales :

- (223/71 ≈ 3,140845)
- (π ≈ 3,141593)
- (22/7 ≈ 3,142857)

L'intervalle entier ne mesure qu'environ **0,002012**, soit environ 0,064 % de π. Pour un calcul réalisé avec la géométrie grecque, des rapports et des racines carrées contrôlées à la main, le piège est remarquablement serré.

La largeur de l'intervalle est elle aussi **exactement calculable sans décimales** : `22/7 − 223/71 = (1562 − 1561)/497 = 1/497`. La valeur 0,002012 est simplement un arrondi décimal de cette différence rationnelle exacte.

La méthode d'Archimède est donc beaucoup plus subtile que le simple fait de mémoriser 22/7. L'essentiel n'est pas une fraction pratique, mais de savoir **de quel côté de la vérité se trouve chaque fraction**.

## « Méthode d'épuisement » est un raccourci utile — mais pas toute l'histoire

Le calcul de π est souvent décrit simplement comme « la méthode d'épuisement ». L'expression est courante, mais elle peut masquer une distinction importante. *La Mesure du cercle* conservée ne contient que trois propositions. Dans la première, Archimède démontre un résultat sur **l'aire** du cercle par un argument indirect de bornes traditionnellement appelé méthode d'épuisement. La troisième proposition contient le célèbre **encadrement numérique du rapport entre circonférence et diamètre** au moyen de polygones inscrits et circonscrits allant jusqu'à 96 côtés.

Les deux démarches appartiennent à la tradition grecque plus large consistant à contrôler des grandeurs courbes par des figures polygonales, mais elles ne sont pas exactement la même procédure. Les historiens des mathématiques soulignent également que « méthode d'épuisement » est une expression postérieure et peut être trompeuse si elle laisse croire qu'Archimède retirait littéralement des morceaux jusqu'à ce qu'il ne reste rien. La preuve antique sur l'aire est un argument géométrique indirect ; le calcul de π est une suite explicite de bornes numériques. Pour le cas précis des 96 côtés, il est donc plus clair de parler d'approximation ou d'encadrement polygonal d'Archimède.

## Une reconstruction moderne montre l'idée sans se faire passer pour des mathématiques antiques

La logique peut être reproduite avec un compas, une règle et une calculatrice, à condition de distinguer le calcul moderne de l'écriture antique.

Tracez un cercle de rayon 10 cm. Un hexagone régulier inscrit a six côtés de 10 cm, donc un périmètre de 60 cm. La circonférence doit être supérieure à 60 cm. Puisque le diamètre vaut 20 cm,

[
π > 60/20 = 3.
]

Un calcul trigonométrique moderne donne pour l'hexagone circonscrit un périmètre d'environ 69,282 cm, donc

[
π < 69,282/20 ≈ 3,4641.
]

Ce premier intervalle est médiocre, mais garanti. En répétant la construction avec 12, 24, 48 et 96 côtés, l'écart se resserre rapidement.

La démonstration ne prétend pas reproduire ligne par ligne le calcul original d'Archimède. Elle montre la structure de l'idée : **remplacer une mesure courbe difficile par deux mesures rectilignes plus faciles qui l'approchent par des côtés opposés**.

## Le texte conservé est plus court et plus étrange que la légende

*La Mesure du cercle*, telle qu'elle nous est parvenue, est une œuvre très brève de seulement trois propositions. La Mathematical Association of America, dans sa présentation de l'édition de John Wallis au XVIIe siècle, identifie précisément ces trois résultats conservés : une relation entre l'aire du cercle et un triangle rectangle, un rapport d'aires, puis les bornes supérieure et inférieure du rapport circonférence-diamètre.

Mais l'histoire du texte complique le tableau. Les chercheurs ont remarqué que le texte grec conservé pourrait ne pas représenter l'œuvre originale complète. Des auteurs plus tardifs citent des résultats archimédiens sur la mesure du cercle qui n'apparaissent pas dans les trois propositions conservées, et le texte a traversé des siècles de copies, commentaires et traductions. Deux formes de prudence sont donc nécessaires.

On peut attribuer avec confiance les fameuses bornes à la tradition textuelle archimédienne. Il faut être plus prudent lorsqu'on donne une date exacte de composition, qu'on suppose l'ordre conservé original ou qu'on affirme que chaque étape intermédiaire a été transmise exactement comme Archimède l'avait écrite. Ainsi, **vers 250 av. J.-C.** vaut mieux comme repère historique approximatif que comme l'année où « π a été découvert ».

## Pourquoi ce calcul compte encore

L'héritage le plus évident est numérique : Archimède a produit d'excellentes bornes pour π. L'héritage plus profond est méthodologique. Il a transformé un objet difficile à mesurer directement en un problème portant sur des grandeurs calculables et comparables. Il a forcé la réponse inconnue à rester entre deux réponses connues. Il a contrôlé le sens de chaque approximation. Et il s'est arrêté à une affirmation disant exactement ce que le calcul justifiait — rien de plus.

Ce schéma dépasse largement la géométrie du cercle. L'analyse numérique, les méthodes par intervalles, les estimations d'erreur et l'approximation rigoureuse reposent sur la même discipline intellectuelle : un résultat approximatif devient beaucoup plus puissant lorsqu'on peut dire **de combien il peut se tromper et de quel côté de la vraie valeur il se trouve**. Archimède n'a pas donné au monde le dernier chiffre décimal de π.

Il lui a donné quelque chose de plus durable : une manière de se rapprocher d'un nombre sans prétendre qu'une approximation est exacte.

## Sources

- [Mathematical Association of America — Archimedes, as Translated by John Wallis](https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis)
- [MacTutor — Archimedes and π](https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/)
- [MacTutor — A history of Pi](https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/)
- [MacTutor — Archimedes biography](https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/)
- [University of Miami — Archimedes and Pi](https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf)
- [MAA Convergence — Gaussian Guesswork](https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf)
- [SCIAMVS — Measurement of the Circle in Arabic](https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf)
