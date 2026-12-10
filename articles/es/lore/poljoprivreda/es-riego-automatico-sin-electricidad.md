---
title: "Riego automático sin electricidad"
slug: "es-riego-automatico-sin-electricidad"
conceptId: "automatsko-navodnjavanje-bez-struje"
description: "Una bomba de ariete hidráulico puede elevar agua sin motor externo y un depósito elevado puede alimentar el riego por gravedad. Aprenda a medir caudal, caída y elevación, estimar la entrega real, dimensionar el depósito como amortiguador y distinguir un sistema hidromecánico de la automatización inteligente con baterías."
excerpt: "El ariete hidráulico puede funcionar sin energía motriz externa; una válvula Zigbee no. Un sistema off-grid fiable separa elevación de agua, almacenamiento, hidráulica de zona y programación del riego."
legacyCategory: "poljoprivreda"
era: "lore"
topic: "poljoprivreda"
subcategory: "navodnjavanje"
year: 1906
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
yearDisplay: "1906 — John Emery Lester presenta en Nebraska una patente estadounidense de ariete hidráulico que menciona expresamente su uso en obras de riego; un contexto temprano y preciso de riego, no la fecha de invención del riego ni del propio ariete"
originDisplay: "Estados Unidos — una patente de Nebraska de 1906 documenta un ariete accionado por agua destinado al riego; el núcleo autoactuante es anterior y se remonta al diseño francés de Joseph-Michel Montgolfier de 1796"
originCanonical: true
tags: ["automatización", "riego", "ariete hidráulico", "riego por gravedad", "off-grid", "almacenamiento de agua", "programación del riego"]
coverImage: "/images/es/lore/poljoprivreda/es-riego-automatico-sin-electricidad/cover.webp"
coverImageAlt: "Diagrama de un sistema de riego con bomba de ariete hidráulico con tanque de almacenamiento y válvulas Zigbee"
gallery: []
sources:
  - title: "NC State Extension — Hydraulic Ram Pumps"
    url: "https://content.ces.ncsu.edu/hydraulic-ram-pumps"
  - title: "Clemson Extension — Homemade Hydraulic Ram Pump for Livestock Water"
    url: "https://lgpress.clemson.edu/publication/homemade-hydraulic-ram-pump-for-livestock-water/"
  - title: "Colorado State University Extension — Drip Irrigation for Home Gardens"
    url: "https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/"
  - title: "USDA ARS — Irrigation Scheduling"
    url: "https://www.ars.usda.gov/research/publications/publication/?seqNo115=193569"
  - title: "Google Patents — US868194A Hydraulic Ram"
    url: "https://patents.google.com/patent/US868194A/en"
  - title: "University of Houston — Hydraulic Ram"
    url: "https://engines.egr.uh.edu/episode/2116"
related: ["kap-po-kap-navodnjavanje-diy", "porone-navodnjavanje-glinene-kapsule"]
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-23T00:00:00.000Z"
video:
  youtubeId: "mpOE3XfoT5U"
  title: "How to Build a Hydraulic Ram Pump"
  description: "Vídeo relacionado con una bomba de ariete hidráulico sin motor eléctrico; tuberías, caudal de entrada y rendimiento no se han verificado. Usa la energía del agua descendente y golpes de ariete repetidos: sin motor no significa sin presión ni energía. Use componentes de presión adecuados, aísle y despresurice antes de intervenir, compruebe permisos y rebose y calcule el soporte de depósitos elevados llenos."
  url: "https://www.youtube.com/watch?v=mpOE3XfoT5U"
featured: false
readTime: 14
---


<aside class="article-warning" role="note">
<strong>El ariete hidráulico no lleva motor, pero sí produce golpes de presión.</strong> Su ciclo genera deliberadamente golpe de ariete. Utilice tuberías, válvulas y accesorios adecuados para la presión real y respete los límites del fabricante. Aísle y despresurice antes de intervenir. Un depósito elevado también es una carga estructural importante: su soporte debe estar dimensionado para la masa llena y las cargas locales de viento, heladas y otras condiciones. Disponga rebosadero y drenaje controlados y compruebe la normativa local antes de derivar agua de un arroyo, manantial u otra fuente.
</aside>

“Riego automático sin electricidad” parece una sola tecnología. En realidad son varios sistemas superpuestos. El ariete puede elevar agua sin motor eléctrico. Un depósito elevado crea presión por gravedad. Pero una válvula a batería, una radio Zigbee o un hub siguen consumiendo energía eléctrica.

La pregunta útil no es:

**¿Usa electricidad?**

Sino:

**¿Qué parte obtiene energía del agua y la gravedad, qué parte requiere baterías y puede toda la cadena suministrar al cultivo el volumen correcto en el momento correcto?**

## “Sin electricidad” puede significar tres cosas

| Arquitectura | Elevación de agua | Control de zona | Descripción precisa |
|---|---|---|---|
| Ariete + depósito + salida manual/mecánica | Agua en movimiento y golpe de ariete | Manual o mecánico | Sin energía externa de bombeo; posiblemente sin electricidad |
| Ariete + depósito + temporizador/válvula a batería | Agua en movimiento | Electrónica a batería | Automatización sin red, **no sin energía eléctrica** |
| Ariete + válvulas Zigbee + hub alimentado | Agua en movimiento | Baterías + radio/hub | Riego inteligente off-grid o de muy bajo consumo de red |

La ilustración actual se parece más a la tercera variante.

El ariete es la bomba sin energía externa; la electrónica es otra capa.

## El lugar decide si el ariete es viable

No basta con tener un arroyo.

Hace falta:
- caudal continuo;
- caída vertical útil hasta la bomba;
- salida segura para el agua descargada;
- elevación razonable hasta el depósito;
- entrega suficiente para reponer almacenamiento entre riegos.

NC State Extension indica que el ariete es útil con flujo continuo y una caída aprovechable de al menos aproximadamente **0,91 m**. El menor caudal suele darse en verano, precisamente cuando aumenta la demanda. Mida entonces.

## El ariete intercambia caudal y caída por elevación

El agua acelera por la tubería motriz y sale por la válvula de descarga. Cuando esta se cierra rápidamente se produce un golpe de presión que impulsa parte del agua por la válvula de entrega hacia la cámara de aire y la tubería de impulsión. Después baja la presión, la válvula vuelve a abrir y el ciclo se repite. NC State cita aproximadamente **20–100 ciclos por minuto**. No hay motor.

Pero no toda el agua de entrada sube al depósito.

## “Pierde 80–90 %” no es una constante universal

NC State utiliza:

**Q = 1440 × E × S × F / L**

donde:
- **Q** = agua entregada por día;
- **E** = eficiencia de la instalación;
- **S** = caudal de fuente;
- **F** = caída;
- **L** = elevación.

En su ejemplo:
- 20 gpm de fuente;
- 4 ft de caída;
- 24 ft de elevación;
- E = 0,6.

Resultado:

**2.880 gal/día = 2 gpm**

Ahí llega al destino el 10 % del caudal fuente.

Con otro cociente L/F, cambia la proporción.

La pregunta correcta es:

**¿Cuánto llega al depósito con mi caudal, caída y elevación?**

El agua descargada tampoco desaparece; si es realmente “desperdicio” depende de dónde drene.

## Mida cuatro números antes de comprar equipo

1. **Caudal de estiaje.**
2. **Caída vertical fuente→bomba.**
3. **Elevación vertical bomba→depósito.**
4. **Demanda de la zona de riego por evento.**

NC State recomienda como referencia que la tubería motriz tenga al menos unas **cinco veces la caída vertical**.

Un depósito grande no compensa una fuente incapaz de rellenarlo.

## El depósito conecta bomba y cultivo

El ariete funciona mejor de forma continua cuando la fuente lo permite. El cultivo no necesita agua continuamente. El depósito desacopla esos ritmos.

Ejemplo:
- ariete: 2 L/min;
- zona: 10 L/min;
- duración: 45 min.

Demanda:

**10 × 45 = 450 L**

Aporte del ariete:

**2 × 45 = 90 L**

El depósito aporta:

**450 − 90 = 360 L**

antes de reserva, volumen inutilizable y nivel mínimo para presión.

Por eso un volumen universal de depósito no sirve.

## Dimensione almacenamiento con el ciclo real

Para una zona:

**buffer útil ≈ caudal de zona × duración − aporte del ariete durante el evento + reserva**

Después pregunte:
- ¿cuánto tiempo hay hasta la siguiente zona?;
- ¿qué nivel mínimo mantiene suficiente presión?;
- ¿cómo cambia la demanda con la estación?;
- ¿qué ocurre en el caudal mínimo del verano?;
- ¿a dónde va el rebose?

El depósito se dimensiona con una cuenta de agua.

## La altura crea presión, pero no tanta como muchos emisores esperan

Aproximación útil:

**1 m de columna de agua ≈ 9,8 kPa ≈ 1,42 psi**

Si el agua está solo 2 m por encima del emisor hay unos 2,8 psi antes de pérdidas. Muchos productos de goteo esperan más. Colorado State University Extension explica que los emisores sensibles a presión cambian su caudal con la presión y que los compensantes solo funcionan dentro de su rango especificado.

“Goteo” no significa “funciona con cualquier depósito elevado”.

## La presión cambia al bajar el nivel del depósito

Si el nivel baja 1 m, también baja aproximadamente 1 m de carga disponible.

Puede aparecer:
- más caudal al principio;
- menos al final;
- mayor entrega en puntos bajos;
- menor entrega al final de líneas largas.

Pruebe una zona y mida primer, medio y último emisor, además de puntos altos y bajos.

Una app no corrige hidráulica que no mide.

## La filtración tiene dos trabajos

**En la fuente:** rejilla gruesa contra hojas, ramas y residuos grandes.

**Antes de emisores pequeños:** filtro fino contra arena, sedimento, algas y suciedad del depósito.

Colorado State destaca la filtración, especialmente con agua no municipal.

Una entrada del ariete con rejilla no garantiza agua apta para microemisores.

## La automatización no sabe si la planta necesita agua

Abrir una válvula automáticamente no equivale a programar bien el riego.

USDA ARS define la programación alrededor de:

**cuándo regar** y **cuánta agua aplicar**

Puede apoyarse en balance de agua del suelo, sensores, estado de la planta, etapa del cultivo, clima y evapotranspiración.

Un temporizador solo sabe cuándo recibió la orden de abrir.

## Dos arquitecturas son válidas

### 1. Núcleo estrictamente hidromecánico

- fuente continua;
- ariete;
- conducción;
- depósito elevado;
- distribución compatible con la carga;
- control manual o mecánico documentado.

Puede funcionar sin electricidad.

Si las zonas se abren a mano, el riego no es totalmente automático.

### 2. Automatización inteligente sin red

Añada:
- válvulas a batería;
- temporizador/controlador;
- hub inalámbrico opcional.

Coincide con la ilustración.

No necesita red eléctrica, pero **sí energía eléctrica**.

## Construya desde la fuente hacia la planta

1. **Confirme la fuente y el acceso legal.**
2. **Mida el caudal de estiaje.**
3. **Mida caída y elevación por separado.**
4. **Estime la entrega del ariete.** Use la relación de NC State o datos del fabricante.
5. **Seleccione ariete y tubería motriz.**
6. **Elija altura del depósito según presión necesaria.**
7. **Dimensione almacenamiento según demanda y recarga.**
8. **Elija distribución de baja presión compatible.**
9. **Instale rejilla, rebosadero y filtro de riego accesibles.**
10. **Elija la capa de control.** Manual/mecánica o batería.
11. **Pruebe fugas, rebose, ciclos y llenado.**
12. **Mida la entrega real al depósito.**
13. **Mida el caudal real de la zona en varios puntos.**
14. **Programe según cultivo y suelo.**
15. **Revise fuente, filtros, demanda, heladas y baterías durante la temporada.**

## Ejemplo de balance

Suponga:
- entrega del ariete: 4 L/min;
- demanda de zona: 12 L/min;
- duración: 60 min.

Consumo:

**12 × 60 = 720 L**

Aporte del ariete:

**4 × 60 = 240 L**

Extracción neta del depósito:

**480 L**

Si deben quedar 200 L para presión y reserva, el volumen útil inicial debe superar:

**480 + 200 = 680 L**

Reponer 480 L a 4 L/min tarda:

**120 minutos**

Por tanto otra zona idéntica no puede arrancar inmediatamente salvo que exista más almacenamiento útil.

## Diagnostique la cadena completa

| Observación | Capa probable | Revise primero |
|---|---|---|
| Ariete funciona, depósito llena lento | Fuente/bomba | Caudal, caída, elevación, fugas, rendimiento |
| Ariete se para | Fuente/ariete | Residuos, variación de caudal, tubería, válvula, drenaje |
| Depósito lleno, últimos emisores débiles | Distribución | Carga, fricción, longitud, tamaño de zona, emisor |
| Depósito vacío antes de terminar | Almacenamiento | Demanda, duración, aporte, reserva |
| Temporizador funciona, suelo demasiado húmedo | Agronomía | Humedad radicular, lluvia, etapa, duración |
| Orden de válvula sin agua | Control/hidráulica | Batería, válvula, nivel, filtro |
| Atascos frecuentes | Calidad de agua | Sedimento, algas, filtro, lavado |
| Funciona en primavera, falla en verano | Estacional | Caudal mínimo y mayor demanda |

## Las válvulas inteligentes deben fallar de forma segura

Conviene que:
- una batería agotada no deje flujo continuo incontrolado;
- el estado tras reset sea conocido;
- exista operación manual;
- haya aislamiento aguas arriba;
- el rebosadero tenga ruta segura.

No use cifras genéricas de duración de batería.

Dependen del hardware real, actuador, radio, temperatura y frecuencia de uso.

## La fórmula de la bomba no es el calendario de riego

La ecuación hidráulica estima **oferta**. No determina **demanda del cultivo**. Más agua disponible no significa que la planta necesite más.

Un depósito lleno tampoco es una orden para regar.

USDA recomienda ajustar según suelo y cultivo:
- reducir o saltar tras lluvia efectiva;
- cambiar con la estación;
- comprobar humedad de raíces;
- verificar periódicamente el volumen aplicado.

## Diferencia respecto a otros sistemas de baja energía

Esta arquitectura resuelve:

**el agua está abajo y debe subir a un depósito o parcela.**

Si la fuente ya está por encima, el ariete puede ser innecesario y la gravedad directa más simple. Las cápsulas porosas de arcilla resuelven otro problema: entrega lenta localizada bajo tierra. El diseño detallado de la red de goteo es también otra materia.

El ariete merece su complejidad cuando realmente hay caudal y caída aprovechables.

## Del ariete autoactuante al control off-grid moderno

Joseph-Michel Montgolfier desarrolló en **1796 en Francia** un ariete hidráulico autoactuante. University of Houston describe la mejora clave: el ciclo podía repetirse solo con la energía del agua. Un marcador específicamente vinculado al riego aparece en EE. UU. en **1906**. John Emery Lester, de Beatrice, Nebraska, presentó una patente que menciona elevar agua “as in irrigation works”.

Por eso **Nebraska, 1906** es un contexto documentado útil para ariete hidráulico aplicado al riego. No es la fecha de invención del riego, del ariete, del goteo ni del control inalámbrico.

## La mejor automatización empieza con un balance de agua

El sistema no tiene éxito porque el ariete golpee y el teléfono abra una válvula.

Tiene éxito cuando:

**la fuente puede reponer el depósito, el depósito puede amortiguar el evento, la carga puede operar la distribución y el calendario coincide con la demanda del cultivo.**

La cadena es:

**fuente → caída → ariete → elevación → almacenamiento → presión → zona → suelo → cultivo**

Automatice después de hacer funcionar esa cadena.

## Fuentes

- [NC State Extension — Hydraulic Ram Pumps](https://content.ces.ncsu.edu/hydraulic-ram-pumps)
- [Clemson Extension — Homemade Hydraulic Ram Pump for Livestock Water](https://lgpress.clemson.edu/publication/homemade-hydraulic-ram-pump-for-livestock-water/)
- [Colorado State University Extension — Drip Irrigation for Home Gardens](https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/)
- [USDA ARS — Irrigation Scheduling](https://www.ars.usda.gov/research/publications/publication/?seqNo115=193569)
- [Google Patents — US868194A Hydraulic Ram](https://patents.google.com/patent/US868194A/en)
- [University of Houston — Hydraulic Ram](https://engines.egr.uh.edu/episode/2116)
