---
title: "Panel solar DIY: física de células fotovoltaicas, soldadura y seguridad"
slug: "es-panel-solar-diy"
conceptId: "solarni-panel-diy"
description: "Cómo ensamblar un pequeño módulo fotovoltaico de silicio cristalino a partir de células individuales. Circuito equivalente, soldadura de cintas, prevención de puntos calientes y ensayo I-V."
excerpt: "Una célula solar desnuda es una oblea semiconductora muy frágil. Descubra la física de las series de células, la metalurgia de la soldadura, la protección con diodos de baipás y las diferencias con un panel de tejado homologado."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 1954
yearDisplay: "1954 — Bell Laboratories demuestra en Estados Unidos la primera célula solar de silicio práctica; un hito de la línea de módulos FV de silicio cristalino, no el comienzo de todos los dispositivos fotovoltaicos"
region: "North America"
country: "United States"
originDisplay: "Estados Unidos — la demostración de Bell Laboratories de una célula práctica de silicio en 1954 es el hito histórico usado aquí; el efecto fotovoltaico y dispositivos anteriores tienen una historia internacional más amplia"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construcción", "energía", "solar FV", "módulo fotovoltaico", "solar DIY"]
coverImage: "/images/es/lab/gradnja-energija/es-panel-solar-diy/cover.webp"
coverImageAlt: "Ilustración de panel solar"
gallery: []
sources:
  - title: "U.S. Department of Energy — Solar Photovoltaic Manufacturing Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics"
  - title: "U.S. Department of Energy — Solar Photovoltaic Cell Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics"
  - title: "IEC 61215-1:2021 — Terrestrial PV Module Design Qualification and Type Approval"
    url: "https://webstore.iec.ch/en/publication/61345"
  - title: "IEC 61730-1:2023 — Photovoltaic Module Safety Qualification"
    url: "https://webstore.iec.ch/en/publication/59803"
  - title: "NREL — Aging Gracefully: Extending the Lifetime of Solar Modules"
    url: "https://www.nlr.gov/news/detail/features/2022/aging-gracefully-how-nrel-is-extending-the-lifetime-of-solar-modules"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "APS — April 25, 1954: Bell Labs Demonstrates the First Practical Silicon Solar Cell"
    url: "https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell"
  - title: "IEA PVPS — Review of Failures of Photovoltaic Modules (2014)"
    url: "https://iea-pvps.org/wp-content/uploads/2020/01/IEA-PVPS_T13-01_2014_Review_of_Failures_of_Photovoltaic_Modules_Final.pdf"
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "5Zy3ELxwdtE"
  title: "DIY Monocrystalline Solar Panel: Tabbing and Assembly"
  description: "Vídeo enlazado sobre el ensamblaje de células solares en un pequeño módulo fotovoltaico artesanal; no se han verificado de forma independiente las tomas originales, el autor ni los pasos. Soldadura, averías eléctricas, intemperie e incendio exigen medidas de protección. El vídeo no certifica la seguridad ni la aptitud para cubiertas."
  url: "https://www.youtube.com/watch?v=5Zy3ELxwdtE"
readTime: 12
related: ["3d-stampani-solarni-tracker", "tesla-powerwall"]
---

<aside class="article-warning" role="note">
**Advertencias críticas sobre arcos eléctricos en corriente continua (CC), incendios y degradación química:**
1. **Peligro mortal de arco eléctrico mantenido en CC (DC Arc Fault):** A diferencia de la corriente alterna (CA), que pasa por cero 100 veces por segundo extinguiendo los arcos eléctricos de forma natural, la corriente continua (CC) de las células solares mantiene un arco de plasma continuo y de altísima temperatura cuando la tensión del ramal supera los 30–50 V CC. El arco alcanza temperaturas superiores a 3.000 °C. Una soldadura defectuosa, una célula microfisurada o una conexión suelta bajo carga provocarán un incendio inmediato en estructuras de madera o polímeros. Mantenga los módulos artesanales estrictamente en tensiones de seguridad extrabajas (por debajo de 24 V CC).
2. **Destrucción de contactos por fundentes ácidos:** Queda terminantemente prohibido usar pastas decapantes de fontanería o flux ácidos. El residuo ácido ataca por corrosión galvánica las pistas de plata (*busbars*) destruyendo la continuidad en pocas semanas. Emplee exclusivamente fundente de colofonia ligeramente activada de tipo «no-clean» (RMA). Regule la estación de soldadura entre 320 °C y 340 °C: un calor excesivo o un contacto superior a 2–3 segundos causará la fractura por choque térmico del frágil cristal de silicio de 180 µm.
3. **Amarilleamiento de resinas no aptas:** No encapsule células con resina de poliéster para carrocerías, epoxi doméstico ni silicona que desprenda ácido acético al curar. El ácido acético corroe la metalización, mientras que los epoxis sin bloqueadores de radiación ultravioleta se vuelven opacos y pardos en 6 a 12 meses. Utilice láminas de EVA solar para laminación, elastómeros POE o silicona óptica bicomponente (Sylgard 184).
</aside>

Una célula solar individual de silicio cristalino es una pieza de física del estado sólido asombrosa, pero de una fragilidad extrema. Con un espesor de solo 0,16 a 0,18 mm, se quiebra con una ligera torsión y genera una modesta tensión de circuito abierto de apenas 0,58 a 0,62 V a pleno sol.

Para transformar estas láminas quebradizas en una fuente eléctrica útil, se interconectan y encapsulan en un **módulo fotovoltaico (panel)**. La construcción de un pequeño panel solar artesanal es una lección magistral de física de semiconductores, metalurgia de soldadura y resistencia de materiales. Su cometido no es competir con paneles industriales de tejado, sino comprender a fondo las limitaciones y protecciones del dispositivo.

## Física fotovoltaica: unión p-n y circuito equivalente

La célula solar se basa en el efecto fotovoltaico dentro de una unión p-n de silicio. Cuando un fotón solar con energía superior a la banda prohibida del silicio ($E_g \approx 1{,}12\text{ eV}$) choca contra la red cristalina, excita un electrón hacia la banda de conducción, creando un par electrón-hueco. El campo eléctrico permanente de la zona de agotamiento separa las cargas, orientando los electrones hacia el contacto frontal negativo y los huecos hacia el contacto posterior positivo.

El comportamiento real de la célula bajo carga se describe mediante el circuito equivalente de un diodo:

$$I = I_{ph} - I_0 \cdot \left[ \exp\left(\frac{q \cdot (V + I \cdot R_s)}{n \cdot k \cdot T}\right) - 1 \right] - \frac{V + I \cdot R_s}{R_{sh}}$$

Donde:
- $I_{ph}$ — fotocorriente generada, directamente proporcional a la radiación solar ($\text{A}$),
- $I_0$ — corriente de saturación inversa del diodo en oscuridad ($\text{A}$),
- $q$ — carga elemental del electrón ($1{,}602 \times 10^{-19}\text{ C}$),
- $V$ e $I$ — tensión en bornes e intensidad de salida,
- $R_s$ — resistencia interna en serie (silicio, pistas colectoras y soldaduras; debe ser mínima, idealmente $< 0{,}01\ \Omega$),
- $R_{sh}$ — resistencia en derivación o shunt (fugas de corriente en los bordes de la oblea; debe ser muy alta, idealmente $> 1.000\ \Omega$),
- $n$ — factor de idealidad del diodo ($1{,}0\text{--}1{,}5$),
- $k$ — constante de Boltzmann ($1{,}381 \times 10^{-23}\text{ J/K}$),
- $T$ — temperatura absoluta de la unión ($\text{K}$).

### La servidumbre del emparejamiento en serie

Cuando las células se conectan en serie (*string*) para elevar la tensión de trabajo ($V_{\text{ramal}} = \sum V_i$), **la misma corriente eléctrica tiene que atravesar obligatoriamente todas las células de la hilera**.

Si conecta 35 células excelentes con una corriente de $5{,}0\text{ A}$ junto con una sola célula defectuosa o agrietada que solo pueda conducir $3{,}5\text{ A}$, toda la hilera quedará estrangulada a $3{,}5\text{ A}$. La célula más débil actúa como un cuello de botella, desperdiciando un tercio de la energía de todo el panel.

## El fenómeno de los puntos calientes (Hot-Spots) y diodos de baipás

El mayor peligro operativo en paneles con células en serie sobreviene cuando una única célula queda parcialmente ensombrecida por una hoja, suciedad o excrementos de ave:

1. **Polarización inversa:** La célula ensombrecida no puede generar fotocorriente. Sin embargo, las demás células iluminadas continúan forzando la corriente del circuito a través de ella. Para que la corriente circule, la tensión en la célula sombreada se invierte bruscamente: pasa a estar polarizada en inversa y se transforma de generador en una **resistencia pura consumidora de potencia**.
2. **Destrucción térmica:** Toda la energía eléctrica generada por las células sanas del ramal se disipa en esa pequeña célula obstruida:

   $$P_{\text{dis}} = I_{\text{ramal}} \cdot |V_{\text{inversa}}|$$

   En una hilera de 36 células, esta disipación puede alcanzar entre 15 y 25 W concentrados en la superficie de la palma de una mano. La temperatura local asciende a **150 °C–200 °C**, creando un **punto caliente (hot-spot)**. El calor quema el encapsulante, fractura el silicio por gradiente térmico y puede llegar a perforar la lámina trasera, desatando un incendio.
3. **Protección mediante diodos de baipás (Bypass):** Los módulos comerciales integran diodos Schottky conectados en antiparalelo con grupos de 18 a 24 células. Cuando una célula se bloquea, el diodo entra en conducción y desvía la corriente protegiendo a la célula sombreada. En módulos educativos caseros es preceptivo instalar diodos de protección en la caja de conexiones para evitar la destrucción del circuito.

## Metalurgia de la soldadura: Tabbing y Stringing

La interconexión requiere dos pasos: *tabbing* (soldar cinta de cobre plana a las pistas conductoras frontales) y *stringing* (unir la cara posterior de una célula con la delantera de la siguiente):

```
Conexión en serie (Stringing):
       [Cara frontal (-)]                          [Cara frontal (-)]
+-----------------------------+             +-----------------------------+
|          CÉLULA 1           |             |          CÉLULA 2           |
+-----------------------------+             +-----------------------------+
       [Cara dorsal (+)]                           [Cara dorsal (+)]
              \                                           \
               \==== Cinta tabbing desde cara dorsal 1 ====> suelda a frontal 2
```

### Reglas para soldar sin fracturas
- **Cinta de interconexión (Tabbing wire):** Utilice cinta plana de cobre recocido (ancho 1,6–2,0 mm, espesor 0,15–0,20 mm) con un baño homogéneo de estaño-plomo (60/40) o sin plomo (Sn/Ag/Cu). No use hilo cilíndrico, pues crea tensiones mecánicas puntuales que parten la célula.
- **Fundente RMA:** Aplique una línea fina y continua de fundente de colofonia ligeramente activada mediante un rotulador de flux.
- **Técnica del soldador:** Mantenga la punta biselada a 330 °C. Desplace la punta suavemente sobre la cinta a una velocidad uniforme de 1 cm por segundo sin ejercer presión vertical. El estaño debe fundirse de inmediato con brillo metálico uniforme.

## Estructura laminar del módulo y encapsulado

Un módulo resistente y duradero se compone de capas laminadas térmicamente:

1. **Vidrio frontal templado (3,2 mm):** Vidrio solar bajo en hierro con textura antirreflectante. El vidrio de ventana común no es apto, pues sus óxidos de hierro absorben hasta un 10 % de los fotones.
2. **Encapsulante superior (EVA / POE):** Lámina de etileno vinil acetato (0,45 mm). Bajo vacío a 145–150 °C, el polímero se funde, entrecruza y queda totalmente transparente.
3. **Circuito de células solares soldado.**
4. **Encapsulante inferior (EVA / POE).**
5. **Lámina posterior de protección (Backsheet):** Laminado multicapa aislante (Tedlar/PET/Tedlar) que aísla hasta 1.000 V CC e impide la entrada de vapor de agua.
6. **Marco de aluminio y sellado EPDM:** Proporciona rigidez estructural y estanqueidad.

## Caracterización eléctrica: curvas I-V y factor de forma

La respuesta de salida del panel se determina trazando su curva Corriente-Tensión (I-V) en Condiciones Estándar de Medida (STC: $1.000\text{ W/m}^2$, $25\,^\circ\text{C}$ en célula, masa de aire AM 1,5):

- **Tensión de circuito abierto ($V_{oc}$):** Tensión máxima en bornes sin carga ($I = 0$), alrededor de $0{,}58\text{--}0{,}64\text{ V}$ por célula.
- **Corriente de cortocircuito ($I_{sc}$):** Intensidad cuando los terminales están unidos ($V = 0$), proporcional a la insolación (típicamente $30\text{--}38\text{ mA/cm}^2$).
- **Punto de máxima potencia (MPP):** Par de valores ($V_{mp}, I_{mp}$) donde la potencia entregada es máxima: $P_{mp} = V_{mp} \cdot I_{mp}$.
- **Factor de forma (Fill Factor — FF):** Parámetro de calidad de la unión p-n:

  $$FF = \frac{V_{mp} \cdot I_{mp}}{V_{oc} \cdot I_{sc}}$$

Un panel de alta calidad tiene un $FF$ entre 0,75 y 0,82. Valores inferiores a 0,65 delatan resistencias en serie elevadas por soldaduras defectuosas.

## Guía paso a paso: fabricación de un módulo educativo de baja tensión

Protocolo para construir un panel seguro de 12 células en serie (tensión nominal aprox. 6 V, $V_{oc} \approx 7{,}2\text{ V}$):

1. **Inspección de obleas:** Seleccione 12 células monocristalinas de características eléctricas coincidentes. Descarte obleas con microfisuras bajo luz rasante.
2. **Cortar la cinta de tabbing:** Corte tramos con una longitud igual al doble de la dimensión de la célula más 5 mm para holgura de dilatación.
3. **Soldadura frontal:** Aplique flux y suelde la cinta a 330 °C a lo largo de las pistas frontales de cada oblea con un avance suave y constante.
4. **Montaje de las hileras:** Coloque las células sobre una plantilla manteniendo 2–3 mm de holgura. Suelde las cintas de la cara frontal de la primera célula a los contactos dorsales de la siguiente, creando dos hileras de 6 células.
5. **Verificación intermedia:** Exponga cada hilera al sol y mida con un multímetro la tensión de circuito abierto ($V_{oc} \approx 3{,}6\text{ V}$).
6. **Interconexión de ramales:** Una las hileras en serie mediante cinta ancha de cobre de 5 mm y suelde los conductores de salida.
7. **Preparación del vidrio y encapsulado:** Limpie el vidrio solar con alcohol isopropílico. En entornos artesanales sin laminador térmico de vacío, utilice silicona óptica bicomponente (Sylgard 184 o gel solar).
8. **Vertido y curado:** Vierta la silicona desgasificada sobre el circuito asegurando la ausencia de burbujas de aire bajo el silicio. Deje curar a temperatura ambiente durante 24 horas.
9. **Caja de conexiones y diodo de protección:** Instale en la trasera una caja estanca protegida contra UV. Suelde un diodo Schottky en antiparalelo y fije los prensaestopas de salida.
10. **Ensayo de carga y curva I-V:** Conecte el módulo a un reóstato variable y multímetros bajo el sol de mediodía. Mida la corriente y tensión a diferentes resistencias para graficar la curva I-V y deducir la potencia pico real ($P_{mp}$).

## Matriz de diagnóstico y solución de anomalías

| Síntoma observado | Causa raíz | Intervención técnica |
| --- | --- | --- |
| **Tensión $V_{oc}$ normal, pero la corriente cae a cero con carga** | Soldadura fría o cinta fracturada que se abre por dilatación térmica al circular corriente. | Inspeccionar con cámara termográfica bajo carga; la soldadura defectuosa brillará como un punto caliente. |
| **Quemadura focalizada y ampolla marrón en una célula (hot-spot)** | Célula ensombrecida o fisurada operando en polarización inversa. | Montar diodos Schottky de baipás en la caja de conexiones; retirar sombras o reemplazar la célula dañada. |
| **El encapsulante amarillea y pierde brillo a los pocos meses** | Resina epoxi no apta para intemperie o silicona acética empleada en el montaje. | Módulo inservible. Para futuras fabricaciones emplear exclusivamente EVA solar o silicona óptica (Sylgard 184). |
| **Líneas blancas («huellas de caracol») en las pistas de plata** | Infiltración de humedad ambiental que reacciona con la plata formando carbonato de plata. | Reforzar el sellado perimetral con elastómero EPDM y verificar la impermeabilidad del fondo. |
| **Corriente de salida un 30–50 % inferior a la etiqueta de las células** | Célula débil en serie estrangulando el ramal, o alta resistencia en soldaduras. | Probar y seleccionar individualmente las células antes de proceder a la soldadura definitiva. |

## Contexto histórico: Bell Laboratories y el hito de 1954

Aunque el efecto fotovoltaico fue descubierto en **1839** por Alexandre-Edmond Becquerel y Charles Fritts construyó células de selenio en 1883 con rendimientos inferiores al 1 %, la era de la energía solar de silicio nació en **1954**.

En los **Laboratorios Bell en Murray Hill (Nueva Jersey, EE. UU.)**, el físico **Gerald Pearson**, el químico **Calvin Fuller** y el ingeniero **Daryl Chapin** fabricaron la primera unión p-n funcional en silicio monocristalino mediante difusión de boro en obleas de silicio tipo n.

El **25 de abril de 1954**, los Laboratorios Bell presentaron públicamente su batería solar de silicio, alcanzando un rendimiento del **6 %** (posteriormente mejorado al 11 %). Aquella célula generó energía suficiente para hacer girar una pequeña noria de juguete y alimentar un transmisor de radio.

Aquel hito estableció la arquitectura semiconductora de silicio cristalino con contactos metálicos que suministra hoy en día la práctica totalidad de la energía fotovoltaica instalada en el planeta.

## Fuentes

- [U.S. Department of Energy — Solar Photovoltaic Manufacturing Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics)
- [U.S. Department of Energy — Solar Photovoltaic Cell Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics)
- [IEC 61215-1:2021 — Terrestrial PV Module Design Qualification and Type Approval](https://webstore.iec.ch/en/publication/61345)
- [IEC 61730-1:2023 — Photovoltaic Module Safety Qualification](https://webstore.iec.ch/en/publication/59803)
- [NREL — Aging Gracefully: Extending the Lifetime of Solar Modules](https://www.nlr.gov/news/detail/features/2022/aging-gracefully-how-nrel-is-extending-the-lifetime-of-solar-modules)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [APS — April 25, 1954: Bell Labs Demonstrates the First Practical Silicon Solar Cell](https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell)
- [IEA PVPS — Review of Failures of Photovoltaic Modules (2014)](https://iea-pvps.org/wp-content/uploads/2020/01/IEA-PVPS_T13-01_2014_Review_of_Failures_of_Photovoltaic_Modules_Final.pdf)
