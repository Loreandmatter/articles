---
title: "Calentador solar por termosifón: física del flujo, dimensionado y seguridad"
slug: "es-calentador-de-agua-solar"
conceptId: "solarni-bojler"
description: "Cómo un calentador solar por termosifón calienta agua sin bombas mediante diferencias de densidad. Cálculo del empuje de flotabilidad, protección antihielo, estancamiento y prevención de escaldaduras."
excerpt: "El calentador solar por termosifón aprovecha la circulación natural por empuje térmico. Descubra cómo la geometría de elevación, las válvulas mezcladoras termostáticas y el control de estancamiento garantizan un funcionamiento seguro."
legacyCategory: "nauka-otkrica"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2003
yearDisplay: "2003 — contexto documentado NREL/PNNL de calentamiento solar de agua y termosifones; no es una atribución de origen exclusivo"
region: "North America"
country: "United States"
originDisplay: "United States — contexto documentado NREL/PNNL de agua caliente solar; los sistemas por termosifón tienen una historia internacional anterior"
originBasis: "documented-context"
originCountries: ["United States"]
tags: ["ciencia", "conocimiento", "métodos modernos", "energía solar térmica", "termosifón", "energía", "seguridad"]
coverImage: "/images/es/lab/gradnja-energija/es-calentador-de-agua-solar/cover.webp"
coverImageAlt: "Calentador solar de agua por termosifón"
gallery: []
related: ["termo-sifon"]
sources:
  - title: "DOE — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "DOE — Estimating Cost and Energy Efficiency of a Solar Water Heater"
    url: "https://www.energy.gov/cmei/systems/homeowners-guide-solar"
  - title: "FSEC (University of Central Florida) — Solar Water Heating System Types"
    url: "https://publications.energyresearch.ucf.edu/wp-content/uploads/2018/06/FSEC-EN-5-83.pdf"
  - title: "DOE — Solar Water Heating System Maintenance and Repair"
    url: "https://www.energy.gov/cmei/femp/equipment-operations-and-maintenance-summaries"
  - title: "PNNL Building America Solution Center — Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
language: "es"
dateCreated: "2026-06-23T23:22:55.349Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "eDj6TjqWfv8"
  title: "Working of an Evacuated Tube Solar Water Heater"
  description: "Vídeo enlazado sobre colectores solares de tubos de vacío y circulación por termosifón; las grabaciones, el montaje y los resultados no se han verificado de forma independiente. Altas temperaturas, dilatación térmica, sobrepresión, riesgo de heladas y sobrecargas en cubierta exigen cálculo profesional."
  url: "https://www.youtube.com/watch?v=eDj6TjqWfv8"
featured: false
readTime: 11
howToHeading: "Protocolo práctico para una instalación segura del termosifón"
---

<aside class="article-warning" role="note">
**Avisos críticos de seguridad para sistemas solares térmicos:**
1. **Peligro grave de quemaduras por escaldadura (agua hasta 90 °C):** Los colectores solares calientan el agua en días soleados de verano muy por encima del umbral de seguridad. El agua a 60 °C provoca quemaduras de tercer grado en 5 segundos; a 68 °C, en menos de un segundo. Es preceptivo instalar una **válvula mezcladora termostática (antiescaldamiento)** a la salida del depósito: mezcla de forma automática agua fría de la red para limitar el agua caliente en grifos a unos seguros 48–50 °C.
2. **Presión, estancamiento y vaporización:** Cuando cesa el consumo de agua caliente (por ejemplo, en vacaciones estivales), el colector entra en estancamiento: el fluido hierve y genera vapor a alta presión. El circuito debe contar con una válvula combinada de alivio de temperatura y presión (válvula T&P calibrada a 99 °C y 6–10 bar) con descarga rígida de cobre conducida a desagüe. Jamás tapone ni anule una válvula de seguridad.
3. **Sobrecarga estructural sobre tejados:** Un calentador termosifónico de 300 litros lleno de agua pesa entre **400 kg y 450 kg** junto a su estructura y paneles. Antes del montaje, un arquitecto o calculista debe certificar la capacidad portante de vigas y cerchas, así como la resistencia a vientos huracanados.
</aside>

Un calentador solar por termosifón es una de las aplicaciones más limpias y eficientes de la termodinámica aplicada a la vivienda: suministra cientos de litros de agua caliente sanitaria utilizando exclusivamente la radiación solar y la gravedad, prescindiendo por completo de bombas circuladoras, electrónica de control y consumo eléctrico de red.

Sin embargo, la sencillez conceptual del principio de funcionamiento induce a menudo al grave error de considerarlo un simple montaje de fontanería para aficionados. En la realidad física, la presión motriz por empuje que impulsa el fluido a través de un circuito termosifónico es diminuta — habitualmente inferior a 200 Pascales. El menor defecto de pendiente, un codo estrangulado o un trazado horizontal inadecuado pueden detener el flujo por tapón de aire, sobrecalentar el captador o reventar las tuberías de cobre por congelación en invierno.

Para comprender el principio general de circulación por flotabilidad y sus límites más allá del calentamiento solar de agua, consulte [la guía del termosifón](/es/lore/construccion-energia/es-termo-sifon/).

## Física de la circulación por termosifón

El termosifón se rige por la variación de la densidad del fluido en función de la temperatura, fenómeno analizado en mecánica de fluidos mediante la **aproximación de Boussinesq**.

Cuando los rayos solares inciden sobre la placa absorbedora del colector, el calor se transfiere por conducción al fluido contenido en los tubos de cobre. El agua se dilata y su densidad volumétrica disminuye:

$$\Delta \rho = \rho_{\text{frío}} - \rho_{\text{caliente}} = \rho_0 \beta \Delta T$$

donde $\beta$ es el coeficiente de dilatación térmica volumétrica del agua ($\beta \approx 3{,}5 \times 10^{-4} \text{ K}^{-1}$ a 50 °C) y $\Delta T$ es la diferencia de temperatura entre la entrada y la salida del captador.

El fluido más caliente y ligero asciende por convección natural a través de la tubería de ida (*riser*), mientras que el agua más fría y densa del fondo del depósito desciende por gravedad por el conducto de retorno (*downcomer*) para ocupar su lugar.

La presión motriz total por empuje térmico ($\Delta P_{\text{empuje}}$) en el circuito cerrado depende directamente de la distancia vertical ($\Delta H$) entre el centro térmico del colector y el del acumulador:

$$\Delta P_{\text{empuje}} = g \cdot \Delta \rho \cdot \Delta H = g \cdot \rho_0 \beta \Delta T \cdot \Delta H$$

Con un salto térmico de trabajo de $\Delta T = 20 \text{ °C}$ y un desnivel vertical de $\Delta H = 1{,}0 \text{ m}$, la presión motriz generada es sumamente reducida:

$$\Delta P_{\text{empuje}} \approx 9{,}81 \times 7 \times 1{,}0 \approx 70 \text{ Pa} \quad (0{,}7 \text{ mbar})$$

Esta pequeña magnitud impone una regla constructiva innegociable: **la pérdida de carga hidráulica por fricción en las tuberías debe ser inferior a este empuje mínimo**. Por este motivo, una instalación termosifónica exige:
- Diámetros de tubería generosos (cobre de diámetro interior mínimo $\ge 18\text{--}22\text{ mm}$ o 3/4" a 1").
- Curvas suaves a 45° en lugar de codos cerrados a 90°.
- Una pendiente ascendente continua de al menos **1:10 (10 cm de subida por cada metro de longitud)** sin bolsas ni valles, evitando cualquier bolsa de aire que bloquearía la circulación.

### Prevención del termosifón inverso nocturno
Al ocultarse el sol, el colector en el tejado irradia calor hacia el cielo frío nocturno. El agua contenida en él se enfría con rapidez y aumenta de densidad.
Si el depósito acumulador estuviera al mismo nivel o por debajo del colector, el agua fría del captador caería hacia el depósito, desplazando el agua caliente hacia arriba para enfriarse en el tejado. Al amanecer, se habría disipado toda la energía acumulada.

Para evitar este flujo térmico inverso:
- **La base del acumulador debe situarse al menos 300 mm por encima del colector superior**.
- Cuando por razones estéticas o de cubierta plana deba reducirse el perfil, se instala una válvula de retención por clapeta basculante de muy baja resistencia o un bucle de sifón térmico invertido.

## Sistemas directos frente a sistemas indirectos

En función del clima y del peligro de heladas invernales, los equipos termosifónicos se dividen en dos categorías:

| Parámetro técnico | Sistema directo (Circuito abierto) | Sistema indirecto (Circuito cerrado) |
|---|---|---|
| **Fluido circulante** | Agua potable de la red de suministro | Fluido caloportador: mezcla 40/60 de propilenglicol y agua |
| **Intercambiador** | Ninguno; el agua potable circula por los tubos del captador | Envolvente de doble camisa en el depósito o serpentín interior |
| **Protección antihielo** | Nula; el agua congela a 0 °C y revienta los tubos de cobre | Total (hasta -25 °C o -35 °C según el porcentaje de glicol) |
| **Rendimiento térmico** | Ligeramente superior (sin pérdidas de intercambio) | Levemente menor (pérdida del 5–10 % por salto térmico en pared) |
| **Incrustaciones de cal** | Alto riesgo en zonas con aguas duras | Nulo en colector; el circuito primario es hermético |
| **Zona climática** | Exclusivamente zonas tropicales o costeras sin heladas | Climas templados, continentales y zonas de montaña |

En climas con riesgo de heladas, **los sistemas directos representan una temeridad constructiva**. Una sola noche a -3 °C dilata el agua congelada un 9 %, haciendo estallar los colectores de cobre. Para servicio ininterrumpido en climas templados es indispensable un circuito indirecto estanco cargado con **propilenglicol** de grado alimentario atóxico (nunca etilenglicol de automoción, altamente tóxico).

## Estratificación térmica y seguridad biológica (*Legionella*)

En un acumulador vertical, el agua caliente se concentra de forma natural en la parte superior por flotabilidad, mientras el agua fría reposa en la base, formándose una franja de transición térmica acusada: la termoclina.

Proteger esta estratificación es esencial para el rendimiento:
1. El agua fría de reposición se introduce por el fondo mediante difusores que amortiguan la turbulencia del caudal entrante.
2. La toma del colector se extrae de la cota más baja y fría, garantizando el máximo $\Delta T$ y el mayor empuje hidrostático.
3. El suministro de agua caliente de consumo se extrae de la cota superior del depósito.

### Control de la bacteria *Legionella pneumophila*
La bacteria *Legionella* prolifera en aguas templadas estancadas entre **20 °C y 45 °C**, pudiendo ocasionar neumonías graves por inhalación de aerosoles durante la ducha.

Para garantizar la salubridad:
- Durante días soleados de verano, la energía solar sobrecalienta el acumulador por encima de 60 °C, pasteurizando el agua de forma natural.
- En periodos invernales nublados continuados, una resistencia eléctrica o caldera auxiliar en el tercio superior del depósito debe elevar la temperatura a **60 °C** al menos una vez por semana.

## Protocolo práctico para una instalación segura del termosifón

La ejecución en obra requiere una estricta secuencia técnica:

1. **Anclaje a estructura de cubierta:** Fijar los soportes directamente a los pares y vigas maestras del tejado mediante tornillería de acero inoxidable y pasamuros con sellado EPDM estanco. Orientar el captador al Sur geográfico con una inclinación igual a la latitud del lugar + 10° a 15° para maximizar la captación en invierno.
2. **Posicionado del depósito:** Montar el acumulador en la parte superior de la bancada, asegurando que su boca inferior quede como mínimo 30 cm por encima de la salida del colector.
3. **Trazado de tuberías:** Conectar tuberías de cobre con pendiente ascendente continua hacia el acumulador. Aislar todos los tramos exteriores con coquilla de caucho EPDM para alta temperatura (Armaflex Solar, mínimo 19 mm de espesor) protegida frente a radiación solar UV y aves.
4. **Instalación de elementos de seguridad:**
   - Montar válvula de retención y válvula de seguridad de 6 bar en la entrada de agua fría.
   - Instalar una válvula de alivio de temperatura y presión (válvula T&P, 99 °C / 10 bar) en la toma superior del depósito.
   - Acoplar una válvula mezcladora termostática tarada a 48 °C en la salida de agua caliente sanitaria hacia la red doméstica.
5. **Carga y purga del circuito primario (sistemas indirectos):** Llenar el circuito con la mezcla de propilenglicol y agua desmineralizada con bomba manual hasta una presión estática de 1,5 a 2 bar. Purgar todo el aire en el desaireador solar del punto alto y cerrar su llave de aislamiento.
6. **Ensayo de estanqueidad:** Someter la instalación a prueba de presión hidráulica a 1,5 veces la presión de trabajo durante 24 horas antes de precintar el aislamiento.

## Diagnóstico de averías en calentadores por termosifón

| Síntoma | Causa raíz | Intervención requerida |
|---|---|---|
| **El colector quema, pero el depósito permanece frío** | Bolsa de aire en tubería de subida o pendiente ascendente insuficiente | Verificar pendiente (mín. 10 %); purgar a fondo en el purgador superior |
| **El agua está caliente al anochecer y fría al amanecer** | Termosifón inverso nocturno; depósito colocado demasiado bajo respecto al panel | Elevar el depósito 30–40 cm sobre el panel o instalar válvula antirretorno de clapeta |
| **El agua sale hirviendo y despidiendo vapor por los grifos** | Válvula mezcladora termostática ausente o averiada | Instalar o sustituir de urgencia la válvula mezcladora; no usar duchas hasta repararlo |
| **La válvula T&P expulsa agua hirviendo con frecuencia** | Estancamiento solar en ausencias; vaso de expansión sin presión de precarga | Comprobar/presurizar vaso de expansión; cubrir parcialmente los paneles en vacaciones |
| **Rotura de tubos del colector en invierno** | Uso de circuito directo con heladas o degradación del glicol en circuito cerrado | Medir protección con refractómetro (mín. -25 °C); sustituir parrilla de tubos dañada |

## Balance energético y sostenibilidad

En regiones de buena insolación, un equipo termosifónico cubre entre el **65 % y el 80 % de la demanda anual de agua caliente** de una familia de cuatro miembros, ahorrando de 2.000 a 3.000 kWh de electricidad al año.

Su gran ventaja sobre los sistemas forzados radica en su robustez mecánica pasiva: sin bomba que se averíe en un corte eléctrico, sin centralitas que se dañen por rayos y con un consumo eléctrico nulo para su funcionamiento. Con un diseño hidráulico ajustado a las leyes de la flotabilidad y válvulas de seguridad calibradas, el termosifón solar brinda décadas de agua caliente silenciosa, segura y sostenible.
