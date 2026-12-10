---
title: "Aerogenerador pequeño: principios y seguridad"
slug: "es-turbina-eolica-diy"
conceptId: "vetar-turbina-diy"
description: "Física científica de pequeños aerogeneradores, ley cúbica del viento, límite de Betz, ratio de velocidad de punta, control de sobrevelocidad y torres."
excerpt: "La potencia eólica escala con el cubo de la velocidad del viento, haciendo del emplazamiento un factor crítico. Conozca la aerodinámica de palas, el límite de Betz, el frenado dinámico y por qué las turbinas de tejado casi nunca funcionan."
legacyCategory: "energija"
era: lab
topic: "gradnja-energija"
subcategory: "energija"
year: 1976
yearDisplay: "1976 — Rocky Flats fue seleccionado como centro estadounidense de ensayo e investigación para Small Wind Energy Conversion Systems; no es la fecha de invención del aerogenerador"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "research-context"
originDisplay: "Estados Unidos — contexto documentado de investigación moderna sobre pequeños sistemas eólicos en Rocky Flats; la energía eólica y las turbinas pequeñas se desarrollaron internacionalmente antes y después de este hito"
originCanonical: true
tags: ["construcción", "energía", "métodos modernos", "hazlo tú mismo", "seguridad", "sostenibilidad"]
coverImage: "/images/es/lab/gradnja-energija/es-turbina-eolica-diy/cover.webp"
coverImageAlt: "Pequeño aerogenerador con palas de madera montado sobre una torre"
gallery: []
related: ["vetrenjaca-bicikl", "solarni-panel-diy"]
language: "es"
dateCreated: "2026-06-22T00:00:00.000Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "Gs3y-6CKT0E"
  title: "Small Wind Turbine: Success or Failure? Avoid These Mistakes"
  description: "Vídeo sobre aerogeneradores pequeños. La producción depende de los recursos de viento, aerodinámica y sistemas de regulación; el freno por sobrevelocidad, cimentación y pararrayos requieren proyectos certificados."
  url: "https://www.youtube.com/watch?v=Gs3y-6CKT0E"
featured: false
readTime: 11
sources:
  - title: "U.S. Department of Energy — Rocky Flats: A Proud Legacy, A New Beginning"
    url: "https://www.energy.gov/sites/prod/files/2020/06/f76/Rocky%20Flats%20History.pdf"
  - title: "U.S. Department of Energy — Small Wind Guidebook"
    url: "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook"
  - title: "NREL — Rocky Flats and ERDA research chronology"
    url: "https://research-hub.nlr.gov/en/publications/national-wind-technology-center/"
  - title: "U.S. Department of Energy — Frequently Asked Questions on Small Distributed Wind Systems"
    url: "https://www.energy.gov/cmei/systems/frequently-asked-questions-small-distributed-wind-systems"
  - title: "IEC — IEC 61400-2:2013, Small Wind Turbines"
    url: "https://webstore.iec.ch/en/publication/5433"
  - title: "ICC-SWCC — Standards for Small Wind Turbines"
    url: "https://smallwindcertification.org/resources/standards/"
  - title: "ICC-SWCC — Certified Small Turbines and Comparable Ratings"
    url: "https://smallwindcertification.org/certified-small-turbines/"
  - title: "ICC-SWCC — Consumer FAQs and Certification Scope"
    url: "https://smallwindcertification.org/resources/faqs/"
---

<aside class="article-warning" role="note">
**Un rotor o torre eólica pequeña puede fallar por ráfagas, fatiga, rayos o averías de control.** Palas desprendidas y torres caídas causan lesiones graves. Los tejados suelen sufrir turbulencia y vibración, pero cada instalación exige evaluación de viento y estructuras. Protección contra sobrevelocidad, parada segura, puesta a tierra, diseño estructural y permisos deben validarse como sistema completo. No acercarse a un rotor descontrolado.
</aside>

Los prototipos caseros pueden producir poco en emplazamientos turbulentos o averiarse si no se calculan; no cabe afirmar que todos producirán cero o se destruirán en la primera tormenta. Importan el rotor, generador, controlador, mástil y estadísticas reales del viento.

El motivo reside en las leyes de la termodinámica y la mecánica de fluidos: el aire es un fluido de baja densidad y la energía eólica es difusa y matemáticamente estricta. Un aerogenerador pequeño viable no es un simple motor girando al revés, sino una máquina aeroeléctrica de precisión que debe sobrevivir a huracanes y captar energía de forma segura.

## Física del viento: la ley cúbica y el límite de Betz

A diferencia de los paneles solares, cuya potencia escala de forma lineal con la radiación, la potencia cinética contenida en una masa de aire en movimiento sigue una estricta **ley cúbica**:

$$P_{viento} = \frac{1}{2} \rho A v^3$$

Donde $\rho$ es la densidad del aire ($\approx 1,225\text{ kg/m}^3$ a nivel del mar y $15\ ^\circ\text{C}$), $A$ es el área de barrido del rotor ($A = \pi R^2$) y $v$ es la velocidad instantánea del viento en $\text{m/s}$.

### 1. El impacto demoledor del cubo ($v^3$)
Con la misma densidad y área, duplicar la **velocidad instantánea del viento multiplica por ocho la potencia disponible**. Al bajar de 6 a 4 m/s cae aproximadamente un 70 %. Eso **no implica ocho veces más energía anual**: mandan la curva de potencia, distribución del viento, velocidades de arranque y parada.
Un patio resguardado puede rendir mucho menos que una loma, pero una media de 3–3,5 frente a 6 m/s no basta para predecir cero o abundantes kWh. Medir distribución, obstáculos y turbulencia a la altura del rotor.

### 2. El límite teórico de Betz ($C_p \le 59,3\%$)
En 1919, el físico Albert Betz demostró que ningún rotor eólico puede captar el 100% de la energía cinética del viento. Si extrajera toda la energía, el aire tras el disco quedaría completamente detenido ($v_2 = 0$), bloqueando el paso de nuevas masas de aire. El coeficiente aerodinámico máximo posible es:

$$C_{p,max} = \frac{16}{27} \approx 0,593\quad (59,3\%)$$

El límite de Betz $C_p\leq16/27$ se refiere a la **captación aerodinámica del rotor**, no a la eficiencia eléctrica neta. El $C_p$ real varía con perfil, régimen y TSR; generador, rectificador, controlador y cables añaden pérdidas. No existen valores universales 0,25–0,38 ni 15–25 % para todas las máquinas.

| Tipo de turbina | Diámetro del rotor ($D$) | Configuración del generador | $C_p$ real del rotor | Producción anual (según sitio) | Uso práctico |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Micro-DIY (materiales reciclados)** | $1,0\text{--}1,5\text{ m}$ | Motor paso a paso o alternador de coche | 0,15 – 0,22 | Depende del lugar: medición del viento y curva contrastada | Fines didácticos, carga de batería pequeña |
| **Flujo axial PMG (diseño Hugh Piggott)** | $1,8\text{--}3,0\text{ m}$ | Doble rotor sin núcleo de hierro e imanes NdFeB | 0,28 – 0,35 | Depende del lugar: medición del viento y curva contrastada | Casas de campo aisladas, electrificación rural |
| **Comercial certificada (SWCC / IEC)** | $3,5\text{--}6,0\text{ m}$ | Generador síncrono de imanes permanentes | 0,35 – 0,42 | Depende del lugar: medición del viento y curva contrastada | Explotaciones agrícolas, autoconsumo |
| **Microturbina urbana para tejado** | $0,8\text{--}1,2\text{ m}$ | Generador integrado de baja potencia | 0,10 – 0,18 | Depende del lugar: medición del viento y curva contrastada | Nula rentabilidad por estela turbulenta |

**Alcance de la tabla:** Tamaños y configuraciones ilustran opciones; no garantizan potencia ni certificación. No se calcula energía anual a partir de solo 5 m/s de media y diámetro. Usar curvas certificadas y distribución de velocidades.

## Aerodinámica de palas: velocidad específica de punta (TSR)

Las palas de un aerogenerador no funcionan por empuje bruto o arrastre, sino por **sustentación aerodinámica**, igual que el ala de un avión. El parámetro clave de diseño es la relación de velocidad de punta (*Tip Speed Ratio* o $\lambda$):

$$\lambda = \frac{v_{punta}}{v_{viento}} = \frac{\omega \cdot R}{v_{viento}}$$

- **TSR bajo ($\lambda \approx 1\text{--}2$):** Típico de los molinos multipala de bombeo de agua (12–18 palas metálicas). Tienen un par de arranque colosal para mover la bomba desde parado, pero giran muy despacio y tienen bajo $C_p$. Son inadecuados para generar electricidad.
- **TSR alto ($\lambda \approx 5\text{--}7$):** El estándar de tres palas para generación eléctrica. Empleando perfiles alares (NACA 4412 o Clark Y), las puntas se mueven entre 5 y 7 veces más rápido que el viento. Con viento de $10\text{ m/s}$, las puntas alcanzan entre $50\text{ y }70\text{ m/s}$ ($180\text{--}250\text{ km/h}$). Esta elevada velocidad angular permite el acoplamiento directo al alternador sin multiplicadoras de engranajes ruidosas y propensas a averías.

## Control de sobrevelocidad: cómo sobrevivir al temporal

La sobrevelocidad aumenta peligrosamente las cargas. La fuerza centrífuga depende del cuadrado de las revoluciones y el empuje eólico aproximadamente del cuadrado de la velocidad. **Watt mide potencia, no fuerza (newton)**: 15 kW de potencia eólica bruta en una tormenta no representan «15 kW de fuerza». Hace falta ingeniería de resistencia y protección.

Se emplean cuatro sistemas contrastados:

1. **Repliegue pasivo (*furling*):** Algunos diseños desvían el rotor con eje excéntrico y cola articulada, reduciendo exposición a ráfagas. Debe diseñarse y ensayarse para el equipo; **no es una protección universal infalible**.
2. **Frenado eléctrico:** Algunos alternadores permiten cortocircuitado controlado de fases o resistencias de frenado en rangos especificados. **Un cortocircuito no garantiza detener el rotor** y puede recalentar bobinas o romper componentes. Nunca accionar una derivación improvisada en una turbina desbocada.
3. **Controlador y resistencia de descarga:** Algunos sistemas de batería usan regulación de derivación dimensionada; otros métodos certificados son diferentes. **Ni circuito abierto está prohibido universalmente ni una resistencia frena siempre las sobrevelocidades**. Evaluar fallos de controlador, batería y cableado.
4. **Parada mecánica:** Disco o bloqueo, si existen, solo con capacidades y procedimientos validados. **No subir a una torre ni detener manualmente un rotor durante un temporal.**

## Capa límite atmosférica y la regla de los 9 metros

Montar un aerogenerador en el tejado es un grave error. Los edificios y la vegetación crean una capa límite superficial repleta de turbulencias y cizalladura del viento.

> **Regla orientativa DOE, no requisito IEC 61400-2:**
> DOE recomienda como orientación que la punta inferior esté unos **9 m sobre obstáculos cercanos**, citando radios de **90 m o 150 m** en distintos apartados. No es norma legal universal; evaluar turbulencia, electricidad, proyecto y permisos.

Las cubiertas pueden transmitir vibración y sufrir turbulencia, pero ningún porcentaje de pérdida (25–40%) se aplica automáticamente. Exigir estudio de estructura, viento y fatiga.

## Arquitectura eléctrica y generadores de flujo axial

- **Alternadores de coche:** Muchos alternadores de coche necesitan corriente de excitación y revoluciones altas; **no hay 2–4 A o 2.000–5.000 rpm universales**.
- **Generadores axiales:** Los generadores axiales sin hierro reducen cogging pero **no garantizan arranque a 2,5–3 m/s ni ausencia de rozamiento**; mandan diseño y controlador.

La corriente trifásica desciende por cables gruesos, se rectifica mediante un puente de diodos y se gestiona con un regulador con carga de derivación.

## Evolución histórica: de Charles Brush a Rocky Flats

- **Charles F. Brush (1888, Cleveland, EE. UU.):** Construyó el primer aerogenerador eléctrico automático: un rotor de 17 metros con 144 palas de cedro acoplado a una dinamo de 12 kW que cargaba 408 baterías.
- **Poul la Cour (1891, Dinamarca):** Pionero del perfil alar moderno. Demostró en túnel de viento que pocas palas con sustentación eran infinitamente más eficientes que las ruedas de molino tradicionales.
- **Jacobs Wind Electric (década de 1930):** Fabricó más de 30.000 aerogeneradores trifásicos directos con regulador centrífugo para granjas aisladas de EE. UU.
- **Rocky Flats (1976):** El programa de Rocky Flats comenzó con **ERDA en 1976**; el **DOE entró en funciones en 1977** y continuó las investigaciones. La norma IEC es posterior.

## Matriz de diagnóstico de averías y mantenimiento

| Problema observado | Causa raíz | Reacción errónea | Solución técnica adecuada |
| :--- | :--- | :--- | :--- |
| **1. El rotor no arranca** | Par de retención (*cogging*) excesivo en el generador o ángulo de calado demasiado plano. | Empujar las palas con la mano. | No tocar el rotor; ensayo protegido |
| **2. Bobinas calientes** | Generación en vendavales sin resistencia de descarga; sección de hilo insuficiente. | Dejar la máquina girar forzada. | Alejarse; parada remota autorizada y técnico |
| **3. Vibraciones de torre** | Desequilibrio de masa o paso entre palas; cables tensores flojos. | Tensar vientos al azar sin medir. | Aislar zona; revisar solo tras parada segura |
| **4. Cola oscila** | Torre ubicada a baja altura en zona de turbulencia; brazo de cola corto. | Soldar la cola rígida impidiendo el repliegue. | Examinar turbulencia y mecanismo certificado |
| **5. Rotor embalado** | Avería del regulador o corte del cable hacia la batería en pleno viento. | Intentar sujetar las palas al vuelo. | Evacuar; ayuda profesional, sin cortocircuito en pleno temporal |

## Lista de control previa a la instalación

1. **Recurso:** Medir viento a altura real y usar curvas probadas. **4,5 m/s no es límite económico universal**.
2. **Distancias:** Calcular zona de caída, fragmentos, hielo y tendidos. **110% de altura no asegura separación universal**.
3. **Protección:** Comprobar protecciones ante vientos extremos, pérdida de carga y fallos. **Furling y cortocircuito no forman automáticamente redundancia suficiente**.
4. **Tierra:** Tierra y protección contra rayos conforme normas locales; **menos de 10 ohmios no garantiza seguridad**.
