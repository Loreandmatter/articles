---
title: "Arquímedes y pi — cómo 96 lados atraparon un círculo entre dos números"
slug: "es-numero-pi-arquimedes"
conceptId: "arhimedov-broj-pi"
description: "Arquímedes no afirmó que pi fuera igual a 22/7. En Medición del círculo encerró la razón entre circunferencia y diámetro entre 223/71 y 22/7 usando polígonos inscritos y circunscritos de hasta 96 lados."
excerpt: "Un círculo no tiene esquinas, así que Arquímedes lo rodeó con figuras que sí las tenían. Al duplicar polígonos regulares de 6 a 96 lados convirtió una circunferencia curva en dos límites numéricos rigurosos."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: -250
yearDisplay: "c. 250 a. C. — fecha aproximada convencional para Medición del círculo de Arquímedes; la fecha exacta de composición es incierta"
region: "Europe"
country: "Italy"
originBasis: "documented-context"
originCountries: ["Italy"]
originDisplay: "Siracusa, Sicilia, actual Italia — contexto de la vida y obra matemática de Arquímedes; las aproximaciones a la razón del círculo existían mucho antes, por lo que este no es el origen de pi."
originCanonical: false
tags: ["ciencia", "matemáticas", "geometría", "historia", "medición", "pi"]
coverImage: "/images/es/lore/nauka-otkrica/es-numero-pi-arquimedes/cover.webp"
coverImageAlt: "Polígonos geométricos que se aproximan a la circunferencia de un círculo"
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
language: "es"
dateCreated: "2026-06-21T00:00:00.000Z"
dateUpdated: "2026-09-20T00:00:00.000Z"
video:
  youtubeId: "DLZMZ-CT7YU"
  title: "Cómo calcular pi: el método de Arquímedes"
  description: "El vídeo educativo citado por OEIS bajo el nombre mathematicsonline explica cómo aproximar pi mediante polígonos inscritos y circunscritos a una circunferencia: sus perímetros proporcionan cotas inferior y superior. Ilustra el principio asociado a Arquímedes, pero no demuestra cada paso de su cálculo histórico."
  url: "https://www.youtube.com/watch?v=DLZMZ-CT7YU"
featured: false
readTime: 12
---

Arquímedes no escribió 3,14159265. No disponía de notación decimal, trigonometría moderna ni del símbolo π. Hizo algo más interesante. Tomó un círculo —una figura cuyo borde curvo es difícil de medir directamente— y colocó un polígono regular dentro y otro fuera. El perímetro interior tenía que ser demasiado corto. El exterior, demasiado largo. Si ambos podían calcularse, la circunferencia verdadera no tenía otro lugar donde estar.

Cuando Arquímedes llegó a polígonos de **96 lados**, el intervalo era suficientemente estrecho para el famoso resultado conservado en *Medición del círculo*:

[
223/71 < π < 22/7
]

o, en forma de números mixtos,

[
3 + 10/71 < π < 3 + 1/7.
]

La palabra clave es **entre**. Arquímedes no dijo que π fuera igual a 22/7.

## Pi ya era antiguo antes de Arquímedes

Las personas trabajaban con círculos muchos siglos antes de que Arquímedes viviera en Siracusa en el siglo III a. C. Las matemáticas egipcias y mesopotámicas conservan aproximaciones prácticas mucho más antiguas de las relaciones del círculo. La historia de π de MacTutor menciona, por ejemplo, valores equivalentes a aproximadamente 3,16 en Egipto y 25/8, o 3,125, en tradiciones mesopotámicas. Por tanto, el logro de *Medición del círculo* no fue descubrir que los círculos tienen una razón característica ni inventar π como concepto. Lo que cambió fue el tipo de afirmación.

En lugar de decir que un número cómodo era una buena aproximación, Arquímedes construyó un **límite inferior demostrable y un límite superior demostrable**. No necesitaba conocer el valor exacto para saber dónde no podía estar. Ese cambio —de una estimación útil a un intervalo controlado— resulta sorprendentemente moderno.

## El círculo quedó atrapado entre dos perímetros

Imagine un hexágono regular inscrito en un círculo. Sus seis vértices tocan la circunferencia, pero sus lados rectos cortan los arcos. Su perímetro tiene que ser menor que la circunferencia.

Ahora imagine otro hexágono regular alrededor del mismo círculo, con cada lado tangente a él. Ese perímetro exterior tiene que ser mayor.

La lógica es inmediata:

**perímetro del polígono interior < circunferencia < perímetro del polígono exterior**

Si el círculo tiene diámetro (d), dividir toda la desigualdad por (d) proporciona límites inferior y superior para la razón entre circunferencia y diámetro: lo que hoy llamamos π. Con solo seis lados, la trampa es ancha. En notación moderna, el hexágono regular inscrito da un límite inferior de 3, mientras que el circunscrito da un límite superior de aproximadamente 3,4641. Pero Arquímedes no se detuvo ahí.

Fue bisecando los ángulos pertinentes y, en la práctica, duplicando el número de lados:

**6 → 12 → 24 → 48 → 96**

A medida que los lados se hacían más cortos, ambos perímetros se ceñían cada vez más al círculo. El interior subía hacia la circunferencia; el exterior bajaba hacia ella.

## Noventa y seis lados hicieron el intervalo sorprendentemente pequeño

Con trigonometría moderna —que Arquímedes no tenía— el efecto se ve con claridad:

| Lados | Límite inscrito | Límite circunscrito |
|---:|---:|---:|
| 6 | 3,000000 | 3,464102 |
| 12 | 3,105829 | 3,215390 |
| 24 | 3,132629 | 3,159660 |
| 48 | 3,139350 | 3,146086 |
| 96 | 3,141032 | 3,142715 |

El verdadero π es aproximadamente 3,141593. Esta tabla es una reconstrucción moderna, no la notación de Arquímedes, pero muestra la geometría de forma muy clara. Cada duplicación aprieta más el número desconocido. El cálculo griego conservado no imprime estos valores decimales. Arquímedes trabajó con razones, construcciones geométricas y estimaciones racionales. Sus límites finales, (223/71) y (22/7), son algo más amplios que los perímetros ideales de polígonos de 96 lados calculados hoy, porque el cálculo antiguo también tenía que controlar aproximaciones de raíces cuadradas sin nuestras herramientas numéricas.

Eso no es una debilidad del método. Forma parte de su mérito.

## Lo más difícil no era dibujar los polígonos

Una imagen de polígonos cada vez más densos puede hacer que el método parezca casi trivial: añadir lados hasta que la figura se parezca al círculo. Pero parecerse no es demostrar, y dibujar 96 lados no era el principal problema matemático. Arquímedes debía calcular cómo cambiaban las longitudes al duplicar el número de lados. Esas relaciones producían repetidamente raíces cuadradas. Por ello necesitaba estimaciones superiores e inferiores fiables de cantidades irracionales, además de la geometría que conectaba un polígono con el siguiente.

El cálculo conservado comienza célebremente con límites para (√3), incluida la desigualdad

[
265/153 < √3 < 1351/780.
]

Los dos límites se verifican elevando enteros al cuadrado: `265² = 70225 < 70227 = 3 × 153²`, mientras que `1351² = 1825201 > 1825200 = 3 × 780²`. Por ello la primera fracción queda estrictamente por debajo de √3 y la segunda por encima, sin necesitar su expansión decimal.

Después tuvo que mantener correctamente la dirección de cada desigualdad a través de una cadena de cálculos. Si una estimación superior se volvía accidentalmente demasiado baja, o una inferior demasiado alta, el argumento dejaba de ser seguro: un límite superior debe permanecer por encima del valor real y uno inferior por debajo.

Por eso *Medición del círculo* no es solo un ejercicio de aproximación. Es un ejercicio de **control del error**.

## Por qué 22/7 no es «el valor de π de Arquímedes»

La fracción (22/7) está tan asociada a Arquímedes que a menudo se presenta como si hubiera afirmado

[
π = 22/7.
]

Eso invierte el significado de su resultado.

Arquímedes demostró que

[
π < 22/7.
]

La fracción es un **límite superior**, no una igualdad. Del mismo modo, (223/71) es un límite inferior.

En decimales:

- (223/71 ≈ 3,140845)
- (π ≈ 3,141593)
- (22/7 ≈ 3,142857)

Todo el intervalo mide solo unos **0,002012**, aproximadamente el 0,064 % de π. Para un cálculo realizado mediante geometría griega, razones y raíces cuadradas controladas a mano, es una trampa extraordinariamente estrecha.

La amplitud del intervalo se puede comprobar también **de forma exacta, sin decimales**: `22/7 − 223/71 = (1562 − 1561)/497 = 1/497`. El valor 0,002012 es solo una expresión decimal redondeada de esa diferencia racional exacta.

El método de Arquímedes es, por tanto, mucho más sofisticado que memorizar 22/7. La idea no es una fracción conveniente, sino saber **a qué lado de la verdad se encuentra cada fracción**.

## «Método de agotamiento» es una abreviatura útil, pero no toda la historia

El cálculo de π suele describirse simplemente como «método de agotamiento». La expresión es común, pero puede ocultar una distinción importante. La *Medición del círculo* conservada contiene solo tres proposiciones. En la primera, Arquímedes demuestra un resultado sobre el **área** del círculo mediante un argumento indirecto de límites tradicionalmente llamado método de agotamiento. La tercera proposición contiene la famosa **acotación numérica de la razón entre circunferencia y diámetro** mediante polígonos inscritos y circunscritos de hasta 96 lados. Ambas técnicas pertenecen a una tradición griega más amplia de controlar magnitudes curvas mediante figuras poligonales, pero no son exactamente el mismo procedimiento.

Los historiadores también señalan que «método de agotamiento» es una denominación posterior y puede inducir a error si sugiere que Arquímedes iba retirando literalmente piezas hasta que no quedaba nada. La demostración antigua del área es un argumento geométrico indirecto; el cálculo de π es una secuencia explícita de límites numéricos. Por eso, para el caso concreto de los polígonos de 96 lados, es más preciso hablar de aproximación o acotación poligonal de Arquímedes.

## Una reconstrucción moderna muestra la idea sin fingir que es matemática antigua

La lógica puede mostrarse con compás, regla y calculadora, siempre que se mantengan separados el cálculo moderno y la notación antigua.

Dibuje un círculo de radio 10 cm. Un hexágono regular inscrito tiene seis lados de 10 cm, de modo que su perímetro es 60 cm. La circunferencia tiene que ser mayor que 60 cm. Como el diámetro es 20 cm,

[
π > 60/20 = 3.
]

Un cálculo trigonométrico moderno para el hexágono circunscrito da un perímetro de aproximadamente 69,282 cm, por lo que

[
π < 69,282/20 ≈ 3,4641.
]

Ese primer intervalo es pobre, pero está garantizado. Al repetir la construcción con 12, 24, 48 y 96 lados, la separación se estrecha rápidamente.

La demostración no pretende reproducir línea por línea el cálculo original de Arquímedes. Enseña la estructura de la idea: **sustituir una medición curva difícil por dos mediciones rectilíneas más fáciles que se acercan desde lados opuestos**.

## El texto conservado es más corto y más extraño que la leyenda

*Medición del círculo*, tal como ha llegado hasta nosotros, es una obra brevísima de solo tres proposiciones. La Mathematical Association of America, al comentar la edición de John Wallis del siglo XVII, identifica precisamente esos tres resultados conservados: una relación entre el área del círculo y un triángulo rectángulo, una razón de áreas y los límites superior e inferior de la razón entre circunferencia y diámetro.

Pero la historia textual complica la imagen. Los especialistas han señalado que el texto griego conservado puede no representar la obra original completa. Autores posteriores citan resultados arquimedianos sobre la medición del círculo que no aparecen en las tres proposiciones conservadas, y el texto pasó durante siglos por copias, comentarios y traducciones. Por tanto, hacen falta dos tipos de cautela.

Podemos atribuir con confianza los famosos límites a la tradición textual arquimediana. Hay que ser más prudentes al dar una fecha exacta de composición, asumir que el orden conservado es original o afirmar que cada paso intermedio ha llegado exactamente como Arquímedes lo escribió por primera vez. Por eso **c. 250 a. C.** funciona mejor como marcador histórico aproximado que como el año en que «se descubrió π».

## Por qué este cálculo sigue importando

El legado más evidente es numérico: Arquímedes produjo excelentes límites para π. El legado más profundo es metodológico. Convirtió un objeto difícil de medir directamente en un problema de magnitudes calculables y comparables. Obligó a la respuesta desconocida a permanecer entre dos respuestas conocidas. Controló la dirección de cada aproximación. Y terminó afirmando exactamente lo que justificaba el cálculo, sin convertir una aproximación en una igualdad.

Ese patrón va mucho más allá de la geometría del círculo. El análisis numérico, los métodos de intervalos, las estimaciones de error y la aproximación rigurosa dependen de la misma disciplina intelectual: un resultado aproximado se vuelve mucho más poderoso cuando se puede decir **cuánto podría equivocarse y a qué lado del valor verdadero se encuentra**. Arquímedes no dio al mundo la última cifra decimal de π.

Le dio algo más duradero: una forma de acercarse a un número sin fingir que una aproximación es exacta.

## Fuentes

- [Mathematical Association of America — Archimedes, as Translated by John Wallis](https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis)
- [MacTutor — Archimedes and π](https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/)
- [MacTutor — A history of Pi](https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/)
- [MacTutor — Archimedes biography](https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/)
- [University of Miami — Archimedes and Pi](https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf)
- [MAA Convergence — Gaussian Guesswork](https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf)
- [SCIAMVS — Measurement of the Circle in Arabic](https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf)
