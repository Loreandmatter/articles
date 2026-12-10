---
title: "Tesla Powerwall y baterías domésticas"
slug: "es-tesla-powerwall"
conceptId: "tesla-powerwall"
description: "Guía basada en evidencias sobre almacenamiento residencial: potencia (kW) frente a energía (kWh), química LFP frente a NMC, modo isla y rentabilidad."
excerpt: "Una batería doméstica traslada la energía solar en el tiempo y proporciona respaldo ante cortes de red. Comprender la diferencia entre capacidad (kWh), potencia continua (kW), corrientes de arranque y pérdidas de conversión es clave para un dimensionamiento correcto."
legacyCategory: "energy"
era: "lab"
topic: "gradnja-energija"
subcategory: "energy"
year: 2015
yearDisplay: "2015 — primera instalación documentada de Powerwall en mayo de 2015; no es la fecha de invención de las baterías domésticas ni de las celdas de iones de litio"
region: "North America"
country: "United States"
originBasis: "documented-context"
originCountries: ["United States"]
originDisplay: "Estados Unidos · 2015 · contexto documentado del producto Tesla Powerwall; el almacenamiento doméstico y las baterías de litio son desarrollos internacionales"
originCanonical: true
tags: ["construcción", "energía", "métodos modernos", "almacenamiento de energía", "sostenibilidad", "seguridad"]
coverImage: "/images/es/lab/gradnja-energija/es-tesla-powerwall/cover.webp"
coverImageAlt: "Unidad Tesla Powerwall montada en la pared con paneles solares visibles en el exterior"
language: "es"
dateCreated: "2026-06-23T23:01:10.684Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "FHswxauDGVg"
  title: "Tesla Powerwall Home Battery: The Basics"
  description: "Vídeo vinculado sobre la batería doméstica Tesla Powerwall; el autor original y las afirmaciones no han sido verificados de forma independiente. La energía utilizable, el respaldo y la integración solar dependen del modelo y la instalación. Requiere instalación profesional autorizada y permisos de conexión."
  url: "https://www.youtube.com/watch?v=FHswxauDGVg"
featured: false
related: ["solarni-panel-diy"]
sources:
  - title: "Tesla — Powerwall Home Battery and Product Timeline"
    url: "https://www.tesla.com/powerwall"
  - title: "Tesla UK — Powerwall models and region-dependent ratings"
    url: "https://www.tesla.com/en_gb/support/energy/powerwall/learn/how-powerwall-works"
  - title: "Tesla — Powerwall 3 Datasheet"
    url: "https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-us/Powerwall-3-Datasheet.pdf"
  - title: "Tesla — Powerwall 3 Owner's Manual & Safety Instructions"
    url: "https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/OwnerManual/Print/en-us/Powerwall-3-Owner-Manual-EN-US.pdf"
  - title: "Tesla — Powerwall Limited Warranty (USA)"
    url: "https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/General/Warranty/en-us/Powerwall-Warranty-EN.pdf"
  - title: "Tesla — Powerwall System Design"
    url: "https://www.tesla.com/support/energy/powerwall/learn/system-design"
  - title: "UL Solutions — UL 9540A battery fire propagation test method"
    url: "https://www.ul.com/services/ul-9540a-test-method"
  - title: "NREL — Residential Battery Storage, 2024b ATB"
    url: "https://atb.nlr.gov/electricity/2024b/residential_battery_storage"
  - title: "U.S. Department of Energy — Homeowner's Guide to Solar"
    url: "https://www.energy.gov/cmei/systems/homeowners-guide-solar"
gallery: []
readTime: 11
---

<aside class="article-warning" role="note">
**Seguridad eléctrica e incendios:** Un BESS doméstico requiere instalación homologada y profesional, separación de red y permisos locales. **UL 9540A es un método de ensayo de propagación térmica, no un certificado de instalación**; otras normas regulan equipos y ubicación. No abrir la batería ni modificar interruptores. Ante humo o daño, alejarse y llamar a emergencias.
</aside>

Una batería doméstica realiza una función en apariencia muy simple: desplaza la energía eléctrica en el **tiempo**. En lugar de verter los excedentes solares del mediodía a la red por una compensación reducida, acumula esos kilovatios-hora para cubrir el consumo nocturno o sostener la vivienda durante un apagón.

Sin embargo, los mensajes publicitarios suelen inducir a creer que una sola batería mural puede abastecer una vivienda moderna de forma ilimitada. La realidad operativa está supeditada a las leyes de la física y los circuitos: la distinción entre energía acumulada (kWh) y potencia de entrega (kW), los picos de arranque de motores, las pérdidas en inversores y la respuesta térmica de las celdas de litio.

Tesla presentó su primera versión de Powerwall en mayo de 2015. Aquel lanzamiento impulsó la integración de sistemas residenciales, pero no supuso la invención de las baterías estacionarias, utilizadas durante décadas con tecnología de plomo-ácido y níquel-cadmio en instalaciones aisladas.

## El recorrido de la energía: pérdidas y eficiencia de ciclo

Para valorar un sistema de baterías hay que seguir el camino de la corriente desde el tejado hasta el electrodoméstico. En equipos modernos (como Powerwall 3 con inversor solar integrado), la energía circula por dos rutas:

```
Ruta de autoconsumo solar directo:
Luz solar ──► Paneles fotovoltaicos ──► Electricidad DC ──► Inversor híbrido ──► Electricidad AC ──► Cargas del hogar
(Rendimiento: ~97,5 %)

Ruta de almacenamiento en batería:
Luz solar ──► Paneles solares ──► Electricidad DC ──► Carga directa (DC-DC) ──► Celdas electroquímicas
                                                                                        │
                                                                                        ▼
Cargas del hogar / Red ◄── Electricidad AC ◄── Inversor batería ◄── Descarga de celdas ──┘
(Eficiencia global de ida y vuelta / Round-Trip: ~89 %)
```

Toda conversión energética disipa calor. Cuando el hogar consume la energía solar en el mismo instante en que se genera, solo se realiza una inversión de corriente continua (DC) a alterna (AC), con una eficiencia del 97,5 %.

Pero cuando la energía se almacena, pasa por una fase electroquímica y una posterior inversión. La **eficiencia de ida y vuelta (Round-Trip Efficiency)** de este ciclo completo ronda el 89 % en condiciones nominales (25 °C a 3,3 kW). En la práctica, de cada 10 kWh solares guardados en la batería, más de 1 kWh se pierde irremediablemente en forma de calor.

### Acoplamiento en corriente alterna (AC) frente a continua (DC)

Sistemas anteriores (como Powerwall 2) empleaban un **acoplamiento en AC**: las placas solares vertían a un inversor fotovoltaico independiente, que enviaba corriente alterna a la batería; esta la rectificaba a DC para cargar las celdas y la invertía de nuevo a AC al descargar. Esta triple conversión bajaba la eficiencia al 85–88 %, aunque facilitaba su instalación en tejados solares ya existentes.

Los sistemas actuales (como Powerwall 3) adoptan una **arquitectura acoplada en DC**: los strings solares se conectan a seguidores MPPT integrados en la propia batería. La carga se efectúa directamente en corriente continua sin etapas intermedias, lo que incrementa el rendimiento y reduce los equipos en la pared.

## Energía, potencia y corrientes de arranque

El error más habitual es confundir **energía** con **potencia**.

| Parámetro | Unidad | Analogía funcional | Repercusión en la vivienda |
|---|---|---|---|
| **Energía disponible** | Kilovatios-hora (kWh) | Capacidad del depósito | Cuántas horas duran las cargas básicas (ej. 13,5 kWh) |
| **Potencia continua** | Kilovatios (kW) | Grosor de la tubería de salida | Cuántos aparatos pueden funcionar al mismo tiempo (ej. 5 a 11,5 kW) |
| **Pico de arranque** | Amperios (LRA) / kW | Fuerza de golpe de ariete | Si la bomba de calor o el pozo pueden arrancar sin bloquear el sistema |

Una batería de 13,5 kWh puede alimentar una carga fija de 1 kW (frigorífico, luces, electrónica) durante unas 13,5 horas teóricas. Pero si coinciden horno (3 kW), termo eléctrico (2 kW) y climatización (4 kW), la demanda instantánea alcanza 9 kW. Un inversor limitado a 5 kW continuos se disparará por sobrecarga de forma inmediata, aunque las celdas estén al 100 % de carga.

### Corrientes de arranque de motores (Locked Rotor Amps — LRA)

Los compresores de bombas de calor, aires acondicionados y bombas de pozo demandan en los primeros 100 milisegundos entre 3 y 6 veces su corriente nominal de funcionamiento. Este pico se denomina corriente de rotor bloqueado (*Locked Rotor Amps* — LRA).

Las especificaciones de Powerwall 3 dependen del país: Tesla indica hasta 11,5 kW, 185 A LRA y seis MPPT para EE. UU.; en Reino Unido indica hasta 11,04 kW y tres entradas. No son garantías universales para cualquier motor o red.

## Química de celdas: LFP frente a NMC

Los primeros acumuladores domésticos utilizaron celdas cilíndricas NMC (níquel-manganeso-cobalto) procedentes del vehículo eléctrico. En la actualidad, el almacenamiento residencial se basa de forma mayoritaria en celdas prismáticas de **ferrofosfato de litio (LFP / $\text{LiFePO}_4$)**.

| Propiedad | NMC (Níquel-Manganeso-Cobalto) | LFP (Ferrofosfato de Litio) |
|---|---|---|
| **Fuga térmica** | Depende de celda y prueba | LFP suele ser más estable, pero no existe umbral seguro universal >270 °C |
| **Gases y fuego** | Puede emitir gases inflamables y propagar fuego | También puede emitir gases inflamables y propagar fuego |
| **Vida en ciclos** | Variable según temperatura, uso y diseño | Puede durar muchos ciclos; 6.000–10.000 no es garantía universal |
| **Densidad energética** | Mayor (equipo más ligero) | Moderada (equipo algo más pesado) |
| **Carga bajo cero** | Límites y control según BMS y fabricante | Límites y control según BMS y fabricante |

Las celdas LFP pueden ofrecer mayor estabilidad térmica que ciertas formulaciones NMC, pero **también pueden sufrir fuga térmica, emitir gases inflamables y propagar un incendio**. La seguridad debe verificarse para todo el sistema instalado.

Cargar celdas frías puede favorecer el depósito de litio, pero temperatura, corriente admisible y calefacción son **específicas del producto y BMS**. No todos los equipos emplean calentadores ni un bloqueo fijo a 0 °C; no eludir las protecciones.

## Funcionamiento en isla y seguridad de desconexión

Durante un corte de luz en la red de distribución, la batería no puede enviar corriente a ciegas a la instalación. Es imprescindible un interruptor de transferencia automática (*Gateway* o conmutador de respaldo).

```
Modo con red (funcionamiento ordinario):
Red eléctrica ──[INTERRUPTOR CERRADO]──► Cuadro general ◄── Sistema solar + Batería
                                               │
                                               ▼
                                      Consumos del hogar

Modo isla (tiempo de transferencia según sistema homologado):
La batería forma una red local (tensión y frecuencia según país)
(Protección anti-isla obligatoria)             │
                                               ▼
                                      Circuitos respaldados
```

Esta separación física automática (normas IEEE 1547 / UNE-EN 62109) es obligatoria por ley para impedir que la batería inyecte tensión hacia las líneas de la compañía (*anti-islanding*), lo que electrocutaría a los operarios de mantenimiento. Una vez aislada, la batería sintetiza su propia onda senoidal estable a 230 V y 50 Hz.

### Desplazamiento de frecuencia para frenar la producción solar

En modo isla, la producción solar puede limitarse por frecuencia o mediante otros controles del inversor. **62 Hz es un ejemplo norteamericano, no un ajuste universal para redes de 50/60 Hz**. No modificar parámetros de seguridad sin instalador autorizado.

Con la batería llena durante un apagón, los inversores solares compatibles pueden reducir potencia o desconectarse. Los umbrales de frecuencia dependen del código de red 50/60 Hz y del equipo, no de un valor general de 62 Hz. No modificar protecciones por cuenta propia.

## Rentabilidad económica y vida útil real

La amortización financiera de una batería depende exclusivamente del marco regulatorio y las tarifas eléctricas locales:

1. **Balance neto 1:1:** Puede reducir el atractivo de una batería, pero importan cargos fijos, límites de vertido, precios por hora, pérdidas y el valor del respaldo; la red no es almacén gratuito infinito.
2. **Tarifas horarias:** Pueden permitir ahorro, pero no garantizan recuperar la inversión una vez descontadas pérdidas, instalación y desgaste.
3. **Compensación baja de excedentes:** Puede favorecer el autoconsumo, pero ni pasar del 30% al 80% ni amortizar en 10–14 años es universal; calcular según hogar y país.

Algunas garantías Tesla ofrecen **10 años y 70% de retención**, con condiciones de uso y límites de energía procesada en ciertos casos. Internet, actualizaciones y país pueden modificar condiciones; no se garantiza que cada unidad conserve exactamente 9,5 kWh al décimo año.

## Matriz de resolución de problemas

| Problema observado | Causa probable | Solución práctica |
|---|---|---|
| **Fallo al cortarse la red** | Sobrecarga o configuración de reserva | Registrar error; solicitar revisión a instalador autorizado, sin modificar circuitos personalmente. |
| **No carga con frío** | Control térmico del BMS o fallo | Consultar estado y límites del modelo; no calentar ni abrir la batería. |
| **Solar se detiene en apagón** | Regulación normal, batería llena o incompatibilidad | Revisar app; si persiste, consultar al instalador; no alterar frecuencia. |
| **Autonomía inferior a lo esperado** | Cargas reales, pérdidas o reserva configurada | Revisar consumos medidos y ajustes de reserva. |
| **Pérdida de Internet** | Wi-Fi, Ethernet o cobertura celular | Seguir soporte Tesla; períodos largos sin conexión pueden afectar actualizaciones y garantía regional, no equivalen a pérdida inmediata. |

## Conclusión

Una batería doméstica no es un generador autónomo absoluto ni un simple electrodoméstico; es un nodo inteligente dentro de una micro-red residencial. Su correcto dimensionamiento exige separar las **necesidades de energía** (cuántas horas dura) de las **necesidades de potencia** (qué aparatos pueden encenderse a la vez). Con una instalación profesional y expectativas claras, proporciona un valioso respaldo ante apagones y maximiza el aprovechamiento de la energía solar propia.
