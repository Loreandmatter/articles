---
title: "AutoFlush automatismo para inodoro"
slug: "es-autoflush-automatismo-para-inodoro"
conceptId: "autoflush-automatsko-ispitiranje"
description: "Un retrofit práctico de descarga de inodoro sin contacto con sensor PIR, controlador compatible con Arduino y servo, enlace reversible, lógica por estados y medidas específicas frente a humedad y problemas de alimentación."
excerpt: "Lo difícil de una descarga automática no es mover la palanca, sino saber cuándo el usuario ha terminado de verdad. Este retrofit empieza por la mecánica del inodoro y después añade detección de movimiento, lógica de una sola descarga y respaldo manual."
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
yearDisplay: "1965 — solicitud de un sistema automático de descarga con detección de usuario de Minoru Teshima, de Tokio; ya existían mecanismos automáticos anteriores accionados por el asiento"
originDisplay: "Japón — contexto de Tokio para un sistema automático documentado con detección de usuario, usado aquí como hito de la descarga sensorial sin contacto y no como una afirmación de invención exclusiva"
tags: ["hogar", "vida cotidiana", "métodos modernos", "seguridad", "hazlo tú mismo", "sostenibilidad", "descarga automática"]
coverImage: "/images/es/lab/dom-svakodnevica/es-autoflush-automatismo-para-inodoro/cover.webp"
coverImageAlt: "Mecanismo de servomotor montado en la palanca del inodoro conectado a un sensor de movimiento PIR de pared para descarga automática"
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
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "4k899QWsJwI"
  title: "Arduino Automatic Toilet Flush"
  description: "Vídeo relacionado con un prototipo de descarga automática de inodoro controlado por Arduino. No se han verificado de forma independiente el sensor, la secuencia ni el cableado de la grabación; el vídeo no demuestra seguridad eléctrica en zonas húmedas ni sustituye una alimentación protegida de baja tensión y el accionamiento manual."
  url: "https://www.youtube.com/watch?v=4k899QWsJwI"
readTime: 10
howToHeading: "Cómo construir un retrofit AutoFlush reversible"
---

<aside class="article-warning" role="note"><strong>Mantenga separadas la zona húmeda y la tensión de red.</strong> Este retrofit debe usar electrónica de CC de bajo voltaje cerca del inodoro. No coloque un adaptador de red expuesto, cableado de red ni un montaje eléctrico sin la protección adecuada dentro de la cisterna o en la zona de salpicaduras. Pruebe primero el circuito en seco, desconecte la alimentación antes del trabajo mecánico, use una caja resistente a la humedad y respete las normas locales de electricidad y fontanería.</aside>

Una descarga sin contacto parece una tarea de cinco minutos: apunte un sensor de movimiento al inodoro, conecte un servo a la palanca y diga al controlador que descargue cuando la persona se marche.

La palanca es, en realidad, la parte fácil.

Los fallos molestos aparecen por **temporización y ajuste mecánico**. Un PIR puede dejar de detectar movimiento mientras alguien sigue sentado sin moverse. Un servo puede tirar más de lo necesario y zumbar contra el tope. Una fuente insuficiente puede reiniciar el controlador justo cuando el servo se mueve. Y un retrofit ingenioso deja de serlo si una batería agotada también elimina la descarga manual normal.

Por eso un AutoFlush útil empieza con una regla doméstica: **el inodoro debe seguir funcionando con normalidad cuando la electrónica está apagada.** Todo lo demás se añade alrededor.

## Empiece por el inodoro, no por Arduino

Antes de elegir un ángulo de servo o escribir código, accione el inodoro manualmente con la tapa de la cisterna retirada y la alimentación totalmente desconectada.

Observe qué hace realmente el mando de descarga existente.

Algunos inodoros necesitan un recorrido corto de palanca. Otros levantan más una cadena o cable. Un botón superior puede usar una varilla vertical. Una cisterna empotrada o un pulsador neumático quizá no sean buenos candidatos para un retrofit sencillo con servo de hobby.

Las primeras mediciones son mecánicas:

- qué pieza se mueve al descargar;
- en qué dirección;
- cuánto recorrido necesita para iniciar la descarga de forma fiable;
- si el mecanismo vuelve solo;
- cuánto espacio hay para soporte y enlace; y
- si puede añadirse un enlace sin bloquear el mando original.

No diseñe el servo para “tirar con toda la fuerza posible”. Diseñelo para reproducir únicamente el movimiento que el inodoro ya necesita.

## Un PIR detecta movimiento, no presencia garantizada

Esta diferencia explica la mayoría de descargas prematuras.

Un sensor infrarrojo pasivo responde a **cambios** de energía infrarroja entre sus elementos. Adafruit describe los PIR como detectores de movimiento: un cuerpo caliente que se desplaza genera la variación de señal. Por eso una persona sentada casi inmóvil puede verse muy distinta para el sensor que alguien caminando por su campo.

Una regla simple como «sin movimiento detectado → descargar» puede provocar descargas prematuras. Un sensor PIR detecta variaciones asociadas al movimiento, por lo que una persona sentada puede dejar de generar nuevos eventos de movimiento aunque siga presente en el inodoro. Según los ajustes de duración de pulso y redisparo (retrigger) del módulo, la salida del sensor puede volver con el tiempo al estado inactivo. Por tanto, la ausencia de movimiento por sí sola no constituye una prueba fiable de que la persona se haya marchado; la descarga prematura ocurre cuando el controlador interpreta erróneamente la falta de movimiento como prueba de salida.

La mejor lógica exige una secuencia de acontecimientos. El controlador primero necesita pruebas suficientes de que el inodoro probablemente se ha usado. Solo después de alcanzar ese estado “en uso” debe evaluarse un periodo posterior de calma como una posible salida. El seguimiento de estados y los temporizadores de inactividad reducen notablemente las falsas activaciones, aunque la lógica de control por sí sola no garantiza una detección de presencia infalible si el PIR es el único sensor. Cuando la detección por infrarrojos pasivos resulta insuficiente en un espacio determinado, una señal independiente —como un sensor en el asiento o un detector de presencia dedicado— ofrece una confirmación mucho más fiable.

La colocación del sensor también importa. Un PIR amplio apuntado a la puerta puede detectar a quien simplemente pasa por delante. Uno demasiado estrecho puede perder movimiento relevante. La buena posición observa suficiente actividad alrededor del propio inodoro sin convertir todo el baño en zona de disparo.

## Diseñe la lógica alrededor de una visita completa

Una versión doméstica fiable puede entenderse como cuatro estados:

| Estado | Qué espera el controlador |
| --- | --- |
| Reposo | actividad creíble cerca del inodoro |
| En uso | actividad continuada o repetida que confirma una visita real |
| Comprobación de salida | un periodo de calma probado después del uso |
| Bloqueo | el servo termina una descarga y el sistema ignora nuevas órdenes hasta restablecerse |

Los tiempos exactos deben probarse en el baño real; no existe una cifra universal que funcione con todos los PIR y todas las distribuciones.

Lo importante es el orden. Un segundo casual sin movimiento no debería convertirse inmediatamente en una descarga. Del mismo modo, un PIR que siga activo no debería generar descargas repetidas. El programa debe crear **una descarga por visita aceptada** y volver al estado de reposo solo cuando el actuador haya terminado y se cumpla la condición de reinicio.

## Qué necesita

| Pieza | Función | Nota de selección |
| --- | --- | --- |
| Controlador compatible con Arduino | Lee el sensor y ejecuta la lógica de estados | Use una placa con requisitos de alimentación documentados |
| Sensor PIR | Informa de cambios de actividad infrarroja | Elija un módulo con tensión y comportamiento de retrigger documentados |
| Servo de hobby | Mueve el mando de descarga existente | Dimensione según carga y recorrido reales |
| Fuente regulada de CC de bajo voltaje | Alimenta controlador y actuador | Incluya la demanda de corriente del servo |
| Caja resistente a la humedad | Protege la electrónica de condensación y salpicaduras | Las entradas de cable importan tanto como la caja |
| Soporte y enlace desmontable | Une servo y palanca/cadena | La descarga manual debe seguir disponible |
| Indicador temporal | Permite ajustar la lógica sin descargar de verdad | Un LED o salida serie bastan |

El servo suele ser la pieza que cambia el diseño de alimentación. Arduino advierte de que motores y servos pueden exigir bastante más corriente que la placa sola. Si el servo usa una fuente separada, señal de control y controlador siguen necesitando una referencia eléctrica común: las masas se conectan mientras la alimentación positiva se dimensiona para cada dispositivo.

## Cómo construir un retrofit AutoFlush reversible

1. **Mapee el movimiento manual.** Con la alimentación desconectada, accione varias veces la descarga y marque el recorrido mínimo fiable de palanca, cadena o enlace de botón. Compruebe que el mecanismo vuelve libremente.
2. **Pruebe el enlace del servo sin alimentación.** Coloque servo y enlace desmontable para seguir la dirección natural de la descarga. El mando original debe seguir funcionando y el nuevo enlace no puede atascar tapa, válvula o cierre de agua.
3. **Cablee la electrónica en seco.** Conecte el PIR a una entrada digital documentada, la señal del servo a una salida compatible y compruebe el esquema de alimentación en la documentación antes de acercar nada a la fontanería.
4. **Pruebe la alimentación del servo bajo carga.** Mueva repetidamente el servo en banco. Si la placa se reinicia, el servo tiembla o se mueve de forma errática, corrija la alimentación antes de continuar. Un condensador no sustituye a una fuente insuficiente.
5. **Implemente lógica de visita.** Exija primero actividad plausible para entrar en estado “en uso”. Después espere un periodo de calma probado, genere una sola orden de descarga y bloquee nuevas órdenes hasta completar el movimiento y la condición de reinicio.
6. **Ajuste el PIR sin accionar el inodoro.** Use un LED o mensajes serie para ver cuándo el software considera que empieza y termina una visita. Siéntese quieto, muévase con normalidad, levántese, pase por delante del baño y vuelva a entrar. Ajuste orientación, sensibilidad/retrigger disponibles y temporización según esas pruebas.
7. **Limite los extremos del servo.** Con el enlace desconectado o apenas acoplado, aumente el recorrido solo hasta alcanzar de forma fiable el punto de descarga. Deténgase ahí. Un servo que empuja contra un tope mecánico zumba, consume corriente y desgasta el enlace.
8. **Instale el conjunto de bajo voltaje en un lugar protegido.** Mantenga electrónica y conectores fuera de trayectorias de salpicadura y condensación, use una caja adecuada y coloque el enlace de manera que la tapa de la cisterna siga pudiendo retirarse para mantenimiento.
9. **Pruebe fallos antes de dejarlo sin vigilancia.** Compruebe persona inmóvil, falsos movimientos cercanos, impulsos PIR repetidos, bloqueo del servo, pérdida de alimentación, reinicio del controlador y descarga manual con la electrónica apagada. El mando manual debe seguir disponible.
10. **Revíselo como un mecanismo doméstico.** Inspeccione periódicamente soporte, enlace, cables, caja y alimentación. Un tornillo flojo o sensor desplazado puede cambiar el comportamiento aunque el software no haya cambiado.

Este es deliberadamente un **método de mecánica y lógica**, no un diagrama universal de cableado. Pines, ángulos de servo, segundos de espera y par necesario dependen de la placa, sensor, actuador e inodoro concretos.

## Resolver los fallos molestos

| Síntoma | Causa probable | Qué comprobar primero |
| --- | --- | --- |
| Descarga mientras alguien sigue sentado | Se interpreta calma como salida | Compruebe que “en uso” queda latente y ajuste la lógica de salida, no solo un PIR LOW |
| Descarga cuando alguien pasa | El campo del sensor cubre puerta o demasiado espacio | Reoriente/limite el sensor o exija una evidencia más fuerte de visita |
| Nunca descarga al terminar | El sensor no recorre la secuencia esperada | Observe cambios PIR HIGH/LOW con un indicador antes de tocar la lógica del servo |
| Descarga varias veces | Falta bloqueo o condición de reinicio | Permita una sola orden por visita aceptada |
| El servo zumba al final | La posición ordenada empuja contra un tope | Reduzca recorrido final o cambie la geometría |
| El controlador se reinicia al mover el servo | La alimentación cae bajo carga | Revise fuente separada, capacidad de corriente, cableado y masa común |
| La palanca manual se endurece | El enlace precarga o frena la mecánica | Recoloque soporte/enlace y recupere el movimiento manual libre |

Esta tabla es más útil que un “retardo mágico” porque el mismo síntoma visible puede venir del sensor, la lógica, la alimentación o la mecánica.

## Mantenga aburrida la instalación del baño

La mejor versión instalada debería parecer menos emocionante que el prototipo de mesa.

Use CC de bajo voltaje del lado del inodoro. Mantenga el adaptador de red fuera de cisterna y salpicaduras. Breadboards, conectores abiertos y cables jumper sueltos no son hardware permanente de baño. Monte el servo donde la condensación no gotee sobre él salvo que ese componente tenga una clasificación adecuada.

El retrofit también debe seguir siendo reversible. Un soporte y enlace desmontables facilitan mantener el inodoro, cambiar el servo o retirar la automatización sin dañar el mecanismo original.

Un inodoro es un aparato doméstico que necesita funcionar durante un corte eléctrico. Por eso la descarga manual no es una función de “respaldo” opcional, sino un requisito básico del diseño.

## En el uso diario, lo importante es que no moleste

Con el recorrido mecánico correcto, la verdadera prueba de calidad es que la gente deje de fijarse en el sistema.

Un buen montaje debería:
- ignorar el paso normal que no representa uso;
- no descargar bajo una persona que permanece quieta;
- descargar una vez después de una visita real;
- volver al estado preparado sin zumbido del servo;
- soportar reinicio o pérdida de alimentación sin bloquear el inodoro; y
- seguir siendo fácil de limpiar e inspeccionar.

Si la geometría del baño hace que el PIR sea inherentemente poco fiable, no añada retrasos cada vez mayores hasta volver impredecible el sistema. Otro tipo de sensor — distancia, asiento u ocupación dedicada — puede encajar mejor. La arquitectura importa menos que un comportamiento cotidiano fiable.

## La descarga automática es anterior a Arduino

La descarga automática no empezó con los microcontroladores.

Una solicitud estadounidense de **1915** describía un mecanismo de descarga posterior controlado por la presión del asiento. Otro dispositivo automático presentado en **1950** utilizaba el hecho de sentarse y levantarse para preparar y accionar la descarga. Son antecedentes mecánicos, no sistemas de sensor sin contacto.

Un antecesor mucho más cercano a la descarga sensorial actual aparece en una patente presentada en **1965** por **Minoru Teshima, de Tokio, Japón**. Su sistema detectaba la presencia de un cuerpo humano cerca del asiento y accionaba la descarga cuando la persona se alejaba. La electrónica era muy distinta de un montaje PIR + Arduino, pero la idea de control es familiar: detectar al usuario, reconocer la salida y después descargar.

Patentes de retrofit posteriores combinaron sensores externos con actuadores motorizados para inodoros manuales existentes. La versión DIY pertenece a esa larga línea de adaptación y no representa la invención de un nuevo tipo de inodoro.

## Lo que conviene recordar

La parte útil de AutoFlush no es el servo. Es la lógica de decisión y el respeto por el inodoro que ya existe.

Mida primero la mecánica. Trate el PIR como evidencia de movimiento, no como presencia garantizada. Pruebe la alimentación en banco. Permita una sola descarga por visita aceptada. Mantenga la electrónica a bajo voltaje y protegida de humedad. Y, sobre todo, conserve la descarga manual normal.

Hecho así, el prototipo se convierte en lo que debería ser un buen proyecto práctico para el hogar y el día a día: una pequeña comodidad que se gana su lugar en silencio en vez de crear otra tarea doméstica.

## Fuentes

- [Adafruit Learning System — PIR Motion Sensor](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor)
- [Arduino Documentation — Servo Library](https://docs.arduino.cc/libraries/servo/)
- [Arduino Help Center — What power supply can I use with my Arduino board?](https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board)
- [Arduino Help Center — Troubleshoot servo motors](https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors)
- [Google Patents — US1249258A, Flushing Mechanism](https://patents.google.com/patent/US1249258A/en)
- [Google Patents — US2628363A, Automatic Toilet Flush Device](https://patents.google.com/patent/US2628363A/en)
- [Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets](https://patents.google.com/patent/US3482268A/en)
- [Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus](https://patents.google.com/patent/US20120317709A1/en)
