---
title: "Presse hydraulique — comment la pression multiplie la force sans créer d'énergie"
slug: "fr-presse-hydraulique"
conceptId: "hidraulicka-presa"
description: "Pourquoi une presse hydraulique peut transformer une force d'entrée modeste en une force de pressage beaucoup plus grande, comment le principe de Pascal se distingue de la machine de Bramah de 1795, pourquoi le rapport de force dépend de la surface du piston plutôt que de son diamètre, où passe le déplacement et ce que les systèmes réels à haute pression ajoutent à la physique idéale."
excerpt: "Dans un exemple idéal, une presse hydraulique peut transformer 200 N sur un petit piston en environ 5 000 N sur un piston plus grand. Le gain de force est réel, mais il n'est pas gratuit : le grand piston parcourt une distance bien plus courte. Cet échange relie le principe de Pascal à la presse pratique de Bramah."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: 1795
yearDisplay: "31 mars 1795 — brevet britannique n° 2045 de Joseph Bramah pour un système hydraulique d'application de force ; le principe antérieur de Pascal constitue une base scientifique distincte du XVIIe siècle"
region: "Europe"
country: "United Kingdom"
originBasis: "documented-context"
originCanonical: true
originCountries: ["United Kingdom"]
originDisplay: "Londres, Angleterre, actuel Royaume-Uni — le brevet n° 2045 de Joseph Bramah, daté du 31 mars 1795, ancre le contexte documenté de la presse hydraulique brevetée ; il ne date ni le principe antérieur de Pascal ni l'ensemble de la technologie hydraulique"
tags: ["science", "hydraulique", "pression", "principe de Pascal", "multiplication de force", "mécanique des fluides", "sécurité des machines"]
coverImage: "/images/fr/lore/nauka-otkrica/fr-presse-hydraulique/cover.webp"
coverImageAlt: "Presse hydraulique avec deux pistons, chambre de fluide et schéma de multiplication de la force"
gallery: []
related: ["arhimedov-poluzni-zakon", "barometar", "njukomenova-parna-masina"]
sources:
  - title: "OpenStax University Physics — Pascal's Principle and Hydraulics"
    url: "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics"
  - title: "Encyclopaedia Britannica — Pascal's principle"
    url: "https://www.britannica.com/science/Pascals-principle"
  - title: "Sheffield Museums — Bramah Press"
    url: "https://www.sheffieldmuseums.org.uk/whats-on/bramah-press/"
  - title: "Joseph Bramah — Patent list, including British patent no. 2045 of 31 March 1795"
    url: "https://en.wikisource.org/wiki/Author:Joseph_Bramah/Patents"
  - title: "Spear — Joseph Brahmah: Engineer, inventor and prolific patentee"
    url: "https://doi.org/10.1016/j.wpi.2015.01.007"
  - title: "Dictionary of National Biography — Henry Maudslay"
    url: "https://en.wikisource.org/wiki/Dictionary_of_National_Biography,_1885-1900/Maudslay,_Henry"
  - title: "Science Museum Group — Hydrostatic balance to demonstrate principle of hydraulic press by Joseph Bramah"
    url: "https://collection.sciencemuseumgroup.org.uk/objects/co61627/hydrostatic-balance-to-demonstrate-principle-of-hydraulic-press-by-joseph-bramah"
  - title: "OSHA — Hydraulic Presses"
    url: "https://www.osha.gov/etools/machine-guarding/presses/hydraulic"
  - title: "CCOHS — Hydraulic Lifts: General Information"
    url: "https://www.ccohs.ca/oshanswers/safety_haz/garages/hydraulic_general.html"
  - title: "UK HSE — Hydraulic injection injury (2014)"
    url: "https://www.hse.gov.uk/safetybulletins/hydraulic-injection-injury.htm"
language: "fr"
dateCreated: "2026-06-21T00:00:00.000Z"
dateUpdated: "2026-09-19T00:00:00.000Z"
video:
  youtubeId: "MZ6GCH2nLy0"
  title: "Pascal's Principle, Hydraulic Lift System, Pascal's Law of Pressure, Fluid Mechanics Problems"
  description: "Dans sa leçon de physique de 2017, The Organic Chemistry Tutor applique le principe de Pascal à un élévateur hydraulique idéalisé : surfaces des pistons, forces d'entrée et de sortie, avantage mécanique et déplacements. Il s'agit d'un cours de calcul, pas d'un guide d'utilisation d'une presse hydraulique industrielle. OpenStax explique séparément le modèle idéal et l'OSHA documente les risques et les protections nécessaires sur les presses réelles."
  url: "https://www.youtube.com/watch?v=MZ6GCH2nLy0"
featured: false
readTime: 14
---

Appuyez avec 200 newtons sur un piston. Vous obtenez environ 5 000 newtons sur l'autre. À première vue, la presse hydraulique semble avoir créé de la force à partir de rien. Ce n'est pas le cas. La machine fait quelque chose de plus subtil : elle transmet une variation de pression à travers un liquide confiné, puis applique cette même pression sur une surface plus grande. La force de sortie augmente, mais le grand piston doit parcourir une distance proportionnellement plus courte.

Cet échange est toute la machine. Il relie aussi deux réalisations historiques que l'on résume trop souvent en une seule phrase : **Blaise Pascal a contribué à établir le principe physique du fluide. Joseph Bramah a transformé ce principe en une presse pratique brevetée.**

## La surprise n'est pas la pression — c'est la surface

La pression est une force répartie sur une surface : `P = F / A`. Lorsqu'un petit piston exerce une force sur un liquide enfermé, il crée une variation de pression dans ce liquide. Le principe de Pascal dit que cette **variation de pression** se transmet dans le fluide confiné. Dans le système hydraulique idéal le plus simple, avec deux pistons à la même hauteur :

`F₁ / A₁ = F₂ / A₂`. En réorganisant : `F₂ / F₁ = A₂ / A₁`. La presse ne multiplie donc pas la pression. Elle multiplie **la force en appliquant la pression transmise sur une surface plus grande**. Dire simplement que « l'hydraulique multiplie la pression » masque le mécanisme réel.

### Un piston de 2 cm et un autre de 10 cm rendent l'idée visible

Prenons deux pistons circulaires idéalisés :

- diamètre du petit piston : 2 cm ;
- diamètre du grand piston : 10 cm.

La surface dépend du carré du diamètre : `A = πd² / 4`. Le rapport des diamètres est de 5:1, mais le rapport des surfaces vaut : `5² = 25`. Une force d'entrée idéale de 200 N peut donc produire : `200 N × 25 = 5 000 N` sur le grand piston. La pression de cet exemple est d'environ 0,64 MPa.

Le passage de 200 N à 5 000 N est réel. Mais ce n'est que la moitié du calcul.

### Où va le déplacement qui semble manquer

Dans le modèle idéal, le liquide est considéré comme presque incompressible. Le volume déplacé par un piston doit donc apparaître de l'autre côté : `A₁ × d₁ ≈ A₂ × d₂`.

Si la surface de sortie est 25 fois plus grande, le grand piston ne parcourt qu'environ un vingt-cinquième de la distance. Si le petit piston se déplace de 25 cm, le grand se déplace d'environ 1 cm.

Le travail idéal raconte la même histoire : `F₁ × d₁ ≈ F₂ × d₂` La presse échange de la distance contre de la force. C'est pourquoi elle est conceptuellement proche du levier. Le levier utilise des bras de longueurs différentes ; la presse hydraulique utilise des surfaces de piston différentes. Aucun des deux ne crée d'énergie.

### Le diamètre est le piège qui trompe l'intuition

Une erreur fréquente consiste à comparer les diamètres et à attendre le même rapport pour les forces. Cela ne fonctionne pas, car la pression agit sur une **surface**, pas sur un diamètre. Doubler le diamètre quadruple la surface. Tripler le diamètre multiplie la surface par neuf. Un piston de 10 cm n'a pas cinq fois la surface d'un piston de 2 cm.

Il en a vingt-cinq fois la surface. C'est pourquoi une différence visuelle assez modeste entre deux cylindres peut produire une différence très importante de force théorique. Et c'est aussi pourquoi il est dangereux d'estimer la capacité d'une presse à son apparence.

**Que suppose exactement la loi idéale ?** `F₁/A₁ = F₂/A₂` correspond à un équilibre statique simplifié, avec des pistons à hauteur comparable et sans différence de charge hydrostatique ni perte. Dans une vraie presse, la charge et la géométrie du piston déterminent la **pression de travail requise** ; dénivellation, débit et frottements des joints modifient les mesures. La conservation idéale du volume et du travail ne garantit pas un rendement réel de 100 %. [1]

## Le principe de Pascal est antérieur à la presse de Bramah

La physique et la machine appartiennent à deux moments historiques différents. Les travaux de Pascal sur l'hydrostatique au XVIIe siècle ont contribué à établir qu'une variation de pression appliquée à un fluide confiné se transmet dans ce fluide. Les manuels modernes parlent de principe ou de loi de Pascal. Mais cette relation n'a pas produit automatiquement une presse industrielle utile. Une presse pratique nécessitait aussi :

- des cylindres capables de supporter la charge ;
- des pistons assez précis pour limiter les fuites ;
- des joints qui continuent à fonctionner lorsque la pression augmente ;
- des valves et conduits qui contrôlent le fluide ;
- un bâti capable de reprendre la réaction ;
- une fabrication assez précise pour conserver l'alignement.

La loi expliquait ce qui devait être possible. L'ingénierie devait empêcher les fuites.

### Le brevet de Bramah de 1795 a transformé le principe en machine

Le brevet britannique n° 2045 de Joseph Bramah est daté du **31 mars 1795**. Son titre décrit des méthodes permettant de produire et d'appliquer un degré plus important de puissance à des appareils mécaniques. Sheffield Museums présente la presse hydraulique comme l'invention la plus célèbre de Bramah, confirme le brevet de 1795 et indique qu'une presse Bramah entra en service à la Tour de Londres en 1806.

Elle marque un jalon documenté de brevet et de machine en Angleterre. Ce n'est ni la date à laquelle Pascal a découvert le comportement des fluides, ni l'affirmation que toute l'hydraulique serait née en Grande-Bretagne. Séparer les deux réalisations rend l'histoire plus précise.

### L'étanchéité était l'un des problèmes les plus difficiles

La haute pression révèle immédiatement la moindre mauvaise liaison. Une presse peut être mathématiquement correcte et néanmoins inutilisable si le fluide fuit autour du piston. Les sources historiques associent Henry Maudslay, qui travaillait pour Bramah, à des améliorations de l'étanchéité de la presse. Le *Dictionary of National Biography* du XIXe siècle lui attribue un collier de cuir auto-serrant lié à la presse hydraulique, tandis que l'historien moderne des brevets Brian Spear note qu'il n'est pas totalement clair comment répartir le rôle inventif principal entre Bramah et Maudslay pendant le développement.

La leçon d'ingénierie est importante. La célèbre équation n'était pas toute l'invention. Un joint qui serre davantage à mesure que la pression tente de faire fuir le fluide peut transformer un principe prometteur en machine pratique.

**L'histoire du joint mérite une nuance :** le **brevet no 2045 de Bramah, en 1795**, présentait déjà une forme de joint en cuir en coupelle. Le *Dictionary of National Biography*, citant un témoignage ultérieur de James Nasmyth, **attribue à Henry Maudslay une amélioration par collier de cuir auto-serrant, remplaçant le joint du brevet**. Il faut distinguer le document d'époque de cette attribution d'atelier postérieure ; Maudslay n'a pas inventé seul toute la presse. [6]

## Ce qui se passe réellement pendant un cycle de pressage

Une presse hydraulique est un système, pas simplement deux pistons reliés par de l'eau. Un cycle typique :

1. Une pompe envoie du fluide hydraulique depuis un réservoir vers le côté actif du cylindre.
2. Le débit déplace le vérin vers la pièce.
3. Lorsque le vérin rencontre une résistance, la pression augmente.
4. Cette pression appliquée à la surface du piston produit la force de pressage.
5. Le bâti reprend la réaction structurelle égale et opposée.
6. Les valves déterminent si la pression est maintenue, relâchée ou redirigée.
7. Le vérin revient lorsque le circuit permet au fluide de quitter la chambre active.

La pompe fournit le **débit**. La résistance au débit permet à la **pression** de monter. Le cylindre convertit cette pression en **force**. Confondre ces trois grandeurs est l'une des façons les plus rapides de mal comprendre l'hydraulique.

### Un manomètre ne lit pas directement la force de la presse

Un manomètre indique normalement la pression du fluide. La force doit encore être calculée à partir de la pression et de la surface effective du piston : `F ≈ P × A` Par exemple, 20 MPa appliqués à une surface effective de 0,005 m² donnent une force idéale de : `20 000 000 Pa × 0,005 m² = 100 000 N`, soit environ 100 kN avant les effets réels.

Mais une lecture de pression ne certifie pas toute la presse. Le bâti, le cylindre, les raccords, les flexibles, les plateaux, l'outillage et la mise en place de la pièce ont chacun leurs propres limites. Un système peut atteindre une pression qu'un autre composant ne peut pas supporter en sécurité. La capacité nominale est donc une propriété de la machine complète, et non un chiffre déduit d'un manomètre et d'un diamètre de cylindre.

### Les presses réelles perdent une partie de l'avantage idéal

Les équations des manuels décrivent une machine hydraulique idéale. Les systèmes réels ajoutent des pertes et des effets élastiques :

- frottement des joints ;
- frottement des guidages et appuis ;
- fuites internes ;
- dilatation des flexibles et cylindres ;
- compressibilité du fluide ;
- air emprisonné ;
- pertes de pression dans les valves ;
- rendement imparfait de la pompe ;
- déformation du bâti et de l'outillage.

Certaines pertes réduisent directement la force disponible. D'autres modifient surtout le mouvement, la réponse ou le rendement. Une bonne presse les prend en compte au lieu de présenter le rapport idéal des surfaces comme une force garantie.

## Les bulles d'air changent le comportement du système

On utilise un liquide parce qu'il est beaucoup moins compressible qu'un gaz dans des conditions hydrauliques normales. S'il reste une quantité importante d'air dans le circuit, une partie du mouvement d'entrée comprime d'abord cet air au lieu de déplacer immédiatement le piston de sortie. Le système devient plus « élastique ». La réponse est moins directe, davantage d'énergie élastique est stockée et le positionnement précis devient plus difficile.

C'est pourquoi la purge de l'air est importante. Cela explique aussi pourquoi remplacer le liquide par un gaz comprimé changerait le caractère de la machine, même si un gaz peut lui aussi transmettre une pression.

### Le bâti porte lui aussi la force

Lorsque le vérin pousse fortement une pièce, le reste de la machine doit reprendre la réaction correspondante. La force ne disparaît pas dans la pièce. Elle se referme à travers le bâti. Colonnes, axes, soudures, traverses, supports de table et plateaux font donc partie du chemin de charge. Une pièce décentrée peut introduire de la flexion et des efforts latéraux dans une structure conçue principalement pour la compression axiale. L'outillage peut projeter des fragments. Un support faible peut céder même si le cylindre reste sous sa pression nominale.

Le circuit hydraulique crée la force. La structure doit y résister.

## Un essai à basse pression avec des seringues montre le principe en sécurité

L'échange force-course peut être observé sans construire une presse d'atelier. Utilisez deux **seringues en plastique sans aiguille** de diamètres intérieurs nettement différents, un petit tube souple et de l'eau.

1. Reliez les seringues et remplissez le circuit d'eau.
2. Éliminez autant d'air emprisonné que possible.
3. Mesurez ou comparez les diamètres intérieurs des pistons.
4. Poussez à la main le petit piston et observez le grand.
5. Comparez approximativement les courses des deux pistons.
6. Recommencez doucement en utilisant la grande seringue comme entrée et observez l'inversion du rapport force-course.

<aside class="article-warning" role="note">

Le grand piston doit parcourir une distance plus courte pour un même volume déplacé. Il s'agit d'un modèle pédagogique à basse pression, pas d'une presse porteuse. N'ajoutez ni aiguille, ni gaz comprimé, ni récipient rigide sous pression, ni charge lourde, ni bridage improvisé.

</aside>

### Une presse d'atelier appartient à une autre catégorie d'objet

<aside class="article-warning" role="note">

Un modèle manuel à seringues produit une pression modeste et stocke peu d'énergie. Une presse d'atelier ou industrielle peut produire des forces capables d'écraser du métal, d'éjecter un outil ou de projeter du fluide à haute pression par une ouverture minuscule. L'OSHA identifie la zone de travail et les points de pincement comme des dangers majeurs des presses hydrauliques et exige une protection adaptée sur les machines professionnelles. Le CCOHS avertit également qu'un système hydraulique peut rester sous pression après arrêt et qu'un jet à haute pression provenant d'un très petit trou peut pénétrer la peau.

Une presse haute pression doit donc être traitée comme une **machine à capacité nominale**, pas comme une expérience scolaire agrandie. Respectez les limites du constructeur, les protections, les inspections et les procédures de dépressurisation. Ne recherchez jamais une fuite avec la main et ne laissez pas une charge reposer uniquement sur la pression hydraulique lorsque l'équipement exige un support mécanique.

</aside>

**Une injection de fluide à haute pression est une urgence médicale.** Un jet fin provenant d'un flexible ou raccord endommagé peut traverser la peau même si la blessure paraît insignifiante. Toute suspicion de pénétration de liquide hydraulique sous la peau exige **une évaluation médicale d'urgence immédiate**, sans attendre la douleur ou l'œdème. Ne jamais chercher une fuite avec les doigts ou la main nue. [10]

## Pourquoi les presses hydrauliques ont changé le travail industriel

Une presse à vis ou un levier peuvent eux aussi multiplier une force. L'hydraulique offrait un autre avantage. La pression pouvait être transmise par des conduites, la force appliquée progressivement sur une course contrôlée et un mécanisme d'entrée relativement compact agir sur un très grand piston. Cela a rendu les presses hydrauliques utiles pour :

- le formage et l'emboutissage profond des métaux ;
- le montage et l'emmanchement ;
- le compactage de matériaux ;
- l'extraction de liquides ;
- le moulage ;
- les essais ;
- le redressage ;
- le levage et le serrage dans des systèmes hydrauliques apparentés.

Le principe s'est étendu bien au-delà de la presse. Crics hydrauliques, freins, ponts élévateurs et engins lourds exploitent la même relation entre pression, surface, force et déplacement.

## Ce qu'il faut retenir

Une presse hydraulique ne crée pas de force à partir de rien. Elle transmet une variation de pression dans un liquide confiné et applique cette pression sur une surface plus grande. Dans le modèle idéal : `F₁ / A₁ = F₂ / A₂` et la conservation du volume donne : `A₁d₁ ≈ A₂d₂` Plus de force signifie donc moins de course.

Le principe de Pascal explique la physique du fluide. Le brevet de Bramah de 1795 marque la presse pratique dans les sources historiques. Joints, usinage précis, valves et structure ont rendu le principe industriellement utile. Et la distinction pratique la plus importante reste simple : **l'équation peut prévoir un rapport idéal de forces ; seule une machine correctement conçue et dimensionnée peut porter cette force en sécurité.**
