---
title: "Máquina de café diyPresso"
slug: "es-maquina-de-cafe-diypresso"
conceptId: "diypresso-masina-za-kafu"
description: "Qué se monta realmente en un kit de espresso diyPresso, por qué importa el orden oficial, cómo reconocer un montaje limpio y dónde la experimentación open-source debe ceder ante el manual de seguridad vigente."
excerpt: "diyPresso resulta más interesante como máquina que se monta, inspecciona y llega a comprenderse que como atajo hacia espresso barato. El oficio está en la alineación, el guiado, el montaje por etapas y la verificación, no en improvisar con tensión de red o presión."
legacyCategory: "zanati"
era: "lab"
topic: "zanati-alati"
subcategory: "alati"
year: 2022
region: "Europe"
country: "Netherlands"
originBasis: "documented-context"
originCountries: ["Netherlands"]
originCanonical: true
yearDisplay: "2022 — Bernard Hulshof y Pieter Raat documentan públicamente el inicio del proyecto diyPresso en octubre de 2022 en los Países Bajos; es un hito del proyecto, no el origen de las máquinas de espresso ni de las cafeteras DIY"
originDisplay: "Países Bajos — contexto documentado del inicio del proyecto diyPresso, sin afirmar un origen más amplio de las máquinas de espresso autoconstruidas"
tags: ["oficios", "herramientas", "métodos modernos", "hazlo tú mismo", "sostenibilidad", "máquinas de espresso", "seguridad"]
coverImage: "/images/es/lab/zanati-alati/es-maquina-de-cafe-diypresso/cover.webp"
coverImageAlt: "Máquina de café diyPresso"
gallery: []
sources:
  - title: "diyPresso One — Assembly Manual V1.1.4"
    url: "https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf"
  - title: "diyPresso — official website"
    url: "https://www.diypresso.com/"
  - title: "diyPresso — Quick Installation & User Guide"
    url: "https://www.diypresso.com/quick-installation-and-user-guide/"
  - title: "diyPresso/diyPresso-One — GitHub repository"
    url: "https://github.com/diyPresso/diyPresso-One"
  - title: "diyPresso-One v2.0.0 — GitHub release"
    url: "https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0"
  - title: "KoffieTcacao — diyPresso Two gets steam pipe"
    url: "https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/"
  - title: "Pieter Raat — diyPresso project launch and October 2022 start"
    url: "https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI"
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "jITehdEHGqI"
  title: "Homemade Espresso Machine"
  description: "Vídeo relacionado titulado Homemade Espresso Machine. No se han verificado el autor, las imágenes, los componentes, el control, la presión, las temperaturas ni la protección eléctrica. Un proyecto casero no es un aparato certificado ni un plan completo y seguro. Agua y vapor calientes, presión, tensión de red y materiales en contacto con alimentos exigen protecciones comprobadas."
  url: "https://www.youtube.com/watch?v=jITehdEHGqI"
readTime: 10
howToHeading: "Cómo abordar un diyPresso One como un trabajo real de montaje"
---


<aside class="article-warning" role="note"><strong>Es una máquina conectada a la red con agua caliente y un circuito hidráulico presurizado.</strong> Use los manuales oficiales actuales para la revisión exacta del kit. No improvise el cableado de red, no puentee protecciones, no modifique piezas que contengan presión ni trate las protecciones de software como failsafe. Si no puede verificar con competencia el trabajo eléctrico y de presión, haga revisar la máquina antes del primer encendido.</aside>

Lo interesante de diyPresso no es recibir cobre en bruto y fabricar una cafetera desde cero.

Es casi lo contrario.

Las piezas de precisión ya existen. El trabajo consiste en convertir perfiles, paneles, hidráulica, sensores, electrónica y tornillería en **una máquina alineada cuyos sistemas mecánico, hidráulico y de control estén de acuerdo entre sí**.

Ahí está el oficio: orientación, ajuste, guiado, secuencia y comprobación antes de que el siguiente subsistema oculte el anterior.

## Qué está montando realmente

diyPresso One reúne un bastidor de perfiles de aluminio, paneles de acero inoxidable y acrílico, grupo de palanca E61, **caldera de cobre de 0,6 L**, bomba vibratoria ULKA, **depósito de 1,5 L**, sensor PT1000, Arduino MKR1010, interfaz MAX31865, célula de carga bajo el depósito y conmutación de estado sólido con su cableado.

La documentación actual del One indica **230 V AC, 50 Hz**, **1300 W**, **18 kg** y bomba de **1–16 bar con máximo recomendado de 10 bar**.

Esos son datos del **One**.

El Two posterior añade un sistema de vapor independiente y tiene especificaciones distintas. Mezclar ambos modelos es exactamente el tipo de error de taller que conviene evitar.

## diyPresso One y Two no son el mismo montaje

El Two conserva el automontaje y el software abierto, pero añade vaporización de leche.

El material actual del fabricante indica un **termobloque de 1200 W**, **2500 W totales** y **21 kg**. KoffieTcacao documentó su presentación en el Amsterdam Coffee Festival en abril de 2026.

| Elemento | diyPresso One | diyPresso Two |
| --- | --- | --- |
| Calor de extracción | Caldera de cobre 0,6 L | Caldera de cobre 0,6 L |
| Vapor | Sin lanza integrada | Termobloque 1200 W + lanza |
| Potencia total indicada | 1300 W | 2500 W |
| Masa | 18 kg | 21 kg |
| Documentación pública | Manual One V1.1.4 disponible | Comprobar documentación específica |

No transfiera cifras, supuestos de cableado ni procedimientos de un modelo al otro por parecido.

## El montaje oficial son seis trabajos

El manual divide el One en seis bloques:

| Sección | Pasos | Estimación |
| --- | ---: | ---: |
| Bastidor | 30 | ~60 min |
| Panel electrónico | 7 | ~20 min |
| Hardware | 11 | ~30 min |
| Panel frontal y caldera | 13 | ~60 min |
| Electrónica | 11 | ~75 min |
| Paneles laterales/superior y bandeja | 16 | ~45 min |

La suma es aproximadamente **290 minutos — 4 h 50 min**.

La web actual habla de **unas 7 horas**. Son cifras de planificación, no objetivos de velocidad. El manual suma bloques nominales; la cifra amplia deja margen para organizar, comprobar y corregir.

**No convierta el montaje en una carrera.**

## Por qué importa el orden

El bastidor va primero porque todo lo demás se alinea con él.

El panel electrónico se fija mientras hay acceso. Bomba, báscula y hardware interno entran antes de cerrar zonas. Caldera y frontal se alinean antes de la electrónica final y del cerramiento.

La secuencia crea ventanas de inspección.

Ese detalle tiene una consecuencia práctica: cada etapa debería dejar visible aquello que todavía necesita verificarse. Cuando se cierra una zona demasiado pronto, un tornillo ausente, una manguera mal encaminada o una pieza invertida deja de ser un error fácil de ver y se convierte en un desmontaje posterior.

Por eso conviene tratar cada cambio de acceso como un punto de control. Antes de que un panel o una caldera oculte una zona, compárela con el dibujo y pregúntese si podría explicar la posición de cada pieza sin retirar lo que acaba de montar.

Antes de ocultar un tornillo se puede comprobar el bastidor. Antes de llenar la zona trasera de cables se puede ver el guiado mecánico. Antes de cerrar, se puede distinguir entre piezas realmente alineadas y piezas obligadas a coincidir por presión del panel.

El manual contiene orientaciones específicas —por ejemplo célula de carga, caldera/panel y componentes electrónicos— porque una pieza asimétrica puede parecer montada y seguir estando al revés.

## Cómo abordar un diyPresso One como un trabajo real de montaje

1. **Fije la revisión antes de abrir las bolsas.** Confirme One, revisión del kit, manual actual, Quick Guide y firmware previsto. No construya desde capturas antiguas.
2. **Haga inventario antes de apretar.** Separe perfiles, paneles, tornillería, hidráulica, electrónica y herramientas por etapa.
3. **Construya el bastidor como geometría de referencia.** Siga la secuencia y compruebe estabilidad/alineación antes de continuar. No use paneles posteriores para enderezar un bastidor mal montado.
4. **Monte mecánicamente el panel electrónico sin tensión.** El objetivo es posición y acceso. Mantenga la máquina desconectada durante el montaje incompleto.
5. **Instale el hardware interno con la orientación documentada.** Revise rutas de bomba, célula de carga, mangueras y racores; evite pinzamientos y curvas forzadas.
6. **Alinee frontal, grupo y caldera antes de cerrar el acceso.** El buen ajuste viene de una posición correcta, no de apretar hasta forzar piezas desalineadas.
7. **Trate la etapa eléctrica como trabajo documental exacto.** Use diagramas y etiquetas actuales. No recuerde rutas de memoria, no puentee protecciones y no copie modificaciones de otra máquina.
8. **Cierre el recinto solo tras revisar el guiado.** Compruebe fijaciones, cables, mangueras, pasamuros y ausencia de piezas sueltas.
9. **Haga la inspección mecánica final sin alimentación.** La máquina debe quedar estable, con tornillos fijados y sin piezas sueltas. Deténgase ante daño, manguera forzada o aislamiento dañado.
10. **Separe montaje de puesta en marcha.** Pase al Quick Installation/User Guide para llenado, arranque y commissioning; recurra a inspección cualificada cuando corresponda.

Es un método completo de control del montaje, no una copia pública de instrucciones críticas de cableado o presión.

## Cómo se ve un trabajo limpio

Un montaje correcto deja señales antes del primer café.

El bastidor no se balancea. Los paneles encajan sin actuar como abrazaderas de un chasis torcido. Caldera y grupo quedan donde espera el manual. Cables y mangueras siguen rutas previstas y no quedan mordidos por chapa. No aparece una pieza “misteriosa” al final.

El propio manual termina pidiendo comprobar tornillos, estabilidad y ausencia de piezas sueltas antes de arrancar.

La regla artesanal es: **el siguiente paso no debería ocultar ni compensar un error del anterior**.

Eso es especialmente importante en un kit de precisión. El trabajo no consiste en fabricar cada componente, sino en conservar la geometría prevista mientras se van superponiendo capas. Si una pieza posterior solo encaja porque empuja a otra, el montaje puede quedar aparentemente terminado pero ser mucho más difícil de inspeccionar, mantener y diagnosticar.

Un buen montaje también sigue siendo legible cuando se abre meses después: se entiende qué manguera pertenece a cada recorrido, qué cable llega a cada subsistema y por qué una pieza está orientada de determinada manera. Esa legibilidad es parte de la reparabilidad, no solo una cuestión estética.

## Dónde suele fallar el montaje conceptualmente

| Señal | Qué comprobar |
| --- | --- |
| Un panel solo coincide con fuerza | Bastidor y alineación previa |
| Cable/manguera debe desplazarse bruscamente | Ruta y orientación documentadas |
| Pieza asimétrica entra de dos formas | Ilustración del manual |
| Sobra un fijador al terminar una etapa | Lista de piezas antes de ocultarla |
| Un paso posterior no encaja con el montaje actual | Revise primero el trabajo anterior |
| Quiere “mejorar” red o presión en el primer build | Termine antes la máquina documentada |

Open source invita a experimentar, pero estrenar a la vez un montaje desconocido y una modificación eléctrica o hidráulica complica el diagnóstico y puede introducir riesgo.

## Open source no significa failsafe

El repositorio diyPresso-One permite inspeccionar el control.

El repositorio público del firmware diyPresso usa licencia **GPL-3.0**. La última versión estable publicada, verificada el **12 de noviembre de 2026**, es **v2.0.0 (29 de octubre de 2026)**, con detección One/Two y control de vapor para Two. **Eso no recomienda instalarla automáticamente en cualquier One**: verifique la revisión del kit, la compatibilidad, la copia de ajustes y las instrucciones oficiales de puesta en servicio.

El mismo repositorio avisa de que sanity checks y watchdogs dan cierta protección, **pero no constituyen un sistema failsafe**.

Open source permite estudiar y modificar lógica. No garantiza que cada cambio sea seguro, que una rama de desarrollo esté lista para uso ni que el software reemplace protecciones físicas.

El repositorio diferencia la rama de desarrollo main de los releases probados. Conviene saber siempre cuál está usando.

Esa separación también mejora la repetibilidad. Si una máquina funciona con una release concreta, registrar esa versión permite volver a una referencia conocida antes de atribuir un fallo a la mecánica. Cambiar hardware y firmware al mismo tiempo elimina una referencia útil y vuelve más difícil distinguir un problema de montaje de uno de software.

## El tiempo de montaje sirve para planificar, no para competir

Los tiempos del manual suman aproximadamente **4 h 50 min**. El material comercial actual dice **alrededor de 7 horas**.

Ninguno debe convertirse en récord.

Un primer montaje puede tardar más por ordenar tornillos, verificar orientación, releer un dibujo o corregir una alineación.

La mejor pregunta no es “¿acabé en siete horas?”, sino “¿cada etapa terminada deja la siguiente más fácil de montar e inspeccionar?”

El contraste entre **4 h 50 min** de bloques nominales y **unas 7 horas** en el material general también sirve para no prometer un tiempo universal. Ninguna de las dos cifras incluye necesariamente la misma cantidad de organización, comprobación o corrección. En una primera construcción, detenerse para identificar dos tornillos parecidos o volver a una ilustración puede ser trabajo bien hecho, no retraso.

La velocidad solo es útil cuando no elimina los puntos de control.

## La reparabilidad empieza durante el montaje

Una máquina resulta más reparable cuando conoce sus capas antes de cerrarlas.

Si usted montó la bomba, guio mangueras, instaló la interfaz del sensor y vio dónde vive el control, el diagnóstico futuro comienza con un mapa físico, no con una caja negra.

Eso no convierte toda reparación en DIY.

Fallos eléctricos, fugas a presión, protecciones dañadas y componentes dudosos del circuito caliente siguen exigiendo competencia adecuada. Conocer el montaje ayuda a localizar el subsistema, no autoriza automáticamente a trabajar con el equipo energizado.

La ventaja práctica aparece cuando hay que volver a abrir la máquina: ya existe un mapa mental del orden de capas. Conviene conservar fotografías propias del montaje terminado, la revisión del kit y el release de firmware, pero esas notas complementan —no sustituyen— el manual actual. Si se cambia una pieza autorizada, registrar qué se sustituyó y por qué evita que una reparación futura empiece con una configuración desconocida.

Conviene conservar revisión del kit, release de firmware, manuales actuales y registro de sustituciones, y restaurar rutas/protecciones al cerrar la máquina.

## El proyecto comienza en 2022; Two es una evolución posterior

Pieter Raat y Bernard Hulshof documentaron públicamente el comienzo de diyPresso en **octubre de 2022** en los Países Bajos.

Es un marcador defendible del origen de **este proyecto**, no del espresso DIY en general.

Más tarde One se consolidó como kit de automontaje. Two se presentó en **abril de 2026** en el Amsterdam Coffee Festival con vapor integrado.

La historia útil es la evolución de un proyecto de espresso montable hacia una plataforma de barista más amplia, manteniendo automontaje y software abierto.

## Lo que conviene recordar

diyPresso tiene más sentido como ejercicio de construcción de una máquina que como atajo.

Las piezas de precisión suministradas evitan fabricar desde materia prima caldera, grupo o controlador. Aun así queda verdadero trabajo de taller: geometría de referencia, orientación, guiado, cierre por etapas y separación entre montaje y commissioning.

Para diyPresso One use **230 V AC / 1300 W / 18 kg**. No importe los 2500 W del Two.

Y mantenga el límite principal: el firmware abierto invita a aprender, pero la tensión de red, el calor y la presión no se vuelven triviales porque el código sea visible.

## Fuentes

- [diyPresso One — Assembly Manual V1.1.4](https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf)
- [diyPresso — official website](https://www.diypresso.com/)
- [diyPresso — Quick Installation & User Guide](https://www.diypresso.com/quick-installation-and-user-guide/)
- [diyPresso/diyPresso-One — GitHub repository](https://github.com/diyPresso/diyPresso-One)
- [diyPresso-One v2.0.0 — GitHub release](https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0)
- [KoffieTcacao — diyPresso Two gets steam pipe](https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/)
- [Pieter Raat — diyPresso project launch and October 2022 start](https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI)
