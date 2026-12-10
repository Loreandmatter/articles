---
title: "Rastreador solar impreso en 3D"
slug: "es-rastreador-solar-impreso-en-3d"
conceptId: "3d-stampani-solarni-tracker"
description: "Un pequeño rastreador solar utiliza un soporte motorizado y un controlador para mantener un panel fotovoltaico mejor alineado con el sol. Las piezas impresas en 3D pueden ser útiles para un prototipo de baja potencia, pero no reemplazan una estructura resistente a la intemperie ni un diseño eléctrico adecuado."
excerpt: "Una introducción práctica a los pequeños rastreadores solares: qué puede mejorar el soporte móvil, cómo encaja un controlador, y por qué las cargas de viento, el cableado y el rendimiento medido en el sitio importan más que un porcentaje llamativo."
legacyCategory: "gradnja"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2015
yearDisplay: "2015 — prototipo de investigación documentado de una plataforma de seguimiento solar impresa en 3D en la Universidad Nazarbayev; no es la fecha de invención del seguimiento solar ni de la impresión 3D"
region: "Asia"
country: "Kazakhstan"
originDisplay: "Kazajistán — prototipo de investigación documentado de un rastreador solar impreso en 3D de la Universidad Nazarbayev, presentado en IEEE/SICE 2015 en Japón"
originBasis: "research-context"
originCountries: ["Kazakhstan"]
originCanonical: true
tags: ["construcción", "energía", "métodos modernos", "hazlo tú mismo", "sostenibilidad", "seguimiento solar", "seguridad"]
coverImage: "/images/es/lab/gradnja-energija/es-rastreador-solar-impreso-en-3d/cover.webp"
coverImageAlt: "Rastreador solar impreso en 3D"
gallery: []
sources:
  - title: "IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design"
    url: "https://tasbolat.com/assets/pdf/omarali2015.pdf"
  - title: "VIII CBENS — Printed Solar Tracker: An Open Source Project"
    url: "https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "NREL — PVWatts Calculator"
    url: "https://pvwatts.nlr.gov/"
  - title: "NREL — Solar Position and Intensity (SOLPOS)"
    url: "https://www.nlr.gov/grid/solar-resource/solpos"
  - title: "NREL — Bifacial PV Trackers: Weather Resilience Responses"
    url: "https://docs.nlr.gov/docs/fy24osti/85262.pdf"
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "DKfOjN8vaLY"
  title: "How to Make a Dual-Axis Solar Tracker with Arduino"
  description: "Vídeo enlazado sobre un prototipo de seguidor solar impreso en 3D; no se han verificado las imágenes originales, el cableado, los sensores, el código ni la producción medida. Los soportes móviles pueden atrapar dedos o volcar con el viento y los paneles iluminados generan tensión continua. Una prueba de mesa no acredita seguridad en tejados o conexiones a red ni mayor rendimiento neto."
  url: "https://www.youtube.com/watch?v=DKfOjN8vaLY"
featured: false
related: ["solarni-panel-diy"]
---


<aside class="article-warning" role="note"><strong>Seguridad:</strong> Mantenga un pequeño rastreador experimental sobre un banco de pruebas estable y separado del cableado del edificio, las baterías, el inversor y la red eléctrica. Un soporte móvil puede pellizcar, volcarse o ser impulsado por el viento, mientras que un módulo fotovoltaico iluminado puede producir corriente continua. Los sistemas permanentes, en cubierta o conectados a red requieren diseño estructural y eléctrico específico para el lugar.</aside>

Un panel fotovoltaico fijo acepta un compromiso geométrico: apunta en una dirección elegida y no vuelve a moverse. Un rastreador renuncia a esa simplicidad para mantener el panel mejor orientado hacia el sol a lo largo del día. Por eso la pregunta útil no es si el seguimiento puede captar más luz solar. Puede hacerlo. La pregunta útil es si la energía adicional compensa las articulaciones móviles, el control, la exposición al viento, el movimiento de los cables y el mantenimiento necesarios para obtenerla.

La impresión 3D facilita estudiar ese equilibrio porque permite cambiar con rapidez soportes, engranajes, monturas de sensores y eslabones cinemáticos. No elimina el resto del sistema.

## Reducir el error angular añade complejidad mecánica

La producción fotovoltaica empieza con la luz que llega al módulo. Cuando la radiación solar directa incide sobre una superficie plana con un ángulo cada vez más oblicuo, se intercepta menos irradiancia directa por unidad de superficie. Un rastreador gira el módulo para que la normal de su superficie siga mejor al sol. Un mecanismo de un eje elimina gran parte del error diario este-oeste con una sola rotación controlada; uno de dos ejes también puede corregir la segunda orientación, pero añade otra articulación, otro accionamiento y más restricciones.

El Departamento de Energía de EE. UU. describe el seguimiento como una forma de aumentar la energía en sistemas fotovoltaicos montados en suelo, pero también señala su mayor coste y mantenimiento frente a estructuras fijas. Esa es también la frontera correcta para un pequeño rastreador impreso en 3D: el mecanismo móvil solo resulta útil si la captación adicional supera sus propias pérdidas y complicaciones.

Un hito directamente documentado para esta combinación concreta aparece en un trabajo IEEE/SICE de 2015 de investigadores de la Universidad Nazarbayev, en Kazajistán. Su plataforma experimental utilizó un prototipo impreso en 3D de un manipulador paralelo esférico con sensores solares y de orientación. El trabajo se presentó en 2015 en Nagoya, Japón. Es un marcador documentado de un prototipo de investigación, no una afirmación de que allí se inventaran el seguimiento solar o la impresión 3D.

## La energía y el movimiento recorren dos rutas enlazadas

La máquina se entiende mejor como dos caminos conectados.

La **ruta de la energía** es luz solar → módulo fotovoltaico → salida eléctrica de corriente continua → carga, almacenamiento o electrónica de potencia. El seguimiento modifica el primer paso al cambiar la geometría de incidencia. Un rastreador activo consume después parte de la energía en su controlador y sus actuadores. El motor no crea energía solar: consume energía y desgasta el mecanismo para colocar el módulo donde puede recibir más irradiancia útil.

La **ruta del movimiento** es controlador → motor o actuador → transmisión → articulación o eje giratorio → soporte del panel. Cada interfaz puede cambiar el resultado. La holgura de un engranaje puede hacer que el ángulo real difiera del ordenado. La flexión de un soporte impreso puede dejar que el viento desplace el panel aunque el motor mantenga su posición. Un mal equilibrado aumenta el par necesario. Un cable mal guiado alrededor de un eje puede acabar actuando como un tope involuntario.

El control también admite estrategias distintas. Un sistema con sensores de luz compara niveles de iluminación y se mueve hacia una mejor alineación. Un sistema por posición calculada usa hora y lugar para estimar dónde debería estar el sol; SOLPOS de NREL es un ejemplo de ese principio y calcula la posición solar aparente a partir de fecha, hora y ubicación. Ninguna estrategia elimina la necesidad de límites mecánicos y de una posición de referencia conocida.

## Qué cambian realmente las piezas impresas

“Rastreador solar impreso en 3D” puede sugerir que toda la máquina sale de una impresora. Los prototipos documentados muestran algo más interesante: la fabricación aditiva es especialmente útil allí donde conviene cambiar geometrías de forma rápida y económica.

El prototipo de 2015 de la Universidad Nazarbayev empleó ABS en la parte mecánica impresa y lo combinó con tres servomotores comerciales, sensores, controladores y hardware de comunicaciones. Un prototipo abierto de dos ejes presentado en 2020 en el Congreso Brasileño de Energía Solar hizo aún más visible esa división: 23 de sus 67 piezas eran impresas en 3D y las otras 44 eran componentes comerciales, como motores, rodamientos, tornillos y tuercas. La impresión dio forma a la estructura y a la transmisión; no sustituyó los rodamientos, actuadores, electrónica ni el módulo fotovoltaico.

Esa división importa porque cada material realiza un trabajo distinto. Un polímero impreso permite fabricar con rapidez un soporte o engranaje ligero y complejo, pero la rigidez, la orientación de las capas, la temperatura, la fluencia a largo plazo y la exposición exterior determinan si conserva su geometría bajo carga. Un elemento de fijación de acero transmite una carga de apriete concentrada de otra manera que una rosca impresa. Un rodamiento concentra el giro en una interfaz diseñada para ello, en lugar de hacer rozar dos superficies impresas. Una base rígida convierte el par del motor en movimiento previsto en vez de deformar el bastidor.

En un prototipo de banco, estas relaciones son más importantes que escoger el filamento de moda. En un rastreador exterior permanente, una pieza impresa no debe considerarse resistente a la intemperie o a la carga solo porque una versión pequeña funcionó en interior.

## Del mecanismo CAD a un prototipo controlado

Una secuencia de construcción útil empieza por el movimiento que se quiere estudiar, no por una lista de compras.

1. **Defina la frontera del sistema.** Use un módulo pequeño y un montaje de prueba aislado y de baja tensión. Decida si el experimento estudia geometría de un eje, control de dos ejes, realimentación por sensores o posición solar calculada. Mantenga baterías, inversores, cubierta y conexión a red fuera del prototipo salvo que se diseñen por separado con la competencia adecuada.
2. **Trace el camino de las cargas.** Sitúe en CAD el soporte del panel, eje de rotación, rodamientos o pivotes, punto de unión del actuador y topes mecánicos. Acerque la masa móvil al equilibrio tanto como permita razonablemente el diseño para que el actuador no luche continuamente contra un gran momento gravitatorio.
3. **Imprima y monte en seco el mecanismo antes de añadir el panel.** Compruebe el ajuste de ejes, que los tornillos aprietan sobre superficies capaces de soportarlo, que los engranajes engranan durante todo el recorrido y que el conjunto llega a las posiciones previstas sin atascarse.
4. **Añada actuador y controlador como subsistemas separados.** El controlador genera órdenes; el driver o la electrónica del servo suministran la potencia al actuador. Verifique primero dirección, referencia y límites de recorrido con el mecanismo descargado.
5. **Monte el panel pequeño y guíe el cable para que acompañe el movimiento.** Debe haber holgura controlada suficiente para todo el recorrido sin enrollarse en un eje ni tirar de un conector. Recorra lentamente todo el rango antes de activar el seguimiento automático.
6. **Ponga en marcha la lógica de seguimiento y después mida.** Confirme que un control por sensores se mueve hacia una mejor alineación, o que uno basado en tiempo y ubicación coincide con una referencia independiente de posición solar. Solo cuando el mecanismo repite posiciones de forma fiable tiene sentido comparar energía.

El prototipo abierto de 2020 seguía esa misma arquitectura general: mecanismo impreso de dos ejes, fijaciones y rodamientos comerciales, accionamiento separado mediante motor paso a paso y servo, microcontrolador y control basado en la posición solar calculada. Sus dimensiones, motores e intervalos de actualización pertenecen a ese prototipo y no son valores universales de diseño.

## El beneficio se mide en la frontera del sistema completo

La potencia instantánea resulta tentadora porque el número puede cambiar en cuanto el panel gira. También es fácil sobreinterpretarla. Un rastreador puede mostrar más vatios en un momento concreto y aun así no entregar una ventaja energética suficiente durante un día, una estación o un año.

Una comparación justa mantiene alineadas la función y las condiciones: módulos equivalentes, cargas eléctricas comparables o seguimiento del punto de máxima potencia, el mismo periodo de medida y el mismo lugar. Registre energía, no solo un pico de potencia. Anote sombras, nubes, tiempo fuera de servicio y la energía consumida por el mecanismo. Si los sistemas se miden en días distintos, el cambio meteorológico puede ser mayor que el efecto que se intenta observar.

Para estimaciones de sistemas mayores, el PVWatts actual de NREL distingue configuraciones de campo fotovoltaico y calcula producción a partir de datos de emplazamiento y sistema en lugar de aplicar una “ganancia de rastreador” universal. Por eso no debe copiarse a un pequeño prototipo de dos ejes un porcentaje obtenido en un gran sistema de un eje. Latitud, fracción de radiación directa y difusa, sombreado entre filas, backtracking (ajuste del ángulo para reducir el sombreado entre filas), temperatura, tiempo en posición de protección y disponibilidad mecánica cambian el resultado.

Un buen experimento responde así a dos preguntas a la vez: **¿Cuánta energía eléctrica adicional entregó el panel móvil?** y **¿Qué sobrecoste mecánico y eléctrico fue necesario para obtenerla?**

## Viento, holgura y cableado fijan el límite práctico

El sol se mueve despacio; el tiempo atmosférico no. Cuando aumenta el área del panel, la presión del viento puede generar una demanda mecánica mucho mayor y más rápida que el seguimiento normal. Por eso los grandes rastreadores emplean estrategias de stow o posición defensiva. NREL documenta controladores que reciben señales de viento o granizo y llevan los campos a posiciones de protección. Un pequeño prototipo impreso no demuestra a escala reducida que la misma estructura sea segura al exterior.

En un prototipo, las primeras señales de límite suelen ser más sencillas: aparece holgura en una articulación, un engranaje salta, un soporte se ablanda o fluye, deriva la referencia, un motor se bloquea o un cable empieza a retorcerse. Esos fallos alteran a la vez el apuntado y las cargas. Aumentar la corriente del motor no corrige una mecánica que se atasca; recalibrar software no repara una articulación suelta.

Aquí se entiende también por qué un solo eje puede dar un experimento más limpio que dos. Con menos interfaces móviles es más fácil separar el efecto del seguimiento de la holgura, la flexión o el error de control. El segundo eje se añade cuando el experimento lo necesita, no porque dos ejes conviertan automáticamente el sistema en una máquina mejor.

## Cuándo compensa el mecanismo adicional

Un rastreador impreso en 3D tiene especial sentido como pequeña plataforma mecatrónica: convierte la geometría solar en movimiento visible, conecta el CAD con caminos de carga reales y permite contrastar la lógica de control con producción fotovoltaica medida. Es especialmente útil para comparar estrategias de seguimiento o iterar rápidamente una mecánica.

Un soporte fijo suele ser la mejor solución de ingeniería cuando el panel es pequeño, domina la luz difusa, el acceso de mantenimiento es malo, la exposición al viento es alta o la energía adicional tiene poco valor. La ausencia de motores, cables móviles y lógica de control es en sí misma una característica de rendimiento: hay menos elementos que consuman energía, deriven, se atasquen o requieran servicio.

La lección útil, por tanto, es más amplia que “el seguimiento produce más”. Un rastreador solar es un sistema móvil completo. La impresión 3D hace accesible su geometría, pero el resultado real nace de la interacción entre luz solar, orientación del panel, trabajo del actuador, rigidez estructural, precisión del control, clima y tiempo.

## Fuentes

- [IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design](https://tasbolat.com/assets/pdf/omarali2015.pdf)
- [VIII CBENS — Printed Solar Tracker: An Open Source Project](https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [NREL — PVWatts Calculator](https://pvwatts.nlr.gov/)
- [NREL — Solar Position and Intensity (SOLPOS)](https://www.nlr.gov/grid/solar-resource/solpos)
- [NREL — Bifacial PV Trackers: Weather Resilience Responses](https://docs.nlr.gov/docs/fy24osti/85262.pdf)
