---
slug: "es-ducha-solar"
conceptId: "solarni-tus"
title: "Ducha solar: física, térmica, legionela y presión hidrostática"
description: "Cómo funciona una ducha solar por gravedad: balance térmico del absorbedor, presión hidrostática, dinámica de fluidos, prevención de quemaduras y legionela."
excerpt: "Una ducha solar aúna captador solar, acumulador térmico y carga hidrostática. Descubra la física del calentamiento, la cinética de quemaduras a 60 °C y los riesgos de Legionella pneumophila."
coverImage: "/images/es/lab/gradnja-energija/es-ducha-solar/cover.webp"
coverImageAlt: "Sistema de ducha solar con mangueras negras instaladas en un tejado"
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1977
yearDisplay: "1977 — solicitud alemana para una unidad de ducha móvil con agua calentada por energía solar, tubos colectores, cubierta de vidrio y mezcla de agua fría y caliente; hito temprano documentado"
region: "Europe"
country: "Germany"
originDisplay: "Alemania — solicitud de patente de 1977 documenta una ducha móvil calentada por energía solar; las bolsas portátiles y otros sistemas se desarrollaron más tarde"
originCountries: ["Germany"]
originBasis: "documented-context"
originCanonical: true
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "JC0oKbPmpsQ"
  title: "Building a Homemade Solar Shower"
  description: "Vídeo vinculado sobre una ducha solar casera; la grabación original, el depósito y los pasos de montaje no han sido verificados de forma independiente. El agua puede sobrecalentarse o estancarse, con riesgos de quemaduras y microorganismos; mezclar bien, el mantenimiento y la higiene son importantes. No avala seguridad de fontanería, presión o potabilidad."
  url: "https://www.youtube.com/watch?v=JC0oKbPmpsQ"
readTime: 11
tags: ["construcción", "energía", "solar térmica", "ducha exterior", "camping", "seguridad del agua"]
gallery: []
related: ["solarni-bojler", "solarni-kolektor-rast"]
sources:
  - title: "Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating"
    url: "https://patents.google.com/patent/DE2724513A1/en"
  - title: "FSEC/UCF — Showering in the Sun"
    url: "https://stars.library.ucf.edu/fsec/517/"
  - title: "U.S. Department of Energy — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "CDC — Public Health Strategies for Legionella Control"
    url: "https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html"
  - title: "CDC — How Legionella Spreads"
    url: "https://www.cdc.gov/legionella/causes/index.html"
  - title: "U.S. National Park Service — How to Maintain Personal Hygiene While Camping"
    url: "https://www.nps.gov/articles/hygienewhilecamping.htm"
  - title: "Kendrick et al. — Preventing Childhood Scalds Within the Home"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/"
---

<aside class="article-warning" role="note">
**Avisos críticos de seguridad: quemaduras por escaldadura, infección por legionela y colapso mecánico:**
1. **Quemaduras:** La bolsa puede calentar el agua por encima de un nivel seguro para la piel, pero **55–65 °C no es un intervalo garantizado**. Medir y comprobar la temperatura antes del uso, especialmente en niños.
2. **Legionela:** El agua templada estancada y las biopelículas pueden favorecer bacterias. El CDC señala crecimiento favorable entre **25–45 °C**, y posible cerca de 20 °C; la temperatura no demuestra por sí sola contaminación.
3. **Carga suspendida:** 20 L de agua pesan unos 20 kg y 30 L unos 30 kg, además del material de la bolsa. Utilizar un soporte estable con capacidad acreditada; evitar ramas débiles, varillas de tienda y ganchos improvisados.
</aside>

Una ducha solar portátil suele percibirse como el accesorio de campamento más elemental: una bolsa negra, un tubo flexible y una alcachofa con válvula. No obstante, desde el prisma de la termodinámica y la mecánica de fluidos, este dispositivo integra tres funciones acopladas:
1. **Captador solar térmico:** absorbe la radiación solar y la transforma en energía térmica.
2. **Depósito acumulador de calor sensible:** retiene el calor absorbido en la masa volumétrica del agua.
3. **Columna hidrostática por gravedad:** la diferencia de altura respecto al cabezal genera la presión diferencial necesaria para la descarga sin bombas mecánicas.

Comprender esta física revela por qué un mismo equipo puede entregar un goteo frío en ciertas condiciones o un chorro abrasador en otras.

## Termodinámica del calentamiento solar: Balance térmico

El calentamiento del agua almacenada ($M$) responde a la ecuación elemental del calor sensible:

$$Q = M \cdot C_p \cdot \Delta T$$

donde:
- $M$ es la masa de agua en el depósito ($\text{kg}$, con $1\text{ L} \approx 1\text{ kg}$),
- $C_p$ es el calor específico del agua ($4186\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T$ es el incremento de temperatura deseado ($T_{\text{final}} - T_{\text{inicial}}$, en $\text{K}$ o $^\circ\text{C}$).

Para calentar un depósito estándar de 20 litros desde una temperatura inicial de $18\,^\circ\text{C}$ hasta una temperatura de ducha de $42\,^\circ\text{C}$ ($\Delta T = 24\,^\circ\text{C}$):

$$Q = 20\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 24\text{ K} \approx 2{,}01 \times 10^6\text{ J} \approx 0{,}56\text{ kWh}$$

### Balance de flujos térmicos
La tasa real de elevación de temperatura viene determinada por el balance neto de flujos de energía:

$$\dot{Q}_{\text{neto}} = \dot{Q}_{\text{absorbido}} - \dot{Q}_{\text{convección}} - \dot{Q}_{\text{radiación}} - \dot{Q}_{\text{conducción}}$$

1. **Absorción solar incidente ($\dot{Q}_{\text{absorbido}} = I \cdot A \cdot \alpha$):**
   La superficie de PVC o TPU tratada con negro de carbón ofrece una absortividad de $\alpha \ge 0{,}90$. Un depósito plano de 20 L presenta un área de captación de $A \approx 0{,}25\text{ m}^2$. Bajo radiación directa en verano ($I = 800\text{ W/m}^2$), la potencia solar absorbida ronda los $180\text{ W}$.
2. **Disipación por conducción hacia el terreno ($\dot{Q}_{\text{conducción}} = k \cdot A \cdot \frac{\Delta T}{\Delta x}$):**
   El suelo frío o húmedo puede extraer calor de la bolsa. Una esterilla aislante adecuada puede reducir esa pérdida, pero no garantiza una temperatura final ni un calentamiento en tres horas: influyen la radiación solar, el viento, el volumen de agua y el material.
3. **Pérdidas por viento:** La convección puede aumentar con el viento, pero su magnitud depende de la forma y la exposición; **5 m/s no duplica siempre las pérdidas**.

## Hidrostática y dinámica de fluidos por gravedad

La ducha solar carece de bombas eléctricas; la presión motriz proviene exclusivamente de la columna hidrostática, según el principio de Torricelli:

$$\Delta P = \rho \cdot g \cdot \Delta h$$

donde:
- $\rho \approx 1000\text{ kg/m}^3$ es la densidad del agua,
- $g = 9{,}81\text{ m/s}^2$ es la aceleración de la gravedad,
- $\Delta h$ es el desnivel vertical entre la superficie libre del agua en la bolsa y la alcachofa ($\text{m}$).

```
       [Punto de anclaje (Carga admisible > 50 kg)]
                            |
                      +-----------+
                      |   BOLSA   |  Nivel de agua (h1)
                      |   20 L    |
                      +-----+-----+
                            |
                            |  Δh = Desnivel útil (h1 - h2) ≈ 1,5–2,0 m
                            |  ΔP = ρ·g·Δh ≈ 0,15–0,20 bar
                            |
                      +-----+-----+
                      | ALCACHOFA |  Salida difusora (h2)
                      +-----------+
                            |
                            v  Caudal de salida (variable según altura y rociador)
```

Con la bolsa izada de modo que el nivel de agua quede $1{,}5\text{ m}$ por encima de la alcachofa, la presión disponible es:

$$\Delta P = 1000\text{ kg/m}^3 \cdot 9{,}81\text{ m/s}^2 \cdot 1{,}5\text{ m} \approx 14\,715\text{ Pa} \approx 0{,}15\text{ bar}$$

En comparación, la red doméstica convencional opera entre **2 y 4 bar** (de 15 a 30 veces más).

### Caída de presión y estrangulamiento
Con **1,5 m de desnivel como ejemplo**, la diferencia de presión hidrostática ideal es de unos **0,15 bar**; cambia con la altura real. Las pérdidas por manguera y válvulas modifican el caudal.
- **Diámetro del tubo:** Mangueras estrechas de 6 mm de diámetro interior imponen pérdidas de carga muy severas. Emplear tubos de 10 a 12 mm de paso libre mejora radicalmente el flujo.
- **Estrangulamiento por acodamiento:** Si la manguera se dobla al calentarse el vinilo, se introduce una pérdida localizada ($K_{\text{codo}} \gg 10$) que detiene el caudal de inmediato.
- **Rociador de bajo caudal:** Emplear uno apto para alimentación por gravedad. El caudal y la duración dependen de altura, manguera y válvula; **2,5–3,5 L/min no es un valor garantizado**.

## Microbiología: Legionela y riesgos del agua tibia estancada

Creer que la luz solar desinfecta el agua dentro de una bolsa oscura cerrada es un grave error de seguridad.

1. **Condiciones microbianas:** La legionela puede crecer en biopelículas y aguas templadas. El CDC señala **25–45 °C** como rango favorable y crecimiento posible cerca de 20 °C. Una bolsa no está necesariamente contaminada por alcanzar ese rango.
2. **Exposición:** La infección puede producirse al inhalar aerosoles contaminados o aspirar agua contaminada. **No requiere que todas las gotas midan menos de 5 µm**. Evitar pulverizar agua almacenada largo tiempo.
3. **Pautas de control microbiológico:**
   - Llene siempre la ducha con agua potable procedente de redes públicas o pozos certificados.
   - No conservar agua templada usada durante la noche o varios días. La falta de olor **no demuestra ausencia de legionela**.
   - Después de usar, vaciar bolsa, tubo y boquilla, y secar según el fabricante; no soplar con la boca por los conductos de agua.
   - Limpie o desinfecte la bolsa, la manguera y el rociador solo con productos compatibles y tiempos de contacto aprobados por el fabricante. No emplee una receta universal con lejía ni mezcle productos de limpieza; sustituya el equipo si no es posible eliminar el biofilm de forma fiable.

## Protocolo: Montaje y uso seguro de la ducha solar

1. **Inspección visual previa:** Examine costuras selladas, asas de suspensión, juntas del tapón y acoples de manguera. Deseche cualquier bolsa cuyo plástico presente rigidez, pegajosidad o grietas por degradación ultravioleta.
2. **Llenado:** Usar agua limpia y respetar la capacidad indicada por el fabricante; **85–90% no es una regla universal**.
3. **Exposición al sol:** Colocar sobre una superficie estable y limpia. Un aislante puede reducir pérdidas al suelo frío, pero **no siempre es imprescindible**.
4. **Orientación:** Buscar sol directo con un apoyo que no pueda deslizarse. El ángulo óptimo cambia por ubicación y época; **20–30° y 15–20% más calor no son universales**.
5. **Verificación de temperatura antes de izar:** Masajee la bolsa para homogeneizar la estratificación térmica (el agua más caliente flota arriba). Mida con un termómetro; si supera los 43 °C, añada agua fría o espere a que se temple a la sombra.
6. **Sujeción:** Usar una estructura comprobada y apta para la carga total. **No comprobar una rama suspendiéndose con el peso del cuerpo** ni colgar una bolsa pesada justo sobre una persona.
7. **Elevación segura:** No alzar una bolsa pesada llena por encima de la cabeza sin apoyo y equipo adecuados. Nunca tirar de la manguera; usar un modelo menor si no se puede asegurar el montaje.
8. **Base para el aseo:** Coloque una tarima de madera enjabonable o piedras limpias para evitar pisar sobre charcos de barro.
9. **Aguas grises:** Seguir las normas del lugar. Muchas recomendaciones del Servicio de Parques de EE. UU. piden lavarse con jabón a **200 pies (aprox. 61 m)** del agua y el campamento; el jabón biodegradable tampoco debe verterse directamente a un río.
10. **Tras el uso:** Vaciar bolsa y manguera, limpiar según fabricante y secar abiertas. **No soplar con la boca por la manguera de agua**; sustituir si no puede eliminarse la suciedad adherida.

## Diagnóstico y resolución de incidencias

| Problema observado | Causa raíz | Medida correctora |
| --- | --- | --- |
| **El agua permanece tibia** | Nubes, viento, sombra o contacto con suelo frío posibles | Verificar exposición y soporte, sin atribuirlo a una sola causa |
| **Flujo débil** | Altura, tubo doblado o boquilla obstruida posibles | Revisar con válvula cerrada; no elevar peso sobre un soporte inseguro |
| **Temperatura cambiante** | Posible estratificación | Mezclar y medir antes de usar; detener si sale demasiado caliente |
| **Mal olor o película viscosa** | Posible biopelícula; el olor no identifica legionela | Dejar de usar, seguir método de limpieza autorizado por fabricante o sustituir la bolsa |
| **Rotura del asa o la anilla de cuelgue** | Polímero debilitado por fotólisis ultravioleta y sobrecarga dinámica. | No remendar con adhesivos; reemplazar la bolsa; guardar el equipo al abrigo de la luz solar directa. |

## Evolución histórica: Del colector móvil de 1977 a las bolsas contemporáneas

La solicitud alemana **DE2724513A1 (1977)** documenta una ducha transportable con calentamiento solar. **No demuestra que fuera la primera ducha solar de la historia** ni el origen de todas las bolsas actuales.

Aquel diseño pionero describía un dispositivo transportable con colectores solares tubulares acristalados que integraba una **válvula mezcladora termostática** para combinar agua caliente y fría. Aquellos ingenieros ya identificaron el desafío central del sistema: lograr la máxima temperatura en el colector manteniendo una entrega térmica segura para la piel humana.

En la década de 1980, los polímeros flexibles resistentes a la radiación UV propiciaron el desarrollo de las bolsas de lona enrollables. Una patente de modelo de utilidad china de **1987** definió la arquitectura actual del depósito solar plegable con tubo por gravedad. Posteriormente, rigurosos ensayos del *Florida Solar Energy Center* (FSEC) en 2005 ratificaron la notable eficiencia térmica de estos dispositivos sencillos, siempre que se garantice el aislamiento del suelo y la higiene microbiológica.

## Fuentes

- [Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating](https://patents.google.com/patent/DE2724513A1/en)
- [FSEC/UCF — Showering in the Sun](https://stars.library.ucf.edu/fsec/517/)
- [U.S. Department of Energy — Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
- [CDC — Public Health Strategies for Legionella Control](https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html)
- [CDC — How Legionella Spreads](https://www.cdc.gov/legionella/causes/index.html)
- [U.S. National Park Service — How to Maintain Personal Hygiene While Camping](https://www.nps.gov/articles/hygienewhilecamping.htm)
- [Kendrick et al. — Preventing Childhood Scalds Within the Home](https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/)
