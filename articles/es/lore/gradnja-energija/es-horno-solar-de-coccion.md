---
title: "Cocinas solares: tipos, orientación y termodinámica práctica"
slug: "es-horno-solar-de-coccion"
conceptId: "solarni-sporet-za-kuvanje"
howToHeading: "Protocolo: Cocine un menú solar paso a paso"
description: "Las cocinas solares convierten la luz directa en calor de cocción. Comparativa de modelos de caja, panel y parabólicos: balances térmicos, potencia ASAE S580.1 y seguridad alimentaria."
excerpt: "Una cocina solar es un sistema termodinámico abierto y no un simple cronómetro al sol. Domine las relaciones de concentración óptica, las zonas de peligro bacteriano y el balance de pérdidas térmicas."
legacyCategory: "dom-svakodnevica"
era: "lore"
topic: "gradnja-energija"
subcategory: ""
year: 1767
yearDisplay: "1767 · contexto suizo documentado de cocción solar"
region: "Europe"
country: "Switzerland"
originDisplay: "Suiza · contexto documentado de cocción solar"
originBasis: "documented-context"
originCountries: ["Switzerland"]
originCanonical: true
tags: ["hogar", "vida cotidiana", "métodos tradicionales", "cocina solar", "energía", "seguridad", "sostenibilidad"]
coverImage: "/images/es/lore/gradnja-energija/es-horno-solar-de-coccion/cover.webp"
coverImageAlt: "Horno solar de cocción"
gallery: []
video:
  youtubeId: "A18Dab6B1uY"
  title: "Horno solar de cocción — demostración en vídeo"
  description: "El vídeo ilustra la cocción con energía solar pero no acredita temperatura interior, tiempo ni seguridad microbiológica. El rendimiento varía con la radiación y el equipo; los alimentos perecederos requieren medición térmica y directrices de seguridad."
  url: "https://www.youtube.com/watch?v=A18Dab6B1uY"
related: ["sunceva-pec", "solarni-kolektor-rast"]
sources:
  - title: "U.S. Department of Energy / EERE — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "University of Central Florida, Florida Solar Energy Center — Solar Cookers"
    url: "https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/"
  - title: "Solar Cookers International — Solar Cookers: How to Make, Use and Enjoy"
    url: "https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf"
  - title: "Evaluation of performance of household solar cookers — peer-reviewed comparative study"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/"
  - title: "USDA FSIS — Safe Minimum Internal Temperature Chart"
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart"
  - title: "CDC — Drinking Water Advisories: Boiling Water"
    url: "https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"
  - title: "FDA — Food Code (time-temperature safety and preformed toxins)"
    url: "https://www.fda.gov/media/110822/download"
language: "es"
dateCreated: "2026-06-23T23:21:51.800Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
---

<aside class="article-warning" role="note">
**Avisos críticos de seguridad: quemaduras térmicas, lesiones retinianas y microbiología alimentaria:**
1. **Riesgo ocular de las cocinas parabólicas:** La luz solar concentrada y los reflejos especulares pueden causar lesiones oculares graves. Nunca mire el foco, el sol ni reflejos intensos. La marca UV400 indica protección ultravioleta, pero no demuestra protección suficiente frente a luz visible concentrada y otras radiaciones. Cubra el reflector o apártelo del sol durante los ajustes y al alejarse; mantenga a otras personas fuera de la zona de riesgo.
2. **Riesgo de ignición súbita (peligro de incendio):** El foco de un reflector parabólico alcanza temperaturas de 300 °C a más de 400 °C. Hojas secas, papel, ropa o madera que entren en el punto focal entran en combustión en segundos. Jamás deje desatendida una cocina parabólica orientada hacia el sol. Al ausentarse, gire el reflector en dirección contraria o cúbralo con una manta opaca.
3. **Seguridad alimentaria durante el calentamiento lento:** No mantenga alimentos perecederos durante periodos prolongados en la zona de peligro aproximada de 4–60 °C. Los riesgos difieren: las enterotoxinas ya formadas por *Staphylococcus aureus* pueden resistir el calor y las esporas de *Clostridium perfringens* pueden sobrevivir a la cocción. Hervir después no garantiza recuperar la seguridad de un alimento mal conservado. Compruebe las temperaturas internas con un termómetro (USDA FSIS: aves 74 °C, carne picada 71 °C, cortes enteros 63 °C con 3 minutos de reposo). Si falta sol, termine la cocción con otra fuente de calor solo si la exposición previa a tiempo y temperatura fue segura.
</aside>

Una cocina solar no funciona por simple paso del tiempo ("dejar dos horas al sol"). Es un **sistema termodinámico** abierto o semicerrado donde se produce un balance continuo entre la energía solar absorbida y las pérdidas térmicas hacia el entorno.

La ecuación fundamental del balance térmico es:

$$\dot{Q}_{\text{útil}} = \dot{Q}_{\text{absorbido}} - \dot{Q}_{\text{pérdidas}} = (I \cdot A_{\text{apertura}} \cdot \eta_0) - [U_L \cdot A_{\text{colector}} \cdot (T_{\text{olla}} - T_{\text{amb}})]$$

donde:
- $I$ es la radiación solar directa incidente ($\text{W/m}^2$),
- $A_{\text{apertura}}$ representa el área efectiva de captación ($\text{m}^2$),
- $\eta_0$ es el rendimiento óptico (transmitancia del vidrio $\times$ absortividad de la olla $\times$ reflectividad del espejo),
- $U_L$ es el coeficiente global de pérdidas por conducción, radiación y convección eólica ($\text{W/(m}^2\cdot\text{K)}$),
- $T_{\text{olla}} - T_{\text{amb}}$ es el salto térmico entre el recipiente de cocción y el aire exterior.

La cocción real se inicia únicamente cuando $\dot{Q}_{\text{útil}} > 0$ eleva la masa de los alimentos por encima de los umbrales térmicos y culinarios requeridos.

## Tres geometrías principales: Caja, Panel y Parabólica

Aunque todas aprovechan la energía solar, sus factores de concentración óptica ($C$), regímenes de temperatura y necesidades de supervisión son muy diferentes.

El factor de concentración óptica se define como el cociente entre el área de apertura y el área del absorbedor:

$$C = \frac{A_{\text{apertura}}}{A_{\text{absorbedor}}}$$

```
      COCINA DE CAJA                   COCINA DE PANEL                COCINA PARABÓLICA
   (Box Cooker, C ≈ 1–2)           (Panel Cooker, C ≈ 1–3)         (Parabólica, C ≈ 20–100+)
      \   Cristal   /                 \  Paneles  /                       \            /
       \___________/                   \ reflectores /                     \          /
       |   Olla    |                    \   Olla   /                        \   *    /  Foco
       +-----------+                     \________/                          \______/  T > 250 °C
 Horno aislado (120–165 °C)         Olla en bolsa (90–120 °C)        Frituras y ebullición
```

| Parámetro | Cocina de caja (Horno) | Cocina de panel | Cocina parabólica |
| --- | --- | --- | --- |
| **Factor de concentración ($C$)** | 1 a 2 | 1 a 3 | 20 a más de 100 |
| **Temperaturas de trabajo** | 110 °C a 165 °C | 85 °C a 125 °C | 180 °C a 350 °C |
| **Mecanismo térmico principal** | Efecto invernadero + aislamiento | Radiación reflejada + bolsa térmica | Foco óptico concentrado |
| **Dinámica de cocción** | Suave (estofados, horneados, asados) | Lenta (cereales, legumbres, pasteurización) | Rápida (fritura, salteado, ebullición viva) |
| **Frecuencia de reorientación** | Cada 60 a 90 minutos | Cada 30 a 60 minutos | Cada 10 a 15 minutos (crítico) |
| **Sensibilidad al viento** | Baja (paredes aisladas y juntas herméticas) | Alta (el viento enfría la bolsa exterior) | Moderada (el viento enfría la olla en el foco) |
| **Usos culinarios** | Pan, guisos de carne, arroz, legumbres | Arroz, lentejas, pasteurización de agua | Sofreír, freír en aceite, hervir agua |

### 1. Cocinas de caja (Hornos solares)
Consisten en una caja aislada con tapa de vidrio simple o doble y reflectores regulables. La radiación solar de onda corta ($\lambda = 0{,}3\text{--}2{,}5\ \mu\text{m}$) atraviesa el cristal e incide sobre el fondo y las ollas negras. Las superficies calientes reemiten radiación en el infrarrojo térmico de onda larga ($\lambda = 8\text{--}15\ \mu\text{m}$). Al ser el vidrio opaco a estas longitudes de onda ($>95\%$ de absorción y reflexión interna), el calor queda atrapado. El aislamiento de lana de roca o corcho minimiza las pérdidas por conducción.

### 2. Cocinas de panel
Utilizan reflectores planos articulados (cartón o polipropileno recubierto de aluminio brillante) que dirigen rayos suplementarios hacia una olla negra central. Al carecer de paredes aislantes rígidas, el viento disiparía el calor acumulado; por ello, la olla se introduce en una bolsa de polietileno tereftalato (PET) apta para horno o bajo una campana de vidrio, creando una microenvoltura térmica.

### 3. Cocinas parabólicas
Emplean una superficie cóncava especular continua de sección parabólica ($y = x^2 / 4f$) que concentra todos los rayos paralelos en un punto focal diminuto. La densidad de potencia es formidable: un litro de agua hierve en 10 a 15 minutos y el aceite alcanza temperaturas de fritura ($>180\,^\circ\text{C}$). Dado que el sol se desplaza aparentemente 1 grado cada 4 minutos, el foco se desvía de la base del recipiente en 10 a 15 minutos, exigiendo un reajuste manual regular.

Para conocer el diseño y los límites de un **horno solar de caja aislada**, consulte [la guía específica del horno solar](/es/lore/construccion-energia/es-horno-solar/). Este artículo compara los sistemas de caja, panel y parabólicos y sus diferencias de funcionamiento y seguridad.

## Medición de la potencia solar de cocción (Norma ASAE S580.1)

Los estándares internacionales de ingeniería (ASAE S580.1 e ISO 19867-1) definen el ensayo normalizado de potencia útil de cocción ($P_s$) a partir del calentamiento de una masa conocida de agua:

$$P = \frac{M_{\text{agua}} \cdot C_p \cdot (T_2 - T_1)}{\Delta t}$$

donde:
- $M_{\text{agua}}$ es la masa de agua del ensayo ($\text{kg}$),
- $C_p$ es el calor específico del agua ($4186\text{ J/(kg}\cdot\text{K)}$),
- $T_2 - T_1$ es el incremento térmico en el intervalo de tiempo $\Delta t$ ($\text{s}$).

Para independizar las mediciones del grado de insolación puntual, la potencia se normaliza a una radiación directa de referencia de $I_{\text{ref}} = 700\text{ W/m}^2$:

$$P_s = P \cdot \left(\frac{700\text{ W/m}^2}{I_{\text{medida}}}\right)$$

Una cocina de caja de calidad rinde entre 150 y 250 W de potencia estandarizada, mientras que una parábola de 1,4 m entrega entre 600 y más de 1000 W de potencia directa.

## Física del menaje de cocina y masa térmica

El tipo de recipiente condiciona el rendimiento térmico:
- **Absortividad superficial:** El exterior de la olla debe ser negro mate ($\alpha \ge 0{,}92$). El acero inoxidable brillante o el aluminio pulido reflejan entre el 70 % y el 85 % de la radiación incidente. Emplee acero esmaltado negro (graniteware) o hierro fundido mate.
- **Hermeticidad y calor latente:** Cada gramo de agua evaporada absorbe $2260\text{ J}$ de calor latente de vaporización. Si el vapor escapa, el recipiente pierde ingentes cantidades de calor. Es indispensable contar con tapas pesadas y bien ajustadas para condensar el vapor internamente.
- **Masa térmica del recipiente:** El hierro fundido grueso absorbe mucha energía antes de transferir calor a la comida. En cocción solar, donde el flujo de entrada es limitado, recipientes más ligeros de acero esmaltado negro responden mucho más rápido.

## Protocolo: Cocine un menú solar paso a paso

1. **Evaluación de insolación:** Compruebe que el cielo esté despejado y proyecte sombras nítidas. Si hay cirros o calima espesa, la radiación directa cae por debajo de $400\text{ W/m}^2$, lo que hace imposible superar las pérdidas térmicas.
2. **Selección de emplazamiento y resguardo eólico:** Coloque la cocina sobre una superficie firme y protegida del viento. Anticipe la trayectoria de las sombras de árboles y muros en las próximas 3–4 horas.
3. **Preajuste óptico:** Oriente el dispositivo hacia el sol. En la caja, elimine las sombras laterales; en la parábola, centre el puntero de sombra del soporte.
4. **Preparación de ingredientes:** Trocee los alimentos en dados homogéneos de 2 a 3 cm para acelerar la penetración del calor. Reduzca el agua añadida al mínimo: en el horno solar cerrado apenas hay evaporación.
5. **Carga en recipiente oscuro:** Introduzca los ingredientes en la olla negra y tape herméticamente. En cocinas de panel, introduzca la olla en la bolsa de PET resistente al calor y átela dejando aire alrededor.
6. **Introducción rápida en la cámara:** Abra el cristal del horno solar, coloque la olla sobre la rejilla interna y cierre antes de 15 segundos. Abrir la caja más de 20 segundos disipa entre 20 °C y 30 °C.
7. **Rutina de reorientación (Tracking):**
   - Horno de caja: desplace unos 15° hacia el oeste cada 60 minutos.
   - Cocina de panel: reoriente cada 45 minutos.
   - Cocina parabólica: reajuste azimut y elevación cada 10 a 15 minutos.
8. **Verificación térmica de seguridad:** Compruebe con un termómetro de pincho digital la temperatura en el centro de la pieza más gruesa ($> 74\,^\circ\text{C}$ en aves, $> 71\,^\circ\text{C}$ en carne picada).
9. **Extracción segura:** En parábolas, gire el reflector en dirección opuesta al sol antes de tocar el recipiente. Use guantes térmicos de cocina, ya que las ollas y los vidrios superan holgadamente los 120 °C a 150 °C.
10. **Tratamiento seguro del agua de consumo (opcional):** La regla fija de 65 °C durante cinco minutos no valida por sí sola el tratamiento de agua de procedencia desconocida. Para agua de consumo microbiológicamente insegura, los CDC recomiendan hervir completamente el agua clara durante un minuto (tres minutos por encima de unos 2.000 m de altitud). Si la cocina solar no logra una ebullición comprobable, no dé el agua por segura basándose en una temperatura estimada; use otro tratamiento validado.

## Tres recetas de prueba para evaluar el rendimiento

1. **Arroz integral caldoso (Horno de caja):**
   - **Ingredientes:** 200 g de arroz integral, 350 ml de agua, 1 cucharadita de sal, 1 cucharadita de aceite.
   - **Comportamiento:** Requiere temperaturas superiores a 85 °C para gelatinizar el almidón sin quemarse. En una caja bien aislada, queda listo en 2,5 a 3 horas, esponjoso y sin agarrarse al fondo.
2. **Estofado de lentejas rojas y hortalizas (Cocina de panel):**
   - **Ingredientes:** 150 g de lentejas rojas, 1 zanahoria, 1 cebolla, 400 ml de caldo vegetal.
   - **Comportamiento:** Cocinado en bolsa PET en cocina de panel. Alcanza entre 90 °C y 95 °C. En 2 horas a pleno sol, las lentejas y hortalizas quedan tiernas, demostrando la eficacia de la envoltura térmica.
3. **Salteado crujiente de verduras y setas (Cocina parabólica):**
   - **Ingredientes:** 300 g de champiñones y calabacín en láminas, 2 cucharadas de aceite, especias.
   - **Comportamiento:** La sartén situada en el foco parabólico puede calentarse mucho, pero el tiempo depende del diseño, el sol y el viento. Cocine solo bajo vigilancia continua. No mire el foco ni reflejos intensos; la etiqueta UV400 por sí sola no garantiza protección suficiente.

## Matriz de diagnóstico y solución de problemas

| Síntoma | Causa principal | Corrección técnica |
| --- | --- | --- |
| **La comida sigue tibia ($< 50\,^\circ\text{C}$) tras 2 horas** | Viento excesivo, cielo brumoso o recipiente reflectante brillante. | Emplee cacerola negra mate; instale un paravientos; coloque la olla dentro de una bolsa PET transparente. |
| **El calentamiento se frena en seco tras la primera hora** | El sol ha salido del ángulo óptimo de incidencia; aumentan las pérdidas por reflexión en el cristal. | Reoriente el horno o los reflectores siguiendo la trayectoria solar; ajuste el ángulo de inclinación. |
| **El cristal del horno de caja se empaña por dentro** | La tapa de la olla no ajusta bien; el vapor escapa, se condensa en el vidrio frío y dispersa los rayos solares. | Use cacerola con tapa pesada y plana; limpie y seque el vidrio interior; revise el sellado de la puerta. |
| **La parábola quema un punto de la comida y deja el resto frío** | El fondo de la sartén está exactamente en el foco puntual concentrado; el metal es demasiado fino. | Desenfoque ligeramente separando la olla 1–2 cm del foco; emplee sartenes de fondo difusor grueso; remueva con frecuencia. |
| **El pan o bizcocho queda apelmazado y crudo en el centro** | Masa excesiva para la potencia térmica de la caja; el interior no llegó a 100 °C. | Hornee piezas más pequeñas ($\le 400\text{ g}$); precaliente el horno solar vacío a 130 °C antes de introducir el molde. |

## Evolución histórica: De la caja caliente de de Saussure a las cocinas modernas

La historia de la captación térmica solar documentada comenzó en **1767 en Ginebra, Suiza**.

El naturalista y físico ginebrino **Horace-Bénédict de Saussure** fabricó la primera "caja caliente" (*hot box*) —un conjunto de cajas de madera de pino concéntricas, aisladas con corcho prensado y selladas con tres capas de vidrio plano. De Saussure alcanzó en su interior temperaturas de **110 °C**, demostrando por primera vez que la luz solar directa podía hervir agua y cocinar alimentos sin recurrir a combustibles tradicionales.

Un siglo más tarde, entre **1869 y 1875**, el inventor francés **Augustin Mouchot** desarrolló en Francia y Argelia los primeros concentradores solares parabólicos de escala práctica. Con el patrocinio de Napoleón III, Mouchot cocinó carne, horneó pan e impulsó motores de vapor mediante espejos parabólicos orientables.

Durante el siglo XX, organizaciones como *Solar Cookers International* transformaron los diseños de panel y caja en tecnologías humanitarias vitales para frenar la deforestación y la pobreza energética en regiones áridas de todo el planeta, consolidando el legado pionero de 1767.

## Fuentes

- [U.S. Department of Energy / EERE — *The History of Solar*](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [University of Central Florida, Florida Solar Energy Center — *Solar Cookers*](https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/)
- [Solar Cookers International — *Solar Cookers: How to Make, Use and Enjoy*](https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf)
- [*Evaluation of performance of household solar cookers* — peer-reviewed comparative study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/)
- [USDA FSIS — Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart)
- [CDC — Drinking Water Advisories: Boiling Water](https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html)
- [FDA — Food Code (time-temperature control and preformed toxins)](https://www.fda.gov/media/110822/download)
