---
title: "Calentador solar de aire: termodinámica de flujo, geometría del absorbedor y seguridad"
slug: "es-calentador-solar-de-aire"
conceptId: "solarni-grejac-vazduha"
description: "Cómo un calentador solar de aire transforma la radiación en potencia térmica útil. Cálculo de caudal másico, aerodinámica del colector, control diferencial y prevención de gases tóxicos."
excerpt: "Una temperatura de salida elevada suele esconder un rendimiento térmico deficiente. Conozca la ecuación de transferencia de calor, las ventajas del flujo dorsal y las reglas para una integración segura en el edificio."
legacyCategory: "gradnja"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1881
yearDisplay: "1881 · Edward S. Morse patenta en Salem, Massachusetts, un calentador solar de aire acristalado y montado en pared"
region: "North America"
country: "United States"
originDisplay: "Salem, Massachusetts, Estados Unidos · patente de Edward S. Morse de 1881 para un calentador de aire acristalado montado en pared · hito documentado de la calefacción solar de aire, no una afirmación de que la calefacción solar naciera allí"
originCountries: ["United States"]
originBasis: "research-context"
originCanonical: true
tags: ["energía", "calefacción", "energía solar térmica", "ventilación", "seguridad"]
coverImage: "/images/es/lore/gradnja-energija/es-calentador-solar-de-aire/cover.webp"
coverImageAlt: "Calentador solar de aire"
gallery: []
related: ["solarni-kolektor-rast", "pasivno-solarno-grejanje", "solarni-dimnjak", "solarni-bojler"]
howToHeading: "Paso a paso: dimensionamiento, construcción e instalación"
sources:
  - title: "IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems"
    url: "https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf"
  - title: "U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays"
    url: "https://patents.google.com/patent/US246626A/en"
  - title: "DOE/NREL — Solar Ventilation Preheating"
    url: "https://www.nrel.gov/docs/fy99osti/26012.pdf"
  - title: "DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System"
    url: "https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf"
  - title: "IEA SHC Task 73 — Testing transpired air collectors"
    url: "https://pubs.iea-shc.org/article?NewsID=607"
  - title: "Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat"
    url: "https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm"
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "VhhJt-ZzRwI"
  title: "DIY Solar Air Heater: Step-by-Step Building Guide"
  description: "Vídeo enlazado sobre calentadores solares de aire; el autor original, los componentes, el montaje y la seguridad no han sido verificados de forma independiente. Una temperatura de salida elevada no es prueba de un alto aporte térmico real. Las superficies muy calientes, la sobretemperatura en estancamiento y la calidad del aire interior exigen un diseño técnico profesional."
  url: "https://www.youtube.com/watch?v=VhhJt-ZzRwI"
featured: false
readTime: 12
---

<aside class="article-warning" role="note">
**Advertencias críticas sobre calidad del aire interior y seguridad contra incendios:**
1. **Emisión de gases tóxicos en estancamiento térmico:** Si el ventilador se detiene o se corta el suministro eléctrico en un día despejado, la temperatura interna del colector alcanza rápidamente entre 130 °C y 160 °C (régimen de estancamiento). A estas temperaturas, las pinturas en aerosol convencionales, el poliestireno expandido (EPS/corcho blanco), el poliestireno extruido (XPS) y las espumas de poliuretano sufren pirólisis, desprendiendo vapores cancerígenos de estireno, benceno y formaldehído. Si el colector está conectado a la vivienda, estos tóxicos se inyectan directamente en la zona de respiración. Emplee exclusivamente lana de roca de alta densidad revestida de aluminio sin ligantes orgánicos, y pinte el absorbedor únicamente con pintura anticalórica para estufas curada previamente al sol.
2. **Enfriamiento nocturno y condensación:** Sin una compuerta antirretorno estanca de gravedad o motorizada, el colector actúa de noche como un radiador que enfría la vivienda. El aire exterior gélido desciende por el colector hacia el interior, mientras que la humedad ambiente condensa en el vidrio frío, provocando proliferación de moho en los conductos.
3. **Paso de forjados y sectorización de incendios:** Las perforaciones en fachadas o forjados deben incorporar manguitos de acero y compuertas cortafuegos con fusible térmico (72 °C) para evitar la propagación del fuego por la red de ventilación.
</aside>

Es habitual que los aficionados a la autoconstrucción celebren ver un termómetro marcando 65 °C en la boca de salida de un colector, mientras la habitación continúa fría. La variable física ignorada es el **caudal másico de aire**.

Calentar un hilo de aire en 45 °C aporta una cantidad insignificante de energía térmica en comparación con calentar un caudal cinco veces mayor en 15 °C. Cuando un colector trabaja a temperaturas internas extremas, las pérdidas de calor por radiación y convección a través del vidrio frontal se disparan, y el rendimiento energético cae al mínimo.

Un calentador solar de aire no es un cajón caliente estático: es un **intercambiador de calor por convección forzada**. Su éxito se mide en los kilovatios-hora de calor útil entregados a la vivienda, y no en el récord puntual del termómetro de salida.

## Termodinámica de la transferencia de calor: potencia frente a temperatura

La potencia térmica útil transferida por el calentador solar al flujo de aire ($\dot{Q}_u$, en vatios) viene definida por la ecuación fundamental del calor sensible:

$$\dot{Q}_u = \dot{m} \cdot C_p \cdot (T_{\text{salida}} - T_{\text{entrada}}) = \rho \cdot \dot{V} \cdot C_p \cdot \Delta T$$

Donde:
- $\dot{m}$ — caudal másico del aire ($\text{kg/s}$),
- $\dot{V}$ — caudal volumétrico ($\text{m}^3\text{/s}$),
- $\rho$ — densidad del aire (aprox. $1{,}20\text{ kg/m}^3$ en condiciones normales),
- $C_p$ — calor específico del aire a presión constante ($1005\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T = T_{\text{salida}} - T_{\text{entrada}}$ — salto térmico a través del colector ($\text{K}$ o $^\circ\text{C}$).

### Comparación de regímenes en un colector de $2\text{ m}^2$

| Régimen de funcionamiento | Caudal volumétrico ($\dot{V}$) | Temperatura de salida ($T_{\text{salida}}$) | Salto térmico ($\Delta T$) | Potencia térmica útil ($\dot{Q}_u$) | Rendimiento instantáneo ($\eta$) |
| --- | --- | --- | --- | --- | --- |
| **Caudal estrangulado ("búsqueda de temperatura")** | $20\text{ m}^3\text{/h}$ ($0{,}0056\text{ m}^3\text{/s}$) | $65\,^\circ\text{C}$ | $45\,^\circ\text{C}$ | **$303\text{ W}$** | ~**19%** |
| **Caudal óptimo de diseño** | $120\text{ m}^3\text{/h}$ ($0{,}0333\text{ m}^3\text{/s}$) | $38\,^\circ\text{C}$ | $18\,^\circ\text{C}$ | **$724\text{ W}$** | ~**45%** |

En el segundo caso, aunque el aire se perciba al tacto "menos caliente", la vivienda recibe **2,4 veces más calor por segundo**.

Esto se explica por la ecuación de Hottel-Whillier-Bliss: las pérdidas de calor a través del vidrio frontal crecen proporcionalmente a la diferencia de temperatura entre la placa absorbedora y el ambiente exterior ($U_L \cdot [T_{\text{placa}} - T_{\text{exterior}}]$). Un mayor caudal refrigera la placa, reduce la temperatura del vidrio y retiene la energía solar cosechada dentro del flujo útil.

El estándar recomendado para colectores solares de aire acristalados es de **$35\text{ a }65\text{ m}^3\text{/h}$ de aire por cada metro cuadrado de colector**.

## Topologías internas de circulación del aire

La disposición interna del conducto determina la pérdida de carga hidráulica y el coeficiente de convección ($h_c$) entre el absorbedor y el aire:

```
1. Flujo frontal (Front-pass)
[ VIDRIO ] === El aire circula directamente aquí ===> [ ABSORBEDOR ] [ AISLANTE ]

2. Flujo dorsal o posterior (Back-pass)
[ VIDRIO ] --- Capa de aire en calma aislante --- [ ABSORBEDOR ] === El aire circula aquí ===> [ AISLANTE ]

3. Flujo matricial o perforado (Through-pass)
[ VIDRIO ] --- [ ABSORBEDOR PERFORADO / MALLA ] ===> El aire atraviesa la chapa ===> [ AISLANTE ]
```

1. **Flujo frontal (Front-pass):** El aire circula entre el vidrio y el absorbedor. Aunque es fácil de construir, resulta térmicamente ineficiente: el aire caliente en contacto con el vidrio frío exterior incrementa drásticamente las pérdidas térmicas.
2. **Flujo dorsal o posterior (Back-pass):** El aire circula exclusivamente por detrás de la chapa absorbedora, en el espacio entre el metal y el aislamiento posterior. La cámara entre el vidrio y el absorbedor queda sellada como una cámara de aire estanca aislante, reduciendo las pérdidas frontales en un 25–35 %.
3. **Flujo matricial o transpirativo (Through-pass):** El aire es forzado a través de miles de microperforaciones en una chapa de aluminio o mallas metálicas oscurecidas. El paso por los orificios rompe la capa límite laminar, induce microturbulencias y multiplica la superficie efectiva de intercambio térmico.

### El mito de los calentadores hechos con latas de refresco

En proyectos caseros es muy popular utilizar columnas de latas de aluminio apiladas y perforadas:
- **La realidad técnica:** Las irregularidades internas de las latas generan una caída de presión excesiva ($\Delta P > 150\text{--}250\text{ Pa}$). Vencer esta resistencia exige ventiladores centrífugos ruidosos y de alto consumo eléctrico. Además, las uniones de silicona entre cientos de latas se agrietan inevitablemente por dilatación térmica.
- **La solución técnica idónea:** Las chapas de aluminio perforadas o el metal desplegado (malla expandida) proporcionan una transmisión de calor superior con pérdidas de carga inferiores a 40 Pa, permitiendo usar ventiladores brushless de 12 V muy silenciosos y eficientes.

## Arquitecturas del sistema: recirculación frente a ventilación con aire exterior

Los colectores de aire se clasifican en dos configuraciones principales:

| Parámetro | Colector de recirculación (circuito cerrado) | Precalentador de ventilación (circuito abierto / Transpired) |
| --- | --- | --- |
| **Origen del aire** | Aspira aire templado del interior ($20\,^\circ\text{C}$). | Aspira aire frío exterior ($0\,^\circ\text{C}$). |
| **Perfil térmico** | Entrega aire a mayor temperatura ($35\text{--}45\,^\circ\text{C}$); actúa como calefactor puro. | Entrega aire templado, pero con rendimientos térmicos muy altos (65%–75%). |
| **Calidad ambiental** | No renueva el aire; recircula los contaminantes interiores existentes. | Introduce aire exterior nuevo y filtrado, reduciendo drásticamente la factura de calefacción. |
| **Aplicación principal** | Viviendas secundarias, talleres y calefacción complementaria por estancias. | Naves industriales, gimnasios, centros educativos e instalaciones agrícolas. |

## Automatización: termostato diferencial y compuertas antirretorno

Un colector solar sin regulación automatizada puede enfriar la casa en días fríos o nublados. Dos elementos son obligatorios:

1. **Termostato diferencial ($\Delta T$):** No emplee temporizadores sencillos ni termostatos mecánicos de punto fijo. El controlador diferencial compara dos sondas: la del colector ($T_c$) y la de la habitación ($T_h$). El ventilador solo arranca cuando $T_c \ge T_h + 5\,^\circ\text{C}$. Si pasan nubes y la temperatura cae a $T_c \le T_h + 2\,^\circ\text{C}$, el ventilador se apaga de inmediato.
2. **Compuerta de gravedad antirretorno (Backdraft damper):** Instale compuertas ultraligeras de lámina de aluminio o membrana de silicona. De noche, cuando el colector exterior desciende bajo cero, las compuertas caen por gravedad y evitan la entrada de aire gélido por termosifón inverso.
3. **Compuerta de ventilación estival (Bypass):** En verano, el colector debe desacoplarse del edificio. Se abre una compuerta exterior en la coronación para expulsar el aire caliente a la atmósfera, evitando tensiones térmicas y sobrecalentamiento de la fachada.

## Paso a paso: dimensionamiento, construcción e instalación

1. **Dimensionar la superficie captadora:** Como referencia para calefacción complementaria, calcule $1\text{ m}^2$ de colector por cada $10\text{ a }15\text{ m}^2$ de estancia bien aislada.
2. **Ubicación y orientación:** Instale el colector verticalmente en una fachada orientada al Sur (en el hemisferio norte, $\pm 15^\circ$). La colocación vertical en pared ($90^\circ$) maximiza la captación del sol bajo de invierno y minimiza el sobrecalentamiento veraniego.
3. **Construir el cajón:** Fabrique un chasis rígido con chapa de acero galvanizado, perfiles de aluminio o tablero marino ignifugado (profundidad útil de 12 a 18 cm).
4. **Aislamiento libre de compuestos orgánicos volátiles:** Revista el fondo y los laterales con 30–50 mm de lana de roca de alta densidad ($\ge 50\text{ kg/m}^3$) revestida de aluminio. Prohíba el poliestireno o espumas de poliuretano.
5. **Fabricar el absorbedor:** Utilice chapa de aluminio de 0,8 a 1,2 mm para flujo posterior, o metal desplegado perforado para flujo matricial. Desengrase y aplique pintura negra mate anticalórica para estufas (600 °C). Deje curar el absorbedor al sol durante al menos 48 horas antes de cerrarlo.
6. **Colocar el acristalamiento:** Instale vidrio templado de seguridad bajo en hierro (4 mm, transmisión solar $\ge 91\%$). Selle con perfiles de goma EPDM resistentes a 85 °C.
7. **Montar ventilador y conductos:** Emplee ventiladores axiales sin escobillas (12 V CC) con rodamientos aptos para 70 °C. Atraviese los muros con tubos helicoidales de chapa de 125 o 150 mm.
8. **Estanqueidad:** Selle todas las juntas perimetrales con silicona neutra para alta temperatura (250 °C).
9. **Instalar el control diferencial:** Conecte las sondas de temperatura y fije los parámetros ($\Delta T_{\text{on}} = 6\,^\circ\text{C}$, $\Delta T_{\text{off}} = 2\,^\circ\text{C}$).
10. **Comprobación del caudal:** Mida la velocidad de salida con un anemómetro digital y ajuste el ventilador para garantizar al menos $40\text{ m}^3\text{/h}$ por cada metro cuadrado de panel.

## Matriz de diagnóstico y solución de anomalías

| Síntoma observado | Causa raíz | Intervención técnica |
| --- | --- | --- |
| **Olor intenso a disolvente o plástico en la habitación** | Degradación térmica del aislante sintético o pintura fresca sin curar. | Apagar el ventilador. Sustituir el aislamiento por lana de roca y pintar con anticalórica curada en exterior. |
| **Corriente de aire gélido por la noche** | Compuerta de gravedad atascada o ausente; termosifón inverso. | Colocar una compuerta de lámina fina de aluminio ultraligera o una compuerta motorizada con retorno por muelle. |
| **Aire de salida abrasador ($>70\,^\circ\text{C}$), pero la habitación no se calienta** | Caudal de aire muy insuficiente; enormes pérdidas térmicas por el vidrio. | Aumentar el régimen del ventilador, limpiar filtros y ampliar el diámetro de conductos a 125–150 mm. |
| **El ventilador introduce aire frío con cielo encapotado** | Control con termostato simple en vez de termostato diferencial. | Instalar un controlador diferencial $\Delta T$ calibrado para detener el ventilador con $\Delta T \le 2\,^\circ\text{C}$. |
| **Condensación acumulada en el interior del vidrio** | Infiltración de humedad exterior o fuga de aire interior hacia el colector en reposo. | Despejar orificios de drenaje inferiores y renovar juntas de EPDM en el vidrio. |

## Contexto histórico: la patente de Edward S. Morse (1881)

La calefacción solar de aire moderna tiene un hito fundacional documentado a finales del siglo XIX. El naturalista e inventor estadounidense **Edward Sylvester Morse, de Salem (Massachusetts)**, obtuvo en 1881 la patente [US246626A](https://patents.google.com/patent/US246626A/en), titulada *„Warming and ventilating apartments by the sun's rays“* («Calefacción y ventilación de apartamentos mediante los rayos solares»).

Morse construyó cajas acristaladas poco profundas adosadas a la fachada sur soleada de su residencia, con una chapa de hierro ennegrecida tras el vidrio. El diseño incorporaba compuertas regulables en la parte inferior y superior que permitían alternar entre recirculación interior para calefacción pura o introducción de aire fresco exterior precalentado para ventilación invernal.

El Programa de Calefacción y Refrigeración Solar de la Agencia Internacional de la Energía (IEA) reconoce oficialmente el diseño de Morse de 1881 como el primer calentador solar de aire patentado del mundo. Su concepto arquitectónico sentó las bases constructivas que siguen rigiendo los colectores solares de aire en la arquitectura bioclimática actual.

## Fuentes

- [IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems](https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf)
- [U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays](https://patents.google.com/patent/US246626A/en)
- [DOE/NREL — Solar Ventilation Preheating](https://www.nrel.gov/docs/fy99osti/26012.pdf)
- [DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System](https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf)
- [IEA SHC Task 73 — Testing transpired air collectors](https://pubs.iea-shc.org/article?NewsID=607)
- [Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat](https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm)
