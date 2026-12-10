---
title: "Prueba de ADN MobileLAMP"
slug: "es-mobilelamp-dna-test"
conceptId: "mobilelamp-dna-test"
description: "MobileLAMP es un incubador isotérmico de código abierto alimentado por USB, con un BOM de 4,98 dólares en el estudio PLOS ONE de 2026. El hardware puede reproducirse y comprobarse térmicamente; una prueba diagnóstica válida sigue necesitando controles, validación, calidad y contexto clínico."
excerpt: "Lo llamativo no es que el diagnóstico molecular haya pasado a costar cinco dólares. Lo que cuesta 4,98 dólares es una parte estrecha del sistema: incubación portátil estable. Ensayo, muestra, controles, contaminación e interpretación siguen siendo problemas separados."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "diagnostika"
year: 2026
region: "Europe"
country: null
originCountries: ["Ireland", "United Kingdom"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2026 — el artículo de MobileLAMP se publicó el 16 de abril de 2026 con afiliaciones de autores en Irlanda y Reino Unido; es un hito de MobileLAMP, no el origen del método LAMP"
originDisplay: "Irlanda y Reino Unido — contexto documentado de afiliaciones de la colaboración MobileLAMP; no se infiere un país exclusivo de invención a partir de afiliaciones"
tags: ["salud", "cuidados", "métodos modernos", "diagnóstico", "hazlo tú mismo", "seguridad", "conocimiento"]
coverImage: "/images/es/lab/zdravlje-nega/es-mobilelamp-dna-test/cover.webp"
coverImageAlt: "Prueba de ADN MobileLAMP"
gallery: []

sources:
  - title: "Notomi T, et al. Loop-mediated isothermal amplification of DNA. Nucleic Acids Res. 2000;28(12):E63."
    url: "https://pubmed.ncbi.nlm.nih.gov/10871386/"
  - title: "Mori Y, Notomi T. Loop-mediated isothermal amplification (LAMP): a rapid, accurate, and cost-effective diagnostic method for infectious diseases. J Infect Chemother. 2009;15(2):62-69."
    url: "https://pubmed.ncbi.nlm.nih.gov/19396514/"
  - title: "Bhupathi M, et al. MobileLAMP: A low-cost, portable incubation device for isothermal nucleic acid amplification. PLOS ONE. 2026;21(4):e0346874."
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874"
  - title: "WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis"
    url: "https://www.who.int/publications/i/item/9789240107984"
  - title: "WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection"
    url: "https://tbksp.who.int/en/node/3075"
  - title: "WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics"
    url: "https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics"
  - title: "WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0"
    url: "https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual"
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UJE9SBMrh20"
  title: "Loop Mediated Isothermal Amplification (LAMP Protocol Explained)"
  description: "Vídeo relacionado titulado Loop Mediated Isothermal Amplification (LAMP Protocol Explained). No se han verificado la grabación, el presentador, los detalles del método ni la demostración. Explica un principio de amplificación de ácidos nucleicos en laboratorio, pero no valida el prototipo MobileLAMP como diagnóstico doméstico o clínico. Calidad de muestras, controles de contaminación, rendimiento y autorización regulatoria requieren pruebas independientes."
  url: "https://www.youtube.com/watch?v=UJE9SBMrh20"
related: []
readTime: 12
howToHeading: "Cómo construir y comprobar térmicamente el hardware MobileLAMP"
---


<aside class="article-warning" role="note"><strong>MobileLAMP es un dispositivo de incubación, no una prueba médica autónoma.</strong> El procedimiento práctico termina en el montaje del hardware y la comprobación térmica con material no biológico. No describe pruebas con muestras humanas o animales, manipulación de patógenos, preparación de muestras clínicas, diseño de cebadores, mezcla de reactivos diagnósticos ni interpretación de un cambio de color como diagnóstico. Una prueba molecular real requiere un ensayo validado para la diana, controles adecuados, control de contaminación, bioseguridad, garantía de calidad, personal formado y la autorización regulatoria pertinente. El bloque térmico puede causar quemaduras y un montaje eléctrico deficiente puede sobrecalentarse o fallar.</aside>

La cifra que llama la atención es:

**4,98 dólares.**

Ese es el coste de componentes declarado para el prototipo MobileLAMP en el artículo de PLOS ONE de 2026. También es la cifra más fácil de interpretar mal. El estudio no demostró que un diagnóstico molecular completo cueste 4,98 dólares. Demostró que una parte muy concreta del sistema —un dispositivo portátil capaz de mantener un pequeño tubo cerca de una temperatura isotérmica elegida— podía construirse con ese coste de componentes.

Un calentador puede ser barato. Pero la temperatura es solo una condición de la reacción. El aparato no sabe si la muestra se obtuvo correctamente, si los reactivos pertenecen al ensayo correcto, si el control negativo se contaminó ni si una señal positiva tiene significado clínico. Un diagnóstico fiable es una cadena de hardware, química del ensayo, muestra, controles, gestión de contaminación, calidad, interpretación y validación.

MobileLAMP abarata una sola pieza de esa cadena.

## Un incubador de cinco dólares no es una prueba diagnóstica de cinco dólares

MobileLAMP se entiende mejor como una pequeña fuente de calor controlada.

Su trabajo es:
- sostener un microtubo;
- calentarlo en un intervalo típico de LAMP;
- vigilar la temperatura con un termistor;
- funcionar con 5 V USB; y
- hacerlo con componentes sencillos.

Eso ya tiene valor. LAMP interesa porque puede amplificar a una temperatura constante, sin el ciclo térmico repetido de PCR. Pero abaratar el calentador no elimina el resto.

Los **4,98 dólares** no incluyen ensayo validado, reactivos, preparación de muestra, controles positivos y negativos, control de contaminación, sistema de calidad, personal, validación clínica, residuos ni requisitos normativos.

La pregunta útil no es «¿puedo hacer un test de ADN por cinco dólares?», sino:

**«¿Qué problema resolvió exactamente el hardware de cinco dólares?»**

## Qué resuelve realmente MobileLAMP

El trabajo de 2026 aborda un cuello de botella concreto: un ensayo isotérmico sigue necesitando mantener la reacción a temperatura estable.

El diseño combina:
- controlador W1209;
- termistor;
- alimentación USB de 5 V;
- cartucho calefactor de impresora FDM;
- bloque de aluminio;
- elemento de carga de 100 ohmios en la configuración publicada con batería externa;
- fijación de 3 mm; y
- **siete piezas impresas en 3D**.

El bloque aloja **un solo tubo**.

El prototipo **no tiene tapa calefactada**.

Eso tiene consecuencias prácticas. Los controles y las muestras no se convierten mágicamente en una serie automatizada: la capacidad de un solo tubo obliga a pensar el flujo de trabajo por separado. La ausencia de tapa calefactada también significa que el dispositivo no reproduce todas las funciones de equipos de laboratorio más completos. Ninguna de esas limitaciones invalida el concepto; simplemente define con precisión qué parte del sistema resuelve.

Esas limitaciones muestran su identidad: incubador mínimo, no analizador molecular integrado.

## 2000 para LAMP y 2026 para MobileLAMP son hitos distintos

LAMP no nació en 2026. Notomi y colaboradores describieron el método en **2000**. La versión original utilizaba cuatro cebadores diseñados para reconocer seis regiones distintas de la secuencia objetivo y una polimerasa con desplazamiento de cadena. Los autores estaban afiliados a Eiken Chemical y la University of Tokyo, Japón. MobileLAMP llegó después.

El artículo se publicó el **16 de abril de 2026** y los autores tienen afiliaciones en Cork, Irlanda, y University of Cambridge, Reino Unido. Por ello el contexto histórico de este concepto es **2026 / Europa / Irlanda + Reino Unido**, sin inventar un único país exclusivo de invención a partir de afiliaciones.

## Cómo funciona LAMP sin exageraciones

PCR y LAMP amplifican ácidos nucleicos, pero resuelven de manera distinta la temperatura. PCR alterna temperaturas repetidamente. LAMP usa química de desplazamiento de cadena para amplificar en condiciones isotérmicas.

El método original de 2000 empleaba cuatro cebadores, seis regiones diana y estructuras de tallo y bucle (stem-loop). Variantes posteriores pueden añadir cebadores de bucle u otros elementos específicos del ensayo. La conclusión correcta no es «más cebadores = más especificidad».

**La especificidad pertenece al ensayo validado completo.**

Diseño de cebadores, diana, matriz, contaminación, química, controles y lectura importan.

## Qué demostró realmente el artículo de 2026

El trabajo utilizó **dianas sintéticas** de SARS-CoV-2 y *Salmonella enterica* serovar Typhi. Para SARS-CoV-2 probó **602, 6.022 y 60.221 copias/µL**, por duplicado y con un control sin molde, comparando incubación en MobileLAMP y en un termociclador comercial. Para *S. Typhi*, la demostración utilizó una diana sintética STY1607 a **60.221 copias/µL**.

La incubación experimental fue de **60 minutos**. Estos números no establecen sensibilidad clínica, especificidad clínica, rendimiento en muestras reales, un límite de detección validado de 602 copias/µL ni equivalencia universal con termocicladores. Solo delimitan lo que se probó.

En particular, **602 copias/µL fue una concentración experimental probada, no un límite de detección (LOD) validado**. Para afirmar un LOD hacen falta estudios diseñados específicamente para estimar la probabilidad de detección cerca del límite, con réplicas y criterios establecidos. Un resultado positivo en un punto no es lo mismo.

## El hardware está pensado para ser simple

El W1209 es un controlador sin necesidad de programación, con pantalla y termistor. El cartucho calefactor se instala en un bloque de aluminio procedente del ecosistema de extrusores FDM. El montaje publicado usa un componente de 100 ohmios para mantener carga mínima en ciertas baterías externas. La carcasa consta de **siete piezas impresas**. No hay placa de circuito impreso (PCB) personalizada ni programación del controlador.

Esa sencillez es una aportación real. No equivale a simplificar la validación molecular. La sencillez ahorra piezas, fabricación y programación, pero no sustituye el sistema de calidad de un ensayo. Que el controlador sea fácil de montar no dice nada sobre la validez de una muestra, un conjunto de cebadores o una interpretación clínica. El aparato resuelve temperatura; el significado biológico sigue perteneciendo al ensayo.

Además, la capacidad de **un solo tubo** tiene una consecuencia práctica importante: muestra y controles no pueden ocupar simultáneamente el mismo bloque. El artículo discute varias unidades o procesamiento secuencial en contextos apropiados, pero eso no convierte la secuencia en una estrategia de control clínico improvisable en casa.

## Qué significan los datos térmicos

A 65 °C, el estudio midió con referencia independiente:
- **64,7 °C de media**;
- **0,2 °C de desviación estándar**;
- durante **una hora**;
- en **tres repeticiones**.

A 55 °C:
- **54,57 °C de media**;
- **0,17 °C de desviación estándar**;
- tres repeticiones.

El rango funcional descrito es **55–65 °C**. A la condición de 65 °C, el consumo fue **365 mA a 5 V**. Con una batería de **10.000 mAh**, el artículo calcula unas **27 horas**.

Es una estimación de autonomía, no 27 diagnósticos válidos. La cuenta parte de la carga eléctrica del calentador: una batería de 10.000 mAh dividida por un consumo cercano a 365 mA da aproximadamente ese orden de duración. No incorpora el tiempo o coste de preparar muestras, controles, repetir una corrida inválida ni realizar el resto del proceso molecular.

## Cómo construir y comprobar térmicamente el hardware MobileLAMP

1. **Parta de la revisión publicada.** Use conjuntamente archivos de diseño asistido por ordenador (CAD), lista de materiales y esquema eléctrico; no copie medidas desde una foto.
2. **Inspeccione piezas y electrónica.** Las siete piezas no deben estar deformadas y los componentes de baja tensión deben corresponder al diseño documentado.
3. **Instale el termistor donde indica el diseño.** Su posición determina la temperatura que ve el controlador.
4. **Asiente el bloque de aluminio y su cubierta.** Debe quedar estable sin forzar la carcasa.
5. **Inserte y asegure el cartucho calefactor.** Respete la orientación y el punto de fijación de 3 mm.
6. **Monte el W1209 y realice solo las conexiones de 5 V documentadas.** Siga el esquema del artículo. La configuración publicada con batería externa incluye la carga de 100 ohmios; no improvise cableado de red ni asuma que otra revisión del módulo tiene los mismos terminales.
7. **Instale botones y cierre la caja.** Evite cables pinzados o piezas calientes/conductoras que puedan moverse.
8. **Pruebe primero con una fuente USB de 5 V limitada en corriente.** Compruebe pantalla, termistor y calentamiento controlado; deténgase ante sobrecalentamiento.
9. **Realice la puesta en servicio con un tubo ficticio no biológico.** Use agua y un termómetro/termistor independiente. Registre temperatura real durante el tiempo de prueba; no equipare automáticamente la lectura de la pantalla y la temperatura del líquido.
10. **Documente estabilidad y fallos.** Registre media, variación, sobrepaso de la temperatura de consigna, corriente, temperatura de carcasa y comportamiento tras pérdida de alimentación. Repita la prueba tras cambiar calentador, termistor, caja o fuente.

El procedimiento se detiene deliberadamente antes del ensayo molecular. En la caracterización a 65 °C, el estudio también informó un intervalo de confianza del 95% de **64,2–65,2 °C**. Ese dato ayuda a describir la estabilidad térmica de ese hardware bajo sus condiciones de ensayo; no es una especificación universal para cualquier clon, ni prueba que una reacción concreta sea diagnósticamente válida.

La comprobación correcta del hardware responde a una pregunta limitada: **¿mantiene este montaje una temperatura reproducible con una carga térmica comparable?** No responde si la extracción funcionó, si hubo inhibición, si el cebador reconoce solo la diana prevista o si un resultado puede usarse clínicamente.

## El ensayo es lo que el calentador no puede validar

El ensayo define:
- secuencia diana;
- tipo de muestra válido;
- preparación del ácido nucleico;
- cebadores y reactivos;
- controles;
- criterios de invalidez;
- control de contaminación;
- lectura;
- rendimiento analítico; y
- para uso clínico, validación en la población y entorno previstos.

El calentador aporta temperatura. El ensayo aporta significado biológico. Esa separación también sirve para solucionar problemas. Si la temperatura real del tubo se desvía de la temperatura de consigna, el fallo pertenece al hardware o a su puesta en servicio. Si la temperatura es estable pero los controles del ensayo fallan, la causa puede estar en reactivos, preparación, contaminación o diseño del ensayo. Mezclar ambos niveles hace más difícil saber qué ha fallado.

## Un cambio de color no es un diagnóstico

En los experimentos MobileLAMP, reacciones positivas cambiaron de rosa hacia amarillo por la química indicadora de pH durante la amplificación. Pero «amarillo» solo significa algo dentro de un ensayo validado con controles válidos. No demuestra por sí mismo que la muestra esté bien tomada, que no haya contaminación o reacción cruzada, que no exista inhibición ni que la lectura sea adecuada para una decisión médica.

La lectura visual simplifica **la lectura**, no **la validación**. También hay que distinguir un control válido de una muestra positiva. Si el control negativo cambia de color, la corrida deja de ser interpretable aunque la muestra parezca “positiva”. Si el control positivo falla, un color negativo en la muestra tampoco demuestra ausencia de la diana. Esa lógica pertenece al ensayo validado y no puede inferirse de que el calentador alcance 65 °C.

## Por qué la contaminación cambia el resultado

LAMP puede generar grandes cantidades de amplicón. Un rastro de material amplificado de una reacción anterior puede contaminar una nueva y producir una señal positiva falsa. Un calentador más estable no corrige esto.

La contaminación se controla mediante flujo de trabajo de laboratorio, separación apropiada, controles, manipulación validada, descontaminación y sistema de calidad. La dirección del trabajo también importa: material previo a la amplificación y material ya amplificado no deberían mezclarse como si fueran la misma zona de trabajo. El artículo no convierte estas necesidades de laboratorio en un procedimiento doméstico; las menciona para explicar por qué el hardware económico no elimina el componente profesional del diagnóstico molecular. Por eso aquí no se reproduce el protocolo molecular del artículo como receta doméstica.

## TB-LAMP demuestra por qué la validación es específica del producto

El marco WHO de 2025 sitúa **Loopamp MTBC Detection Kit (TB-LAMP)** en la clase de low-complexity manual NAAT. La plataforma actual de WHO señala que es el producto cuyos datos cumplen los criterios de la clase y que sus conclusiones **no deben extrapolarse a otras pruebas de marca**. Un incubador genérico que sostiene la temperatura no se convierte por ello en un test TB-LAMP.

La conclusión de WHO para **Loopamp MTBC Detection Kit** es específica del producto y de la evidencia evaluada y **no debe extrapolarse a cualquier prueba LAMP o incubador**. El hecho de compartir una temperatura de incubación o una técnica de amplificación no transfiere automáticamente sensibilidad, especificidad ni autorización de uso.

## La malaria demuestra que mayor sensibilidad no responde toda la pregunta clínica

WHO incluye LAMP entre los NAAT para malaria. Pueden detectar infecciones de baja densidad que microscopia o RDT no detectan. Sin embargo, WHO indica actualmente que el uso de NAAT para esa finalidad debe considerarse **para investigación** hasta que haya más evidencia sobre el impacto de salud pública. Más sensibilidad analítica no hace automáticamente mejor una estrategia clínica rutinaria.

La pregunta clínica es qué cambia después del resultado. Detectar una señal más pequeña puede ser técnicamente impresionante y, aun así, requerir evidencia de que identificar y tratar esas infecciones produce un beneficio de salud pública en el contexto real. Por eso la calidad externa y la reproducibilidad siguen formando parte del sistema, incluso cuando la química es muy sensible. También importan población, reproducibilidad, calidad, consecuencia del resultado y acción posterior.


La distinción de WHO es muy concreta: el producto que cumple los criterios actuales de esa clase es **Loopamp MTBC Detection Kit (TB-LAMP)**, y WHO indica que no se deben extrapolar esos datos a otros tests de marca. La evaluación publicada para la clase se apoya en estudios clínicos y un flujo definido, no en que cualquier calentador alcance una temperatura LAMP.

Además, TB-LAMP detecta MTBC pero no proporciona el resultado de resistencia a rifampicina, por lo que un positivo necesita el seguimiento indicado por el algoritmo diagnóstico correspondiente. Ese detalle muestra por qué “detecta ADN” y “resuelve la decisión clínica completa” son afirmaciones distintas. En malaria ocurre otra separación: WHO mantiene un esquema externo de calidad para laboratorios NAAT porque una alta sensibilidad analítica no garantiza reproducibilidad entre laboratorios, métodos y densidades bajas. La calidad se verifica con materiales de referencia y seguimiento, no por el aspecto del incubador.

## Fallos y mantenimiento

Revise:
- posición del termistor;
- sujeción del cartucho;
- cable y conector USB;
- conexiones flojas;
- daño térmico de la carcasa;
- lectura de la pantalla frente a una referencia independiente;
- consumo tras cambios de alimentación; y
- mantenimiento del perfil térmico esperado.

Una temperatura de consigna visible no equivale a temperatura verificada del tubo. La posición del termistor, el contacto térmico entre cartucho y bloque, el ambiente y la fuente USB pueden desplazar la temperatura real. Por eso el registro de puesta en servicio debería acompañar a la revisión física concreta del aparato. Tras mover el sensor, sustituir el calentador o modificar la carcasa, la curva anterior no debería darse por válida sin repetir la comparación independiente. Repita la puesta en servicio después de cambiar termistor, calentador, carcasa, revisión del controlador o fuente.


Un fallo de hardware tampoco siempre se anuncia con una pantalla apagada. Un termistor parcialmente desplazado puede seguir mostrando números; un cartucho flojo puede crear contacto térmico distinto; una fuente USB diferente puede alterar el ciclo; y una carcasa deformada puede cambiar la posición del sensor. Por eso el mantenimiento incluye repetir el perfil térmico después de cambios relevantes, no solo comprobar que el equipo “enciende”.

Conviene conservar con cada unidad la revisión del hardware, sustituciones de componentes, configuración del controlador, referencia usada para verificar temperatura, fecha, fuente de alimentación y perfil registrado. Así una modificación posterior no hereda silenciosamente la caracterización de una versión anterior.

## MobileLAMP y DIY Tricorder tienen trabajos distintos

El artículo **Tricorder DIY** aborda la medición con varios sensores, la calibración, la colocación, la incertidumbre, la calidad de los datos y los límites entre bienestar y diagnóstico.

El artículo **MobileLAMP** aborda la incubación isotérmica, el equipo térmico de LAMP, la diferencia entre validar el ensayo y validar el incubador, la contaminación y la calidad molecular.

Uno observa señales físicas; el otro mantiene una reacción molecular a temperatura.

## Lo que conviene recordar

MobileLAMP documenta:
- **4,98 dólares** de componentes;
- **5 V USB**;
- **siete piezas impresas**;
- **un tubo**;
- **sin tapa calefactada**;
- **55–65 °C**;
- **64,7 °C ± 0,2 °C** durante una hora en la condición informada de 65 °C; y
- **365 mA**.

Son datos de hardware.

Una afirmación diagnóstica necesita otro cuerpo de evidencia: ensayo, controles, muestra, contaminación, precisión, calidad, población e interpretación.

**Un incubador barato puede hacer más accesible el hardware molecular sin convertir la validación diagnóstica en opcional.**

## Fuentes

- [Notomi et al. — Loop-mediated isothermal amplification of DNA](https://pubmed.ncbi.nlm.nih.gov/10871386/)
- [Mori and Notomi — LAMP as a diagnostic method](https://pubmed.ncbi.nlm.nih.gov/19396514/)
- [Bhupathi et al. — MobileLAMP: A low-cost, portable incubation device](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874)
- [WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis](https://www.who.int/publications/i/item/9789240107984)
- [WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection](https://tbksp.who.int/en/node/3075)
- [WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics](https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics)
- [WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0](https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual)