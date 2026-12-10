---
slug: "es-colector-solar-casero"
conceptId: "solarni-kolektor-rast"
title: "Colectores solares térmicos: curvas de rendimiento, termodinámica y seguridad"
description: "Cómo los colectores solares térmicos de líquido convierten la radiación en calor útil. Curvas de eficiencia ISO 9806, paneles planos frente a tubos de vacío, presión en estancamiento y conversión de radiadores."
excerpt: "El colector es el elemento central de una instalación solar térmica. Descubra cómo el rendimiento óptico y las pérdidas térmicas definen su rango de trabajo, por qué la sobrepresión es un riesgo y cómo probar un absorbedor con seguridad."
coverImage: "/images/es/lore/gradnja-energija/es-colector-solar-casero/cover.webp"
coverImageAlt: "Colector solar fabricado a partir de un antiguo panel radiador colocado en el tejado"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1908
yearDisplay: "1908 · Colector de serpentín de cobre en caja aislada de William J. Bailey, hito documentado del colector plano moderno"
region: "North America"
country: "United States"
originDisplay: "Estados Unidos · colector de Bailey de 1908; ya existían trampas de calor previas y los sistemas de agua caliente completos siguen una línea histórica propia"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "4lL6K467rgI"
  title: "Solar Thermal Copper-Pipe Water Heater: Full DIY Build"
  description: "Vídeo enlazado sobre un colector solar térmico plano; no se han verificado de forma independiente el montaje de tuberías, conexión, pruebas de presión ni rendimiento. Una prueba sin presión a nivel del suelo no valida agua caliente sanitaria. Estancamiento, vapor, quemaduras, presión, heladas y cargas de cubierta exigen diseño cualificado y componentes certificados."
  url: "https://www.youtube.com/watch?v=4lL6K467rgI"
readTime: 12
tags: ["energía", "solar térmica", "colectores solares", "instalaciones del edificio", "rendimiento térmico"]
gallery: []
related: ["solarni-bojler", "solarni-grejac-vazduha", "solarni-panel-diy", "pasivno-solarno-grejanje"]
howToHeading: "Guía práctica: dimensionamiento, construcción y puesta en marcha"
sources:
  - title: "U.S. Department of Energy — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "ICC-SRCC — Solar Thermal Standards"
    url: "https://solar-rating.org/standards-specs/standards/"
  - title: "ICC-SRCC — Understanding OG-100 Collector Ratings"
    url: "https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/"
  - title: "ICC-SRCC — Solar Thermal Product and Collector Types"
    url: "https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/"
  - title: "FSEC/UCF — Solar Certification"
    url: "https://energyresearch.ucf.edu/solar-certification/"
  - title: "IEA Solar Heating & Cooling — Solar Heat Worldwide"
    url: "https://www.iea-shc.org/publications-category?CategoryID=101"
  - title: "DOE Building Science Education — Thermosiphon Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
---

<aside class="article-warning" role="note">
**Advertencias críticas de seguridad hidráulica, vapor a presión y degradación del fluido:**
1. **Riesgo de sobrepresión explosiva y vapor hirviendo en estancamiento:** Si la bomba de circulación se detiene o se interrumpe el suministro eléctrico en una tarde soleada de verano, el colector entra en régimen de estancamiento. En paneles planos las temperaturas interiores alcanzan entre 160 °C y 200 °C, mientras que en tubos de vacío superan los 250 °C. En un circuito cerrado, el fluido se evapora instantáneamente generando presiones de vapor superiores a 10–16 bar. Si la instalación no cuenta con un vaso de expansión solar dimensionado para el 100 % del volumen de líquido del campo captador y una válvula de seguridad homologada tarada a 6 bar, se producirá la rotura violenta de las tuberías. El desagüe de la válvula debe descargarse mediante tubería metálica rígida a un recipiente de recogida cerrado.
2. **Degradación térmica del glicol y acidificación:** Está terminantemente prohibido usar anticongelante convencional para automóviles, ya que es tóxico e inestable a altas temperaturas. Se debe utilizar exclusivamente propilenglicol atóxico de calidad solar con inhibidores y tampones de pH. Por encima de 170 °C, el glicol se craquea térmicamente en ácidos glicólico y fórmico que corroen rápidamente el cobre y el acero. Es obligatorio comprobar anualmente el pH del fluido ($\text{pH} \ge 7{,}5$).
3. **Corrosión galvánica en radiadores reutilizados:** Conectar tuberías de cobre directamente a un radiador de chapa de acero recuperado genera un par galvánico agresivo. El cobre disuelve electroquímicamente el acero dulce de 1,2 mm, perforando el radiador en menos de dos años. El empleo de manguitos dieléctricos aislantes de latón o polímero es preceptivo.
</aside>

Un colector solar térmico tiene un cometido termodinámico elemental: absorber la radiación solar incidente y transferir la máxima cantidad posible de esa energía en forma de calor útil a un fluido caloportador (agua o mezcla de propilenglicol). Sin embargo, la calidad del colector no se aprecia por lo caliente que esté su cristal cuando no circula fluido, sino **al nivel de temperatura y con qué pérdidas térmicas entrega kilovatios-hora aprovechables**.

El colector es solo el captador del sistema. El acumulador, el vaso de expansión, el grupo hidráulico de bombeo y las válvulas mezcladoras de seguridad son los encargados de transportar, almacenar y modular esa energía.

## La curva de rendimiento según normas ISO 9806 y SRCC OG-100

Afirmar que un colector tiene un «80 % de eficiencia» carece de rigor sin especificar las condiciones de ensayo. A medida que la temperatura media del fluido se eleva respecto a la temperatura del aire exterior, las pérdidas por conducción, convección y radiación a través del vidrio y el cajón aumentan exponencialmente.

Según las normas internacionales de ensayo (ISO 9806, EN 12975 e ICC-SRCC OG-100), la curva de rendimiento instantáneo ($\eta$) se modela mediante una ecuación cuadrática de temperatura reducida:

$$\eta = \eta_0 - a_1 \cdot \frac{T_m - T_a}{G} - a_2 \cdot \frac{(T_m - T_a)^2}{G}$$

Donde:
- $\eta_0$ — rendimiento óptico o de pérdidas nulas (cuando $T_m = T_a$), producto del factor de corrección del absorbedor y la transmitancia-absortancia ($\eta_0 = F' \cdot (\tau \alpha)$),
- $a_1$ — coeficiente lineal de pérdidas térmicas ($\text{W/(m}^2\cdot\text{K)}$), que agrupa pérdidas por conducción y convección,
- $a_2$ — coeficiente cuadrático de pérdidas ($\text{W/(m}^2\cdot\text{K}^2)$), que refleja las pérdidas por radiación infrarroja,
- $T_m = \frac{T_{\text{entrada}} + T_{\text{salida}}}{2}$ — temperatura media del fluido en el colector ($^\circ\text{C}$),
- $T_a$ — temperatura ambiente exterior ($^\circ\text{C}$),
- $G$ — irradiancia solar global incidente sobre el plano del colector ($\text{W/m}^2$).

### Comparativa de las cuatro familias principales de colectores

| Tipo de colector solar | Rendimiento óptico ($\eta_0$) | Pérdida lineal ($a_1$) | Pérdida cuadrática ($a_2$) | Salto térmico óptimo ($T_m - T_a$) | Aplicación predominante |
| --- | --- | --- | --- | --- | --- |
| **Polimérico no acristalado** | $0{,}85\text{--}0{,}90$ | $12{,}0\text{--}18{,}0$ | $0{,}050$ | $0\text{ a }15\,^\circ\text{C}$ | Piscinas descubiertas en verano, precalentamiento de agua cruda |
| **Plano estándar (pintura negra mate)** | $0{,}75\text{--}0{,}78$ | $4{,}5\text{--}6{,}0$ | $0{,}020$ | $20\text{ a }45\,^\circ\text{C}$ | Agua caliente en climas templados |
| **Plano selectivo (revestimiento TiNOX)** | $0{,}78\text{--}0{,}83$ | $3{,}2\text{--}4{,}0$ | $0{,}012$ | $30\text{ a }65\,^\circ\text{C}$ | Agua caliente sanitaria todo el año y apoyo a calefacción |
| **Tubos de vacío (Heat Pipe)** | $0{,}68\text{--}0{,}74$ | $1{,}2\text{--}1{,}8$ | $0{,}006$ | $50\text{ a }110\,^\circ\text{C}$ | Climas fríos de invierno, apoyo a calefacción y procesos industriales |

La comparativa revela que las esteras no acristaladas poseen la mayor eficiencia óptica inicial ($\eta_0 \approx 88\%$) porque no sufren reflejos del vidrio; sin embargo, al carecer de aislamiento, su rendimiento colapsa si el agua está más caliente que el aire. Por contra, los tubos de vacío tienen una curva de pérdidas sumamente plana ($a_1 \le 1{,}8$), conservando un rendimiento excepcional incluso con temperaturas bajo cero.

## Física del absorbedor: capas selectivas frente a pintura negra mate

La calidad del absorbedor se rige por dos parámetros de radiación:
1. **Coeficiente de absorción solar ($\alpha$):** Fracción de radiación de onda corta solar (0,3 a 2,5 µm) que capta la chapa.
2. **Coeficiente de emisión térmica ($\epsilon$):** Fracción de radiación infrarroja de onda larga (2,5 a 25 µm) que emite la chapa caliente hacia el vidrio.

- **Pintura negra mate convencional:** Proporciona buena absortancia ($\alpha \approx 0{,}90\text{--}0{,}93$), pero su emisividad térmica es igualmente elevada ($\epsilon \approx 0{,}85\text{--}0{,}90$). Al calentarse, la chapa irradia grandes cantidades de calor hacia el vidrio exterior, que se escapa al ambiente.
- **Tratamientos superficiales selectivos (como TiNOX o Cromo Negro):** Depositados al vacío (PVD), alcanzan $\alpha \ge 0{,}95$ manteniendo la emisividad por debajo de $\epsilon \le 0{,}05$. Funcionan como una auténtica trampa energética: absorben la luz, pero impiden físicamente que el metal emita radiación térmica infrarroja al exterior.

## Análisis de la conversión de radiadores de calefacción usados

Una práctica habitual en autoconstrucción es utilizar un radiador de chapa de acero de desguace como absorbedor dentro de una caja acristalada:

### Ventajas mecánicas
- **Gran superficie de intercambio:** El agua circula por canales embutidos en toda la chapa, asegurando un coeficiente de convección interno excelente.
- **Resistencia a presión:** Están diseñados de fábrica para presiones de servicio de 6 a 10 bar.

### Desventajas e inconvenientes de ingeniería
- **Elevado volumen de fluido (alta inercia térmica):** Un radiador plano estándar ($1000 \times 600\text{ mm}$, Tipo 11) alberga de 4 a 7 litros de agua. Un colector comercial de cobre con la misma superficie contiene menos de 1,2 litros. Esta masa de agua tan grande tarda muchísimo tiempo en calentarse en días con intervalos nubosos y consume gran parte de la energía solar solo en calentarse a sí misma.
- **Corrosión acelerada por oxígeno disuelto:** Los radiadores de acero dulce están concebidos para circuitos cerrados con agua desaireada. Si se hace circular agua corriente potable cargada de oxígeno disuelto, la chapa de 1,2 mm se oxidará y perforará en pocos meses. **Un radiador solo puede operar en un circuito primario cerrado con glicol solar y un serpentín intercambiador.**
- **Sobrecarga de peso:** Un radiador de acero lleno de agua pesa entre 30 y 45 kg por metro cuadrado (sin contar cajón ni vidrio), obligando a verificar la resistencia estructural de la cubierta.

## Hidráulica de campos de colectores: conexión Tichelmann

Al conectar varios colectores en paralelo, el fluido tiende a tomar el camino más corto. El primer colector recibe un caudal excesivo, mientras que los más alejados se quedan sin flujo y hierven en estancamiento.

El conexionado en batería debe realizarse bajo el **principio de Tichelmann (retorno invertido)**:
- La longitud total combinada del ramal de ida y de retorno es estrictamente la misma para cada colector del grupo.
- La pérdida de carga hidráulica se equilibra automáticamente en todas las ramas, garantizando un caudal homogéneo sin necesidad de instalar complejas válvulas de equilibrado manuales.

El caudal de diseño estándar en colectores planos oscila entre **$30\text{ y }50\text{ L/(h}\cdot\text{m}^2)$** en régimen convencional (*High-Flow*), o entre **$12\text{ y }20\text{ L/(h}\cdot\text{m}^2)$** para carga estratificada lenta (*Low-Flow*).

## Guía práctica: dimensionamiento, construcción y puesta en marcha

1. **Definir la demanda térmica:** Calcule entre $1{,}0\text{ y }1{,}5\text{ m}^2$ de superficie captadora por usuario para agua caliente sanitaria (ACS).
2. **Fabricar el cajón estanco:** Emplee perfiles de aluminio extrusionado o chapa de acero galvanizado de 80–100 mm de profundidad con chapa posterior de cierre en aluminio.
3. **Instalar aislamiento térmico resistente a altas temperaturas:** Forre el fondo con 40–50 mm de lana de roca de alta densidad ($\ge 60\text{ kg/m}^3$) con papel de aluminio y los laterales con 20 mm, apta para resistir 200 °C de estancamiento continuo.
4. **Armar el absorbedor:** Monte una parrilla de tubos de cobre (tubos verticales de 8–10 mm cada 100 mm soldados con soldadura fuerte a colectores horizontales de 22 mm). Si reutiliza un radiador de acero, límpielo a fondo eliminando aceites y óxidos internos.
5. **Aplicar la pintura del absorbedor:** Pinte con pintura negra mate anticalórica para colectores solares. Seque y cure al sol durante al menos 48 horas antes de colocar el vidrio.
6. **Montar el acristalamiento:** Instale vidrio solar templado bajo en hierro de 3,2 o 4 mm (transmisión $\ge 91\%$). Asiente el cristal en perfiles perimetrales de goma EPDM resistentes a UV con 4 mm de holgura perimetral.
7. **Prueba de estanqueidad en frío:** Antes de cerrar la caja con el vidrio, presurice el circuito de tuberías con agua a 1,5 veces la presión de trabajo (al menos 6 bar durante 60 minutos) y verifique la ausencia de fugas.
8. **Orificios de ventilación y purga de condensados:** Realice dos taladros de 5 mm en la parte inferior del marco protegidos con malla de acero inoxidable para evacuar la condensación interna.
9. **Instalar el grupo de seguridad:** Conecte un vaso de expansión solar tarado a $P_0 = P_{\text{estática}} + 0{,}3\text{ bar}$, una válvula de seguridad de 6 bar y un purgador automático dotado de válvula de corte manual (que se cerrará tras el llenado).
10. **Ensayo previo en tierra:** Verifique el colector en el suelo en un circuito provisional abierto con bomba de 12 V antes de subirlo al tejado para comprobar el salto térmico y las dilataciones.

## Matriz de diagnóstico y solución de averías

| Síntoma | Causa raíz | Medida correctora |
| --- | --- | --- |
| **La válvula de seguridad expulsa glicol en pleno mediodía** | Vaso de expansión infradimensionado, perforado o con presión de precarga desajustada. | Comprobar y presurizar la cámara de aire ($P_0 = P_{\text{estática}} + 0{,}3\text{ bar}$) o ampliar el vaso al 100 % del volumen del colector. |
| **El colector está hirviendo pero el agua del acumulador no sube** | Bolsa de aire retenida en las tuberías o bomba en cavitación por bolsa de vapor. | Purgar el circuito con estación de llenado a presión y reajustar la presión de servicio a 2,0–2,5 bar. |
| **El fluido solar adquiere color oscuro y olor acre ácido (pH < 7)** | Craqueo térmico del propilenglicol tras episodios reiterados de estancamiento severo. | Vaciar, lavar la instalación con agua neutra y rellenar con propilenglicol solar nuevo con inhibidores. |
| **Fugas por perforación en radiador de calefacción reutilizado** | Corrosión por aire disuelto en circuito abierto o corrosión galvánica con tubos de cobre. | Sustituir el radiador; colocar manguitos dieléctricos y operar estrictamente en circuito cerrado estanco. |
| **El vidrio permanece permanentemente empañado por dentro** | Orificios de drenaje del marco obturados o juntas de EPDM perimetrales deterioradas. | Desobstruir las ranuras de desagüe inferiores y renovar las juntas de estanqueidad de EPDM. |

## Contexto histórico: el colector de William J. Bailey (1908)

El aprovechamiento del calor solar dio sus primeros pasos con la caja térmica (*hot box*) de Horace-Bénédict de Saussure (**1767**) en Suiza y el calentador solar comercial patentado por Clarence Kemp (*Climax*, **1891**) en Baltimore. Sin embargo, el diseño de Kemp situaba pesados depósitos cilíndricos negros directamente dentro de la caja de cristal en el tejado, perdiendo todo el calor acumulado durante las noches frías.

El salto técnico definitivo lo protagonizó en **1908 en Monrovia (California)** el ingeniero **William J. Bailey**:
1. **Colector plano ligero de bajo volumen:** Bailey independizó la captación del almacenamiento. Construyó un cajón de madera aislado y acristalado que contenía un serpentín de tubos de cobre soldados a una chapa de cobre. Este colector albergaba una cantidad mínima de agua, respondiendo y calentándose a los pocos minutos del amanecer.
2. **Depósito acumulador separado y aislado:** Bailey trasladó el tanque al desván por encima del panel, aislándolo con virutas y conectándolo mediante tuberías de termosifón. El agua caliente ascendía por flotabilidad al depósito, donde se conservaba caliente toda la noche.

Comercializado bajo la legendaria marca *Day and Night Solar Water Heater*, el colector de Bailey de 1908 estableció el diseño estructural de absorbedor de cobre en caja aislada que sigue constituyendo la arquitectura estándar de la energía solar térmica en todo el mundo.

## Fuentes

- [U.S. Department of Energy — The History of Solar](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [ICC-SRCC — Solar Thermal Standards (ICC 901/SRCC 100)](https://solar-rating.org/standards-specs/standards/)
- [ICC-SRCC — Understanding OG-100 Collector Ratings](https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/)
- [ICC-SRCC — Solar Thermal Product and Collector Types](https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/)
- [FSEC/UCF — Solar Certification](https://energyresearch.ucf.edu/solar-certification/)
- [IEA Solar Heating & Cooling — Solar Heat Worldwide](https://www.iea-shc.org/publications-category?CategoryID=101)
- [DOE Building Science Education — Thermosiphon Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
