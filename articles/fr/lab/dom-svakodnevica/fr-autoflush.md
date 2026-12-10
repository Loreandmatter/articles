---
title: "AutoFlush — chasse automatique"
slug: "fr-autoflush"
conceptId: "autoflush-automatsko-ispitiranje"
description: "Un retrofit pratique de chasse d'eau sans contact avec capteur PIR, contrôleur compatible Arduino et servomoteur, liaison réversible, logique par états et protections ciblées contre l'humidité et les problèmes d'alimentation."
excerpt: "La difficulté d'une chasse automatique n'est pas de bouger le levier, mais de savoir quand l'utilisateur a vraiment terminé. Ce retrofit commence par la mécanique des toilettes, puis ajoute détection de mouvement, une seule chasse par visite et repli manuel."
legacyCategory: "dom"
era: "lab"
topic: "dom-svakodnevica"
subcategory: "kućni aparati"
year: 1965
region: "Asia"
country: "Japan"
originBasis: "documented-context"
originCountries: ["Japan"]
originCanonical: true
yearDisplay: "1965 — dépôt d'un système automatique de chasse détectant l'utilisateur par Minoru Teshima, de Tokyo ; des mécanismes automatiques plus anciens commandés par le siège existaient déjà"
originDisplay: "Japon — contexte tokyoïte d'un système automatique documenté détectant l'utilisateur, retenu ici comme jalon de chasse sans contact à capteur et non comme revendication d'invention exclusive"
tags: ["maison", "vie quotidienne", "méthodes modernes", "sécurité", "bricolage", "durabilité", "chasse automatique"]
coverImage: "/images/fr/lab/dom-svakodnevica/fr-autoflush/cover.webp"
coverImageAlt: "Mécanisme à servomoteur monté sur la poignée de chasse d'eau relié à un capteur de mouvement PIR mural pour rinçage automatique"
gallery: []
related: []
sources:
  - title: "Adafruit Learning System — PIR Motion Sensor"
    url: "https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor"
  - title: "Arduino Documentation — Servo Library"
    url: "https://docs.arduino.cc/libraries/servo/"
  - title: "Arduino Help Center — What power supply can I use with my Arduino board?"
    url: "https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board"
  - title: "Arduino Help Center — Troubleshoot servo motors"
    url: "https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors"
  - title: "Google Patents — US1249258A, Flushing Mechanism"
    url: "https://patents.google.com/patent/US1249258A/en"
  - title: "Google Patents — US2628363A, Automatic Toilet Flush Device"
    url: "https://patents.google.com/patent/US2628363A/en"
  - title: "Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets"
    url: "https://patents.google.com/patent/US3482268A/en"
  - title: "Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus"
    url: "https://patents.google.com/patent/US20120317709A1/en"
language: "fr"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "4k899QWsJwI"
  title: "Arduino Automatic Toilet Flush"
  description: "Vidéo associée à un prototype de chasse d’eau automatique piloté par Arduino. Le type de capteur, la séquence de déclenchement et le câblage de l’enregistrement n’ont pas été vérifiés indépendamment ; cette vidéo ne garantit pas la sécurité électrique en milieu humide et ne remplace ni une alimentation basse tension protégée ni une commande manuelle."
  url: "https://www.youtube.com/watch?v=4k899QWsJwI"
readTime: 10
howToHeading: "Comment construire un retrofit AutoFlush réversible"
---

<aside class="article-warning" role="note"><strong>Séparez la zone humide du secteur.</strong> Ce retrofit doit employer de l'électronique basse tension continue à proximité des toilettes. Ne placez ni adaptateur secteur exposé, ni câblage secteur, ni montage électrique non adapté dans le réservoir ou la zone d'éclaboussures. Testez d'abord le circuit à sec sur établi, coupez l'alimentation avant les travaux mécaniques, utilisez un boîtier résistant à l'humidité et respectez les règles locales d'électricité et de plomberie.</aside>

Une chasse sans contact semble être un projet de cinq minutes : pointer un détecteur de mouvement vers les toilettes, relier un servo au levier et demander au contrôleur de tirer la chasse lorsque la personne s'en va.

Le levier est en réalité la partie facile.

Les pannes agaçantes viennent de la **temporisation et de l'ajustement mécanique**. Un PIR peut cesser de signaler un mouvement alors que quelqu'un est encore assis sans bouger. Un servo peut tirer plus loin que nécessaire et bourdonner contre sa butée. Une alimentation trop faible peut redémarrer le contrôleur précisément lorsque le servo démarre. Et un retrofit « intelligent » ne l'est plus du tout si une batterie vide supprime aussi la chasse manuelle.

Un AutoFlush utile commence donc par une règle domestique : **les toilettes doivent continuer à fonctionner normalement lorsque l'électronique est éteinte.** Tout le reste se construit autour de cela.

## Commencez par les toilettes, pas par l'Arduino

Avant de choisir un angle de servo ou d'écrire du code, actionnez la chasse à la main, couvercle du réservoir retiré et alimentation totalement débranchée.

Observez ce que fait réellement la commande existante.

Certaines toilettes demandent un petit déplacement du levier. D'autres soulèvent davantage une chaîne ou un câble. Un bouton supérieur peut utiliser une liaison verticale. Un réservoir encastré ou une commande pneumatique peut être un mauvais candidat pour un simple retrofit à servomoteur de loisir.

Les premières mesures sont mécaniques :

- quelle pièce se déplace lors de la chasse ;
- dans quel sens ;
- quelle course est nécessaire pour déclencher la chasse de manière fiable ;
- si le mécanisme revient seul ;
- combien d'espace reste disponible pour un support et une liaison ; et
- si cette liaison peut être ajoutée sans bloquer la commande d'origine.

Ne concevez pas le servo pour « tirer le plus fort possible ». Faites-le reproduire uniquement le mouvement dont la chasse a déjà besoin.

## Un PIR détecte le mouvement, pas une présence garantie

Cette différence explique la plupart des chasses prématurées.

Un capteur infrarouge passif réagit à des **variations** d'énergie infrarouge entre ses éléments sensibles. Adafruit décrit le PIR comme un détecteur de mouvement : un corps chaud en déplacement produit la variation de signal utile. Une personne presque immobile peut donc paraître très différente au capteur de quelqu'un qui traverse son champ.

Une règle simple telle que « aucun mouvement détecté → tirer la chasse » peut provoquer des déclenchements prématurés. Un capteur PIR détecte les variations associées au mouvement ; une personne assise sans bouger peut donc cesser de produire de nouveaux signaux tout en restant présente aux toilettes. Selon la durée d'impulsion et les réglages de réarmement (retrigger) du module, la sortie du capteur finit par revenir à l'état inactif. L'absence de mouvement ne constitue donc pas une preuve fiable du départ de l'utilisateur ; la chasse prématurée survient précisément lorsque le contrôleur interprète l'absence de signal comme la certitude que la pièce est vide.

Une meilleure logique exige une suite d'événements. Le contrôleur doit d'abord obtenir suffisamment d'indices que les toilettes ont probablement été utilisées. Ce n'est qu'après avoir atteint cet état « en cours d'utilisation » qu'une période ultérieure de calme peut être interprétée comme un départ potentiel. La gestion d'états et les temporisations d'inactivité limitent considérablement les faux déclenchements, mais la logique logicielle ne peut à elle seule garantir une détection d'occupation parfaite si un unique capteur PIR est utilisé. Lorsque l'infrarouge passif seul s'avère insuffisant dans une pièce donnée, un signal indépendant — comme un contact de siège ou un détecteur d'occupation dédié — apporte une confirmation bien plus fiable.

La position du capteur compte également. Un PIR large orienté vers la porte peut détecter les personnes qui passent sans utiliser les toilettes. Un champ trop étroit peut manquer des mouvements utiles. La bonne position voit assez d'activité autour des toilettes sans transformer toute la pièce en zone de déclenchement.

## Construisez la logique autour d'une visite complète

Une version de loisir fiable peut être pensée en quatre états :

| État | Ce qu'attend le contrôleur |
| --- | --- |
| Repos | une activité crédible près des toilettes |
| En cours d'utilisation | une activité répétée ou continue confirmant une vraie visite |
| Vérification du départ | une période de calme testée après l'utilisation |
| Verrouillage | le servo termine une seule chasse et le système refuse une nouvelle commande jusqu'au reset |

Les durées exactes doivent être testées dans la vraie pièce ; aucune valeur universelle ne convient à tous les PIR et toutes les configurations.

L'ordre est essentiel. Une seconde de calme accidentelle ne doit pas devenir immédiatement une chasse. De même, un PIR qui reste actif ne doit pas générer plusieurs chasses. Le logiciel doit produire **une seule chasse par visite acceptée**, puis revenir au repos uniquement après la fin du mouvement et de la condition de réinitialisation.

## Ce qu'il faut

| Élément | Rôle | Remarque de sélection |
| --- | --- | --- |
| Contrôleur compatible Arduino | Lit le capteur et exécute la logique d'états | Choisissez une carte aux besoins d'alimentation documentés |
| Capteur PIR | Signale les variations d'activité infrarouge | Utilisez un module dont tension et comportement de retrigger sont documentés |
| Servomoteur de loisir | Déplace la commande de chasse existante | Dimensionnez-le selon la charge et la course réelles |
| Alimentation CC basse tension régulée | Alimente contrôleur et actionneur | Tenez compte du courant demandé par le servo |
| Boîtier résistant à l'humidité | Protège l'électronique de la condensation et des éclaboussures | Les entrées de câble comptent autant que le boîtier |
| Support et liaison amovible | Relient le servo au levier ou à la chaîne | La chasse manuelle doit rester disponible |
| Indicateur temporaire | Permet d'ajuster la logique sans vraie chasse | Une LED ou une sortie série suffit |

Le servo est souvent ce qui modifie le plan d'alimentation. Arduino indique que moteurs et servos peuvent demander bien plus de courant que la carte seule. Si le servo utilise une alimentation séparée, le signal de commande et le contrôleur doivent garder une référence électrique commune : les masses sont reliées, tandis que les alimentations positives sont dimensionnées pour leurs appareils respectifs.

## Comment construire un retrofit AutoFlush réversible

1. **Relevez le mouvement manuel.** Alimentation coupée, actionnez plusieurs fois la chasse et marquez la course minimale fiable du levier, de la chaîne ou de la liaison du bouton. Vérifiez que le mécanisme revient librement.
2. **Présentez la liaison du servo sans alimentation.** Placez le servo et une liaison facilement démontable dans le sens naturel de la chasse. La commande originale doit rester utilisable et la nouvelle liaison ne doit bloquer ni couvercle, ni vanne, ni arrêt d'eau.
3. **Câblez l'électronique sur établi sec.** Reliez le PIR à une entrée numérique documentée, le signal servo à une sortie prise en charge et vérifiez l'alimentation dans les documentations avant d'approcher la plomberie.
4. **Testez l'alimentation du servo sous charge.** Déplacez plusieurs fois le servo sur établi. Si la carte redémarre, si le servo tremble ou devient irrégulier, corrigez l'alimentation avant de continuer. Un condensateur ne remplace pas une source sous-dimensionnée.
5. **Implémentez une logique de visite.** Exigez d'abord une activité plausible pour entrer dans l'état « en cours d'utilisation ». Attendez ensuite une période de calme testée, générez une seule commande de chasse et verrouillez les commandes jusqu'à la fin du mouvement et du reset.
6. **Réglez le PIR sans actionner les toilettes.** Utilisez une LED ou des messages série pour voir quand le logiciel estime qu'une visite commence et se termine. Restez assis immobile, bougez normalement, levez-vous, passez devant la porte puis revenez. Ajustez orientation, sensibilité/retrigger disponibles et temporisation à partir de ces observations.
7. **Limitez les positions extrêmes du servo.** Liaison déconnectée ou légèrement couplée, augmentez la course uniquement jusqu'au point où la chasse s'enclenche de façon fiable. Arrêtez-vous là. Un servo qui force contre une butée bourdonne, consomme du courant et use la mécanique.
8. **Installez l'ensemble basse tension à l'abri.** Gardez électronique et connecteurs hors des trajectoires directes d'eau et de condensation, utilisez un boîtier adapté et acheminez la liaison de sorte que le couvercle puisse encore être retiré pour l'entretien.
9. **Testez les modes de panne avant usage sans surveillance.** Essayez personne immobile, faux déclenchement voisin, impulsions PIR répétées, blocage servo, coupure d'alimentation, redémarrage du contrôleur et chasse manuelle avec électronique éteinte. La commande manuelle doit rester fonctionnelle.
10. **Entretenez-le comme un mécanisme domestique.** Vérifiez régulièrement support, liaison, câbles, boîtier et alimentation. Une vis desserrée ou un capteur déplacé peut modifier le comportement sans changement logiciel.

Il s'agit volontairement d'une **méthode de mécanique et de logique**, pas d'un schéma de câblage universel. Numéros de broches, angles du servo, secondes d'attente et couple nécessaire dépendent du matériel et des toilettes réels.

## Dépanner les pannes agaçantes

| Symptôme | Cause probable | Première vérification |
| --- | --- | --- |
| La chasse part alors que quelqu'un est encore assis | Une période de calme est interprétée comme départ | Vérifiez que l'état « en cours d'utilisation » reste mémorisé et ajustez la logique de départ plutôt qu'un seul PIR LOW |
| La chasse part quand quelqu'un passe | Le champ du capteur couvre la porte ou trop de pièce | Réorientez/limitez le capteur ou exigez une preuve plus forte de visite |
| Aucune chasse après utilisation | Le capteur ne parcourt pas la séquence attendue | Observez les transitions PIR HIGH/LOW avec un indicateur avant de modifier le code servo |
| Plusieurs chasses | Pas de verrouillage ou mauvaise condition de reset | Autorisez une seule commande par visite acceptée |
| Le servo bourdonne en fin de course | La consigne pousse contre une butée mécanique | Réduisez la course ou changez la géométrie de liaison |
| Le contrôleur redémarre quand le servo bouge | La tension/courant chute sous charge | Vérifiez alimentation séparée, capacité, câblage et masse commune |
| Le levier manuel devient dur | La liaison précharge ou bloque la mécanique | Repositionnez support/liaison et rendez la course manuelle libre |

Ce tableau est plus utile qu'un « délai magique », car un même symptôme peut venir du capteur, de la logique, de l'alimentation ou de la mécanique.

## Gardez l'installation de salle de bains volontairement ennuyeuse

La meilleure version installée doit être moins spectaculaire que le prototype sur établi.

Utilisez de la basse tension continue côté toilettes. Gardez l'adaptateur secteur hors du réservoir et des éclaboussures. Breadboards, connecteurs exposés et fils volants n'ont rien à faire dans une installation permanente de salle de bains. Montez le servo de façon que la condensation ne puisse pas couler dessus, sauf si le composant est réellement prévu pour cet environnement.

Gardez aussi le retrofit réversible. Un support et une liaison démontables simplifient l'entretien, le remplacement du servo ou la suppression complète de l'automatisation sans endommager le mécanisme d'origine.

Les toilettes doivent fonctionner même pendant une coupure de courant. La chasse manuelle n'est donc pas une option de « secours » : elle fait partie des exigences de conception.

## Au quotidien, le but est surtout de ne pas déranger

Lorsque la course mécanique est correcte, le vrai test de qualité est que les utilisateurs finissent par ne plus remarquer le système.

Un bon montage doit :
- ignorer les passages ordinaires qui ne correspondent pas à une utilisation ;
- éviter de tirer la chasse sous une personne immobile ;
- tirer une seule fois après une vraie visite ;
- revenir à l'état prêt sans bourdonnement du servo ;
- supporter un redémarrage ou une coupure sans bloquer les toilettes ; et
- rester facile à essuyer et inspecter.

Si la géométrie de la pièce rend le PIR intrinsèquement peu fiable, n'ajoutez pas des délais toujours plus longs jusqu'à rendre le système imprévisible. Un autre capteur — distance, siège ou occupation dédiée — peut mieux convenir. L'architecture importe moins qu'un comportement fiable dans la vie quotidienne.

## La chasse automatique est plus ancienne qu'Arduino

La chasse automatique n'a pas commencé avec les microcontrôleurs.

Une demande de brevet américaine de **1915** décrivait un mécanisme d'après-chasse commandé par la pression du siège. Un autre dispositif automatique déposé en **1950** utilisait le fait de s'asseoir puis de se lever pour préparer et déclencher la chasse. Ce sont des prédécesseurs mécaniques, pas des systèmes sans contact.

Un ancêtre beaucoup plus proche des systèmes à capteur actuels apparaît dans un brevet déposé en **1965** par **Minoru Teshima, de Tokyo, Japon**. Son appareil détectait la présence d'un corps humain près du siège et actionnait la chasse après le départ de la personne. L'électronique était très différente d'un montage PIR + Arduino, mais l'idée de contrôle est familière : détecter l'utilisateur, reconnaître son départ, puis tirer la chasse.

Des brevets de retrofit ultérieurs ont combiné des capteurs externes et des actionneurs motorisés avec des toilettes manuelles existantes. La version DIY appartient à cette longue lignée d'adaptation plutôt qu'à l'invention d'un nouveau type de toilettes.

## Ce qu'il faut retenir

La partie utile d'AutoFlush n'est pas le servo. C'est la logique de décision et le fait que le retrofit respecte les toilettes déjà présentes.

Mesurez d'abord la mécanique. Traitez le PIR comme une preuve de mouvement, pas comme une présence garantie. Testez l'alimentation sur établi. Autorisez une seule chasse par visite acceptée. Gardez l'électronique en basse tension et protégée de l'humidité. Surtout, conservez la chasse manuelle.

Bien réalisé, le prototype devient ce qu'un bon projet pratique pour la maison et le quotidien devrait être : un petit confort qui gagne discrètement sa place au lieu de créer une nouvelle corvée.

## Sources

- [Adafruit Learning System — PIR Motion Sensor](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor)
- [Arduino Documentation — Servo Library](https://docs.arduino.cc/libraries/servo/)
- [Arduino Help Center — What power supply can I use with my Arduino board?](https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board)
- [Arduino Help Center — Troubleshoot servo motors](https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors)
- [Google Patents — US1249258A, Flushing Mechanism](https://patents.google.com/patent/US1249258A/en)
- [Google Patents — US2628363A, Automatic Toilet Flush Device](https://patents.google.com/patent/US2628363A/en)
- [Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets](https://patents.google.com/patent/US3482268A/en)
- [Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus](https://patents.google.com/patent/US20120317709A1/en)
