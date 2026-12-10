---
title: "Mur Trombe — Chauffage solaire passif"
slug: "fr-mur-de-trombe"
conceptId: "trombov-zid"
description: "Guide technique fondé sur les preuves sur le mur Trombe : physique du déphasage thermique, calcul de l'épaisseur, thermosiphon inverse nocturne et ombrage."
excerpt: "Un mur Trombe stocke l'énergie solaire puis en libère une partie. Déphasage, vitrages, pertes, ventilation et ombrage sont propres au matériau, au climat et au projet."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1881
yearDisplay: "1881 — brevet américain d'Edward S. Morse pour un dispositif de chauffage et de ventilation solaire ; pas la date de la forme Trombe-Michel ultérieure"
region: "North America"
country: "United States"
originBasis: "documented-context"
originCountries: ["United States"]
originDisplay: "États-Unis · 1881 · précurseur documenté par le brevet Morse ; le développement ultérieur du mur accumulateur est associé à la France"
originCanonical: true
tags: ["construction", "énergie", "méthodes traditionnelles", "matériaux naturels", "matériaux de construction", "confort thermique"]
coverImage: "/images/fr/lore/gradnja-energija/fr-mur-de-trombe/cover.webp"
coverImageAlt: "Mur de Trombe avec barrière vitrée sur la façade sud"
gallery: []
related: []
video:
  youtubeId: "ssbFioLX_Os"
  title: "Mur Trombe — Démonstration vidéo"
  description: "Vidéo liée sur le chauffage solaire passif par mur Trombe ; les séquences originales et les performances thermiques n'ont pas été vérifiées de manière indépendante. L'efficacité dépend du vitrage, de la masse thermique et de l'ombrage. La modification de murs porteurs exige une étude technique."
  url: "https://www.youtube.com/watch?v=ssbFioLX_Os"
language: "fr"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-26T00:00:00.000Z"
featured: false
readTime: 8
sources:
  - title: "Edward S. Morse — U.S. Patent 246,626, Warming and ventilating apartments by the sun's rays (1881 precursor)"
    url: "https://patents.google.com/patent/US246626A/en"
  - title: "Canadian Centre for Architecture — In absence of... false starts (history of the French Trombe wall development)"
    url: "https://www.cca.qc.ca/en/articles/73106/in-absence-offalse-starts"
  - title: "U.S. Department of Energy — ZEB Technologies: Passive Design Techniques (thermal mass)"
    url: "https://www.energy.gov/cmei/buildings/zeb-technologies-passive-design-techniques"
  - title: "U.S. Department of Energy / Los Alamos National Laboratory — Sustainable Design Guide, Chapter 4 (Trombe wall and shading)"
    url: "https://www.energy.gov/sites/prod/files/2013/12/f5/sustainable_guide_ch4.pdf"
  - title: "ScienceDirect / Renewable and Sustainable Energy Reviews — A review on the application of Trombe wall system in buildings"
    url: "https://doi.org/10.1016/j.rser.2016.12.003"
  - title: "OSTI / NREL — Trombe Walls in Low-Energy Buildings: Practical Experiences; Preprint"
    url: "https://www.osti.gov/biblio/15009462"
  - title: "Whole Building Design Guide — Passive solar heating"
    url: "https://www.wbdg.org/resources/passive-solar-heating"
  - title: "Australian Government — YourHome, glazing U-value and solar heat gain"
    url: "https://www.yourhome.gov.au/passive-design/glazing"
---

<aside class="article-warning" role="note">
**Sécurité structurelle et physique du bâtiment.** Un mur Trombe est un composant lourd qui modifie la descente de charges, la résistance au vent et l'étanchéité à l'air de l'enveloppe. Ne réalisez jamais de percements dans des murs porteurs et n'installez pas de baies vitrées de façade sans validation par un bureau d'études structure et thermique. L'absence d'ombrage estival peut provoquer des températures intérieures supérieures à 45 °C et la casse thermique du vitrage.
</aside>

Le mur Trombe constitue une référence du **chauffage solaire passif à gain indirect**. Contrairement au gain direct par de grandes baies vitrées (qui entraîne fréquemment des éblouissements visuels et des pointes de surchauffe de l'air en milieu de journée), le mur Trombe interpose une paroi lourde à forte inertie thermique entre le vitrage extérieur et la pièce de vie.

La paroi capte le rayonnement solaire pendant le jour, emmagasine les calories dans son matériau dense, puis les restitue lentement par rayonnement à l'intérieur du logement au cours de la nuit, selon un déphasage thermique calculé.

Le concept initial a été breveté dès 1881 par le polymathe américain Edward S. Morse (brevet US 246,626). C'est à la fin des années 1950 et dans les années 1960 que le professeur Félix Trombe et l'architecte Jacques Michel ont développé et concrétisé le dispositif à Odeillo (Pyrénées-Orientales), donnant naissance au modèle architectural contemporain.

## Physique du fonctionnement : déphasage et propagation de l'onde thermique

L'intérêt fondamental du mur Trombe repose sur le phénomène de **déphasage thermique** ($\Delta t$) — le retard avec lequel une onde de chaleur traverse un corps solide.

Lorsque le rayonnement solaire direct traverse le vitrage extérieur, il frappe la face sombre du mur (dotée d'un pouvoir d'absorption $\alpha \ge 0,85\text{--}0,95$). Par une belle journée d'hiver, cette face extérieure atteint facilement 60 °C à 75 °C. La chaleur se propage ensuite lentement vers l'intérieur par conduction pure.

```
Coupe schématique d'un mur Trombe :
Soleil bas d'hiver
       │
       ▼
[Double vitrage extérieur] ──► Lame d'air (5–10 cm) ──► [Surface sombre absorbante]
                                                                  │
                                                                  ▼ (Conduction lente à travers la masse)
[Masse murale 30–40 cm: exemple, pas de règle universelle]
                                                                  │
                                                                  ▼ (Rayonnement doux la nuit)
=> Délai thermique dépend de la météo et des matériaux
```

La vitesse de propagation de l'onde thermique dépend de la **diffusivité thermique** ($\alpha$) du matériau :

$$\alpha = \frac{k}{\rho \cdot C_p}$$

où $k$ est la conductivité thermique ($\text{W/(m}\cdot\text{K)}$), $\rho$ la masse volumique ($\text{kg/m}^3$) et $C_p$ la capacité thermique massique ($\text{J/(kg}\cdot\text{K)}$).

Pour un cycle nycthéméral de 24 heures, le temps de déphasage ($\Delta t$) pour une épaisseur $L$ s'établit selon :

$$\Delta t \approx \frac{L}{2} \sqrt{\frac{T_0}{\pi \alpha}}$$

avec $T_0 = 86\,400\text{ secondes}$ (24 heures).

Pour du béton banché ou de la brique pleine ($\alpha \approx 6,5\text{--}7,5 \times 10^{-7}\text{ m}^2/\text{s}$), chaque centimètre d'épaisseur engendre 18 à 20 minutes de retard thermique.

| Épaisseur du mur (Béton plein / Brique pleine) | Déphasage thermique résultant | Restitution dans la pièce (pour un pic solaire à 13h) |
|---|---|---|
| **15–20 cm (exemple)** | Environ 4–6 h dans le modèle retenu | Pas systématiquement trop précoce selon le bâtiment |
| **30–40 cm (illustration, non optimal partout)** | Environ 8–12 h pour la diffusivité choisie | Pas d'horaire garanti 21h–01h ni de température intérieure fixe |
| **Plus de 50 cm (exemple)** | Retard et atténuation accrus | Nécessite une analyse des gains et pertes du système |

Le déphasage de 8–12 h est un **exemple idéalisé**, non une promesse d'heures de chauffe. Le matériau, le soleil, le vitrage, les pertes et le montage commandent le résultat.

## Typologies : mur non ventilé ou mur ventilé

On distingue deux variantes de conception :

### 1. Mur Trombe non ventilé (paroi rayonnante pure)
Le mur est totalement aveugle, sans ouvertures vers la pièce. Le transfert calorifique s'opère uniquement par conduction au travers du matériau lourd, puis par rayonnement infrarouge basse température depuis la face interne.
- **Limite :** Le transfert de chaleur est continu et dépend des conditions; la pièce n'attend pas nécessairement huit heures tout apport thermique.
- **Inconvénient :** Pas de chauffage immédiat pendant la journée ; l'espace intérieur doit attendre la traversée de la masse.

### 2. Mur Trombe ventilé (boucle convective par thermosiphon)
Des orifices de ventilation sont ménagés en haut et en bas de la paroi. L'air emprisonné dans la lame de 5 à 10 cm entre le vitrage et le mur s'échauffe très vite. Sa densité diminuant, il s'élève et pénètre sous le plafond par l'évent supérieur, aspirant par l'évent inférieur l'air plus frais au ras du sol (thermosiphon).
- **Avantages :** Les évents peuvent anticiper l'apport d'air chaud, sans délai garanti de 45–60 minutes après l'aube.

### Le piège : le thermosiphon inverse nocturne

Les murs ventilés comportent un risque critique de défaillance : le **thermosiphon inverse nocturne**.

Durant les nuits d'hiver gélives, le vitrage extérieur se refroidit violemment. L'air dans la lame se refroidit, devient très dense et chute vers le bas. Si les évents restent ouverts sans obstacle, le flux s'inverse : l'air glacial du vitrage s'écoule par le bas sur le plancher de la pièce, tandis que l'air chaud du plafond est aspiré par le haut et se refroidit contre la vitre.

```
Thermosiphon inverse nocturne (Déperdition calorifique majeure) :
[Vitrage extérieur gelé] ◄── Air chaud du plafond aspiré par l'évent haut
       │
       ▼ (L'air se refroidit brutalement et chute)
Air glacial déversé sur le plancher par l'évent bas ──► Chute thermique immédiate
```

> **Protection nocturne :** Les évents vers la pièce requièrent des fermetures ou clapets validés. Des films improvisés ne garantissent pas la conformité incendie, fumée, étanchéité ou entretien.

## Qualité du vitrage et déperditions de l'enveloppe

Un simple vitrage peut perdre beaucoup de chaleur la nuit mais ne rend pas systématiquement négatif le bilan annuel. Analyser climat, soleil, surface, vitrage et fonctionnement ensemble.

Les règles de l'art imposent :
- **Vitrage isolant à gain solaire approprié :** Choisir en tenant compte du **coefficient U et du facteur solaire g/SHGC**. Certains Low-E limitent aussi l'apport solaire utile ; argon et U ≤1,2–1,4 ne sont pas des règles universelles.
- **Volets roulants isolants nocturnes :** Déployés au coucher du soleil, ils réduisent de moitié les déperditions radiatives nocturnes.

## Protection contre la surchauffe estivale

Sans masques solaires saisonniers, un mur plein sud se transforme en été en un piège à calories invivable.

1. **Ombrage saisonnier :** Dimensionner pour la latitude, l'orientation, la course du soleil et les ombres voisines ; une casquette fixe ne garantit pas l'ombre totale durant des mois.
2. **Extraction estivale :** Un dispositif extérieur étudié peut éliminer de la chaleur, mais n'assure pas automatiquement un air plus frais ni une circulation sûre en cas d'incendie.

## Résolution des désordres sur chantier

| Problème constaté | Cause technique | Action corrective recommandée |
|---|---|---|
| **Courant d'air glacé au ras du sol la nuit** | Thermosiphon inverse : l'air refroidi de la lame d'air coule dans la pièce | Poser des clapets battants en film léger sur les évents hauts ou fermer manuellement les trappes au crépuscule. |
| **Surchauffe étouffante dans la pièce en été** | Absence de protection solaire ; rayonnement direct sur la paroi | Installer des brise-soleil horizontaux, stores bannes ou pergolas ; ouvrir les ouïes hautes vers l'extérieur. |
| **Le mur intérieur reste froid** | Soleil insuffisant, pertes, matériau, ombrage ou épaisseur | Faire évaluer le bilan complet; ne pas percer un mur porteur sans étude de structure et d'incendie. |
| **Poussière, insectes et buée dans la lame d'air** | Défaut d'étanchéité des menuiseries et absence d'accès pour l'entretien | Poser des grilles pare-insectes fines en inox sur les évents ; prévoir des châssis ouvrants pour le nettoyage des vitres. |
| **Fissuration du revêtement foncé sur le mur** | Dilatations thermiques extrêmes en période de stagnation (>75 °C) | Employer des peintures minérales au silicate haute température ; ménager des joints de fractionnement. |

## Conclusion

Le mur Trombe peut contribuer au chauffage passif avec une masse, un vitrage, des évents et un ombrage adaptés. Le retard de 8–12 heures reste un exemple physique, non une garantie.
