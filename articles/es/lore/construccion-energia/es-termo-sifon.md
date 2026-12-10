---
title: "Termosifón: física de la convección natural y energía solar térmica sin bomba"
slug: "es-termo-sifon"
conceptId: "termo-sifon"
description: "Guía técnica sobre sistemas termosifónicos: cálculo de presión motriz por flotabilidad, pérdidas de carga hidráulicas, prevención del termosifón inverso nocturno, dimensionado de tuberías y evolución de Bonnemain a Bailey."
excerpt: "Un termosifón impulsa fluidos exclusivamente por la diferencia de densidad entre agua caliente y fría. Descubra por qué las tuberías estrechas bloquean el flujo, cómo evitar el enfriamiento nocturno y cómo diseñar un circuito solar estable."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1777
yearDisplay: "1777 — aparato francés documentado de calefacción por agua caliente; no es una afirmación de origen universal"
region: "Europe"
country: "France"
originDisplay: "Francia — contexto de Bonnemain para un aparato documentado en 1777; no demuestra que todos los termosifones comenzaran allí"
originBasis: "documented-context"
originCountries: ["France"]
tags: ["construcción", "energía", "calefacción", "agua caliente solar", "termosifón", "ingeniería", "seguridad"]
coverImage: "/images/es/lore/gradnja-energija/es-termo-sifon/cover.webp"
coverImageAlt: "Diagrama esquemático de un sistema de calefacción por termosifón"
gallery: []
related: ["solarni-bojler"]
video:
  youtubeId: "5IRLVCJ1olA"
  title: "Calefacción por termosifón — demostración en vídeo"
  description: "Vídeo enlazado sobre circulación de agua por termosifón; equipo original, condiciones de trabajo y resultados no han sido verificados independientemente. La circulación natural no es intrínsecamente segura: bloqueos, sobrepresión o vapor pueden ser peligrosos. Las calderas añaden riesgos de humos; las instalaciones permanentes requieren diseño profesional."
  url: "https://www.youtube.com/watch?v=5IRLVCJ1olA"
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "Treccani — Riscaldamento"
    url: "https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/"
  - title: "Cnum — Bosc, Traité complet du chauffage et de la ventilation"
    url: "https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c"
  - title: "ASHRAE — Air Conditioning and Refrigeration Timeline"
    url: "https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline"
  - title: "Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
  - title: "Hawaii Energy — Solar Water Heating Program Handbook"
    url: "https://hawaiienergy.com/wp-content/uploads/solar-water-heating-handbook.pdf"
---

<aside class="article-warning" role="note">
**Advertencias críticas de seguridad e ingeniería hidráulica: sobrepresión de vapor, quemaduras por escaldadura, reflujo nocturno y heladas:**
1. **Estancamiento y sobrepresión:** El captador puede sobrecalentarse y generar vapor. Los circuitos primarios presurizados requieren expansión, válvula de seguridad y descarga compatibles con el fluido y la temperatura de estancamiento. **La protección del circuito solar y la válvula de temperatura/presión del acumulador sanitario cumplen funciones diferentes**. No fijar universalmente 6 bar ni 99 °C; nunca aislar las vías de protección.
2. **Escaldaduras:** El agua acumulada puede causar quemaduras graves. Utilizar una válvula mezcladora termostática adecuada y comprobar temperaturas de suministro, higiene y normativa local; 45–50 °C no es una temperatura universal de almacenamiento.
3. **Heladas y separación del agua sanitaria:** Los sistemas directos sin protección pueden congelarse. Elegir un método indirecto, de drenaje o de protección homologado por el fabricante para el clima. El propilenglicol inhibido de uso solar exige circuito separado y concentración definida por ficha técnica, no una receta universal.
</aside>

Para el caso concreto de calentamiento solar de agua con un depósito elevado y protección contra sobrecalentamiento, consulte [Calentador solar por termosifón](/es/matter/construccion-energia/es-calentador-de-agua-solar/). Este artículo explica el principio general de circulación natural.

Un termosifón es un circuito hidráulico pasivo capaz de mantener la circulación continuada de un fluido sin bomba impelente, motor eléctrico ni energía exterior. En lugar de impulsores mecánicos, el movimiento se debe a la **convección natural originada por la diferencia de densidad entre las columnas de agua caliente y fría en el campo gravitatorio terrestre**.

Aunque su mecánica es elemental —sin piezas móviles, cojinetes ni rodetes que sufran desgaste—, un circuito termosifónico es hidráulicamente muy sensible. La presión motriz de flotabilidad es diminuta (a menudo inferior a 100 o 300 pascales, equivalente a pocos milímetros de columna de agua). Si las secciones de tubería, pendientes, desniveles y pérdidas de carga en válvulas no se calculan con exactitud, el caudal se frena por completo o se invierte de noche, enfriando el depósito hacia el cielo nocturno.

```
ESQUEMA: DEPÓSITO SOBRE CAPTADOR
  [Depósito aislado]
       ^ ida caliente     | retorno frío
       +---- [Captador] --+
Altura, resistencia y protección según fabricante
```

## Física de la presión motriz por flotabilidad y equilibrio de fricción

La presión motriz neta de un termosifón ($\Delta P_{\text{flotabilidad}}$) se obtiene integrando la variación de densidad del fluido a lo largo del recorrido vertical:

$$\Delta P_{\text{flotabilidad}} = \oint \rho(T) \cdot g \, dz \approx g \cdot \rho_0 \cdot \beta \cdot (T_{\text{caliente}} - T_{\text{fría}}) \cdot \Delta h$$

donde:
- $g$ es la aceleración de la gravedad ($9{,}81\text{ m/s}^2$),
- $\rho_0$ es la densidad de referencia del agua ($\approx 1000\text{ kg/m}^3$),
- $\beta$ es el coeficiente de dilatación térmica volumétrica del agua ($\approx 3{,}5 \times 10^{-4}\text{ K}^{-1}$ a 50 °C de temperatura de servicio),
- $\Delta T = T_{\text{caliente}} - T_{\text{fría}}$ es el salto térmico entre la salida y entrada del colector ($^\circ\text{C}$),
- $\Delta h$ es el desnivel vertical entre el centro térmico del colector y el centro térmico del depósito acumulador ($\text{m}$).

### Por qué las tuberías estrechas paralizan un termosifón

En una instalación solar típica donde $\Delta h = 1{,}2\text{ m}$ y el salto térmico de funcionamiento es $\Delta T = 20\text{ K}$ ($T_{\text{caliente}} = 60\,^\circ\text{C}$, $T_{\text{fría}} = 40\,^\circ\text{C}$):

$$\Delta P_{\text{flotabilidad}} \approx 9{,}81 \cdot 1000 \cdot (3{,}5 \times 10^{-4}) \cdot 20 \cdot 1{,}2 \approx 82{,}4\text{ Pa}$$

¡La fuerza motriz disponible es de tan solo **82,4 Pa (unos 8,4 mm de columna de agua)**!

Para que circule caudal, este empuje mínimo debe superar la fricción lineal y las pérdidas localizadas en accesorios (ecuación de Darcy-Weisbach):

$$\Delta P_{\text{flotabilidad}} = \sum \left( f \frac{L}{D} \frac{\rho v^2}{2} \right) + \sum \left( K_L \frac{\rho v^2}{2} \right)$$

1. **Diámetro de tuberías:** El empuje por diferencia de densidad debe superar pérdidas del captador, intercambiador, tubos y accesorios. DN22/DN28 son ejemplos, no mínimos universales; dimensionar según la curva hidráulica completa.
2. **Válvulas y seguridad:** Utilizar elementos de baja pérdida compatibles con circulación natural. Ninguna llave debe aislar la vía de expansión o alivio exigida; no declarar que solo un tipo de válvula sirve en todos los equipos.
3. **Pendiente y aire:** Evitar bolsas de aire y aplicar el sistema de purga aprobado por el fabricante. La pendiente 2–3 % y los purgadores automáticos altos no son reglas universales, especialmente ante vapor por estancamiento.

## La patología del termosifón inverso nocturno

Durante las horas de sol, la radiación calienta el colector y el agua tibia sube al depósito. Sin embargo, al ponerse el sol, la superficie acristalada del colector se convierte en un potente radiador infrarrojo hacia el frío cielo nocturno.

El agua del panel se enfría, se vuelve más densa y se hunde. Si no existen barreras físicas, se produce el **termosifón inverso**:
- El agua fría y pesada del panel desciende por el retorno hacia la base del depósito;
- El agua caliente de la parte superior del depósito es aspirada hacia el panel;
- ¡El colector solar actúa durante toda la noche como un radiador que disipa a la atmósfera toda la energía acumulada durante el día!

```
FLUJO INVERSO NOCTURNO: DEPÓSITO -> CAPTADOR FRÍO
Solo diseño y antirretorno validados.
No existe bucle universal de 15-20 cm.
```

### Medidas de ingeniería contra el reflujo:
1. **Altura del acumulador:** Debe facilitar la circulación natural, pero la distancia necesaria depende de los centros térmicos y del recorrido. Un desnivel de 300–600 mm no es mínimo universal ni evita por sí solo el retorno nocturno.
2. **Control del retorno:** Usar trazado o sistemas antirretorno probados por el fabricante. Un descenso de 150–200 mm en el tubo caliente ascendente puede dificultar la circulación diurna y no debe instalarse por norma general.
3. **Válvulas antirretorno:** Elegir dispositivos ensayados para la presión disponible y pérdidas pequeñas. No existe un valor fijo aplicable a todas las clapetas ni a todos los muelles.

## Estancamiento estival, control de presiones y protección antihielo

Al carecer de regulación electrónica asistida, el circuito pasivo debe incorporar protecciones mecánicas intrínsecas:

1. **Estancamiento solar:** La temperatura y la formación de vapor dependen del captador, presión y demanda. El equipo debe estar diseñado para la condición de estancamiento; no abrir una instalación caliente presurizada.
   - **Circuitos abiertos:** Requieren salida de vapor segura, protección contra escaldaduras y altura/depósito apropiados; ventear no equivale a riesgo nulo.
   - **Circuitos cerrados:** Dimensionar vaso de expansión solar y válvula del primario por fluido, vapor desplazado y límites de presión/temperatura; proteger separadamente el acumulador sanitario. Ni el 10 % de volumen ni 6 bar son prescripciones universales.
2. **Protección contra heladas:**
   - **Directos:** Sin protección validada pueden sufrir daños por hielo; decidir por clima real y fabricante.
   - **Indirectos:** Seleccionar fluido solar inhibido y concentración según riesgo local, viscosidad, envejecimiento, intercambiador y separación sanitaria; un 35–40 % de glicol no garantiza siempre −25 °C.

## Diagnóstico y resolución de averías

| Síntoma | Causa raíz | Medida de corrección |
| --- | --- | --- |
| **Captador caliente y depósito frío** | Aire, atasco o diseño incorrecto | Dejar enfriar; solicitar revisión profesional, sin purgar fluido caliente a presión. |
| **Depósito se enfría de noche** | Posible flujo inverso o pérdidas | Comprobar aislamiento y circulación; solución aprobada por fabricante. |
| **Ruidos o salida de vapor** | Posible estancamiento y presión alta | Alejarse, no abrir, solicitar asistencia urgente. |
| **Tubos rotos por helada** | Protección insuficiente | No presurizar; reparación e inspección profesional. |
| **Agua escaldante** | Mezclado o regulación insuficiente | Suspender uso hasta revisar mezclador certificado y temperaturas. |

## Evolución histórica: De Bonnemain (1777) a Bailey (1909)

La evolución del termosifón enlaza la zootecnia europea ilustrada con el nacimiento de la industria solar estadounidense:

En **1777**, el inventor francés **Jean-Simon Bonnemain** diseñó en las proximidades de París el primer circuito cerrado documentado de calefacción por agua caliente termosifónica. Bonnemain concibió la instalación para mantener una temperatura uniforme en criaderos e incubadoras artificiales de aves. La caldera disponía de un depósito superior y un termostato bimetálico para los tiros de aire, circulando el agua sin bomba por gravedad térmica.

Hacia 1820 y 1830, el marqués de Chabannes y pioneros británicos aplicaron circuitos por gravedad con gruesas tuberías de fundición para calefactar hospitales, invernaderos y edificios públicos en Londres y París.

El gran salto hacia el aprovechamiento solar tuvo lugar en el sur de California:
- En **1891**, Clarence Kemp patentó el calentador solar "Climax", consistente en tanques metálicos negros dentro de una caja acristalada en el tejado. No obstante, al anochecer, el depósito expuesto devolvía todo el calor al exterior.
- En **1909**, el ingeniero **William J. Bailey** resolvió el dilema al patentar el **sistema solar "Day and Night"**. El hallazgo clave de Bailey consistió en **separar físicamente el colector del acumulador de agua**: instaló un colector plano de tubos de cobre en el tejado soleado y ubicó el depósito fuertemente aislado por encima, bajo la cubierta o en la buhardilla.

Conectados en bucle termosifónico, el agua caliente ascendía al depósito durante el día, donde el aislamiento la conservaba lista para el aseo matinal. El esquema de Bailey de 1909 sigue siendo el patrón universal de millones de termosifones solares en servicio en el Mediterráneo, Australia, América Latina y Asia.

## Fuentes

- [Treccani — Riscaldamento](https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/)
- [Cnum — Bosc, Traité complet du chauffage et de la ventilation](https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c)
- [ASHRAE — Air Conditioning and Refrigeration Timeline](https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline)
- [Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon](https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon)
- [U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems](https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf)
- [Solar Victoria — Section 5: Planning a solar hot water system](https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system)
