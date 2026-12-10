---
slug: "es-pasivno-solarno-grejanje"
conceptId: "pasivno-solarno-grejanje"
title: "Calefacción solar pasiva: evidencia, física de la edificación y límites prácticos"
description: "Guía completa de calefacción solar pasiva: arquitectura griega de Olinto, física de la masa térmica, retardo térmico, muro Trombe y control del sobrecalentamiento estival."
excerpt: "La calefacción solar pasiva aprovecha la geometría del edificio, acristalamientos selectivos y masa térmica para captar calor invernal sin bombas mecánicas. Aprenda por qué más cristal suele implicar mayores pérdidas."
coverImage: "/images/es/lore/gradnja-energija/es-pasivno-solarno-grejanje/cover.webp"
coverImageAlt: "Ilustración de diseño solar pasivo"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
yearDisplay: "c. 430 a. C. · conjunto de evidencias griegas del siglo V a. C. para casas orientadas al sol en Olinto y literatura de la época; no una fecha de invención"
year: -430
region: "Europe"
country: "Greece"
originCountries: ["Greece"]
originBasis: "research-context"
originDisplay: "Grecia · c. 430 a. C. conjunto de evidencias de diseño arquitectónico orientado al sol · contexto directo más antiguo defendible en las fuentes; no una afirmación de origen único"
originCanonical: true
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-26T00:00:00.000Z"
featured: false
readTime: 12
tags: ["construcción", "energía", "calefacción solar pasiva", "confort térmico", "diseño de edificios", "historia", "evidencia"]
gallery: []
related: []
video:
  youtubeId: "RxMDJINgbHc"
  title: "Calefacción solar pasiva — demostración en vídeo"
  description: "El vídeo ilustra la calefacción solar pasiva; las tomas, la geometría del edificio, los cálculos energéticos y las temperaturas no han sido verificados de forma independiente. El rendimiento depende del clima, orientación, acristalamiento, sombreado, aislamiento, hermeticidad y masa térmica. Las alteraciones estructurales requieren proyecto técnico."
  url: "https://www.youtube.com/watch?v=RxMDJINgbHc"
sources:
  - title: "Fitzjohn & Wilson — Climate-responsive earthen architecture at Classical Olynthos"
    url: "https://www.tandfonline.com/doi/full/10.1080/00438243.2026.2680492"
  - title: "Perseus Digital Library — Prometheus Bound, lines 436–453"
    url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0010%3Acard%3D436"
  - title: "Perseus Digital Library — Xenophon, Memorabilia 3.8"
    url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D3%3Achapter%3D8"
  - title: "WBDG — Passive Solar Heating"
    url: "https://www.wbdg.org/resources/passive-solar-heating"
  - title: "U.S. DOE — Consumer Guide to Passive Solar Home Design"
    url: "https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf"
  - title: "NREL — Passive Solar Design Strategies: Guidelines for Home Builders"
    url: "https://www.nrel.gov/docs/legosti/old/17365.pdf"
  - title: "NREL — President Carter's Vision Helped Launch SERI and NREL"
    url: "https://www.nrel.gov/news/program/2024/president-carter-vision-helped-launch-seri-and-nrel.html"
---

<aside class="article-warning" role="note">
**Advertencia de física de la edificación y sobrecalentamiento:** La calefacción solar pasiva es una estrategia integral de diseño de la envolvente, no una garantía de «calor gratuito». Disponer grandes superficies acristaladas sin la masa térmica correspondiente ni un sombreado estival calculado genera graves pérdidas térmicas nocturnas en invierno y un sobrecalentamiento asfixiante en verano. La modificación de vanos o la incorporación de muros pesados altera las cargas estructurales y la higrotermia, exigiendo cálculo técnico profesional.
</aside>

La calefacción solar pasiva es la disciplina arquitectónica y técnica que transforma el propio edificio en captador, acumulador y emisor de calor solar. A diferencia de las instalaciones activas, un edificio estrictamente pasivo carece de bombas, ventiladores mecánicos, tuberías o sistemas electrónicos para distribuir la energía: funciona exclusivamente bajo las leyes fundamentales de la termodinámica —radiación, conducción, convección natural por flotabilidad y calor específico de los materiales de construcción—.

No obstante, el diseño pasivo suele verse empañado por simplificaciones erróneas. El mito más extendido asegura que «cuanto mayor sea el ventanal al sur, más caliente estará la vivienda». En física de la edificación, el vidrio es el punto más débil de la envolvente térmica. Si no se acompaña de una masa térmica calculada para absorber el exceso de radiación diurna y de un aislamiento nocturno riguroso, una cristalera excesiva convierte el interior en un invernadero al mediodía y en un congelador a medianoche.

Una arquitectura solar pasiva eficaz articula con precisión cinco funciones básicas: **captador (hueco acristalado), absorbedor, masa térmica, distribución y control (sombreado)**.

```
   VERANO: Sol alto (bloqueado por el alero)            INVIERNO: Sol bajo (penetra profundamente)
               \                                                    \
                \ [Alero / Voladizo]                                 \ [Rayos solares de invierno]
                 \                                                    \
      ════════════╗                                        ════════════╗
                  ║                                                    ║
                  ║ [El vidrio refleja                                 ║ [El vidrio transmite
                  ║  los rayos rasantes]                               ║  los rayos perpendiculares]
                  ║                                                    ║         │
                  ║                                                    ║         ▼
                  ║                                                    ║   [Masa térmica:
                  ║                                                    ║    solera y muros]
                  ║                                                    ║   (Almacenamiento de calor
                  ║                                                    ║    y radiación nocturna)
```

## Geometría solar: por qué el vidrio vertical es una válvula natural

El funcionamiento pasivo descansa sobre la mecánica celeste. En el hemisferio norte, la altura solar a mediodía ($\alpha$) varía drásticamente a lo largo de las estaciones:
- En el mediodía del **solsticio de invierno** (21 de diciembre), el sol recorre una trayectoria baja sobre el horizonte (entre $15^\circ$ y $25^\circ$ de altitud en latitudes templadas).
- En el mediodía del **solsticio de verano** (21 de junio), el sol asciende a gran altura (entre $60^\circ$ y $75^\circ$).

La diferencia estacional de altura solar facilita usar ventanas al sur, pero el vidrio **no es una válvula estacional perfecta**: clima, orientación, prestaciones y sombras determinan el resultado.
1. El sol invernal, más bajo, puede llegar más adentro de los espacios. El ángulo de incidencia y la ganancia dependen de latitud, hora, orientación y tipo de vidrio; no de una cifra universal.
2. El sol estival alto se puede sombrear con voladizos al sur, pero es falso que necesariamente se refleje la mayor parte de la radiación solar. También importan el sol de mañana y tarde y la radiación difusa.
3. En una situación ideal con el sol frente a la fachada, la proyección puede aproximarse mediante $P=(H+G)/\tan\alpha$, con altura de ventana $H$ y separación $G$ desde el voladizo. Para diseñar se exige el **ángulo de perfil solar**, azimut y simulación; la fórmula no garantiza sombra del 100% durante el verano.

## Raíces clásicas: Olinto y la casa socrática (c. 430 a. C.)

El diseño arquitectónico solar no es un invento contemporáneo. Registros arqueológicos y literarios de la Grecia clásica del siglo V a. C. acreditan el uso sistemático de la orientación solar a escala urbanística completa.

En la ciudad de **Olinto, en la península Calcídica (norte de Grecia)**, reconstruida hacia el **432 a. C.** sobre la colina norte, los urbanistas diseñaron una cuadrícula hipodámica ortogonal:
- Olinto tenía sectores ortogonales con tipos recurrentes de vivienda, pero **no todas las casas eran idénticas** y las reconstrucciones de ventanas y plantas superiores presentan incertidumbre.
- La vivienda típica olintia (la casa de *pastas*) contaba con un patio interior (*aulē*) situado en el extremo sur para recibir el sol invernal.
- Al norte del patio se erigía un pórtico techado de columnas (*pastas*), tras el cual se abrían las estancias principales de vida (*oikos*). En verano, el pórtico arrojaba una sombra profunda sobre los accesos, evitando el calentamiento de los muros de adobe; en invierno, los rayos oblicuos penetraban bajo las columnas para caldear el hogar.
- La ubicación de ventanas y los muros variaban; **no está demostrado que todas las paredes norte carecieran de ventanas**.

Jenofonte, en sus *Recuerdos de Sócrates* (3.8), habla del sol invernal en los pórticos del sur y de la sombra estival. Es **testimonio literario**, no una medición de todas las casas de Olinto.
El pasaje evidencia conocimiento de la orientación solar, pero no constituye una norma energética moderna ni demuestra idéntico comportamiento térmico.

La tragedia *Prometeo encadenado*, atribuida a Esquilo, alude al conocimiento constructivo, pero **no prueba técnicamente** la orientación ni el ahorro de energía de viviendas concretas.

## Las cuatro estrategias principales de captación solar pasiva

Las directrices contemporáneas del National Renewable Energy Laboratory (NREL) y la Whole Building Design Guide (WBDG) estructuran los sistemas pasivos en cuatro tipologías:

```
[1. Ganancia directa]      [2. Ganancia indirecta: Muro Trombe]  [3. Ganancia aislada: Invernadero]
   Ventana ──► Suelo/Muro     Vidrio ──► Muro ──► Habitación        Invernadero ──► Muro ──► Habitación
  (Calor diurno,             (Desfase según material,            (Zona tampón,
   deslumbramiento y fugas)   emisión radiante homogénea)           uso polivalente)
```

### 1. Ganancia solar templada (*Sun-Tempering*)
La opción más sencilla y económica: incrementar moderadamente el acristalamiento sur (hasta un 7–10% de la superficie útil de planta) y reducir vanos a norte, este y oeste. Aprovecha la masa térmica convencional del inmueble (soleras y revocos estándar) sin requerir refuerzos de cimentación.

### 2. Ganancia directa (*Direct Gain*)
La radiación entra directamente a través de las ventanas sur e incide sobre la masa térmica descubierta —una solera de hormigón con pavimento cerámico oscuro o tabiques macizos de ladrillo o piedra—.
- **Ventajas:** Calentamiento inmediato del aire diurno y alto rendimiento.
- **Inconvenientes:** Deslumbramiento visual, decoloración de mobiliario por luz UV y riesgo de sobrecalentamiento diurno si la superficie acristalada no está proporcionada a la masa disponible.

### 3. Ganancia indirecta: El muro Trombe
El muro Trombe combina una pared masiva con acristalamiento exterior. Félix Trombe y Jacques Michel desarrollaron versiones modernas en los años sesenta, con antecedentes como la patente de Edward Morse de 1881. Espesor y cámara de aire dependen del proyecto.
- Una superficie oscura puede aumentar la absorción solar, pero **más del 90%** no es un valor garantizado: influyen el acabado, el vidrio y la incidencia.
- **Desfase térmico:** El calor se difunde a través del muro, no viaja a velocidad constante de 2–3 cm/h. El retraso depende de **difusividad, espesor, material y ciclo temporal**. Un desfase de varias horas es posible, pero 6–8 horas no es una regla para todos los muros de 30 cm.
- **Aberturas, cuando existen:** Los muros Trombe ventilados permiten circulación natural diurna; de noche se cierran o protegen del flujo inverso. **También existen muros no ventilados.**

### 4. Ganancia aislada (Invernadero adosado)
Un espacio acristalado anexo a la fachada sur. El calor se acumula en el invernadero y se transfiere a la vivienda a través de un muro macizo divisorio o huecos practicables. Actúa como colchón amortiguador frente a las pérdidas térmicas exteriores.

## Física de la masa térmica: penetración útil y capacidad de acumulación

La masa térmica no es cualquier elemento pesado: su efectividad está sujeta a la difusividad térmica:

- **Capacidad calorífica volumétrica:** $C_v=\rho c_p$ en J/(m³K). Los valores de agua, hormigón, ladrillo y tierra dependen de densidad, humedad y composición.
- **Penetración diaria:** La temperatura se propaga por difusión; para un ciclo sinusoidal la escala característica es $\delta=\sqrt{2a/\omega}$. **10–15 cm** es una orientación posible, no el límite universal a partir del cual el material deja de almacenar calor.
- **Revestimientos:** Alfombras y capas aislantes reducen el intercambio con un suelo de hormigón, pero no eliminan totalmente su capacidad de almacenamiento. Deben equilibrarse superficie, aislamiento y confort.

## Rendimiento de los acristalamientos: ganancia frente a pérdidas nocturnas

El balance térmico de una ventana responde a la ecuación:
$$\dot Q_{\text{ventana}}\approx A[\mathrm{SHGC}\,I_{\text{plano}}-U(T_i-T_e)]\quad[\mathrm{W}]$$

- **SHGC:** Fracción de energía solar que entra por el acristalamiento (0–1). El valor conveniente depende del clima, orientación, sombras y demanda de refrigeración; no siempre debe ser elevado.
- **Transmitancia U:** Se expresa en W/(m²K) para la **ventana completa**. Distinguir $U_g$ del vidrio de $U_w$ de la ventana y emplear datos verificados del producto.
- **Alcance del cálculo:** Esta ecuación simplifica el **flujo instantáneo de calor**, no el consumo anual. Deben integrarse sombras, horas, marcos, infiltraciones, cargas internas y ocupación.

## Diagnóstico de anomalías en edificaciones solares pasivas

| Síntoma detectado | Causa física principal | Medida técnica correctora |
| --- | --- | --- |
| **Estancia asfixiante al mediodía y gélida a medianoche** | Exceso de acristalamiento sin suficiente masa térmica expuesta | Reducir huecos o incorporar pavimento cerámico oscuro sobre hormigón |
| **El edificio pierde en invierno más calor del que capta** | Ventanas con alto valor U e infiltraciones de aire en carpinterías | Instalar vidrios bajo emisivos con argón y sellar juntas perimetrales |
| **Sobrecalentamiento veraniego** | Posibles causas: falta de sombra exterior, ventanas occidentales, ventilación y cargas internas | Dimensionar los voladizos con ángulo de perfil solar y evaluar persianas exteriores y ventilación |
| **El sol baña el suelo, pero la estancia se enfría de noche** | Suelo aislado térmicamente con alfombras o sin aislamiento inferior | Retirar alfombras de la solera; aislar perimetralmente la cimentación |

## Historia moderna: de las crisis del petróleo a SERI y NREL (1977–1991)

Aunque la arquitectura solar tradicional se basaba en la intuición constructiva, su formulación matemática y termodinámica rigurosa se consolidó a raíz de las crisis energéticas de los años setenta:
- En **1977**, bajo el mandato del presidente estadounidense Jimmy Carter, se fundó el **SERI (Solar Energy Research Institute)**.
- Fundado en 1977, el **SERI** contribuyó a investigar energía solar y métodos de diseño, pero **no inventó todos los cálculos de pérdidas térmicas**.
- En **1991**, el centro fue elevado a laboratorio nacional con el nombre de **NREL (National Renewable Energy Laboratory)**.

El estándar *Passivhaus* siguió su propio desarrollo y exige una evaluación integral. La ganancia solar pasiva puede ayudar, pero **no es su único fundamento**.

## Conclusión

La calefacción solar pasiva no es un artificio tecnológico ni una justificación para diseñar paredes de cristal. Es el equilibrio exacto entre geometría construida, física de materiales y el ciclo solar:
- aprovechar el sol invernal en superficies térmicas apropiadas, cuya profundidad activa depende del material y el ciclo;
- ceder el calor acumulado por la noche de forma suave y retardada;
- reducir ganancia estival con sombras adecuadas al clima, también en fachadas este y oeste;

El conjunto puede ahorrar energía de calefacción, pero no garantiza automáticamente autorregulación ni un porcentaje fijo de ahorro sin cálculo específico.

## Fuentes

- [Fitzjohn & Wilson — Climate-responsive earthen architecture at Classical Olynthos](https://www.tandfonline.com/doi/full/10.1080/00438243.2026.2680492)
- [Perseus Digital Library — Prometheus Bound, lines 436–453](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0010%3Acard%3D436)
- [Perseus Digital Library — Xenophon, Memorabilia 3.8](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D3%3Achapter%3D8)
- [WBDG — Passive Solar Heating](https://www.wbdg.org/resources/passive-solar-heating)
- [U.S. DOE — Consumer Guide to Passive Solar Home Design](https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf)
- [NREL — Passive Solar Design Strategies: Guidelines for Home Builders](https://www.nrel.gov/docs/legosti/old/17365.pdf)
- [NREL — President Carter's Vision Helped Launch SERI and NREL](https://www.nrel.gov/news/program/2024/president-carter-vision-helped-launch-seri-and-nrel.html)
