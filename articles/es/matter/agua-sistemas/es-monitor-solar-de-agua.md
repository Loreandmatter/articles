---
title: "Monitor solar de agua — medición autónoma del nivel"
slug: "es-monitor-solar-de-agua"
conceptId: "solarni-monitor-vode"
description: "Cómo construir y poner en servicio un monitor solar del nivel de agua para un tanque o depósito remoto: elegir sensor, definir referencia, calibrar, medir el presupuesto energético, hacer visibles los datos obsoletos y separar monitorización de control de bombas."
excerpt: "Un buen monitor solar no es solo un sensor con batería. Es una cadena desde la superficie del agua hasta la medición, registro, energía solar, marca temporal y alerta, con calibración y fallos visibles."
legacyCategory: "voda"
era: "lab"
topic: "voda-sistemi"
subcategory: "monitoring"
year: 1996
yearDisplay: "1996 — una estación mareográfica NOAA en Yaupon Beach, Carolina del Norte, documenta panel solar, medidor Sutron 8200 y sensor de nivel conectado; instalación de campo temprana y directamente documentada, no invención del control solar del agua"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Estados Unidos — el registro NOAA de Yaupon Beach de 1996 documenta directamente una instalación solar para medir nivel de agua; la hidrometría y el registro ambiental solar ya existían en otros contextos"
originCanonical: true
tags: ["agua", "sistemas de agua", "nivel de agua", "energía solar", "monitorización remota", "sensores", "registro de datos"]
coverImage: "/images/es/lab/voda-sistemi/es-monitor-solar-de-agua/cover.webp"
coverImageAlt: "Monitor solar de agua"
gallery: []
sources:
  - title: "NOAA — Yaupon Beach Tide Station Note, 1996"
    url: "https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf"
  - title: "NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide"
    url: "https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf"
  - title: "NOAA — Guidance for Capturing Water Levels, 2025"
    url: "https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf"
  - title: "U.S. Geological Survey — How the USGS Monitors Water"
    url: "https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water"
  - title: "U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment"
    url: "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf"
  - title: "Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System"
    url: "https://www.sciencedirect.com/science/article/pii/S0920548922000113"
  - title: "U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
featured: false
video:
  youtubeId: "qbyozevxLK4"
  title: "I Built a Solar-Powered Water Tank Level Sensor"
  description: "Vídeo de referencia sobre un monitor solar de nivel de depósito; las imágenes, componentes y resultados de medición no se han verificado independientemente. Los sensores requieren calibración y mantenimiento, y la electrónica exterior protección meteorológica y eléctrica. Mostrar el nivel no garantiza agua potable ni protección fiable contra desbordamientos."
  url: "https://www.youtube.com/watch?v=qbyozevxLK4"
readTime: 12
related: []
---


<aside class="article-warning" role="note">
<strong>Este monitor sirve para observación y alarmas probadas, no como única protección contra desbordamiento, funcionamiento en seco de bombas o pérdida de suministro de agua potable.</strong> Mantenga la construcción a baja tensión, use un paquete de batería protegido y un controlador de carga compatible, y mantenga la electrónica fuera del agua salvo que esté específicamente certificada para esa instalación. No entre en un depósito, cisterna o espacio confinado para instalar o mantener un sensor. El control automático de bombas o válvulas requiere protección fail-safe independiente y una revisión de diseño separada.
</aside>

Un depósito remoto puede fallar en silencio.

El nivel baja, pero nadie lo ve. Un flotador se atasca. La radio queda fuera de línea. Una batería pequeña pasa tres días nublados descargándose. El panel sigue mostrando el número de ayer y parece perfectamente normal.

Por eso un monitor solar de agua útil no es simplemente sensor más panel.

Es una cadena:

**superficie del agua → sensor → lectura bruta → referencia/calibración → registrador de datos → batería/alimentación solar → registro local → comunicación → marca de tiempo/estado → decisión humana**

Si falla cualquier eslabón, el monitor debe hacer visible el fallo en vez de convertirlo en un nivel creíble.

<span id="qué-cubre-este-artículo"></span>

## Qué puede hacer un monitor de nivel

Un **monitor autónomo del nivel de agua** proporciona mediciones e información sobre su estado.

Una cadena de medición útil incluye:
- medir nivel en depósito, cisterna, pozo o embalse;
- elegir entre sensores sin contacto, de presión y mecánicos;
- convertir una distancia o presión bruta en un nivel útil;
- calibrar contra una referencia física;
- alimentar un registrador de datos con energía solar y batería;
- registro local y comunicación remota opcional;
- estados de datos obsoletos, batería baja y fallo de sensor;
- puesta en marcha y mantenimiento prácticos.

Se necesitan sistemas independientes para:
- bombeo solar;
- diseño de control de riego;
- sensores de calidad de agua;
- tratamiento de agua potable;
- cableado automático de bombas;
- protección frente a inundaciones.

Un monitor de nivel puede informar a esos sistemas, pero no es el mismo sistema.

## Empiece por la pregunta de agua, no por la electrónica

Antes de elegir un sensor, decida qué necesita saber realmente.

Para un depósito, la pregunta útil puede ser:
- “¿Hay suficiente agua para mañana?”
- “¿Ha dejado de llenarse el depósito?”
- “¿Se acerca el nivel al rebosadero?”
- “¿A qué velocidad cae la reserva?”

Esas preguntas no siempre necesitan precisión milimétrica.

Para un pozo, río o embalse, en cambio, la medición puede necesitar un datum fijo y una elevación de superficie trazable.

Esa distinción cambia sensor, instalación y calibración.

Una pantalla aficionada que diga **63%** puede ser útil en un depósito doméstico y seguir siendo inadecuada para registros hidrológicos.

## Tres familias prácticas de sensores

### Ultrasónico o acústico sin contacto

Un sensor sobre el agua mide la distancia a la superficie.

**Útil cuando:**
- hay un camino vertical despejado;
- no se desea contacto con el agua;
- el espacio superior es accesible.

**Vigile:**
- condensación en la cara del sensor;
- espuma;
- turbulencia;
- tirantes o tuberías interiores;
- depósitos estrechos con reflexiones no deseadas;
- distancia mínima/máxima;
- efectos de temperatura.

Proyectos comunitarios muestran repetidamente que un sensor estable en banco seco puede volverse errático dentro de un espacio húmedo. Trátelo como una cuestión de diseño a ensayar, no como algo que se arreglará después promediando a ciegas.

### Transductor de presión sumergible

Un sensor cerca del fondo estima profundidad por presión hidrostática.

**Útil cuando:**
- la superficie es difícil de observar desde arriba;
- el depósito o pozo es profundo;
- una instalación sumergida protegida es viable.

**Vigile:**
- compensación ventilada frente a absoluta;
- tensión del cable;
- sedimentos;
- ensuciamiento;
- deriva;
- compatibilidad con el agua;
- corrección de presión atmosférica cuando proceda.

### Flotador, encoder de eje o interruptor de umbral

Un flotador sigue mecánicamente la superficie.

**Útil cuando:**
- basta una indicación simple alto/bajo;
- el agua está tranquila y el mecanismo puede moverse libremente;
- se valora la simplicidad mecánica.

**Vigile:**
- residuos;
- atascos;
- desgaste de cable o guía;
- obstrucción mecánica.

El “mejor” sensor es el que tiene modos de fallo compatibles con el depósito real.

## El punto de referencia forma parte del instrumento

Un número bruto aún no es un nivel útil.

Para un sensor ultrasónico, defina dos distancias físicas:

- **d_empty** = desde la cara del sensor hasta el nivel utilizable más bajo;
- **d_full** = desde la cara del sensor hasta el nivel utilizable más alto.

Para una distancia actual **d**, un depósito sencillo de paredes rectas puede usar:

**fraction full = (d_empty − d) / (d_empty − d_full)**

y después:

**percent full = 100 × fraction full**

Limite a 0–100% solo después de comprobar que la lectura bruta es físicamente plausible. Un sensor averiado que devuelve un número absurdo debe producir **FAULT**, no “0%”.

En un depósito irregular, nivel no es proporcional a volumen. Use la tabla del fabricante, una curva de calibración medida u otra relación verificada.

## Construya un monitor capaz de decir “no lo sé”

Cada registro debe contener más que el nivel.

Un paquete útil incluye:
- nivel medido o distancia/presión bruta;
- marca de tiempo;
- tensión o estado de batería;
- estado del sensor;
- estado de comunicación;
- opcionalmente estado de panel/carga;
- identificador de firmware/dispositivo si existen varios nodos.

Defina estados visibles:

| Estado | Significado |
|---|---|
| VALID | lectura aprobó controles de rango y frescura |
| STALE | última lectura válida es más antigua que el intervalo permitido |
| SENSOR_FAULT | valor ausente, implausible o fuera de rango |
| LOW_BATTERY | reserva energética por debajo del umbral elegido |
| COMMS_LOST | puede haber datos locales, pero falló la entrega remota |

Esto importa porque **el silencio no es un nivel de agua**.

## Una construcción representativa de baja tensión

Un primer sistema práctico puede incluir:

- un sensor adecuado al sitio;
- registrador de datos o microcontrolador de bajo consumo;
- almacenamiento local no volátil;
- enlace opcional radio/LoRa/celular;
- controlador solar de carga de fábrica compatible con la batería;
- paquete de batería recargable protegido;
- panel fotovoltaico;
- fusible dimensionado para circuito y conductores de baja tensión;
- caja resistente a intemperie y prensaestopas;
- soporte rígido del sensor;
- método manual e independiente para comprobar el nivel.

Conexión conceptual:

**panel solar → controlador de carga → batería protegida → monitor de baja tensión con fusible**

y por separado:

**sensor de nivel → registrador de datos → almacenamiento local → radio opcional**

No conecte una bomba ni válvula durante la primera puesta en marcha.

## Mida el presupuesto energético antes de dimensionar el solar

El error más común es elegir el panel por intuición.

Mida primero el monitor.

Un nodo remoto tiene varios estados:
- sleep;
- calentamiento del sensor;
- medición;
- registro local;
- transmisión de radio;
- recepción/escucha;
- indicación de estado.

El uso diario es la suma de la energía consumida en todos esos estados.

Si mide corriente directamente:

**energía (Wh) = tensión × corriente (A) × tiempo (h)**

En una instalación real, un medidor DC en línea puede resultar más sencillo que estimar cada estado de firmware por separado.

Dimensione batería y panel a partir de:
- energía diaria medida;
- autonomía deseada sin sol;
- profundidad de descarga permitida por el fabricante;
- pérdidas del controlador;
- peores condiciones solares estacionales relevantes;
- restricciones de carga a baja temperatura;
- sombra y orientación.

No existe una respuesta universal “panel de 5 W + 18650”.

La guía USGS describe sistemas profesionales de 12 V en los que sensores y loggers funcionan con batería recargada mediante solar. Eso valida la arquitectura, no un tamaño de hobby concreto.

## Por qué la comunicación suele consumir más energía que la medición

Medir el nivel puede tardar milisegundos o segundos.

La radio puede dominar el consumo si:
- permanece conectada continuamente;
- reintenta con frecuencia;
- usa celular con mala cobertura;
- mantiene Wi-Fi despierto;
- transmite mucho más a menudo de lo necesario.

Separe **intervalo de muestreo** de **intervalo de transmisión**.

Por ejemplo, el monitor puede registrar localmente más a menudo de lo que transmite. El horario debe seguir la velocidad real de cambio del agua y las consecuencias de recibir información tarde.

Sistemas profesionales USGS ofrecen un precedente útil: registrar nivel localmente a intervalos cortos y transmitir telemetría con menor frecuencia. Es un patrón de arquitectura, no un calendario universal.

## Puesta en marcha en banco antes del tejado o campo

### 1. Defina la referencia

Mida posición del sensor, nivel utilizable mínimo y máximo.

Regístrelos físicamente, no solo en firmware.

### 2. Pruebe puntos conocidos

Pruebe varias distancias o niveles conocidos a lo largo del rango.

Como mínimo:
- cerca del extremo bajo;
- cerca de la mitad;
- cerca del extremo alto.

Registre:
- valor de referencia;
- valor del sensor;
- diferencia;
- temperatura/condiciones si importan.

### 3. Pruebe lecturas imposibles

Desconecte u obstruya el sensor.

Confirme que el software produce **FAULT**, no un porcentaje plausible.

### 4. Pruebe datos obsoletos

Corte la comunicación mientras el registrador de datos sigue funcionando.

La pantalla remota debe mostrar la última marca de tiempo y advertencia de datos obsoletos/comunicación.

### 5. Pruebe batería baja

Use un modo seguro del controlador o una fuente de banco controlada si corresponde; no sobredescargue deliberadamente la batería.

Confirme que la baja tensión se vuelve visible y que los datos se conservan.

### 6. Pruebe recuperación

Restaure sensor, alimentación y comunicación.

Compruebe que vuelve a VALID sin rellenar silenciosamente huecos con datos inventados.

## Instálelo sin dificultar el mantenimiento del agua

El monitor no debe hacer más difícil mantener el depósito.

Para un sensor superior sin contacto:
- use soporte rígido;
- mantenga despejado el camino acústico/radar;
- evite situarlo directamente sobre turbulencia de entrada si es posible;
- deje la cara accesible sin entrar en el depósito;
- use bucles de goteo donde proceda;
- selle penetraciones sin atrapar agua en la caja.

Para un sensor de presión:
- proteja el cable contra tracción y abrasión;
- manténgalo alejado de sedimento pesado cuando sea posible;
- conserve la ventilación/referencia requerida;
- permita retirarlo desde fuera del espacio confinado.

Las guías NOAA y USGS tratan control de referencia, geometría de instalación y comprobaciones independientes como parte de la medición, no como accesorios.

## Calibre después de instalar

Precisión de banco no es precisión de campo.

Una vez instalado:
1. haga una medición manual independiente desde un punto repetible;
2. registre al mismo tiempo la lectura del monitor;
3. repita con varios niveles;
4. calcule la diferencia;
5. investigue offset sistemático, no linealidad o valores atípicos intermitentes.

Si el sensor se mueve, cambia la geometría, se sustituye el transductor o se limpian depósitos, vuelva a comprobar la calibración.

El monitor necesita un registro de mantenimiento igual que el sistema de agua observado.

## Nivel no es lo mismo que volumen

Un depósito vertical rectangular puede tener una relación casi lineal nivel-volumen.

Un cilindro horizontal, una cisterna cónica o un embalse irregular no.

Si el panel muestra litros, necesita una relación nivel-volumen específica de esa geometría.

En caso contrario muestre **nivel** o **porcentaje del rango utilizable calibrado**.

Así evita falsa precisión.

## La energía solar necesita su propia señal de salud

Un monitor puede medir el agua correctamente mientras su sistema de alimentación falla lentamente.

Registre al menos un indicador:
- tensión de batería;
- estado de carga cuando sea fiable;
- estado del controlador;
- corriente del panel cuando sea útil.

Pregunte:
- ¿Se recupera la batería tras amanecer?
- ¿Aumenta la caída nocturna con las semanas?
- ¿La sombra invernal impide carga completa?
- ¿Coincide una caída de radio con baja tensión?
- ¿Una nueva versión de firmware aumentó el consumo?

El subsistema solar no es “instalar y olvidar”.

## Batería: use un paquete, no celdas sueltas

Para un monitor remoto pequeño, use un paquete completo de batería recargable con protección apropiada y un cargador/controlador compatible con su química.

No diseñe el sistema alrededor de celdas 18650 sueltas y de procedencia desconocida.

La CPSC advierte que las celdas de ion-litio sueltas pueden cortocircuitarse, sobrecalentarse y entrar en thermal runaway, sobre todo con cargadores inadecuados.

También importan los límites térmicos. Siga la documentación de batería y controlador sobre carga fuera del rango permitido.

## El almacenamiento local es más importante que un dashboard elegante

Un sistema remoto debería seguir registrando cuando falle la red.

Si cada medición existe únicamente en la nube, perder Wi-Fi, gateway LoRa, servicio celular o acceso a la cuenta significa perder el registro de agua.

Una arquitectura más fuerte es:

**sensor → registro local con marca de tiempo → transmisión opcional → pantalla remota**

Entonces la vista remota puede distinguir:
- no hay una nueva medición;
- existe localmente, pero no fue transmitida;
- falló el propio sensor.

Es un modelo de fallo mucho más útil.

## Una alarma no es control

Una alarma “depósito por debajo del 20%” es información.

Arrancar una bomba es control.

El segundo sistema añade:
- fallo de relé/contactor;
- riesgo de trabajo en seco;
- riesgo de desbordamiento;
- sensor atascado;
- pérdida de comunicación;
- ciclado de bomba;
- red eléctrica o tensiones mayores;
- consecuencias de un fallo de software.

Por eso el alcance técnico termina en registro y alarmas probadas.

Una bomba o válvula debe usar protecciones locales independientes y diseño adecuado a equipo, tensión y consecuencias de fallo.

## Fallos comunes

| Qué observa | Primera pregunta |
|---|---|
| El nivel salta brevemente | ¿reflexión, condensación, turbulencia, interferencia o soporte flojo? |
| La lectura deriva lentamente | ¿deriva de sensor, referencia de presión, depósito o soporte cambiante? |
| El panel de control queda congelado en un valor plausible | ¿falta lógica de marca de tiempo/dato obsoleto? |
| La batería nunca se recupera por completo | ¿sombra, recurso invernal, batería envejecida o mayor consumo? |
| La radio funciona solo en días soleados | ¿reserva energética o caída de tensión durante transmisión? |
| Marca 60% pero los litros son incorrectos | ¿conversión geométrica equivocada? |
| Sensor desconectado indica lleno | ¿manejo de fallos convierte datos ausentes en un valor válido? |

Un buen monitor se diseña alrededor de esos fallos antes de ser considerado fiable.

## Por qué 1996 es el hito histórico

Medir niveles de agua es mucho más antiguo que la electrónica fotovoltaica.

Para la combinación específica **sensor de nivel + adquisición remota + carga solar**, la nota NOAA de Yaupon Beach ofrece un ejemplo de campo directamente documentado.

La estación se instaló el **16 de mayo de 1996** y la nota describe:
- panel solar;
- medidor de marea Sutron 8200;
- sensor de nivel conectado;
- estación costera remota.

El manual acústico NOAA de agosto de 1998 documenta después la misma familia con más detalle: medición acústica, registro digital, telemetría GOES, batería interna y recarga solar.

Es una línea operativa documentada, no una afirmación de invención.

<span id="dónde-termina-este-artículo"></span>

## Monitorización y protección independiente

Una **monitorización remota del nivel de agua alimentada por solar** fiable requiere:
- selección de sensor;
- datum/referencia;
- calibración;
- conversión nivel/volumen;
- presupuesto energético solar/batería;
- registro local y telemetría;
- estados de datos obsoletos y fallos;
- puesta en marcha;
- mantenimiento;
- límite de automatización solo con alertas.

No sustituye:
- diseño de control de bombas;
- ingeniería de inundaciones;
- evaluación de potabilidad;
- instrumentación de calidad de agua;
- dimensionado de bombas solares.

## Conclusión

Un monitor solar fiable se construye alrededor de **verdad de medición y fallo visible**, no alrededor del panel de control.

La secuencia práctica es:

**definir la pregunta de agua → elegir sensor → establecer referencia → probar niveles conocidos → medir presupuesto energético → instalar el sistema solar y el registrador de datos → calibrar in situ → hacer visibles los datos obsoletos y los fallos → registrar localmente → mantener y volver a comprobar**

Si el sistema puede decir claramente tanto **“el depósito está a este nivel”** como **“ahora mismo no puedo confiar en esta lectura”**, está haciendo su trabajo real.

## Fuentes

- [NOAA — Yaupon Beach Tide Station Note, 1996](https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf)
- [NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide](https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf)
- [NOAA — Guidance for Capturing Water Levels, 2025](https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf)
- [U.S. Geological Survey — How the USGS Monitors Water](https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water)
- [U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment](https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf)
- [Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System](https://www.sciencedirect.com/science/article/pii/S0920548922000113)
- [U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
