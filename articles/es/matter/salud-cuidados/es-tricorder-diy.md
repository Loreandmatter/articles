---
title: "Tricorder DIY"
slug: "es-tricorder-diy"
conceptId: "diy-tricorder"
description: "Un tricorder DIY puede ser un instrumento educativo multisensor útil si cada lectura se trata como una medición con condiciones e incertidumbre, no como un diagnóstico sanitario automático."
excerpt: "La parte difícil no es meter más sensores en una caja. Es saber qué números merecen confianza, cuáles muestran solo una tendencia, cuándo la colocación cambia el resultado y dónde debe detenerse un instrumento educativo antes de una decisión de salud."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "environmental-monitoring"
year: 2007
region: "North America"
country: "Canada"
originCountries: ["Canada"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2007 — Peter Jansen documenta el comienzo del desarrollo del Science Tricorder Mark 1 en la primavera de 2007 mientras estaba en McMaster University, Hamilton, Ontario; es un hito documentado del Tricorder Project, no una afirmación sobre el primer dispositivo DIY inspirado en un tricorder"
originDisplay: "Canadá — contexto documentado del desarrollo del Tricorder Project en McMaster University, sin afirmar un origen universal de todos los tricorders DIY"
tags: ["salud", "sensores", "métodos modernos", "seguridad", "hazlo tú mismo"]
coverImage: "/images/es/lab/zdravlje-nega/es-tricorder-diy/cover.webp"
coverImageAlt: "Tricorder DIY"
gallery: []
sources:
  - title: "The Tricorder Project — About and Development History"
    url: "https://www.tricorderproject.org/about.html"
  - title: "The Tricorder Project — Science Tricorder Mark 2"
    url: "https://tricorderproject.org/tricorder-mark2.html"
  - title: "U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols"
    url: "https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols"
  - title: "U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors"
    url: "https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors"
  - title: "U.S. FDA — General Wellness: Policy for Low Risk Devices"
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices"
  - title: "U.S. FDA — Pulse Oximeter Basics"
    url: "https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics"
  - title: "Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist"
    url: "https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html"
  - title: "U.S. CPSC — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UQ0_3EDFNVc"
  title: "Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build"
  description: "Vídeo relacionado titulado Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build. No se han verificado el creador, la grabación, los componentes, la calibración ni el rendimiento. El título describe un proyecto maker inspirado en el tricorder, no un escáner médico validado. Las lecturas de sensores necesitan calibración independiente y no demuestran precisión clínica, diagnóstico ni seguridad para pacientes."
  url: "https://www.youtube.com/watch?v=UQ0_3EDFNVc"
related: []
readTime: 11
howToHeading: "Cómo construir y poner en marcha un tricorder educativo"
---


<aside class="article-warning" role="note"><strong>Este montaje es un proyecto educativo de medición, no un instrumento médico, de seguridad laboral, radiológica o regulatoria.</strong> Úselo para aprender cómo se comportan los sensores y observar tendencias ambientales. No use sus resultados para diagnosticar una enfermedad, detectar fiebre, decidir si necesita atención médica, certificar que el aire es seguro ni tomar decisiones de exposición. Un sensor orientado al cuerpo sigue necesitando la validación propia de su finalidad médica. Para alimentación portátil, use una batería completa y protegida con un sistema de carga compatible, no células de ion-litio sueltas.</aside>

La parte más fácil de un tricorder DIY es hacer que la pantalla muestre números. La parte difícil es saber qué significan. Cinco sensores pueden producir cinco valores con apariencia de gran precisión en pocos minutos. Uno puede calentarse dentro de la caja, otro muestrear aire estancado, otro mostrar un índice derivado en vez de una medición directa, y otro repetir su último valor válido después de perder la comunicación.

Por eso un tricorder útil debería diseñarse menos como una caja de diagnóstico de ciencia ficción y más como un pequeño laboratorio de medición. La mejor pregunta no es **«¿cuántas cosas puedo medir?»** Es **«¿qué tendría que ser cierto para confiar en esta lectura para la decisión que quiero tomar?»**

## La pantalla es la parte fácil

Un dispositivo portátil suele tener cuatro capas:

- sensores que responden a una magnitud física o química;
- un controlador como una placa ESP32;
- firmware que convierte, etiqueta, guarda o transmite lecturas; y
- una pantalla o registrador.

El usuario ve sobre todo la última. «23,4 °C», «612 ppm» o «97%» pueden aparecer con la misma tipografía segura aunque tengan incertidumbres, calibraciones, tiempos de respuesta y significados muy distintos. El problema no es solo electrónico.

Es la **procedencia de la medición**: de dónde sale el dato, bajo qué condiciones, qué transformación ha sufrido, cuánto tiempo tiene y para qué es válido.

## 2007: un hito documentado del tricorder de ciencia abierta

No se ha establecido un «primer tricorder DIY» universal. Sí existe un hito documentado sólido. Peter Jansen afirma que fundó el Tricorder Project como estudiante de posgrado de computación neuronal y modelización cognitiva en McMaster University, Hamilton, Ontario, Canadá, y que el desarrollo del Science Tricorder Mark 1 comenzó en **primavera de 2007**.

Por eso **2007 / Canadá** es un ancla defendible de contexto documentado. No significa que nadie construyera antes un dispositivo inspirado en un tricorder. El proyecto importa porque buscaba algo más que una réplica: reunir muchos sensores económicos en un instrumento portátil y visualizar fenómenos normalmente invisibles como temperatura, magnetismo y presión.

El Science Tricorder Mark 2 amplió esa idea.

## Diez sensores siguen sin ser diez mediciones fiables

El prototipo Mark 2 llevaba **diez modalidades de sensor**, agrupadas en categorías atmosféricas, electromagnéticas y espaciales. Su amplitud impresiona, pero resulta igualmente valioso que la página documente funciones no probadas y limitaciones. Esa es una buena norma moderna.

Un módulo puede estar instalado sin que su canal tenga la misma madurez que los demás.

| Clase de sensor | Pregunta educativa útil | Qué puede degradar la respuesta |
| --- | --- | --- |
| Temperatura / humedad / presión | ¿Cómo cambia esta habitación durante el día? | Autocalentamiento, flujo en la caja, ventanas/HVAC, condensación, calibración |
| Luz / color | ¿Cómo cambia la iluminación entre lugares? | Espectro, ángulo, apertura, saturación |
| Partículas / gas | ¿Cambia la señal con una fuente local conocida? | Sensibilidad cruzada, humedad, calentamiento, deriva, muestreo, calibración |
| Distancia / proximidad | ¿A qué distancia está el objetivo? | Material, ángulo, reflectividad, campo de visión, interferencia |
| Magnético / inercial | ¿Cómo cambia campo o movimiento con posición? | Electrónica cercana, offset, orientación, efectos hard/soft iron |
| Temperatura IR | ¿Cómo varía la temperatura aparente de una superficie? | Emisividad, distancia, óptica, ambiente, tamaño de objetivo |

No se trata de evitar los multisensores.

Cada canal debe conservar sus propias condiciones e incertidumbre.

## Los cinco pasos entre un sensor y una decisión de salud

Hay cinco niveles que no deberían mezclarse:

1. **Señal del sensor** — registro, voltaje, cuentas, tren de pulsos, espectro, imagen u otra respuesta bruta.
2. **Medición** — señal convertida en una cantidad con unidad.
3. **Medición caracterizada** — comportamiento comprobado con una referencia apropiada y condiciones definidas, incluidos error, deriva, rango e interferencia.
4. **Interpretación** — qué puede significar para la pregunta prevista.
5. **Decisión clínica o de seguridad** — actuar sobre enfermedad, tratamiento, exposición o seguridad.

Un tricorder DIY puede ser excelente en los niveles 1 y 2. Con pruebas disciplinadas, algunos canales son útiles en el nivel 3 para educación y ambiente. El salto peligroso es ir del número plausible al nivel 5.

La fusión de más sensores no sustituye la validación que falta.

## Qué pertenece a un tricorder educativo

Un primer montaje debería responder preguntas ambientales útiles aunque nunca se valide clínicamente.

Puede incluir:
- temperatura y humedad ambiental;
- presión barométrica;
- luz o color;
- PM opcional para tendencias;
- movimiento, campo magnético o distancia opcionales; y
- pantalla o registrador.

La documentación importa más que el modelo exacto.

Para cada sensor registre:
- magnitud física real;
- unidad;
- rango;
- interfaz;
- alimentación;
- tiempo de estabilización;
- interferencias conocidas;
- si produce una magnitud directa o un índice derivado; y
- cómo se representa dato inválido, saturado o ausente.

Si solo puede explicar un canal por el color de un icono, todavía no está listo para dirigir una decisión.

## Por qué la colocación puede cambiar la respuesta

EPA deja claro en sensores de aire que **la ubicación forma parte del sistema de medición**. Hace falta flujo libre. Un sensor junto a una fuente local contesta una pregunta distinta de otro destinado a representar una habitación o un área. Ventanas, HVAC, purificadores, paredes, sol y electrónica caliente cambian lo que llega al sensor. Lo mismo ocurre dentro del tricorder.

Un sensor de temperatura/humedad encima del procesador puede medir parcialmente el propio aparato. Una entrada de partículas detrás de una rejilla cerrada puede responder lentamente. Un sensor de luz hundido ve un campo distinto al ojo. Por eso la caja viene **después** de que el sensor funcione bien en la mesa.

La misma placa puede dar una lectura razonable al aire libre sobre la mesa y otra distinta cuando queda encerrada junto a un regulador, una pantalla y una batería. Esa diferencia no demuestra necesariamente que el sensor “esté mal”; puede demostrar que ahora está midiendo un microambiente creado por el propio aparato. Fotografiar la posición, anotar la orientación y conservar la revisión de la carcasa hace que el cambio sea investigable en vez de misterioso.

Si la lectura cambia tras instalarlo, no añada un offset inmediatamente.

Pregunte primero si el alojamiento cambió la medición.

## Cómo construir y poner en marcha un tricorder educativo

1. **Defina una pregunta no médica antes de comprar sensores.** Por ejemplo: «¿Cómo cambian temperatura, humedad y PM2.5 en esta habitación durante un día?» Así cada canal tiene finalidad.
2. **Elija controlador y sensores bien documentados.** Verifique voltaje, interfaz, dirección, rango, calentamiento, interferencias y significado en documentación del fabricante.
3. **Cree un mapa de sensores.** Para cada canal anote magnitud, unidad, bus/pin/dirección, intervalo, calentamiento, rango válido, estado de fallo y requisito de referencia.
4. **Pruebe primero con USB u otra baja tensión apropiada.** Incorpore un sensor cada vez antes de batería y caja. Un módulo desconectado debe fallar de forma visible.
5. **Registre valores brutos y unidades antes de interpretar.** Guarde identidad, hora, firmware, valor, unidad y estado. No empiece por «bueno/malo/saludable».
6. **Compare cada medición con una referencia adecuada cuando sea posible.** Para aire, la colocación junto al instrumento de referencia y condiciones definidas valen más que dos aparatos de consumo al azar. Pruebe varios puntos del rango.
7. **Integre la caja sin destruir la medición.** Mantenga flujo y aperturas ópticas, separe calor de sensores ambientales y evite que rejillas, cables o pantalla bloqueen el camino.
8. **Haga visible la calidad de dato.** Muestre calentamiento, sin calibrar, dato obsoleto, saturación, desconectado, fuera de rango o revisión de referencia vencida. Una advertencia es mejor que un valor antiguo tranquilizador.
9. **Ejecute una prueba de puesta en marcha repetible.** Con caja final, repita referencias, registre ID, ubicación, firmware/configuración y limitaciones, y pruebe reinicio, almacenamiento lleno, pérdida de red y desconexión de sensor.
10. **Añada batería portátil al final.** Una vez estable el sistema cableado, use un pack completo protegido y cargador compatible. Repita pruebas térmicas y de deriva. No diseñe alrededor de células 18650 sueltas extraídas de packs.

El resultado no está «validado médicamente».

Está mejor preparado como proyecto educativo: sus límites son visibles y las mediciones pueden reproducirse.

## Haga visible el fallo

Una buena interfaz a veces debe negarse a mostrar un número.

**Fallo malo:** el sensor PM deja de comunicar y la pantalla sigue en «PM2.5 = 4 µg/m³».

**Mejor:** «PM2.5 — dato obsoleto / comunicación perdida / última muestra válida 14:32».

Estados útiles:
- calentamiento;
- sensor ausente;
- dato obsoleto;
- saturación;
- fuera de rango;
- estado de calibración desconocido;
- reloj no sincronizado;
- almacenamiento lleno;
- batería baja; y
- algoritmo no disponible por falta de una entrada.

Un instrumento cercano a salud no debería convertir ausencia de evidencia en una cifra tranquilizadora.

## Calibrar no es «hacer que coincida el número»

Un método común consiste en poner el sensor junto a otro aparato, calcular diferencia y añadirla para siempre. A veces un offset sirve. Un punto coincidente no demuestra exactitud en todo el rango, ambiente o tiempo.

También importa qué se ha comparado. Dos sensores de consumo que coinciden entre sí no se convierten por ello en una referencia. Y una corrección que funciona con una humedad, temperatura o mezcla de contaminantes puede empeorar los datos en otra situación. El objetivo de la caracterización no es obligar a que el sensor “parezca correcto”, sino descubrir cuándo, cuánto y por qué se desvía.

EPA para sensores de aire económicos utiliza métricas definidas, pruebas de campo/laboratorio, instrumentos de referencia y evaluación por aplicación. Sus objetivos son para **seguimiento suplementario e informativo no destinado a decisiones regulatorias**, no para convertir un sensor para aficionados en monitor regulatorio. Una corrección exterior tampoco tiene por qué funcionar en interior.

El registro de calibración debería incluir:
- referencia;
- fecha;
- condiciones;
- rango;
- tipo de corrección;
- firmware;
- estado de caja/ubicación; y
- fecha de nueva comprobación.

Cambiar sensor, firmware, muestreo o caja puede crear un instrumento diferente al caracterizado.

## Qué cambia cuando el sensor mira al cuerpo

En cuanto un sensor mira al cuerpo, el número puede parecer médico. La pulsioximetría es un buen ejemplo. FDA explica que la lectura puede verse afectada por mala circulación, pigmentación y grosor de piel, temperatura cutánea, consumo actual de tabaco y esmalte de uñas. También distingue pulsioxímetros médicos de productos de bienestar/deporte que no se evalúan igual para decisiones clínicas.

Por tanto:

**Añadir un módulo SpO2 no crea un tricorder médico.**

La misma lógica vale para temperatura de piel, señales tipo ECG, frecuencia óptica o índices de «estrés», «recuperación» o «salud».

Un proyecto puede mostrar una señal fisiológica para aprender, pero eso no ofrece umbrales de diagnóstico, tratamiento ni decisión sobre atención médica.

<span id="general-wellness-no-es-diagnóstico" aria-hidden="true"></span>

## El bienestar general no es un diagnóstico

En Estados Unidos, la guía FDA de **enero de 2026** separa productos de bajo riesgo para bienestar de funciones destinadas a diagnóstico, cura, mitigación, prevención o tratamiento de enfermedad. Es contexto regulatorio estadounidense, no ley universal. Como frontera de diseño es útil.

Compare:
- «La habitación estuvo más cálida y húmeda esta tarde».
- «Está deshidratado».

La primera es observación ambiental.

La segunda es una conclusión sanitaria no demostrada por esos sensores.

También:
- «señal óptica de pulso detectada» ≠ «ritmo normal»;
- «temperatura superficial cambió» ≠ «sin fiebre»;
- «señal de partículas menor que ayer» ≠ «aire seguro».

Buen software conserva esas diferencias en vez de ocultarlas en una puntuación global de salud.

## Límites de batería y carcasa

Un instrumento portátil también falla mecánicamente.

CPSC advierte específicamente contra células 18650 sueltas separadas de baterías por riesgo de cortocircuito, sobrecalentamiento y sobrecalentamiento descontrolado.

Para un tricorder:
- desarrollo primero con USB o una fuente de alimentación de laboratorio;
- pack completo protegido;
- cargador compatible;
- alivio de tensión;
- terminales protegidos;
- batería lejos de fuentes de calor; y
- retirar packs hinchados, con fuga, olor, sobrecalentamiento o daño.

La caja también cambia datos.

Resistencia al agua, protección contra la entrada de polvo y líquidos, impacto, contacto con piel, inflamabilidad y UV son afirmaciones distintas. Una carcasa impresa en 3D no las posee automáticamente.

## Mantenimiento y procedencia de datos

Un tricorder pierde confianza cuando pierde su historia.

Mantenga un registro de:
- revisión de placa;
- fabricante/número de pieza del sensor;
- ID cuando exista;
- firmware/configuración;
- revisión de caja;
- fecha de comprobación de referencia;
- notas de ubicación;
- canales inválidos; y
- sustituciones.

Un CSV que solo dice «23,4» tiene poco contexto. La procedencia también ayuda a depurar fallos. Si un cambio aparece exactamente después de una nueva versión de firmware, una nueva carcasa o un sensor sustituido, esa historia permite separar un cambio real del ambiente de un cambio introducido por el instrumento. Sin esa información, una gráfica muy bonita puede ser imposible de interpretar semanas después. «23,4 °C, sensor X, firmware Y, lugar Z, válido, caja B, marca de tiempo, fecha de referencia» es mucho más útil.

El mantenimiento incluye limpiar entradas según el fabricante, revisar conectores, repetir referencias tras cambios y documentar deriva en vez de reescribir silenciosamente datos históricos.

## DIY Tricorder y MobileLAMP resuelven problemas distintos

MobileLAMP es un concepto separado con un alcance técnico distinto. La frontera debe mantenerse. DIY Tricorder es una **plataforma multisensor de medición**: medición, calibración, colocación, incertidumbre, calidad de datos e interpretación.

MobileLAMP es una **plataforma de incubación para ensayos moleculares**: amplificación de ácidos nucleicos, ensayo específico, control de contaminación, controles y validación diagnóstica. Un sensor de temperatura no convierte el tricorder en diagnóstico molecular. Un bloque LAMP no es un monitor ambiental general.

## Lo que conviene recordar

Un buen tricorder DIY debería hacer la incertidumbre más visible, no más fácil de olvidar.

No gana necesariamente el que tiene más iconos.

Importa saber:
- qué mide cada canal;
- qué condiciones lo cambian;
- cuánto tiempo tiene el dato;
- qué referencia se usó;
- cómo se ve un fallo; y
- qué decisiones el aparato **no** está cualificado para tomar.

El Tricorder Project aporta un ancla documentada en **2007, Canadá**.

La lección moderna más útil es sencilla:

**un sensor puede hacer visible un fenómeno invisible sin convertir automáticamente en correcta su interpretación.**

## Fuentes

- [The Tricorder Project — About and Development History](https://www.tricorderproject.org/about.html)
- [The Tricorder Project — Science Tricorder Mark 2](https://tricorderproject.org/tricorder-mark2.html)
- [U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols](https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols)
- [U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors](https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors)
- [U.S. FDA — General Wellness: Policy for Low Risk Devices](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices)
- [U.S. FDA — Pulse Oximeter Basics](https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics)
- [Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html)
- [U.S. CPSC — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
