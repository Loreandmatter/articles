---
title: "Masa térmica PCM: almacenamiento de calor latente en edificios"
slug: "es-masa-termica-pcm"
conceptId: "termalna-masa-pcm"
description: "Guía técnica y científica sobre materiales de cambio de fase (PCM) en edificación: termodinámica del calor latente, problema de Stefan en la conductividad, parafinas frente a hidratos salinos, regeneración nocturna y seguridad contra incendios."
excerpt: "Los PCM pueden almacenar gran cantidad de calor latente, pero su rendimiento instalado depende de la temperatura de transición, el contenido activo, la transferencia térmica y la regeneración."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1946
yearDisplay: "1946 — Maria Telkes y el proyecto de energía solar del MIT prueban el sulfato de sodio (sal de Glauber) como almacenamiento de calor latente en una casa solar en Estados Unidos; hito de investigación, no la invención de todos los PCM"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "research-context"
originDisplay: "Estados Unidos — el experimento del MIT de 1946 con sal de Glauber se usa como hito de investigación energética en edificios; la física del cambio de fase y el almacenamiento térmico tienen una historia internacional más amplia"
originCanonical: true
tags: ["construcción", "energía", "PCM", "masa térmica", "almacenamiento térmico", "envolvente"]
coverImage: "/images/es/lore/gradnja-energija/es-masa-termica-pcm/cover.webp"
coverImageAlt: "Ilustración de masa térmica"
gallery: []
sources:
  - title: "U.S. Patent and Trademark Office — A Solar Life"
    url: "https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life"
  - title: "U.S. Department of Energy — Thermal Energy Storage"
    url: "https://www.energy.gov/cmei/buildings/thermal-energy-storage"
  - title: "U.S. Department of Energy — Multipurpose Latent Heat Storage System for Building Applications"
    url: "https://www.energy.gov/cmei/buildings/articles/multipurpose-latent-heat-storage-system-building-applications"
  - title: "U.S. Department of Energy — Novel Materials in Thermal Energy Storage for Buildings"
    url: "https://www.energy.gov/cmei/buildings/articles/thermal-energy-storage-webinar-series-novel-materials-thermal-energy"
  - title: "NIST — Phase Change Thermal Energy Storage and the Model Building Codes"
    url: "https://www.nist.gov/publications/phase-change-thermal-energy-storage-and-model-building-codes"
  - title: "Han & Lu — Phase Change Materials Integrated into Building Envelopes for Thermal Management"
    url: "https://doi.org/10.1016/j.jobe.2025.112063"
  - title: "Zhao et al. — Application Research and Effectiveness Analysis of Phase Change Materials in Building Envelope"
    url: "https://doi.org/10.1016/j.enbuild.2024.114923"
  - title: "MIT OpenCourseWare — Latent Heat"
    url: "https://ocw.mit.edu/courses/res-tll-004-stem-concept-videos-fall-2013/resources/latent-heat/"
  - title: "Phase Change Materials in Residential Buildings — peer-reviewed review"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12072427/"
  - title: "MIT Libraries — Dover Sun House"
    url: "https://libguides.mit.edu/c.php?g=175920&p=1160875"
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "jeKgmCOtifo"
  title: "Orange Climate - PCM in a Climate Ceiling"
  description: "Vídeo vinculado sobre materiales de cambio de fase en un techo climático; fabricante, montaje, mediciones y resultados no han sido verificados independientemente. El PCM almacena y libera calor latente solo en un ciclo térmico adecuado; no sustituye el aislamiento ni la refrigeración. El encapsulado, las fugas, la reacción al fuego y las homologaciones exigen proyecto técnico."
  url: "https://www.youtube.com/watch?v=jeKgmCOtifo"
readTime: 12
related: []
---

<aside class="article-warning" role="note">
**Advertencias críticas de seguridad y cálculo: inflamabilidad de parafinas, riesgo de fugas y el fallo por «batería agotada»:**
1. **Seguridad contra incendios de PCM parafínicos:** Las parafinas aportan carga combustible y pueden fugarse si falla el encapsulado. La microencapsulación o una clasificación aislada de reacción al fuego no prueban la seguridad de todo el cerramiento. Utilice productos y sistemas autorizados para su uso concreto, con ensayos de fuego y humo pertinentes y montaje conforme al fabricante.
2. **Regeneración incompleta:** El PCM no elimina calor; debe ceder suficiente energía y volver a solidificarse para recuperar capacidad latente. El resultado depende del intervalo de solidificación, temperaturas, intercambio de calor, duración y uso. Ni 3–5 °C de diferencia ni 4–6 renovaciones/hora son requisitos universales.
3. **Prohibición absoluta de perforar macrocápsulas:** Jamás perfore, corte ni atornille paneles estancos de aluminio o polímero que contengan PCM. Los vertidos de parafina fundida en el interior de tabiques arruinan los aislamientos minerales, manchan el cartón yeso y pueden provocar corrosión galvánica en perfilerías metálicas.
</aside>

La masa térmica convencional —muros macizos de hormigón armado, sillería de piedra o ladrillo cerámico macizo— amortigua las oscilaciones térmicas interiores mediante **almacenamiento de calor sensible**. A medida que la radiación solar y las cargas internas calientan el recinto, la masa del hormigón absorbe calor elevando su temperatura; cuando el ambiente se enfría, cede esa energía acumulada. Sin embargo, este proceso exige pesos estructurales considerables y tolera variaciones de temperatura interior de entre 4 °C y 8 °C para acumular cantidades significativas de energía.

Los materiales de cambio de fase (PCM) absorben calor al fundirse y lo ceden al solidificarse. La transición se produce en un intervalo de temperatura propio de cada formulación, no necesariamente de 1–2 °C ni a temperatura absolutamente constante. El efecto real depende de la transferencia, colocación y regeneración.

```
          DINÁMICA DE CAMBIO DE FASE Y ALMACENAMIENTO DE CALOR LATENTE

     Temperatura (°C)
          ^
          |                        /  Fase líquida (calor sensible)
          |                       /   Cp,l ≈ 2,1 kJ/(kg·K)
    T2 ---+----------------------/
          |                     +-----------------------------+
          |                     | CAMBIO DE FASE (Fusión)     |
    Tm ---+---------------------+ Calor latente ΔHf           +--------
          |                     | 150–240 kJ/kg a T constante |
          |                    /+-----------------------------+
    T1 ---+-------------------/
          |                  /  Fase sólida (calor sensible)
          |                 /   Cp,s ≈ 1,8 kJ/(kg·K)
          +------------------------------------------------------------>
                                                        Energía térmica Q
```

## Termodinámica del calor latente: PCM frente a hormigón

La energía térmica global que almacena un PCM al calentarse desde una temperatura inicial $T_1$ (sólido) hasta una temperatura final $T_2$ (líquido) se obtiene integrando las componentes sensible y latente:

$$Q = m \cdot \left[ \int_{T_1}^{T_m} C_{p,s}(T)\,dT + \Delta H_f + \int_{T_m}^{T_2} C_{p,l}(T)\,dT \right]$$

donde:
- $m$ es la masa del PCM ($\text{kg}$),
- $C_{p,s}$ y $C_{p,l}$ son los calores específicos en fase sólida y líquida ($\text{kJ/(kg}\cdot\text{K)}$),
- $T_m$ es la temperatura nominal de fusión ($^\circ\text{C}$),
- $\Delta H_f$ es el calor latente específico de fusión ($\text{kJ/kg}$, típicamente $150\text{--}240\text{ kJ/kg}$).

### Comparativa cuantitativa: 45 veces más calor por masa

Consideremos la banda de confort higrotérmico donde la oscilación diaria admisible es de solo **4 °C** (de 20 °C a 24 °C):
- **Hormigón armado:** $C_p \approx 1{,}0\text{ kJ/(kg}\cdot\text{K)}$. Para un incremento térmico de $\Delta T = 4\text{ K}$, un kilogramo de hormigón almacena:
  $$Q_{\text{hormigón}} = 1\text{ kg} \cdot 1{,}0\text{ kJ/(kg}\cdot\text{K)} \cdot 4\text{ K} = 4\text{ kJ}$$
- **PCM parafínico ($T_m = 22\,^\circ\text{C}$, $\Delta H_f = 180\text{ kJ/kg}$):** En ese mismo margen de 4 °C, un kilogramo de parafina acumula calor sensible sólido ($2\text{ K} \cdot 1{,}8 = 3{,}6\text{ kJ}$), el calor latente de fusión íntegro ($180\text{ kJ}$) y calor sensible líquido ($2\text{ K} \cdot 2{,}1 = 4{,}2\text{ kJ}$):
  $$Q_{\text{PCM}} = 3{,}6 + 180 + 4{,}2 = 187{,}8\text{ kJ}$$

En este **ejemplo idealizado por kilogramo**, la fusión completa de parafina pura almacena unas **47 veces** la energía de 1 kg de hormigón calentado 4 K. No equivale automáticamente a una placa de yeso ni a un espesor de muro: cuentan la fracción de PCM, las cápsulas, el ciclo térmico real y el intercambio de calor.

## El cuello de botella de la conductividad térmica: Problema de Stefan

A pesar de su inmensa capacidad latente, los PCM orgánicos presentan una limitación física severa: **su bajísima conductividad térmica** ($k \approx 0{,}15\text{--}0{,}25\text{ W/(m}\cdot\text{K)}$ en parafinas, frente a $k \approx 1{,}5\text{ W/(m}\cdot\text{K)}$ en hormigón).

Cuando la cara expuesta al recinto se funde, la película de líquido actúa como aislante térmico, frenando la penetración del calor hacia el núcleo sólido. De acuerdo con el problema de Stefan sobre la cinética del frente de cambio de fase, el tiempo de fusión de una capa de espesor $L$ crece de manera cuadrática:

$$t_{\text{fusión}} \approx \frac{\rho \cdot \Delta H_f \cdot L^2}{2 \cdot k \cdot \Delta T}$$

Una capa maciza de parafina de 50 mm puede fundirse lentamente, pero no existe un tiempo universal de **15 horas** basado solo en el espesor. Deben conocerse el gradiente térmico, las resistencias superficiales, la geometría y las propiedades del producto.

### Soluciones constructivas para intensificar la transferencia térmica:
1. **Microencapsulación:** Confinamiento del PCM en esferas poliméricas de 2 a 20 µm (resinas de melamina o polimetilmetacrilato). La gigantesca relación superficie/volumen ($A/V$) acorta las distancias de difusión a escala microscópica, logrando una respuesta térmica casi inmediata.
2. **Matrices de grafito natural expandido (ENG):** La inclusión de redes porosas de grafito eleva la conductividad efectiva del compuesto de $0{,}2$ a más de $3{,}0\text{--}5{,}0\text{ W/(m}\cdot\text{K)}$, permitiendo ciclos ultrarrápidos de carga y descarga.
3. **Aletas y celdas de aluminio:** Las macrocápsulas integran tabiques metálicos conductores que reparten el calor en la profundidad del fluido.

## Comparativa de materiales: Parafinas orgánicas frente a hidratos inorgánicos

| Propiedad | PCM orgánicos (Parafinas y ácidos grasos) | PCM inorgánicos (Hidratos salinos, ej. sal de Glauber) |
| --- | --- | --- |
| **Calor latente de fusión ($\Delta H_f$)** | $150\text{--}220\text{ kJ/kg}$ | **$180\text{--}280\text{ kJ/kg}$** (mayor densidad volumétrica) |
| **Conductividad térmica ($k$)** | Baja ($0{,}15\text{--}0{,}25\text{ W/(m}\cdot\text{K)}$) | **Moderada ($0{,}5\text{--}1{,}0\text{ W/(m}\cdot\text{K)}$)** |
| **Expansión volumétrica al fundir** | Elevada (hasta 10–15 % de dilatación) | Moderada (~5 %) |
| **Estabilidad cíclica (>10.000 ciclos)** | **Excelente (fusión congruente)** | Tienden a la segregación de fases si carecen de espesantes |
| **Subenfriamiento (Supercooling)** | Casi nulo | **Severo ($5\text{--}15\,^\circ\text{C}$ sin nucleantes)** |
| **Comportamiento ante el fuego** | **Combustibles (hidrocarburos)** | **Incombustibles (sales minerales)** |
| **Corrosión sobre metales** | Nula | **Muy agresivos frente a aceros y aluminio** |

## La exigencia de regeneración nocturna y el síndrome de la «batería agotada»

El error más común en proyectos de arquitectura bioclimática es obviar la disipación nocturna. El PCM opera exactamente como una batería: **no puede cargarse si no se ha descargado previamente**.

1. **Absorción diurna:** Si el PCM alcanza su intervalo de transición, puede fundirse parcial o totalmente y absorber calor latente. Reducciones de la temperatura interior de 2–4 °C observadas en algunos estudios no son garantías para todos los edificios.
2. **Descarga nocturna (regeneración):** Para recuperar su estado sólido antes de la mañana siguiente, el PCM debe transferir ese calor a un foco frío:
   - **Ventilación nocturna pasiva:** Puede regenerar el PCM si el aire exterior y las superficies están suficientemente fríos para extraer calor; 18 °C no es un umbral universal.
   - **Ventilación o refrigeración activa:** Ajustar caudal, horario y control al material, clima y cargas del edificio; 4–6 renovaciones por hora no es una prescripción general.
3. **Descarga incompleta:** Si el PCM sigue mayoritariamente líquido tras una noche cálida, queda menos capacidad latente para el día siguiente. Lo determinante es la temperatura efectiva del material y su intervalo de solidificación, no un límite universal de 22 °C; sigue existiendo almacenamiento sensible.

## Diagnóstico y resolución de averías

| Síntoma observado | Causa principal | Acción correctora |
| --- | --- | --- |
| **El PCM no se funde en días calurosos de verano** | Temperatura de cambio de fase demasiado alta para el clima local, o PCM colocado tras un aislamiento térmico grueso. | Elegir un PCM de menor punto de fusión (ej. 21 °C en vez de 26 °C); reubicar el PCM en la cara interior acondicionada. |
| **El efecto disminuye varios días seguidos** | El PCM quizá no solidifica por completo entre periodos cálidos. | Comprobar el intervalo de solidificación y temperaturas medidas; dimensionar la evacuación de calor sin imponer una diferencia fija de 3–5 °C. |
| **El hidrato salino pierde capacidad a los pocos meses** | Fusión incongruente y separación de fases (la sal anhidra precipita al fondo del envase sin rehidratarse). | Sustituir por formulaciones con agentes tixotrópicos espesantes (arcilla de bentonita o sílice pirogénica). |
| **Manchas oleosas en trasdosados o fuerte olor a cera** | Fisura, rotura por fatiga térmica o sellado defectuoso en macrocápsulas. | Cambiar a placas de cartón yeso con PCM microencapsulado o utilizar casetes de aluminio sin soldaduras sellados a presión. |
| **Libera poco calor pese al enfriamiento** | Ciertas sales hidratadas pueden mostrar subenfriamiento o segregación. | Verificar ficha y formulación comercial; no añadir bórax ni otros nucleantes sin autorización a sistemas instalados. |

## Evolución histórica: De Maria Telkes (1946) a la arquitectura moderna

La formulación científica del almacenamiento térmico mediante PCM en edificios fue obra de la biofísica húngaro-estadounidense **Dra. Maria Telkes** («La Reina del Sol») en el Instituto Tecnológico de Massachusetts (MIT), dentro del *Godfrey L. Cabot Solar Energy Research Project*.

En **1946**, la Dra. Telkes inició estudios pioneros sobre el sulfato de sodio decahidratado ($\text{Na}_2\text{SO}_4 \cdot 10\text{H}_2\text{O}$, sal de Glauber), descubriendo que su temperatura de cambio de fase de **32,4 °C** y su enorme calor latente de $251\text{ kJ/kg}$ lo convertían en el candidato idóneo para la captación solar pasiva.

La **Dover Sun House** fue construida en Massachusetts en 1948 por Maria Telkes y la arquitecta Eleanor Raymond. Almacenaba calor solar en recipientes de sal de Glauber (las fuentes citan aproximadamente **20–21 toneladas**). Fue un ensayo pionero con problemas posteriores de separación de fases y fiabilidad; no está demostrada una autonomía de diez días seguidos sin sol.

Aunque la vivienda de Dover puso de relieve las dificultades prácticas de las sales inorgánicas —corrosión, estratificación y disgregación de fases—, estableció las bases del diseño térmico contemporáneo: **un material de cambio de fase solo es viable si su encapsulamiento es infalible y su ciclo de regeneración está garantizado**.

Hoy en día, los sistemas de PCM comercializados recurren a microcápsulas poliméricas avanzadas y matrices de grafito integradas en falsos techos y trasdosados ligeros, haciendo realidad la aspiración de la Dra. Telkes de lograr envolventes edilicias autorreguladas y libres de emisiones.

## Fuentes

- [U.S. Patent and Trademark Office — A Solar Life](https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life)
- [U.S. Department of Energy — Thermal Energy Storage](https://www.energy.gov/cmei/buildings/thermal-energy-storage)
- [U.S. Department of Energy — Multipurpose Latent Heat Storage System for Building Applications](https://www.energy.gov/cmei/buildings/articles/multipurpose-latent-heat-storage-system-building-applications)
- [U.S. Department of Energy — Novel Materials in Thermal Energy Storage for Buildings](https://www.energy.gov/cmei/buildings/articles/thermal-energy-storage-webinar-series-novel-materials-thermal-energy)
- [NIST — Phase Change Thermal Energy Storage and the Model Building Codes](https://www.nist.gov/publications/phase-change-thermal-energy-storage-and-model-building-codes)
- [Han & Lu — Phase Change Materials Integrated into Building Envelopes for Thermal Management](https://doi.org/10.1016/j.jobe.2025.112063)
- [Zhao et al. — Application Research and Effectiveness Analysis of Phase Change Materials in Building Envelope](https://doi.org/10.1016/j.enbuild.2024.114923)
- [MIT OpenCourseWare — Latent Heat](https://ocw.mit.edu/courses/res-tll-004-stem-concept-videos-fall-2013/resources/latent-heat/)
- [Phase Change Materials in Residential Buildings — review](https://pmc.ncbi.nlm.nih.gov/articles/PMC12072427/)
- [MIT Libraries — Dover Sun House](https://libguides.mit.edu/c.php?g=175920&p=1160875)
