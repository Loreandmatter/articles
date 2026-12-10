---
title: "Turbinas eólicas con partes de bicicleta — posibilidades, fallos y física mecánica"
slug: "es-molino-bicicleta"
conceptId: "vetrenjaca-bicikl"
description: "Cómo utilizar piezas de bicicleta para experimentar con la energía eólica a pequeña escala, qué debe gestionar el sistema eléctrico y por qué la seguridad requiere un diseño integral."
excerpt: "Una turbina con piezas de bicicleta ilustra la transformación de la energía eólica. Sin embargo, rotor, torre, generador, batería y protecciones deben diseñarse como un sistema coherente."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1975
yearDisplay: "1975 · turbina eólica con geometría de rueda de bicicleta probada en Boulder (Colorado); no marca la invención eólica ni el primer reciclaje de piezas"
region: "North America"
country: "United States"
originDisplay: "Estados Unidos · prueba documentada en 1975 de una turbina tipo rueda de bicicleta en Boulder, Colorado, dentro de la investigación experimental de los años setenta"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construcción", "energía", "métodos modernos", "hazlo tú mismo", "sostenibilidad"]
coverImage: "/images/es/lab/gradnja-energija/es-molino-bicicleta/cover.webp"
coverImageAlt: "Pequeña turbina eólica experimental montada con componentes reciclados de bicicleta"
gallery: []
related: ["vetar-turbina-diy"]
sources:
  - title: "U.S. Department of Energy — Small Wind Guidebook"
    url: "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook"
  - title: "Shutter Precision — hub dynamo testing, wheel size and speed"
    url: "https://sp-dynamo.com/series9"
  - title: "NREL — Tutorial of Wind Turbine Control"
    url: "https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/"
  - title: "Engineering for Change — Piggott Axial Flux Alternator Wind Turbine"
    url: "https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/"
  - title: "Re-Alliance — Wind Mobiles for Phone Charging"
    url: "https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps"
  - title: "Virginia Tech — Application of Wind in Large-Scale Electric Power Production"
    url: "https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1"
  - title: "Colorado State University — Energy from the Wind annotated bibliography"
    url: "https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content"
  - title: "ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines"
    url: "https://www.osti.gov/servlets/purl/7315651/"
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "TMhd3NPBtnU"
  title: "Build Your Own Vertical Wind Turbine with a Bicycle Rim"
  description: "Vídeo de referencia sobre una turbina eólica experimental con llanta de bicicleta; la grabación original, los materiales de los álabes, el montaje y la potencia eléctrica no han sido verificados de forma independiente. Un ensayo en banco de trabajo no valida la resistencia a la intemperie: embalamiento, fractura de palas, mástil y frenos exigen un sistema calculado."
  url: "https://www.youtube.com/watch?v=TMhd3NPBtnU"
featured: false
readTime: 10
---

<aside class="article-warning" role="note">
<strong>Iniciar con ensayo de generador a baja tensión y resguardado, no con un rotor improvisado al aire libre.</strong> Las llantas, radios y bujes no están certificados para empuje continuo, fatiga y sobrevelocidad eólica. Una turbina montada necesita rotor, mástil, protección y zona segura calculados; no montar palas caseras ni acoplar giros sin guardas a un taladro manual.
</aside>

Una rueda de bicicleta parece el componente perfecto para fabricar una pequeña turbina eólica: llanta ligera de aluminio, rodamientos de muy baja fricción, radios simétricos y un buje diseñado para girar durante miles de kilómetros en carretera. Sin embargo, esa semejanza física es profundamente engañosa.

La rueda aporta piezas útiles para experimentos educativos, pero no constituye por sí sola una turbina eólica funcional.

La diferencia resulta evidente tan pronto como se conecta una carga eléctrica al generador. Un rotor que gira a gran velocidad en vacío ante una brisa ligera de 3 m/s se frena bruscamente o se detiene por completo al conectar una bombilla, una resistencia o una batería. El viento no ha disminuido en ese instante: el generador ha desarrollado un contra-par electromagnético, porque la potencia eléctrica de salida debe suministrarse mediante par mecánico en el eje.

Comprender esta cadena de fuerzas es el primer principio ineludible en proyectos eólicos caseros.

<span id="por-que-las-piezas-engañan-y-donde-fallan-mecanicamente"></span>

## Por qué las piezas engañan (y dónde fallan mecánicamente)

Para comprender el comportamiento de los componentes de bicicleta frente al viento, conviene analizar las cargas para las que fueron diseñados:

1. **Fuerzas radiales y axiales:** Los rodamientos de bicicleta resisten cargas radiales y también algunas laterales al girar, según diseño. Un rotor eólico añade empuje axial y flexión que pueden exceder su capacidad. **No se prueba una rotura inmediata solo por tener eje de 9/10 mm**; deben medirse esfuerzos y fatiga.
2. **Fatiga de radios y llanta:** Los radios trabajan principalmente a tracción; una rueda completa también soporta ciertos esfuerzos laterales. Las palas añadidas introducen carga cíclica y desequilibrio; **flutter y rotura son riesgos, no eventos inevitables con plazo fijo**.
3. **Momento giroscópico:** Al cambiar orientación, $\boldsymbol{\tau}=\boldsymbol{\Omega}_{yaw}\times\mathbf L$, con $\mathbf L=I\boldsymbol{\omega}$. El valor máximo aproximado es $I\omega\Omega_{yaw}$ para ejes perpendiculares; depende de montaje y velocidad de giro, no implica rotura instantánea obligatoria.

| Componente reciclado | Función experimental | Límite mecánico y físico real |
| --- | --- | --- |
| **Llanta y radios** | Soporte de álabes o geometría de prueba | Vulnerable a flexión cíclica fuera del plano y rotura de radios por fatiga |
| **Buje y rodamientos** | Giro de prueba protegido | Verificar capacidad real ante empuje y flexión, no asumir fallo inmediato |
| **Horquilla y tubos del cuadro** | Soporte de banco o montaje | Incapaz de absorber torsiones dinámicas severas en la cúspide de una torre |
| **Dinamo (de buje o de botella)** | Fuente de corriente alterna de baja tensión | Tensión insuficiente a bajas RPM; elevado rozamiento mecánico en dinamos de botella |
| **Cadena y piñones** | Demostración de multiplicación RPM | El par reflejado y las pérdidas dependen del equipo; no fijar 5–15 % universal |

<span id="arrastre-electromagnetico-y-bloqueo"></span>

## Arrastre electromagnético: Por qué el rotor se detiene al conectarlo

El giro sin carga puede ser rápido y el generador puede frenarlo al conectarse, pero **no todo rotor gira veloz a 3 m/s ni se detiene al poner una lámpara**. Depende del par, la tensión y la carga.

En modelo simplificado de generador de imanes permanentes $T_{em}\approx k_t I$ si las magnitudes están definidas; **no es identidad universal exacta para cualquier dínamo AC**.

$$\text{Potencia mecánica en el eje: } P_{mec} = T_{aero} \cdot \omega$$

Sin carga externa la corriente útil es casi nula, pero siguen pérdidas por hierro, rozamiento y aire. Al alimentar una carga aparece par contrario, no necesariamente parada instantánea.

Si el par demandado excede al que proporcionan las palas, el rotor puede bajar vueltas o parar. **No implica siempre pérdida total de sustentación por entrada en pérdida**. Medir corriente, tensión, RPM y potencia con carga especificada.

<span id="eleccion-del-generador-y-desfase-de-rpm"></span>

## Elección del generador: Dinamos de buje frente a motores de corriente continua

Adaptar las revoluciones del rotor a las exigencias del generador es el nudo del diseño:

### 1. Dinamo de buje (ej. Shimano Nexus)
Un **dínamo de buje de 6 V / 3 W** está especificado para una carga de iluminación y ensayo concretos; **no es fuente de voltaje fijo**. Con diámetro exterior aproximado **0,71 m**, a **15–20 km/h la rueda gira unas 112–149 rpm** ($n=60v/(\pi D)$), **no 180–220 rpm**. El SON 28 alcanza potencia nominal cerca de 16 km/h en rueda apropiada.
- **Incompatibilidad con viento:** Un rotor eólico de 1 m con 4 m/s **no gira siempre a 80–120 rpm cargado**; depende de velocidad de punta y resistencia eléctrica. Tampoco hay voltaje AC universal de 2–3 V para todos los dínamos.
- **Rectificación segura:** Un puente de silicio pierde tensión en dos diodos según corriente y temperatura, pero **1,2–1,4 V no equivale automáticamente a perder 33–50 % de energía**. Medir potencia real y usar regulador y sobretensión adecuados. Nunca conectar directamente a batería de litio.

### 2. Multiplicadores por cadena y motores de CC
La velocidad necesaria para que un motor DC genere voltaje depende de su **constante eléctrica, resistencia y carga**. Ni 800–1.500 rpm ni relación 1:4–1:10 son universales; las transmisiones necesitan protección.
- **Par reflejado y cogging:** La relación de transmisión puede aumentar el esfuerzo en rotor, pero **pasar de 3 a >8 m/s de viento de arranque no está garantizado**. Medir el conjunto.
- Las cadenas al exterior exigen protección y mantenimiento, pero **no rompen siempre las cabecillas de radios**. La estructura de turbina debe certificarse por separado.

<span id="perspectiva-historica-las-turbinas-de-los-años-70"></span>

## Perspectiva histórica: Las turbinas de rueda de bicicleta de los años 70

La expresión «turbina de rueda de bicicleta» procede de la literatura técnica surgida a raíz de la crisis del petróleo en los años setenta, pero a menudo se interpreta erróneamente:

- **1974 Turbina Clyde:** Documentada por Virginia Tech como una estructura temprana tensada por cables para bombeo y generación.
- **1975 Ensayos en Boulder (Colorado):** J. Saylor y E. Stein ensayaron una turbina de geometría radiada en Boulder, documentada por la Universidad Estatal de Colorado.
Los rotores históricos de radios tensados eran **máquinas diseñadas expresamente**, no evidencia de reciclaje universal de ruedas de bicicleta.

Los proyectos de desarrollo emplean diferentes materiales y generadores, **no siempre alternadores axiales Piggott sin hierro**.

<span id="matriz-sistematica-de-fallos"></span>

## Matriz sistemática de fallos y diagnóstico

| Síntoma observado | Causa física raíz | Solución técnica |
| --- | --- | --- |
| **El rotor frena con carga** | Par electromagnético puede superar el par disponible | Medir solo en banco protegido con carga adecuada; no empujar ni agrandar palas al aire libre. |
| **Arranque difícil** | Cogging, rodamientos, transmisión y carga; no hay umbral fijo 7–8 m/s | Medir par y curvas en bancada, sin receta de engranajes. |
| **Se parten radios** | Fatiga de rueda no validada para palas | Retirar el aro; añadir tirantes no constituye certificación estructural. |
| **Buje o eje dañados** | Empuje y flexión excesivos para ese modelo | Detener la prueba, consultar fijación diseñada; no sustituir a ciegas rodamientos. |
| **Rotor desbocado con viento** | Protección insuficiente de velocidad | Alejarse y pedir asistencia; **no cortocircuitar fases ni atrapar palas con manos o cuerdas**. |

<span id="protocolo-de-ensayo-en-banco"></span>

## Protocolo de ensayo seguro en el banco de trabajo

Antes de construir palas o mástiles, compruebe el generador en el taller:

1. **Banco protegido:** Fijar generador de baja tensión a soporte estable con guardas de eje y acoplamiento; mantener manos y ropa lejos.
2. **Accionamiento:** Solo acoplamiento alineado, homologado y completamente protegido, a velocidad admisible. **Evitar manguera con abrazaderas o taladro manual sin guardas.**
3. **Revoluciones:** Medir sin contacto a velocidades dentro de la especificación. **100–800 rpm no es rutina segura universal.**
4. **Carga eléctrica:** Resistencia adecuada con protección de sobrecorriente y calor. Bombilla de 21 W o resistencia de 10 Ω/50 W no son universales; no conectar baterías directamente.
5. **Potencia:** Medir valores RMS de CA con carga resistiva o tensión/corriente DC; **$V\times I$ no siempre es potencia activa con CA no resistiva**. El esfuerzo de un taladro no cuantifica par.
6. **Temperatura:** Usar sensor sin contacto tras guardas, detener ante límite de fabricante; **10 minutos no acreditan resistencia universal**. Apagar antes de tocar.

El empleo de piezas de bicicleta resulta extraordinariamente pedagógico para interiorizar los principios de la física electromecánica. El verdadero valor del proyecto no reside en la ilusión de obtener electricidad gratuita, sino en la comprensión rigurosa de las limitaciones de los materiales y las leyes de transformación de energía.

## Fuentes

- [U.S. Department of Energy — Small Wind Guidebook](https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook)
- [NREL — Tutorial of Wind Turbine Control](https://research-hub.nlr.gov/en/publications/tutorial-of-wind-turbine-control-for-supporting-grid-frequency-th/)
- [Engineering for Change — Piggott Axial Flux Alternator Wind Turbine](https://www.engineeringforchange.org/solutions/product/piggott-axial-flux-alternator-wind-turbine/)
- [Re-Alliance — Wind Mobiles for Phone Charging](https://www.re-alliance.org/post/wind-powered-mobile-phone-charging-for-refugee-camps)
- [Virginia Tech — Application of Wind in Large-Scale Electric Power Production](https://vtechworks.lib.vt.edu/bitstream/handle/10919/105968/LD5655.V855_1983.C456.pdf?isAllowed=y&sequence=1)
- [Colorado State University — Energy from the Wind annotated bibliography](https://api.mountainscholar.org/server/api/core/bitstreams/02b48783-49fc-4925-9dca-68fb20bc263f/content)
- [ERDA / Oregon State University — Aerodynamic Performance of Wind Turbines](https://www.osti.gov/servlets/purl/7315651/)
