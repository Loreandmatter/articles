---
slug: "es-chimenea-solar"
conceptId: "solarni-dimnjak"
title: "Chimenea solar: física de flotabilidad, aerodinámica del edificio y enfriamiento pasivo"
description: "Cómo una chimenea solar utiliza el calor solar para potenciar la ventilación natural por tiro térmico. Dinámica de fluidos, plano de presión neutra y seguridad de combustión."
excerpt: "Una chimenea solar es un motor termofluídico integrado en la envolvente del edificio. Descubra cómo las diferencias de densidad, la altura del conducto y la presión del viento generan refrigeración pasiva continua sin electricidad."
coverImage: "/images/es/lore/gradnja-energija/es-chimenea-solar/cover.webp"
coverImageAlt: "Chimenea solar instalada en el tejado de un edificio"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1834
yearDisplay: "1834 · Casa Tabatabaei, Kashan"
region: "Asia"
country: "Iran"
originDisplay: "Kashan, Irán · ejemplo de chimenea solar directamente fechado más antiguo en las fuentes citadas; no es una afirmación sobre su invención"
originCountries: ["Iran"]
originBasis: "documented-context"
originCanonical: true
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 12
tags: ["construcción", "energía", "ventilación natural", "confort térmico", "seguridad", "historia"]
gallery: []
related: ["vetrohvat", "trombov-zid"]
howToHeading: "Paso a paso: dimensionamiento, construcción y puesta en marcha"
video:
  youtubeId: "UpEZHhC5uHA"
  title: "Solarni dimnjak — video prikaz"
  description: "Povezani video o ventilaciji solarnim dimnjakom; originalni snimak, izmereni protok i hlađenje nisu nezavisno provereni. Učinak zavisi od ulaznog i izlaznog toka vazduha, vremena, geometrije i regulacije. Promene pritiska mogu izazvati povrat dimnih gasova, širenje dima, vlagu i nebezbedne prodore kroz krov ili zid; trajna ugradnja zahteva stručni projekat."
  url: "https://www.youtube.com/watch?v=UpEZHhC5uHA"
sources:
  - title: "Solar chimney—A passive strategy for natural ventilation"
    author: "Rakesh Khanal and Chengwang Lei, Energy and Buildings"
    url: "https://doi.org/10.1016/j.enbuild.2011.03.035"
  - title: "Determining the influencing factors on the performance of solar chimney in buildings"
    author: "Long Shi et al., Renewable and Sustainable Energy Reviews"
    url: "https://doi.org/10.1016/j.rser.2018.02.033"
  - title: "Solar Chimney — Enhanced Stack Ventilation"
    author: "Oak Ridge National Laboratory"
    url: "https://www.ornl.gov/publication/solar-chimney-enhanced-stack-ventilation"
  - title: "Lessons from Sustainable and Vernacular Passive Cooling Strategies Used in Traditional Iranian Houses"
    author: "Journal of Sustainability Research"
    url: "https://doi.org/10.20900/jsr20210014"
  - title: "Tabatabaei House, Kashan (1834)"
    author: "Texas Tech University Libraries"
    url: "https://exhibits.lib.ttu.edu/s/haq/item/14156"
  - title: "U.S. EPA — mejores prácticas para la calidad del aire interior en remodelaciones"
    url: "https://www.epa.gov/indoor-air-quality-iaq/best-practices-indoor-air-quality-when-remodeling-your-home"
  - title: "U.S. EPA — calidad del aire interior y entornos exteriores cambiantes"
    url: "https://www.epa.gov/indoor-air-quality-iaq/indoor-air-quality-and-changing-outdoor-environments"
---

<aside class="article-warning" role="note">
**Advertencias críticas de seguridad estructural y presurización del edificio:**
1. **Peligro mortal de tiro invertido de monóxido de carbono (CO):** Una chimenea solar genera una presión negativa continua dentro del edificio. Si en la vivienda existen calderas, calentadores de gas, chimeneas de leña o estufas atmosféricas de tiro natural, la chimenea solar puede vencer el tiro del conducto de humos y arrastrar gases tóxicos directamente hacia las habitaciones. Los tiros atmosféricos convencionales pueden fallar con depresiones de solo 3 a 5 Pa. Instale siempre detectores digitales homologados de monóxido de carbono y proporcione tomas de aire exterior directas y selladas para cada equipo de combustión.
2. **Propagación de fuego y humo:** Un conducto vertical continuo puede actuar como tiro de chimenea acelerando las llamas y los humos tóxicos entre plantas en caso de incendio. En cada penetración de forjados o sectores de incendio, deben instalarse compuertas cortafuegos y cortahumos certificadas con fusible térmico (72 °C).
3. **Hermeticidad, dilatación térmica e impermeabilización:** El interior de la chimenea solar alcanza regularmente entre 70 °C y 85 °C en verano. Los selladores de silicona comunes y las láminas asfálticas se agrietan bajo estas tensiones térmicas cíclicas. Emplee juntas de EPDM para alta temperatura, remates de chapa con holguras de dilatación y vidrio solar templado resistente a choques térmicos.
</aside>

Es fácil visualizar una chimenea solar como un simple conducto pintado de negro adosado a una fachada soleada o al tejado. Sin embargo, en la física de la edificación opera como un **motor térmico termofluídico sin partes móviles**. Su eficacia no depende únicamente de la temperatura alcanzada por el absorbedor, sino del equilibrio hidráulico de toda la edificación.

Cada metro cúbico de aire expulsado por la cubierta debe reponerse desde el exterior. Si el edificio carece de aberturas de admisión bien distribuidas, la chimenea creará una depresión que succionará polvo de cámaras de aire, humedad de sótanos o gases letales de combustión. Una chimenea solar eficiente constituye una cadena aerodinámica continua:

$$\text{Admisión de aire fresco} \longrightarrow \text{Espacio ocupado} \longrightarrow \text{Rejillas de transferencia} \longrightarrow \text{Conducto calentado} \longrightarrow \text{Terminal aspirante en cubierta}$$

Diseñada correctamente, la chimenea solar proporciona renovaciones continuas de aire, purga las capas de aire caliente acumuladas bajo el tejado y reduce drásticamente la carga térmica estival sin consumo de electricidad.

## Física de flotabilidad: cómo la radiación solar mueve el aire

El principio de funcionamiento se basa en el tiro térmico natural generado por las diferencias de densidad entre el aire caliente y el aire fresco. La radiación solar atraviesa el acristalamiento y calienta la placa absorbedora, transfiriendo calor al aire del conducto por convección.

De acuerdo con la ley de los gases ideales, la densidad del aire disminuye con el aumento de la temperatura absoluta ($\rho \propto 1/T$). La columna de aire calentado se vuelve más ligera que el aire ambiente exterior y asciende. Esta diferencia genera una presión estática motriz ($\Delta P$) en la base de la chimenea:

$$\Delta P = g \cdot (\rho_o - \rho_i) \cdot H \approx \rho_0 \cdot g \cdot H \cdot \frac{T_i - T_o}{T_o}$$

Donde:
- $g$ — aceleración de la gravedad ($9{,}81\text{ m/s}^2$),
- $\rho_o$ y $\rho_i$ — densidad del aire exterior y del aire caliente del conducto ($\text{kg/m}^3$),
- $H$ — altura vertical efectiva de la chimenea ($\text{m}$),
- $T_i$ y $T_o$ — temperatura media absoluta dentro del conducto y en el exterior ($\text{K}$).

De esta relación surgen dos reglas fundamentales de diseño:
1. **La altura vertical es prioritaria:** La presión motriz aumenta linealmente con la altura vertical ($H$). Una chimenea vertical de 4 metros genera el doble de tiro teórico que un conducto de 2 metros con el mismo gradiente de temperatura.
2. **Caudal volumétrico útil:** El caudal de aire ventilado ($Q$, en $\text{m}^3\text{/s}$) depende de la presión de tiro y de la resistencia hidráulica total:

$$Q = C_d \cdot A \cdot \sqrt{\frac{2 \cdot \Delta P}{\rho_0}}$$

Donde $C_d$ es el coeficiente de descarga (típicamente $0{,}60\text{--}0{,}65$ para rejillas y aberturas con bordes vivos) y $A$ es el área libre efectiva de paso.

### Relación geométrica óptima entre profundidad y altura

Un error muy común en instalaciones artesanales es construir un conducto demasiado estrecho o excesivamente profundo:
- **Conducto demasiado estrecho (profundidad $< 10\text{ cm}$):** La fricción viscosa con las paredes estrangula el flujo. Las capas límite hidrodinámicas del absorbedor y del vidrio colisionan, generando una caída de presión excesiva.
- **Conducto demasiado profundo (profundidad $> 35\text{--}40\text{ cm}$):** Aparecen bucles de recirculación interna. El aire caliente asciende pegado al absorbedor, pero se enfría al entrar en contacto con el vidrio y cae nuevamente hacia el fondo, creando un torbellino cerrado que bloquea la extracción efectiva.
- **Ventana óptima de diseño:** La relación de profundidad a altura del canal ($W/H$) debe situarse entre **$1:10$ y $1:15$**. Para una chimenea vertical de 3 metros, una profundidad útil de 20 a 30 cm ofrece el máximo rendimiento.

## El plano de presión neutra y la aerodinámica del viento

Para que la chimenea extraiga aire eficazmente de las habitaciones, el edificio debe poseer un perfil de presiones coherente.

En cualquier edificio ventilado naturalmente existe un **Plano de Presión Neutra (NPP — Neutral Pressure Plane)**. Es el nivel horizontal imaginario donde la presión estática interior coincide exactamente con la presión atmosférica exterior:
- **Bajo el NPP:** La presión interior es inferior a la exterior (depresión); el aire entra naturalmente por las ventanas y rejillas.
- **Sobre el NPP:** La presión interior es superior a la exterior (sobrepresión); el aire tiende a salir hacia el exterior.

La chimenea solar eleva intencionadamente el plano de presión neutra hacia la parte más alta de la vivienda. De este modo, todas las estancias habitadas quedan en la zona de presión negativa, asegurando que las ventanas abiertas funcionen siempre como tomas de aire fresco y no como salidas descontroladas.

### Interacción del viento en la coronación de la chimenea

El viento genera campos de presión dinámica alrededor del tejado que pueden potenciar o anular el tiro:
- **Barlovento (sobrepresión):** Si la boca de salida queda expuesta a la corriente directa del viento contra el faldón del tejado, la sobrepresión forzará al aire a descender por el conducto (*tiro invertido inducido por viento*).
- **Sotavento y cumbrera (succión):** El aire que rebasa la cumbrera genera succión dinámica según el principio de Bernoulli.
- **Remates aspirantes:** La coronación debe rematarse con un sombrerete aspirante diseñado dinámicamente, como un terminal tipo H o un extractor eólico giratorio. Estos dispositivos transforman las rachas de viento de cualquier dirección en succión negativa, evitando revoques de aire.

## Dinámica nocturna y termosifón invertido

Es un error asumir que una chimenea solar continúa refrigerando la casa de forma pasiva durante la noche. Tras la puesta del sol, el equilibrio se invierte:
1. **Termosifón inverso:** El vidrio exterior irradia calor hacia el cielo nocturno y se enfría por debajo de la temperatura de las habitaciones. El aire atrapado en el conducto se enfría, aumenta de peso y se desploma hacia abajo, introduciendo aire exterior frío en la vivienda.
2. **Condensación:** El aire interior tibio y húmedo condensa sobre el vidrio frío, provocando escorrentías de agua, deterioro de marcos de madera y mohos.

### Soluciones técnicas
- **Compuertas de gravedad ligeras (backdraft dampers):** En la entrada de aire de la habitación a la chimenea se instalan compuertas ultraligeras de lámina de aluminio o silicona. Se abren con tiros mínimos (desde 1 Pa), pero caen por su propio peso y sellan herméticamente cuando el flujo intenta invertirse.
- **Compuerta aislada de corte estacional:** Para las noches frías y la época de invierno, es imprescindible disponer de una compuerta termoaislada con juntas estancas para independizar la chimenea y evitar pérdidas de calefacción.

## Estrategias climáticas de enfriamiento pasivo

La chimenea solar no produce frío por sí misma; únicamente desplaza aire. Introducir aire exterior a 38 °C con alta humedad relativa no proporcionará confort térmico a menos que el aire entrante se preenfríe:

| Sistema acoplado | Principio de funcionamiento | Condiciones óptimas y notas |
| --- | --- | --- |
| **Pozo canadiense / provenzal (intercambiador tierra-aire)** | La chimenea solar succiona aire exterior a través de conductos enterrados a 2 m de profundidad. El aire se enfría de 38 °C a 21–24 °C en el terreno antes de entrar a la vivienda. | Requiere pendiente continua ($\ge 2\%$) para drenar condensados y tubos con tratamiento antibacteriano. |
| **Enfriamiento nocturno de masa térmica** | En climas secos con oscilaciones térmicas día/noche de más de 12 °C, la chimenea extrae el calor remanente y renueva el aire nocturno, enfriando forjados y muros de piedra. | Requiere noches con temperaturas inferiores a 22 °C y aislamiento térmico exterior en muros. |
| **Enfriamiento evaporativo en patios interiores** | El aire es succionado a través de patios en sombra sobre fuentes, estanques (*howz*) o vasijas de barro húmedas. | Muy eficaz en climas áridos y semiáridos; contraproducente en regiones de veranos cálidos y muy húmedos. |

## Paso a paso: dimensionamiento, construcción y puesta en marcha

1. **Definir el caudal de ventilación requerido:** Calcule la tasa de renovación según el volumen y ocupación (habitualmente entre $0{,}5$ y $1{,}5$ renovaciones por hora — ACH). Para una vivienda de $60\text{ m}^2$ ($150\text{ m}^3$), el caudal objetivo oscila entre 75 y $225\text{ m}^3\text{/h}$ ($0{,}02\text{ a }0{,}06\text{ m}^3\text{/s}$).
2. **Orientación solar:** Oriente la superficie captadora hacia el Sur geográfico exacto en el hemisferio norte (o hacia el Norte en el hemisferio sur), admitiendo desviaciones máximas de $\pm 15^\circ$.
3. **Calcular la altura y la inclinación:** Las chimeneas verticales ($90^\circ$) ofrecen la máxima altura de tiro por metro lineal de desarrollo. En faldones inclinados ($45^\circ\text{--}60^\circ$), calcule la altura de tiro $H$ exclusivamente como la diferencia de cota vertical entre la admisión baja y la descarga alta.
4. **Instalar el absorbedor:** Emplee chapa de aluminio microperforada de 1 a 1,5 mm de espesor pintada en negro mate para alta temperatura sin disolventes volátiles. La perforación duplica la superficie de contacto térmico al permitir el paso del aire por ambas caras.
5. **Colocar el acristalamiento:** Instale vidrio templado de seguridad bajo en hierro (4–6 mm). Utilice perfiles perimetrales de EPDM para alta temperatura que absorban dilataciones térmicas de hasta 85 °C sin perder estanqueidad.
6. **Equilibrar las secciones de paso:** Asegúrese de que la sección libre total de las rejillas de admisión de aire exterior en las habitaciones sea al menos igual al área transversal del conducto ($A_{\text{admisión}} \ge A_{\text{conducto}}$). Equipe las puertas interiores con rejillas silenciadas de transferencia.
7. **Montar compuertas antirretorno y de seguridad:** Instale compuertas ligeras por gravedad en la base y compuertas cortafuegos con fusible térmico (72 °C) en las penetraciones de forjados.
8. **Colocar sombrerete aspirante y mallas de protección:** Remate la salida con un sombrerete estático tipo H y una malla de alambre de acero inoxidable AISI 304 (paso de 2–3 mm) para evitar la entrada de pájaros e insectos.
9. **Ensayo de humo para puesta en servicio:** En un día soleado, active una pastilla de humo inocuo en la entrada de aire fresco. Compruebe que el humo recorre las estancias sin estancarse en bolsas muertas y es expulsado por la cubierta en menos de 3 a 5 minutos.
10. **Prueba de depresión en salas con calderas o estufas:** Encienda simultáneamente campanas extractoras, ventiladores de baño y la chimenea solar. Mida la depresión junto a calderas o chimeneas abiertas con un micromanómetro; la caída de presión no debe superar 3 Pa.

## Matriz de diagnóstico y solución de anomalías

| Síntoma | Causa raíz | Corrección técnica |
| --- | --- | --- |
| **Olor a humo o gases de la caldera o estufa** | Depresión excesiva en el edificio; la chimenea solar arrastra gases de combustión. | Cierre inmediatamente la chimenea. Instale una toma de aire exterior estanca para el aparato de calefacción y detectores de CO. |
| **Entrada de aire frío por la chimenea durante la noche** | Tiro invertido térmico por enfriamiento del acristalamiento bajo el cielo nocturno. | Instale o ajuste la compuerta de gravedad ligera en la base; cierre la compuerta aislada nocturna. |
| **El conducto está muy caliente, pero no hay flujo en las habitaciones** | Estrangulamiento hidráulico: entradas de aire insuficientes o puertas interiores cerradas. | Amplíe el área libre de rejillas de entrada ($A \ge A_{\text{conducto}}$) e instale rejillas de transferencia en puertas. |
| **Goteo de condensación en el interior del vidrio** | El aire húmedo interior choca contra el vidrio frío en mañanas templadas o de primavera. | Despeje los canales de drenaje de condensados en la base del marco; refuerce el aislamiento térmico posterior. |
| **Rachas de viento devuelven el aire intermitentemente hacia el interior** | El terminal de descarga se encuentra en una zona de sobrepresión turbulenta del tejado. | Eleve la salida por encima de la cumbrera o instale un sombrerete aspirante autocompensado tipo H. |

## Contexto histórico: Casa Tabatabaei en Kashan (1834)

Si bien las estrategias de ventilación por tiro se remontan a milenios atrás en los captadores de viento persas (*badgirs*) y los conductos romanos, la utilización deliberada de un canal vertical soleado y ennegrecido para acelerar la extracción térmica tiene un registro histórico documentado en la arquitectura vernácula persa del siglo XIX.

Las investigaciones académicas sobre climatización pasiva tradicional destacan la **Casa Tabatabaei en Kashan (Irán)** como un modelo excepcional. En este complejo residencial se construyeron conductos verticales expuestos al sol para succionar el aire fresco procedente de sótanos sombríos (*sardab*) y patios con albercas (*howz*), generando un flujo continuo de enfriamiento evaporativo durante los calurosos veranos del desierto.

Los archivos conservados por las Bibliotecas de la Texas Tech University fechan la edificación de la Casa Tabatabaei en **1834**. Esta obra maestra atestigua cómo los maestros constructores dominaban la aerodinámica y la flotabilidad térmica mucho antes de la invención de los sistemas mecánicos de climatización.

## Fuentes

- [Khanal & Lei — *Solar chimney—A passive strategy for natural ventilation*](https://doi.org/10.1016/j.enbuild.2011.03.035)
- [Shi et al. — *Determining the influencing factors on the performance of solar chimney in buildings*](https://doi.org/10.1016/j.rser.2018.02.033)
- [Oak Ridge National Laboratory — *Solar Chimney — Enhanced Stack Ventilation*](https://www.ornl.gov/publication/solar-chimney-enhanced-stack-ventilation)
- [*Journal of Sustainability Research* — Lessons from Sustainable and Vernacular Passive Cooling Strategies Used in Traditional Iranian Houses](https://doi.org/10.20900/jsr20210014)
- [Texas Tech University Libraries — Casa Tabatabaei, Kashan (1834)](https://exhibits.lib.ttu.edu/s/haq/item/14156)
- [U.S. EPA — mejores prácticas para la calidad del aire interior en remodelaciones](https://www.epa.gov/indoor-air-quality-iaq/best-practices-indoor-air-quality-when-remodeling-your-home)
- [U.S. EPA — calidad del aire interior y entornos exteriores cambiantes](https://www.epa.gov/indoor-air-quality-iaq/indoor-air-quality-and-changing-outdoor-environments)
