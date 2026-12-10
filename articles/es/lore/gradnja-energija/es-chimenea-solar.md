---
slug: "es-chimenea-solar"
conceptId: "solarni-dimnjak"
title: "Chimenea solar: física de flotabilidad, aerodinámica del edificio y enfriamiento pasivo"
description: "Cómo una chimenea solar utiliza el calor solar para potenciar la ventilación natural por tiro térmico. Dinámica de fluidos, plano de presión neutra y seguridad de combustión."
excerpt: "Una chimenea solar aprovecha el aire calentado por el sol y la flotabilidad para apoyar la ventilación natural. El caudal y el efecto de enfriamiento reales dependen del edificio, el tiempo, las aberturas y el diseño."
coverImage: "/images/es/lore/gradnja-energija/es-chimenea-solar/cover.webp"
coverImageAlt: "Chimenea solar instalada en el tejado de un edificio"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1834
yearDisplay: "1834 · Casa Tabatabaei, Kashan"
region: "Asia"
country: "Iran"
originDisplay: "Kashan, Irán · ejemplo de chimenea solar directamente fechado más antiguo en las fuentes citadas; no es una afirmación sobre su invención"
originCountries: ["Iran"]
originBasis: "documented-context"
originCanonical: true
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 12
tags: ["construcción", "energía", "ventilación natural", "confort térmico", "seguridad", "historia"]
gallery: []
related: ["vetrohvat", "trombov-zid"]
howToHeading: "Paso a paso: dimensionamiento, construcción y puesta en marcha"
video:
  youtubeId: "UpEZHhC5uHA"
  title: "Solarni dimnjak — video prikaz"
  description: "Povezani video o ventilaciji solarnim dimnjakom; originalni snimak, izmereni protok i hlađenje nisu nezavisno provereni. Učinak zavisi od ulaznog i izlaznog toka vazduha, vremena, geometrije i regulacije. Promene pritiska mogu izazvati povrat dimnih gasova, širenje dima, vlagu i nebezbedne prodore kroz krov ili zid; trajna ugradnja zahteva stručni projekat."
  url: "https://www.youtube.com/watch?v=UpEZHhC5uHA"
sources:
  - title: "Solar chimney—A passive strategy for natural ventilation"
    author: "Rakesh Khanal and Chengwang Lei, Energy and Buildings"
    url: "https://doi.org/10.1016/j.enbuild.2011.03.035"
  - title: "Determining the influencing factors on the performance of solar chimney in buildings"
    author: "Long Shi et al., Renewable and Sustainable Energy Reviews"
    url: "https://doi.org/10.1016/j.rser.2018.02.033"
  - title: "Solar Chimney — Enhanced Stack Ventilation"
    author: "Oak Ridge National Laboratory"
    url: "https://www.ornl.gov/publication/solar-chimney-enhanced-stack-ventilation"
  - title: "Lessons from Sustainable and Vernacular Passive Cooling Strategies Used in Traditional Iranian Houses"
    author: "Journal of Sustainability Research"
    url: "https://doi.org/10.20900/jsr20210014"
  - title: "Tabatabaei House, Kashan (1834)"
    author: "Texas Tech University Libraries"
    url: "https://exhibits.lib.ttu.edu/s/haq/item/14156"
  - title: "U.S. EPA — mejores prácticas para la calidad del aire interior en remodelaciones"
    url: "https://www.epa.gov/indoor-air-quality-iaq/best-practices-indoor-air-quality-when-remodeling-your-home"
  - title: "U.S. EPA — calidad del aire interior y entornos exteriores cambiantes"
    url: "https://www.epa.gov/indoor-air-quality-iaq/indoor-air-quality-and-changing-outdoor-environments"
---

<aside class="article-warning" role="note">
**Nota de seguridad del edificio:** Una chimenea solar puede modificar las presiones y los recorridos del aire en el edificio. Si hay aparatos de combustión con tiro natural, un profesional cualificado debe evaluar y comprobar su funcionamiento conjunto con la ventilación; en algunas condiciones, la depresión puede provocar el escape de productos de combustión. La entrada de gases del terreno, incluido el radón, depende del emplazamiento, las aberturas de la cimentación y el equilibrio de presiones; no puede deducirse solo por la presencia de una chimenea solar. Las penetraciones del conducto y la protección contra incendios deben ajustarse a la normativa local y al diseño del edificio. No existe un límite de presión ni una temperatura de compuerta universal para todas las viviendas.
</aside>

Una chimenea solar utiliza un conducto vertical de aire calentado por el sol para ayudar a la ventilación por flotabilidad. Su efecto depende de los recorridos del aire y del equilibrio de presiones de todo el edificio, no solo de la temperatura del absorbedor.

El aire que sale de un edificio debe reponerse, pero puede entrar por tomas previstas o por fugas no controladas. Si la entrada de aire de compensación es insuficiente, los cambios de presión pueden arrastrar gases del terreno —incluido el radón— a través de aberturas en la cimentación o, en algunos edificios, contribuir al revoco en aparatos de combustión de tiro natural. Son riesgos condicionados, no efectos inevitables de toda chimenea solar; dependen del edificio, las aberturas, el tiempo, los aparatos y el funcionamiento. El esquema muestra un recorrido previsto, no una garantía:

$$\text{Entrada prevista de aire exterior} \longrightarrow \text{Zona ocupada} \longrightarrow \text{Paso de transferencia} \longrightarrow \text{Conducto calentado por el sol} \longrightarrow \text{Salida en cubierta}$$

Con un diseño adecuado, una chimenea solar puede contribuir a la ventilación natural y evacuar aire interior caliente. No garantiza una tasa concreta de renovación del aire ni una menor demanda de refrigeración: el rendimiento varía con la radiación solar, la diferencia de temperatura interior–exterior, el viento, las aberturas, la geometría del conducto y los controles.

## Física de flotabilidad: cómo la radiación solar mueve el aire

El principio de funcionamiento se basa en el tiro térmico natural generado por las diferencias de densidad entre el aire caliente y el aire fresco. La radiación solar atraviesa el acristalamiento y calienta la placa absorbedora, transfiriendo calor al aire del conducto por convección.

De acuerdo con la ley de los gases ideales, la densidad del aire disminuye con el aumento de la temperatura absoluta ($\rho \propto 1/T$). La columna de aire calentado se vuelve más ligera que el aire ambiente exterior y asciende. Esta diferencia genera una presión estática motriz ($\Delta P$) en la base de la chimenea:

$$\Delta P = g \cdot (\rho_o - \rho_i) \cdot H \approx \rho_0 \cdot g \cdot H \cdot \frac{T_i - T_o}{T_o}$$

Donde:
- $g$ — aceleración de la gravedad ($9{,}81\text{ m/s}^2$),
- $\rho_o$ y $\rho_i$ — densidad del aire exterior y del aire caliente del conducto ($\text{kg/m}^3$),
- $H$ — altura vertical efectiva de la chimenea ($\text{m}$),
- $T_i$ y $T_o$ — temperatura media absoluta dentro del conducto y en el exterior ($\text{K}$).

Con la misma diferencia media de temperatura y las mismas condiciones de referencia, la presión teórica de flotabilidad aumenta con la altura vertical. Por eso, la comparación entre 4 m y 2 m describe solo la presión teórica bajo esos supuestos; no significa que el caudal de aire vaya a duplicarse.

Una estimación simplificada del caudal a través de una sola abertura es:

$$Q = C_d \cdot A \cdot \sqrt{\frac{2 \cdot \Delta P}{\rho_0}}$$

Aquí, $C_d$ es el coeficiente de descarga, $A$ el área libre efectiva de la abertura y $\rho_0$ la densidad de referencia del aire; $\Delta P$ es la diferencia de presión a través de esa abertura. El coeficiente depende de la geometría y las condiciones del flujo: no hay un valor universal para todas las rejillas. Esta ecuación no predice el caudal de un edificio completo: el sistema real también presenta pérdidas en las entradas, pasos de transferencia, conducto y salida, y el viento y la distribución de temperaturas modifican el equilibrio de presiones. Sirve para explicar el principio, no para dimensionar por sí sola una instalación de ventilación.

### Relación geométrica óptima entre profundidad y altura

Un error muy común en instalaciones artesanales es construir un conducto demasiado estrecho o excesivamente profundo:
- **Conducto demasiado estrecho (profundidad $< 10\text{ cm}$):** La fricción viscosa con las paredes estrangula el flujo. Las capas límite hidrodinámicas del absorbedor y del vidrio colisionan, generando una caída de presión excesiva.
- **Conducto demasiado profundo (profundidad $> 35\text{--}40\text{ cm}$):** Aparecen bucles de recirculación interna. El aire caliente asciende pegado al absorbedor, pero se enfría al entrar en contacto con el vidrio y cae nuevamente hacia el fondo, creando un torbellino cerrado que bloquea la extracción efectiva.
- **Ventana óptima de diseño:** La relación de profundidad a altura del canal ($W/H$) debe situarse entre **$1:10$ y $1:15$**. Para una chimenea vertical de 3 metros, una profundidad útil de 20 a 30 cm ofrece el máximo rendimiento.

## El plano de presión neutra y la aerodinámica del viento

El plano de presión neutra (NPP) es una simplificación útil para analizar el efecto de tiro: indica la altura en la que las presiones estáticas interior y exterior son iguales. En un edificio real, su posición y el patrón de presiones cambian según el reparto de fugas y aberturas, la temperatura, el viento, los extractores y los conductos conectados. Una chimenea solar modifica ese campo de presión, pero no sitúa de forma fiable el NPP en la cubierta ni garantiza que todas las estancias habitadas queden en depresión.

### Interacción del viento en la coronación de la chimenea

El viento crea zonas de presión distintas alrededor de la cubierta. Puede ayudar al tiro o oponerse a él y, en ciertas condiciones, invertir el flujo. El resultado depende de la dirección y velocidad del viento, la forma del tejado, la posición de la salida y el resto de los recorridos de aire. Un remate puede ayudar si se selecciona para el lugar, pero ninguno garantiza succión con cualquier viento. La ubicación y el tipo de terminal requieren un diseño específico para el edificio.



Es un error asumir que una chimenea solar continúa refrigerando la casa de forma pasiva durante la noche. Tras la puesta del sol, el equilibrio se invierte:
1. **Termosifón inverso:** El vidrio exterior irradia calor hacia el cielo nocturno y se enfría por debajo de la temperatura de las habitaciones. El aire atrapado en el conducto se enfría, aumenta de peso y se desploma hacia abajo, introduciendo aire exterior frío en la vivienda.
2. **Condensación:** El aire interior tibio y húmedo condensa sobre el vidrio frío, provocando escorrentías de agua, deterioro de marcos de madera y mohos.

### Soluciones técnicas
- **Compuertas de gravedad ligeras (backdraft dampers):** En la entrada de aire de la habitación a la chimenea se instalan compuertas ultraligeras de lámina de aluminio o silicona. Se abren con tiros mínimos (desde 1 Pa), pero caen por su propio peso y sellan herméticamente cuando el flujo intenta invertirse.
- **Compuerta aislada de corte estacional:** Para las noches frías y la época de invierno, es imprescindible disponer de una compuerta termoaislada con juntas estancas para independizar la chimenea y evitar pérdidas de calefacción.

## Estrategias climáticas de enfriamiento pasivo

La chimenea solar no produce frío por sí misma; únicamente desplaza aire. Introducir aire exterior a 38 °C con alta humedad relativa no proporcionará confort térmico a menos que el aire entrante se preenfríe:

| Sistema acoplado | Principio de funcionamiento | Condiciones óptimas y notas |
| --- | --- | --- |
| **Pozo canadiense / provenzal (intercambiador tierra-aire)** | La chimenea solar succiona aire exterior a través de conductos enterrados a 2 m de profundidad. El aire se enfría de 38 °C a 21–24 °C en el terreno antes de entrar a la vivienda. | Requiere pendiente continua ($\ge 2\%$) para drenar condensados y tubos con tratamiento antibacteriano. |
| **Enfriamiento nocturno de masa térmica** | En climas secos con oscilaciones térmicas día/noche de más de 12 °C, la chimenea extrae el calor remanente y renueva el aire nocturno, enfriando forjados y muros de piedra. | Requiere noches con temperaturas inferiores a 22 °C y aislamiento térmico exterior en muros. |
| **Enfriamiento evaporativo en patios interiores** | El aire es succionado a través de patios en sombra sobre fuentes, estanques (*howz*) o vasijas de barro húmedas. | Muy eficaz en climas áridos y semiáridos; contraproducente en regiones de veranos cálidos y muy húmedos. |

## Paso a paso: dimensionamiento, construcción y puesta en marcha

1. **Definir el caudal de ventilación requerido:** Calcule la tasa de renovación según el volumen y ocupación (habitualmente entre $0{,}5$ y $1{,}5$ renovaciones por hora — ACH). Para una vivienda de $60\text{ m}^2$ ($150\text{ m}^3$), el caudal objetivo oscila entre 75 y $225\text{ m}^3\text{/h}$ ($0{,}02\text{ a }0{,}06\text{ m}^3\text{/s}$).
2. **Orientación solar:** Oriente la superficie captadora hacia el Sur geográfico exacto en el hemisferio norte (o hacia el Norte en el hemisferio sur), admitiendo desviaciones máximas de $\pm 15^\circ$.
3. **Calcular la altura y la inclinación:** Las chimeneas verticales ($90^\circ$) ofrecen la máxima altura de tiro por metro lineal de desarrollo. En faldones inclinados ($45^\circ\text{--}60^\circ$), calcule la altura de tiro $H$ exclusivamente como la diferencia de cota vertical entre la admisión baja y la descarga alta.
4. **Instalar el absorbedor:** Emplee chapa de aluminio microperforada de 1 a 1,5 mm de espesor pintada en negro mate para alta temperatura sin disolventes volátiles. La perforación duplica la superficie de contacto térmico al permitir el paso del aire por ambas caras.
5. **Colocar el acristalamiento:** Instale vidrio templado de seguridad bajo en hierro (4–6 mm). Utilice perfiles perimetrales de EPDM para alta temperatura que absorban dilataciones térmicas de hasta 85 °C sin perder estanqueidad.
6. **Equilibrar las secciones de paso:** Asegúrese de que la sección libre total de las rejillas de admisión de aire exterior en las habitaciones sea al menos igual al área transversal del conducto ($A_{\text{admisión}} \ge A_{\text{conducto}}$). Equipe las puertas interiores con rejillas silenciadas de transferencia.
7. **Definir la protección contra revoques e incendios:** Un técnico competente debe especificar las medidas necesarias según el recorrido del conducto, los aparatos y la normativa local. No se debe suponer que un tipo de compuerta o una temperatura de activación sirven para todas las instalaciones.
8. **Colocar sombrerete aspirante y mallas de protección:** Remate la salida con un sombrerete estático tipo H y una malla de alambre de acero inoxidable AISI 304 (paso de 2–3 mm) para evitar la entrada de pájaros e insectos.
9. **Comprobar el flujo de aire:** Un profesional debe evaluar el flujo y las presiones en condiciones de funcionamiento representativas con métodos adecuados. La visualización con humo, si procede y se realiza de forma segura, es solo cualitativa; no determina la tasa de renovación ni demuestra que la instalación sea segura.
10. **Comprobar la seguridad de los aparatos de combustión:** Si hay aparatos de tiro natural, un técnico cualificado debe aplicar el procedimiento de prueba de tiro y revoco apropiado para cada aparato. No existe un límite de presión universal; no se debe usar el sistema si hay escape de productos de combustión hasta corregir la causa.

## Matriz de diagnóstico y solución de anomalías

| Síntoma | Causa raíz | Corrección técnica |
| --- | --- | --- |
| **Escape de productos de combustión o alarma de CO** | Una interacción de presiones o un fallo del aparato/conducto puede crear una situación peligrosa; el síntoma por sí solo no permite identificar la causa. | Si suena la alarma de CO o alguien se encuentra mal, salga del edificio y contacte con los servicios de emergencia. Detenga la chimenea solar cuando sea seguro y solicite a un profesional que revise el aparato y el flujo de aire antes de volver a usarla. |
| **Entrada de aire frío por la chimenea durante la noche** | Tiro invertido térmico por enfriamiento del acristalamiento bajo el cielo nocturno. | Instale o ajuste la compuerta de gravedad ligera en la base; cierre la compuerta aislada nocturna. |
| **El conducto está muy caliente, pero no hay flujo en las habitaciones** | Estrangulamiento hidráulico: entradas de aire insuficientes o puertas interiores cerradas. | Amplíe el área libre de rejillas de entrada ($A \ge A_{\text{conducto}}$) e instale rejillas de transferencia en puertas. |
| **Goteo de condensación en el interior del vidrio** | El aire húmedo interior choca contra el vidrio frío en mañanas templadas o de primavera. | Despeje los canales de drenaje de condensados en la base del marco; refuerce el aislamiento térmico posterior. |
| **Rachas de viento devuelven el aire intermitentemente hacia el interior** | El terminal de descarga se encuentra en una zona de sobrepresión turbulenta del tejado. | Eleve la salida por encima de la cumbrera o instale un sombrerete aspirante autocompensado tipo H. |

## Contexto histórico: Casa Tabatabaei en Kashan (1834)

Si bien las estrategias de ventilación por tiro se remontan a milenios atrás en los captadores de viento persas (*badgirs*) y los conductos romanos, la utilización deliberada de un canal vertical soleado y ennegrecido para acelerar la extracción térmica tiene un registro histórico documentado en la arquitectura vernácula persa del siglo XIX.

Las investigaciones académicas sobre climatización pasiva tradicional destacan la **Casa Tabatabaei en Kashan (Irán)** como un modelo excepcional. En este complejo residencial se construyeron conductos verticales expuestos al sol para succionar el aire fresco procedente de sótanos sombríos (*sardab*) y patios con albercas (*howz*), generando un flujo continuo de enfriamiento evaporativo durante los calurosos veranos del desierto.

Los archivos conservados por las Bibliotecas de la Texas Tech University fechan la edificación de la Casa Tabatabaei en **1834**. Esta obra maestra atestigua cómo los maestros constructores dominaban la aerodinámica y la flotabilidad térmica mucho antes de la invención de los sistemas mecánicos de climatización.

## Fuentes

- [Khanal & Lei — *Solar chimney—A passive strategy for natural ventilation*](https://doi.org/10.1016/j.enbuild.2011.03.035)
- [Shi et al. — *Determining the influencing factors on the performance of solar chimney in buildings*](https://doi.org/10.1016/j.rser.2018.02.033)
- [Oak Ridge National Laboratory — *Solar Chimney — Enhanced Stack Ventilation*](https://www.ornl.gov/publication/solar-chimney-enhanced-stack-ventilation)
- [*Journal of Sustainability Research* — Lessons from Sustainable and Vernacular Passive Cooling Strategies Used in Traditional Iranian Houses](https://doi.org/10.20900/jsr20210014)
- [Texas Tech University Libraries — Casa Tabatabaei, Kashan (1834)](https://exhibits.lib.ttu.edu/s/haq/item/14156)
- [U.S. EPA — mejores prácticas para la calidad del aire interior en remodelaciones](https://www.epa.gov/indoor-air-quality-iaq/best-practices-indoor-air-quality-when-remodeling-your-home)
- [U.S. EPA — calidad del aire interior y entornos exteriores cambiantes](https://www.epa.gov/indoor-air-quality-iaq/indoor-air-quality-and-changing-outdoor-environments)
