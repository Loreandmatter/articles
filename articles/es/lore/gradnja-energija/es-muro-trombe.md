---
title: "Muro Trombe — Calefacción solar pasiva"
slug: "es-muro-trombe"
conceptId: "trombov-zid"
description: "Guía técnica basada en evidencias sobre el muro Trombe: física del desfase térmico, cálculo del espesor, termosifón inverso nocturno y sombreamiento."
excerpt: "Un muro Trombe acumula energía solar en masa térmica y la libera después. El desfase depende de material, clima, vidrio y pérdidas, mientras que la ventilación y sombra requieren diseño completo."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1881
yearDisplay: "1881 — patente estadounidense de Edward S. Morse para calentar y ventilar con el sol; no es la fecha del diseño posterior de Trombe-Michel"
region: "North America"
country: "United States"
originBasis: "documented-context"
originCountries: ["United States"]
originDisplay: "Estados Unidos · 1881 · precursor documentado mediante patente de Morse; el posterior desarrollo del muro de almacenamiento se asocia a Francia"
originCanonical: true
tags: ["construcción", "energía", "métodos tradicionales", "materiales naturales", "materiales de construcción", "confort térmico"]
coverImage: "/images/es/lore/gradnja-energija/es-muro-trombe/cover.webp"
coverImageAlt: "Muro Trombe con barrera acristalada en la fachada sur"
gallery: []
related: []
video:
  youtubeId: "ssbFioLX_Os"
  title: "Muro Trombe — Demostración en vídeo"
  description: "Vídeo vinculado sobre calefacción solar pasiva con muro Trombe; las tomas originales y los datos térmicos no han sido verificados de forma independiente. El rendimiento depende del vidrio, la masa térmica, la orientación y el sombreamiento. Modificar muros de carga exige proyecto técnico."
  url: "https://www.youtube.com/watch?v=ssbFioLX_Os"
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-26T00:00:00.000Z"
featured: false
readTime: 8
sources:
  - title: "Edward S. Morse — U.S. Patent 246,626, Warming and ventilating apartments by the sun's rays (1881 precursor)"
    url: "https://patents.google.com/patent/US246626A/en"
  - title: "Canadian Centre for Architecture — In absence of... false starts (history of the French Trombe wall development)"
    url: "https://www.cca.qc.ca/en/articles/73106/in-absence-offalse-starts"
  - title: "U.S. Department of Energy — ZEB Technologies: Passive Design Techniques (thermal mass)"
    url: "https://www.energy.gov/cmei/buildings/zeb-technologies-passive-design-techniques"
  - title: "U.S. Department of Energy / Los Alamos National Laboratory — Sustainable Design Guide, Chapter 4 (Trombe wall and shading)"
    url: "https://www.energy.gov/sites/prod/files/2013/12/f5/sustainable_guide_ch4.pdf"
  - title: "ScienceDirect / Renewable and Sustainable Energy Reviews — A review on the application of Trombe wall system in buildings"
    url: "https://doi.org/10.1016/j.rser.2016.12.003"
  - title: "OSTI / NREL — Trombe Walls in Low-Energy Buildings: Practical Experiences; Preprint"
    url: "https://www.osti.gov/biblio/15009462"
  - title: "Whole Building Design Guide — Passive solar heating"
    url: "https://www.wbdg.org/resources/passive-solar-heating"
  - title: "Australian Government — YourHome, glazing U-value and solar heat gain"
    url: "https://www.yourhome.gov.au/passive-design/glazing"
---

<aside class="article-warning" role="note">
**Límites de seguridad estructural y física de la edificación.** El muro Trombe es un elemento constructivo masivo que altera la estática, el aislamiento y la gestión de humedad del edificio. Jamás perfore muros de carga existentes ni monte fachadas acristaladas pesadas sin la memoria de cálculo de un arquitecto o calculista de estructuras. La falta de sombreamiento estacional puede causar un sobrecalentamiento interior extremo superior a 45 °C y roturas por estrés térmico en el vidrio.
</aside>

El muro Trombe es un sistema emblemático de **ganancia solar indirecta**. A diferencia de la captación directa mediante grandes ventanales (que suele acarrear deslumbramientos diurnos y sobrecalentamiento excesivo del aire), el muro Trombe interpone una barrera de gran masa térmica entre el acristalamiento exterior y la estancia habitable.

El muro absorbe la radiación solar a lo largo del día, acumula ese calor en su núcleo de alta densidad y, con un desfase temporal calculado, lo cede suavemente al interior por radiación durante la noche.

El concepto original fue patentado en 1881 por el polímata estadounidense Edward S. Morse (patente US 246,626). Posteriormente, a finales de los años 50 y durante los 60, el químico Félix Trombe y el arquitecto Jacques Michel desarrollaron el sistema en Font-Romeu-Odeillo (Pirineos franceses), popularizándolo en la arquitectura bioclimática mundial.

## Principio físico: desfase térmico y onda de calor

El valor primordial de un muro Trombe estriba en el **desfase térmico** ($\Delta t$): el retraso con que una onda de temperatura atraviesa un cuerpo sólido.

Cuando la radiación solar atraviesa el vidrio, choca con la cara exterior del muro, dotada de un revestimiento oscuro de alta absortividad ($\alpha \ge 0,85\text{--}0,95$). En un día invernal despejado, esta cara exterior alcanza con facilidad entre 60 °C y 75 °C. El calor se propaga lentamente hacia el interior por conducción pura.

```
Sección transversal de un muro Trombe:
Sol bajo de invierno
       │
       ▼
[Doble vidrio exterior] ──► Cámara de aire (5–10 cm) ──► [Superficie oscura absorbedora]
                                                                   │
                                                                   ▼ (Conducción lenta por masa densa)
[Masa de muro, p. ej. 30–40 cm; no óptimo universal]
                                                                   │
                                                                   ▼ (Calor radiante suave de noche)
=> Calor interior según materiales y clima, no horario fijo
```

La velocidad de propagación de la onda térmica depende de la **difusividad térmica** ($\alpha$) del material:

$$\alpha = \frac{k}{\rho \cdot C_p}$$

donde $k$ es la conductividad térmica ($\text{W/(m}\cdot\text{K)}$), $\rho$ la densidad aparente ($\text{kg/m}^3$) y $C_p$ el calor específico ($\text{J/(kg}\cdot\text{K)}$).

Para un ciclo diario de 24 horas, el desfase temporal ($\Delta t$) a través de un muro de espesor $L$ se aproxima mediante:

$$\Delta t \approx \frac{L}{2} \sqrt{\frac{T_0}{\pi \alpha}}$$

donde $T_0 = 86.400\text{ segundos}$ (24 horas).

En hormigón armado o ladrillo macizo ($\alpha \approx 6,5\text{--}7,5 \times 10^{-7}\text{ m}^2/\text{s}$), cada centímetro de espesor aporta entre 18 y 20 minutos de retardo térmico.

| Espesor del muro (Hormigón / Ladrillo macizo) | Desfase térmico resultante | Llegada del calor a la habitación (pico solar a las 13:00) |
|---|---|---|
| **15–20 cm (ejemplo)** | Unas 4–6 h en el modelo adoptado | No siempre demasiado pronto para cualquier vivienda |
| **30–40 cm (ejemplo, no óptimo universal)** | Unas 8–12 h con la difusividad adoptada | No garantiza suministro 21:00–01:00 ni temperatura interior fija |
| **Más de 50 cm (ejemplo)** | Desfase mayor y amortiguación | El balance útil exige analizar el sistema completo |

El desfase de 8–12 horas es un **ejemplo idealizado de conducción periódica**, no un tiempo garantizado de calefacción. Influyen el material, irradiación, vidrio, pérdidas y construcción.

## Tipologías: muro no ventilado frente a ventilado

Existen dos soluciones constructivas básicas:

### 1. Muro Trombe no ventilado (puramente radiante)
El muro carece de aperturas hacia la vivienda. La transmisión de calor se produce exclusivamente por conducción a través del sólido y por radiación infrarroja de baja temperatura hacia la estancia.
- **Límite:** Sin aberturas hacia la habitación no existe retorno por ellas, pero persisten pérdidas externas e intercambio interior.
- **Limitación:** El flujo térmico es gradual y depende de condiciones; la estancia no tiene que esperar exactamente ocho horas para cualquier aporte.

### 2. Muro Trombe ventilado (convectivo por termosifón)
Presenta compuertas de ventilación practicadas en la parte superior e inferior del muro. El aire de la cámara intermedia (5–10 cm de grosor) se calienta con rapidez. Al perder densidad, asciende y entra por la compuerta superior a la estancia, aspirando por la compuerta inferior el aire frío del suelo (bucle de termosifón).
- **Ventaja:** La ventilación puede adelantar calor, sin garantía de 45–60 minutos tras amanecer.

### El fallo crítico: el termosifón inverso nocturno

Los muros ventilados conllevan un grave riesgo de diseño: el **termosifón inverso**.

En las noches invernales heladas, el acristalamiento exterior se enfría bruscamente. El aire de la cámara se enfría, gana densidad y cae con fuerza hacia el suelo. Si las compuertas carecen de cierre antirretorno, el flujo se invierte: el aire gélido de la cámara se vierte sobre el suelo de la estancia, mientras que por la parte superior se succiona el aire caliente del techo, enfriándolo contra el cristal.

```
Termosifón inverso nocturno sin protección (Pérdida masiva de calor):
[Cristal exterior gélido] ◄── Aire caliente succionado del techo de la vivienda
       │
       ▼ (El aire se enfría bruscamente y cae)
Aire helado vertido sobre el suelo de la habitación ──► La vivienda se enfría de golpe
```

> **Protección contra retorno nocturno:** Los huecos hacia la estancia necesitan cierre o antirretorno validado. Las láminas improvisadas no garantizan seguridad ante fuego, humo, humedad o mantenimiento.

## Vidrio y pérdidas por la envolvente

El vidrio simple puede perder mucho calor por la noche, pero no hace inevitable un balance estacional negativo. Evaluar conjuntamente clima, radiación, tamaño, vidrio y operación.

Los estándares actuales exigen:
- **Acristalamiento aislante adecuado:** Valorar **U y factor solar g/SHGC**. Algunos tratamientos Low-E reducen el calor solar que llega al absorbedor además de las pérdidas; argón y U ≤1,2–1,4 no son requisitos universales.
- **Aislamiento móvil nocturno:** Persianas enrollables aisladas sobre el vidrio que se despliegan al ponerse el sol reducen drásticamente las pérdidas nocturnas.

## Protección contra el sobrecalentamiento estival

Sin un sombreamiento estacional adecuado, un muro orientado al sur se convierte en verano en un horno insoportable.

1. **Sombra estacional:** Dimensionar por latitud, orientación, geometría y sombras; un alero fijo no garantiza sombra completa durante meses.
2. **Ventilación estival:** Una salida exterior diseñada puede expulsar calor, pero no garantiza aire fresco y seguro; verificar humo, lluvia, insectos y temperatura.

## Matriz de resolución de problemas en obra

| Problema observado | Causa técnica | Medida correctora |
|---|---|---|
| **Corriente de aire gélido por el suelo de noche** | Termosifón inverso nocturno: el aire frío de la cámara cae al interior | Instalar compuertas antirretorno de lámina ligera en aperturas superiores o cerrar compuertas al anochecer. |
| **Calor asfixiante en la estancia durante el verano** | Ausencia de voladizo o sombra; radiación solar directa sobre el cristal | Instalar toldos, pérgolas de hoja caduca o lamas; abrir las compuertas superiores exteriores hacia la calle. |
| **El muro interior sigue frío** | Ganancia insuficiente, pérdidas, sombra, material o espesor | Evaluar el balance completo; no abrir huecos en muro estructural sin proyecto. |
| **Suciedad, insectos y condensación dentro de la cámara** | Falta de estanqueidad perimetral y ausencia de acceso para limpieza | Colocar mallas mosquiteras finas de acero inoxidable en aberturas; montar carpinterías con hoja practicable para limpieza. |
| **Agrietamiento de la pintura absorbedora del muro** | Dilatación térmica extrema por temperaturas de estancamiento (>75 °C) | Utilizar pinturas minerales al silicato elásticas de alta temperatura; prever juntas de dilatación en revocos. |

## Conclusión

El muro Trombe puede aportar calor si masa, cristal, ventilación y sombra se diseñan conjuntamente. El desfase de 8–12 horas es ilustrativo, no una garantía de confort.
