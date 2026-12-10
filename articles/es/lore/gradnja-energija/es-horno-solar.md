---
slug: "es-horno-solar"
conceptId: "sunceva-pec"
title: "Horno solar de caja: física de la envolvente térmica, materiales y construcción"
description: "Cómo diseñar, construir y probar un horno solar de caja eficiente (hot box): termodinámica de retención térmica, cálculo de temperatura de estancamiento, aislamiento atérmico atóxico y prueba ASAE S580.1."
excerpt: "Un horno solar de caja atrapa la energía térmica solar mediante efecto invernadero y aislamiento. Sepa por qué el poliestireno contamina la comida, cómo el doble acristalamiento corta pérdidas y cómo medir su potencia."
coverImage: "/images/es/lore/gradnja-energija/es-horno-solar/cover.webp"
coverImageAlt: "Horno solar de caja aislado con cubierta acristalada y reflector ajustable a pleno sol"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1767
yearDisplay: "1767 · contexto suizo documentado de caja solar térmica"
region: "Europe"
country: "Switzerland"
originDisplay: "Suiza · experimentos documentados de caja solar térmica de de Saussure; no es una afirmación de origen único para todas las cocinas solares"
originBasis: "documented-context"
originCountries: ["Switzerland"]
originCanonical: true
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
tags: ["construcción", "energía", "métodos tradicionales", "cocina solar", "horno solar", "historia", "seguridad alimentaria"]
gallery: []
related: ["solarni-sporet-za-kuvanje"]
howToHeading: "Construcción paso a paso, verificación de materiales y prueba orientativa con agua"
video:
  youtubeId: "hOOs0TB6F3Y"
  title: "Horno solar — demostración en vídeo"
  description: "Vídeo enlazado sobre un horno solar de caja; no se han verificado independientemente el equipo, la cocción, las temperaturas ni los resultados. Vidrios, recipientes y vapor pueden causar quemaduras, y el viento o la nubosidad alteran el calentamiento. La seguridad alimentaria exige termómetro y temperaturas internas validadas para cada alimento; el vídeo no las acredita."
  url: "https://www.youtube.com/watch?v=hOOs0TB6F3Y"
sources:
  - title: "U.S. Department of Energy / EERE — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "Solar Cookers International — Solar Cookers: How to Make, Use and Enjoy"
    url: "https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf"
  - title: "University of Central Florida, Florida Solar Energy Center — Solar Cookers"
    url: "https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/"
  - title: "Solar Energy — Evaluation of Performance of Household Solar Cookers"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/"
  - title: "USDA FSIS — Safe Minimum Internal Temperature Chart"
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart"
  - title: "ASAE S580.1 — Testing and Reporting Solar Cooker Performance"
    url: "https://www.solarcookers.org/files/7814/2422/1265/ASAE-standard-s-5801-aug13.pdf"
  - title: "Solar Cookers International — Approved construction materials and insulation"
    url: "https://www.solarcookers.org/files/7914/5687/8521/How_to_make_use_understand_English_Update.pdf"
---

<aside class="article-warning" role="note">
**Advertencias críticas de seguridad: pirólisis de materiales sintéticos, quemaduras térmicas y choque térmico del vidrio:**
1. **Aislamientos y adhesivos sensibles al calor:** Evite EPS/XPS, espuma de poliuretano sin verificar y adhesivos comunes de construcción en superficies interiores calientes. Algunos materiales se ablandan o desprenden vapores al calentarse; depende del producto y la temperatura. Seleccione materiales adecuados para la temperatura de servicio y mantenga el aislamiento separado de los alimentos.
2. **Recubrimientos y seguridad alimentaria:** No use pinturas comunes en aerosol ni revestimientos de obra no autorizados dentro de la cámara caliente. Prefiera revestimientos metálicos adecuados, sin pintar, y recipientes oscuros aptos para el calor. Una etiqueta de pintura para barbacoas o un calentamiento vacío a 200 °C no garantizan aptitud junto a alimentos ni eliminación de residuos; siga las especificaciones del fabricante.
3. **Choque térmico y rotura del vidrio:** No salpique agua fría sobre el cristal caliente ni use vidrio de ventana fino con tensiones internas. Instale vidrio templado bajo en hierro para colectores solares de 3,2 mm a 4,0 mm. Emplee siempre guantes térmicos de cocina: la olla, la rejilla interior y el cristal alcanzan temperaturas muy superiores a los 140 °C.
</aside>

Este artículo se centra en el horno solar de caja aislado. Para comparar los modelos de panel y parabólicos y elegir recipientes adecuados, consulte [Horno solar para cocinar](/es/lore/construccion-energia/es-horno-solar-de-coccion/).

Un horno solar de caja (conocido históricamente como *hot box*) es una trampa térmica pasiva de alta eficiencia. A diferencia de los concentradores parabólicos que exigen un seguimiento solar continuo y plantean riesgos graves de quemaduras oculares por deslumbramiento, el horno de caja opera de manera similar a un horno convencional. Acumula la radiación solar directa y difusa, eleva de forma gradual la temperatura de la cámara y permite hornear pan, estofar carnes y cocer legumbres sin riesgo de quemado superficial.

Un horno solar de caja puede alcanzar 120–160 °C en condiciones favorables, pero ese intervalo no está garantizado ni es un requisito universal de seguridad alimentaria. La cocción segura depende de la temperatura interna de cada alimento, del tiempo de conservación y del rendimiento real del horno.

## Física de la retención térmica: Temperatura de estancamiento

Cuando un horno solar de caja cerrado y vacío se expone a pleno sol, se alcanza un régimen térmico estacionario. La temperatura interna aumenta hasta que la potencia solar absorbida se equilibra exactamente con las pérdidas térmicas globales hacia el ambiente.

Esta temperatura máxima de equilibrio se denomina **temperatura de estancamiento ($T_{\text{stag}}$)**:

$$T_{\text{stag}} = T_{\text{amb}} + \frac{I \cdot C_{\text{opt}} \cdot \eta_0}{U_L}$$

donde:
- $I$ es la irradiancia solar directa sobre el plano de apertura ($\text{W/m}^2$, típicamente $750\text{--}900\text{ W/m}^2$),
- $C_{\text{opt}}$ es el factor de concentración óptica efectivo ($C_{\text{opt}} = \frac{A_{\text{apertura}} + A_{\text{refl}} \cdot \rho \cdot \cos\theta}{A_{\text{absorbedor}}} \approx 1{,}5\text{--}2{,}2$),
- $\eta_0$ es el rendimiento óptico del conjunto ($\eta_0 = \tau_{\text{vidrio}} \cdot \alpha_{\text{absorbedor}} \approx 0{,}80 \cdot 0{,}92 \approx 0{,}74$),
- $U_L$ es el coeficiente global de pérdidas térmicas de la envolvente ($\text{W/(m}^2\cdot\text{K)}$),
- $T_{\text{amb}}$ es la temperatura ambiente exterior ($^\circ\text{C}$).

La conclusión constructiva es tajante: para lograr temperaturas operativas elevadas ($T_{\text{stag}} > 140\,^\circ\text{C}$), el factor prioritario no es añadir reflectores desmesurados, sino **minimizar drásticamente el coeficiente global de pérdidas ($U_L$)**.

```
              RUTAS DE FLUJO TÉRMICO EN UN HORNO SOLAR DE CAJA

                 Radiación solar de onda corta (λ = 0,3–2,5 µm)
                      \                 |                 /
                       \   Reflector    |                /
                        \  (ρ ≈ 0,85)   |               /
                         \              |              /
      +-------------------v-------------v-------------v-------------------+
      | Doble acristalamiento (Atrapa infrarrojo lejano, λ = 8–15 µm)     |
      | [Cámara de aire 12–15 mm: Frena la convección, divide pérdidas]  |
      +-------------------------------------------------------------------+
      |                                                                   |
      |   Cámara del horno / Aire interior                                |
      |   +-----------------------------------------------------------+   |
      |   | Olla de acero esmaltado negro mate (α ≥ 0,92)             |   |
      |   | Absorción térmica del alimento: Q = M·Cp·ΔT               |   |
      |   +-----------------------------------------------------------+   |
      |   ================ BASE METÁLICA NEGRO MATE ================= |
      +-------------------------------------------------------------------+
      | AISLAMIENTO ROBUSTO: Lana de roca / Corcho natural (50–75 mm)     |
      | Baja conductividad k ≤ 0,04 W/(m·K) -> Minimiza pérdidas base     |
      +-------------------------------------------------------------------+
```

### Desglose de las pérdidas de la envolvente ($U_L$)

Las pérdidas térmicas se dividen en tres vías fundamentales:

$$U_L = \frac{U_{\mathrm{top}}A_{\mathrm{top}} + U_{\mathrm{bottom}}A_{\mathrm{bottom}} + U_{\mathrm{edges}}A_{\mathrm{edges}}}{A_{\mathrm{ref}}}$$

Los coeficientes parciales deben ponderarse por superficie y referirse a un área común (aquí $A_{\mathrm{ref}}$, área absorbente). Es una aproximación estacionaria simplificada y no una medición de pérdidas del horno completo.

1. **Pérdidas por la cubierta de vidrio:** La radiación y convección pueden ser importantes, pero su proporción depende de superficie, vidrio, aislamiento, juntas y viento; 60–70 % no es universal.
   - **Vidrio simple:** Presenta un coeficiente de pérdida muy elevado ($U \approx 5{,}5\text{ W/(m}^2\cdot\text{K)}$). Con viento ligero o clima templado, difícilmente supera los 100 °C.
   - **Doble acristalamiento con cámara de aire adecuada:** Puede reducir las pérdidas por la cubierta. El efecto y la temperatura dependen del vidrio, la cámara, los sellos, el sol y el viento; no se garantizan 140–160 °C.
2. **Pérdidas por conducción en base y laterales ($U_{\text{base}} + U_{\text{laterales}}$):** Controladas por el espesor y la conductividad térmica del aislante:

   $$U = \frac{k}{d_{\text{aislamiento}}}$$

   Una capa de aislante de 60 mm con $k \approx 0{,}038\text{ W/(m}\cdot\text{K)}$ da en un modelo unidimensional $U_{\mathrm{capa}} \approx 0{,}63\text{ W/(m}^2\cdot\text{K)}$. No es el coeficiente global real del horno: intervienen puentes térmicos, juntas, radiación, intercambios superficiales y fugas de aire.

## Óptica del acristalamiento y trampa de infrarrojo

La cubierta de vidrio opera como una compuerta selectiva por longitud de onda:
- **Radiación solar incidente de onda corta ($\lambda = 0{,}3\text{--}2{,}5\ \mu\text{m}$):** El vidrio templado bajo en hierro transmite más del 88 % de la energía solar al interior de la caja.
- **Conversión térmica en el absorbedor:** La radiación impacta sobre la placa de fondo y las paredes de la olla, que poseen una absortancia de $\alpha \ge 0{,}92$.
- **Radiación térmica infrarroja de onda larga ($\lambda \approx 8\text{--}15\ \mu\text{m}$):** El vidrio silicatado común deja pasar poca radiación de estas longitudes de onda. Absorbe una parte importante y vuelve a emitir calor **hacia dentro y hacia fuera**, no devuelve automáticamente el 95% a la cámara. El acristalamiento limita la circulación del aire, pero sigue perdiendo calor.
- **Cubiertas plásticas:** La película ordinaria de PE no sustituye automáticamente a un vidrio calificado para la temperatura. La transmisión IR y resistencia varían con tipo y espesor; no se justifica una pérdida fija del 70 %. Use materiales aptos para el servicio.

## Ingeniería de materiales: Inocuidad alimentaria y resistencia térmica

La selección de materiales para un horno solar debe priorizar la higiene y la estabilidad a temperaturas sostenidas:

1. **Caja exterior:** Contrachapado fenólico marino de 10–12 mm, OSB tratado o chapa metálica plegada para conferir rigidez mecánica frente al clima.
2. **Caja interior:** Chapa de aluminio de 0,8 mm o acero galvanizado para propagar rápidamente el flujo térmico.
3. **Aislamiento térmico:**
   - **Admitidos:** Paneles de lana de roca mineral sin ligantes orgánicos ($>50\text{ kg/m}^3$), aglomerado de corcho natural expandido, perlita expandida o cartón corrugado grueso sin tratar.
   - **Terminantemente prohibidos:** Poliestireno expandido (EPS), poliestireno extruido (XPS), espumas expansivas de poliuretano y coquillas plásticas.
4. **Juntas de la tapa:** Deben sellar la cámara sin degradarse ni pegarse al vidrio. Utilice **perfiles tubulares de silicona alimentaria** aptos hasta 250 °C o fieltro denso de lana pura virgen. Las juntas de caucho o espuma de espuma de poliuretano se funden y degradan por encima de 80 °C.
5. **Reflector auxiliar:** Tapa de contrachapado revestida con chapa de aluminio anodizado especular (tipo Alanod Miro con reflectividad $>85\%$) o papel de aluminio grueso tensado y sin arrugas.

## Construcción paso a paso, verificación de materiales y prueba orientativa con agua

1. **Dimensionado en torno al menaje:** Mida la cazuela de cocción (una olla de hierro fundido o acero esmaltado negro mate de 3 a 4 litros con tapa pesada es óptima). Ajuste la cámara interior dejando de 5 a 10 cm de margen perimetral. Un volumen excesivo aumenta las pérdidas y retrasa la cocción.
2. **Construcción de cajas concéntricas:** Construya la caja interior y exterior dejando un espacio regular de aislamiento de 50 a 75 mm en la base y en las cuatro paredes laterales.
3. **Colocación del aislamiento:** Rellene el hueco con lana de roca compacta o placas de corcho. Evite puentes térmicos: la bandeja interior de metal no debe tocar la caja exterior de madera (coloque separadores puntuales de madera noble o silicona).
4. **Montaje del absorbedor y burletes:** Utilice un revestimiento metálico interior adecuado y sin pintura, y recipientes oscuros aptos para calor como absorbedores; no aplique pintura convencional de estufa ni aerosoles dentro de la cámara caliente. Monte una junta compatible con la temperatura real siguiendo al fabricante.
5. **Ensamblaje del marco de doble acristalamiento:** Elabore un marco de madera que aloje dos vidrios templados bajo en hierro de 3,2 mm, separados por un perfil distanciador de madera o aluminio de 12–15 mm. Selle los bordes con silicona neutra para alta temperatura.
6. **Fijación del reflector regulable:** Instale la tapa reflectora en la parte trasera con bisagra de piano. Monte tirantes ranurados o brazos mecánicos con palomillas para bloquear la inclinación entre 60° y 110° respecto al vidrio.
7. **Revisión de materiales y olores:** Pruebe el horno vacío al aire libre y bajo supervisión, registrando temperatura y olores extraños. No intente convertir pinturas o adhesivos inadecuados en seguros mediante una supuesta quema de residuos. Si aparece olor químico, deje de usarlo y sustituya el material sospechoso.
8. **Verificación de temperatura:** Mida regularmente la cámara vacía con un termómetro adecuado y anote hora, sol y meteorología. No existe una exigencia general de superar 120 °C en 45 minutos ni de estabilizarse entre 140 y 155 °C para todo horno.
9. **Prueba orientativa de calentamiento de agua (no equivale al ensayo ASAE S580.1):** Mida, por ejemplo, el tiempo que tardan 2,0 kg de agua en pasar de 20 °C a 80 °C ($\Delta T = 60\,^\circ\text{C}$). El ensayo ASAE exige intervalos definidos, datos de irradiancia y otras condiciones de medición.

   $$\dot{Q} = \frac{2{,}0\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 60\text{ K}}{\Delta t\text{ (segundos)}}$$

   Si el calentamiento dura realmente 90–120 minutos, el cálculo da unos 70–93 W de **potencia térmica media no normalizada** transmitida al agua. No representa la potencia ASAE estandarizada ni una promesa de rendimiento.
10. **Cocción con verificación térmica interna:** Mantenga el vidrio cerrado; reoriente la caja hacia el sol cada 60 a 90 minutos. Antes de consumir carnes, compruebe la temperatura en el centro de la pieza con termómetro sonda ($>74\ ^\circ\text{C}$ en aves, $>71\ ^\circ\text{C}$ en carnes picadas).

## Diagnóstico de anomalías y mantenimiento

| Síntoma | Causa principal | Corrección técnica |
| --- | --- | --- |
| **El horno no supera los 100 °C en día soleado** | Pérdidas superiores altas por vidrio simple, junta perimetral deteriorada o aislamiento humedecido. | Instalar doble acristalamiento con cámara de 12–15 mm; renovar la junta de silicona; secar por completo el material aislante. |
| **Gotas densas de condensación en la cara interna del vidrio** | La tapa de la olla no cierra bien; el vapor desprendido condensa en el cristal más frío y refleja los rayos solares. | Utilizar una cazuela de borde plano con tapa hermética pesada; secar el cristal con un paño limpio antes de proseguir. |
| **La comida presenta regusto químico o plástico penetrante** | Uso de poliestireno (EPS/XPS), espuma de poliuretano o esmaltes sintéticos no alimentarios. | Desechar los alimentos de inmediato. Desmontar y eliminar el aislante sintético; sustituir por lana de roca o corcho y realizar un nuevo curado térmico. |
| **El reflector oscila o pierde la alineación con el viento** | Tornillería de bisagras floja o apriete insuficiente en los brazos de posicionamiento. | Sustituir por una pletina rígida ranurada con tornillo de apriete manual o perno pasador. |
| **El vidrio se fisura o parte espontáneamente sin golpe** | Choque térmico por salpicadura de agua fría o fractura por tensiones térmicas en vidrio float simple. | Reemplazar por vidrio templado solar bajo en hierro de 3,2 mm montado con holgura sobre base elástica de silicona. |

## Evolución histórica: Del cajón térmico de de Saussure (1767) a los hornos solares contemporáneos

El principio científico del horno solar de caja nació en **1767 en Ginebra, Suiza**.

El físico y naturalista ginebrino **Horace-Bénédict de Saussure**, profesor de la Academia de Ginebra, construyó el primer cajón térmico documentado (*hot box*) para estudiar la potencia térmica del sol en diversas altitudes alpinas. Su ingenio constaba de cinco cajas encajadas de madera de pino aisladas con corcho triturado y selladas superiormente con tres capas de vidrio. De Saussure registró temperaturas internas de hasta **110 °C**, constatando que el calor alcanzaba para hervir agua y cocinar fruta y piezas de carne.

La experiencia de de Saussure inspiró al astrónomo británico Sir John Herschel, quien en la década de 1830 utilizó una caja caliente similar durante su expedición al Cabo de Buena Esperanza para cocer carne y hervir huevos bajo el sol de Sudáfrica.

A finales del siglo XX, organizaciones como *Solar Cookers International* y pioneras como Barbara Kerr y Sherry Cole adaptaron y normalizaron modelos construidos con cartón corrugado y papel de aluminio. Transformaron el experimento físico de 1767 en una tecnología humanitaria y ecológica de alcance mundial, que frena la deforestación y suministra energía limpia para cocinar en regiones con abundante sol.

## Fuentes

- [U.S. Department of Energy / EERE — *The History of Solar*](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [Solar Cookers International — *Solar Cookers: How to Make, Use and Enjoy*](https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf)
- [University of Central Florida, Florida Solar Energy Center — *Solar Cookers*](https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/)
- [*Solar Energy* — Evaluation of Performance of Household Solar Cookers](https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/)
- [USDA FSIS — Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart)
- [ASAE S580.1 — Testing and Reporting Solar Cooker Performance](https://www.solarcookers.org/files/7814/2422/1265/ASAE-standard-s-5801-aug13.pdf)
- [Solar Cookers International — Construction materials and insulation guidance](https://www.solarcookers.org/files/7914/5687/8521/How_to_make_use_understand_English_Update.pdf)
