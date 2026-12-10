---
title: "Generador de agua atmosférica DIY — ensayo seguro de condensación"
slug: "es-generador-de-agua-atmosferica-diy"
conceptId: "diy-generator-vode-iz-vazduha"
description: "Monte un ensayo no potable alrededor de un deshumidificador sin modificar: siga el agua desde el aire húmedo al condensado, mida litros por kWh, diagnostique bajo rendimiento y entienda por qué el agua recogida no es automáticamente potable."
excerpt: "El DIY útil no es fabricar un circuito frigorífico casero. Es un experimento controlado: deshumidificador sellado de fábrica, drenaje limpio, producción medida, energía medida y una frontera estricta de agua no potable."
legacyCategory: "voda"
era: "lore"
topic: "voda-sistemi"
subcategory: "water harvesting"
year: 1943
yearDisplay: "1943 — Bernard Granville presenta en Estados Unidos una patente para un aparato que enfría aire por debajo del punto de rocío y drena el condensado; hito temprano de captación atmosférica activa, no origen del rocío ni de todos los métodos de agua del aire"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Estados Unidos — la solicitud de Granville de 1943 sirve como marcador temprano de un aparato atmosférico basado en condensación; el rocío pasivo, la niebla y los sistemas de sorción tienen historias separadas"
originCanonical: true
tags: ["agua", "sistemas de agua", "agua atmosférica", "DIY", "condensación", "deshumidificador", "captación de agua"]
coverImage: "/images/es/lore/voda-sistemi/es-generador-de-agua-atmosferica-diy/cover.webp"
coverImageAlt: "Un deshumidificador sin modificar recoge condensado no potable para medirlo, no para beberlo."
gallery: []
sources:
  - title: "Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air"
    url: "https://patents.google.com/patent/US2409624A/en"
  - title: "U.S. EPA — Technical Brief: Atmospheric Water Generation Technology"
    url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XZDN.txt"
  - title: "U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality"
    url: "https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997"
  - title: "WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda"
    url: "https://www.who.int/publications/i/item/9789240121225"
  - title: "WHO — Guidelines for Drinking-water Quality: Small Water Supplies"
    url: "https://www.who.int/publications/i/item/9789240088740"
  - title: "ENERGY STAR — Dehumidifiers"
    url: "https://www.energystar.gov/products/dehumidifiers"
  - title: "Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems"
    url: "https://doi.org/10.1016/j.rineng.2026.110278"
  - title: "U.S. EPA — Section 608 Technician Certification"
    url: "https://www.epa.gov/section608/section-608-technician-certification"
language: "es"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-10-05T00:00:00.000Z"
featured: false
video:
  youtubeId: "ksOr7lX_RVU"
  title: "DIY Atmospheric Water Generator"
  description: "El vídeo enlazado aporta contexto sobre la condensación de humedad del aire, pero las escenas concretas, el aparato y sus medidas de seguridad no se han verificado de forma independiente. El condensado de un deshumidificador improvisado no es agua potable comprobada y puede contener microbios y sustancias químicas. Es un experimento con agua no apta para beber: no abra ni modifique el circuito refrigerante ni anule protecciones eléctricas."
  url: "https://www.youtube.com/watch?v=ksOr7lX_RVU"
related: ["generatori-vode-iz-vazduha"]
readTime: 12
---


<aside class="article-warning" role="note">
<strong>Este proyecto es un experimento de condensación no potable, no una construcción de agua de consumo.</strong> Mantenga el deshumidificador o equipo frigorífico sellado de fábrica y úselo únicamente según permite el fabricante. No abra, corte, recargue ni reutilice el circuito de refrigerante y no anule toma de tierra, cubiertas, flotadores ni otras protecciones eléctricas. El condensado atmosférico no es estéril y puede incorporar sustancias químicas del aire, metales, microorganismos y contaminación de serpentines, bandejas, tubos o almacenamiento. No lo beba, cocine con él, lo use para higiene oral, humidificadores/nebulizadores ni lo presente como potable por su aspecto, un filtro de carbón o una lámpara UV.
</aside>

Un deshumidificador ya hace la parte interesante: convierte la humedad del aire en gotas que se pueden recoger. Este experimento sigue el agua desde la superficie fría hasta un recipiente de medida y compara después la cantidad obtenida con la electricidad consumida. El circuito frigorífico permanece sellado de fábrica y el agua recogida no es potable.

**aire ambiente → entrada → superficie fría del evaporador → bandeja de condensado → tubo de drenaje → recipiente medido → eliminación o uso no potable aprobado por separado**

<span id="este-artículo-y-generadores-de-agua-del-aire-tienen-funciones-distintas" aria-hidden="true"></span>

Un deshumidificador intacto, el drenaje aprobado, un recipiente de medida y un medidor de energía bastan para un ensayo útil. El artículo **Generadores de agua del aire** compara tecnologías e instalaciones mayores; aquí el objetivo es montar un pequeño experimento y entender sus resultados.

<span id="el-agua-ya-está-en-el-aire-pero-no-en-la-misma-cantidad" aria-hidden="true"></span>

Para comparar condensación y sorción y evaluar todo el recorrido del agua de suministro, use [Generadores de agua del aire](/es/lore/agua-sistemas/es-generadores-de-agua-del-aire/); este ensayo mide agua y energía de un aparato intacto y mantiene el condensado fuera del consumo.

## Condensación y clima

La humedad relativa no es una medida directa de los litros disponibles. El aire cálido puede contener más vapor que el frío. La misma humedad relativa a dos temperaturas puede representar cantidades absolutas de agua muy diferentes.

Un AWG de condensación debe:
1. mover suficiente aire húmedo sobre un intercambiador;
2. enfriar parte del aire o la superficie por debajo del **punto de rocío**.

Cuando la superficie está por debajo, parte del vapor cambia a agua líquida. Es el mismo fenómeno que aparece en una bebida fría, una batería de aire acondicionado o el evaporador de un deshumidificador. Pero “puede condensar” no significa “produce agua útil con buena eficiencia”.

<h3 id="por-qué-cae-tanto-la-producción-en-malas-condiciones">Clima y producción</h3>

Un montaje puede impresionar en un día húmedo y decepcionar después.

### Hay menos humedad disponible

El aire seco contiene menos agua recuperable.

### La superficie debe enfriarse más

Un punto de rocío bajo exige una superficie más fría antes de empezar a condensar.

### La escarcha puede convertirse en el cuello de botella

Si la superficie baja de 0 °C, el agua puede acumularse como hielo en vez de drenar. El equipo puede entonces parar o invertir parte del ciclo para desescarchar.

### El rechazo de calor cambia la habitación

Un deshumidificador devuelve a la estancia el calor latente retirado más su entrada eléctrica. En un espacio cerrado puede elevar la temperatura y alterar la siguiente parte del ensayo.

### El humidistato reduce el tiempo de compresor

Al secarse la habitación, el equipo puede reducir el ciclo del compresor. Es un comportamiento correcto, pero significa que una capacidad nominal de “24 horas” no es la producción continua de su habitación.

<span id="por-qué-un-deshumidificador-es-el-límite-diy-correcto" aria-hidden="true"></span>

## Piezas y preparación

Un circuito frigorífico completo contiene:
- compresor;
- refrigerante;
- evaporador;
- condensador;
- ventiladores;
- controles eléctricos;
- tuberías y uniones presurizadas;
- protección térmica y de sobrecarga.

Reconstruir todo eso con piezas recuperadas deja de ser un proyecto sencillo de agua. Un deshumidificador portátil ya mantiene los riesgos frigoríficos y eléctricos dentro de un aparato probado cuya función normal es extraer agua del aire.

El trabajo DIY puede quedar **fuera** del núcleo sellado:
- ubicación;
- salida de condensado aprobada;
- recipiente de recogida;
- registro de temperatura y humedad;
- medición de volumen y energía.

Así se obtiene un sistema experimental real sin fingir que la ingeniería frigorífica ha desaparecido.

<h3 id="piezas-para-un-banco-de-ensayo-no-potable">Piezas y materiales</h3>

Use:
- un deshumidificador portátil intacto con su depósito normal o salida continua prevista por el fabricante;
- la manguera especificada o una compatible;
- recipiente de medida limpio, estable y preferiblemente cubierto;
- termómetro/higrómetro;
- medidor enchufable de energía adecuado a la carga y a la red local;
- jarra graduada o báscula;
- etiqueta visible **NO POTABLE**;
- cuaderno u hoja de cálculo para tiempo, temperatura, RH, volumen y energía.

Opcional:
- un tramo corto transparente de tubo, si es compatible;
- bandeja secundaria para derrames.

No añada:
- circuito frigorífico casero;
- cableado Peltier expuesto en zona húmeda;
- tratamiento UV improvisado;
- filtros de agua potable presentados como prueba de potabilidad;
- depósito abierto para almacenamiento prolongado.

<h3 id="compresor-frente-a-peltier-pequeño-no-significa-más-fácil">Compresor o Peltier</h3>

Los módulos termoeléctricos parecen atractivos porque no llevan refrigerante.

Pero el sistema completo sigue necesitando:
- intercambiador frío;
- gran disipador caliente;
- flujo de aire;
- gestión del condensado;
- alimentación eléctrica;
- aislamiento frente a calor parásito;
- protección del cableado frente a condensación.

Las revisiones de 2026 consideran la termoeléctrica una ruta posible, pero también destacan eficiencia y rechazo de calor como limitaciones fundamentales. Este artículo no ofrece un diseño universal de “AWG Peltier” ni promete que un módulo pequeño supere a un deshumidificador. Si el objetivo es aprender el recorrido del agua y medir rendimiento, el deshumidificador sin modificar es el experimento más limpio.

<span id="construya-el-recorrido-del-agua-no-otro-circuito-frigorífico" aria-hidden="true"></span>

## Construya el recorrido del agua

### 1. Elija el lugar

Use un espacio interior limpio donde el manual permita operar el deshumidificador.

Aléjelo de:
- vapores de pinturas, disolventes o combustibles;
- gases de combustión;
- humo intenso;
- lijado y polvo activo;
- pulverización de plaguicidas;
- zonas de salpicaduras.

La fuente de aire forma parte de la fuente de agua. Los trabajos de la EPA sobre AWG señalan que compuestos orgánicos volátiles presentes en el aire pueden disolverse en el condensado. Respete las holguras del fabricante para entrada de aire y expulsión de calor.

### 2. Use la vía de drenaje normal

Utilice:
- el depósito extraíble propio; o
- la conexión de drenaje continuo aprobada.

Si el drenaje depende de gravedad, lleve la manguera continuamente hacia abajo. Evite bucles y puntos altos donde quede agua. No perfore el aparato para crear un nuevo drenaje.

### 3. Añada un recipiente medido

Colóquelo por debajo de la salida y de manera estable. Mantenga la abertura tan pequeña y protegida como resulte práctico sin crear una conexión sellada a presión.

Etiquete claramente:

**CONDENSADO ATMOSFÉRICO — NO POTABLE**

No lo deje donde un niño u otra persona pueda confundirlo con agua de consumo.

### 4. Registre las condiciones ambientales

Anote:
- temperatura interior;
- humedad relativa;
- hora de inicio.

Importan porque tanto la humedad disponible como la carga frigorífica cambian con el aire. No compare un ensayo cálido y húmedo con otro frío y seco como si solo hubiera cambiado la máquina.

### 5. Mida la electricidad

Conecte el aparato únicamente a través de un medidor intacto y adecuado para la carga y la tensión local. No use adaptadores o alargadores que contradigan el manual. Registre la lectura inicial.

### 6. Ejecute un periodo fijo de observación

Deje que el equipo funcione normalmente. No anule humidistato, interruptor de depósito lleno, desescarche ni lógica de ventiladores.

Registre:
- tiempo de funcionamiento;
- temperatura/RH a intervalos razonables;
- ciclos del compresor;
- drenaje visible;
- escarcha o desescarche;
- volumen final;
- energía final.

### 7. Calcule dos cifras útiles

Primero:

**producción de agua = litros recogidos ÷ horas**

Segundo:

**eficiencia medida = litros recogidos ÷ kWh consumidos**

ENERGY STAR utiliza el concepto relacionado de **Integrated Energy Factor (L/kWh)** para deshumidificadores bajo condiciones normalizadas. Su ensayo doméstico no es una prueba ENERGY STAR, pero L/kWh sigue siendo útil para comparar sus propios ensayos. No compare directamente con un IEF certificado sin indicar diferencias de temperatura, humedad, ciclo de trabajo y método.

### 8. Termine vaciando y limpiando

No deje condensado crudo templado entre ensayos. Vacíe el recipiente y limpie/seque las partes accesibles en contacto con condensado según las instrucciones del aparato y del recipiente. Los estudios de la EPA sobre AWG muestran que el condensado no es estéril y que puede producirse crecimiento microbiano en tuberías y almacenamiento.

<span id="qué-le-dicen-los-números" aria-hidden="true"></span>

## Medición y diagnóstico

Un ensayo puede producir más litros y consumir también mucha más electricidad. Por eso **litros por día es una métrica débil si se usa sola**.

Un registro útil mantiene juntas al menos cuatro variables:

| Condición | Por qué importa |
|---|---|
| Temperatura | Cambia la cantidad de vapor que puede contener el aire y la carga de enfriamiento |
| Humedad relativa | Cambia la disponibilidad de humedad y el punto de rocío |
| Litros recogidos | Muestra el resultado real |
| kWh consumidos | Muestra el coste energético de ese resultado |

La literatura de 2026 sobre captación atmosférica destaca los mismos factores: clima, rechazo de calor, diseño del condensador, drenaje, escarcha, controles y balance energético.

<h3 id="tabla-de-diagnóstico-para-ensayos-decepcionantes">Resolver problemas</h3>

| Síntoma | Primera pregunta |
|---|---|
| No aparece agua | ¿Temperatura/RH permiten alcanzar punto de rocío y funciona el compresor? |
| Solo aparece de forma intermitente | ¿Cicla el humidistato o está desescarchando? |
| El agua queda en el depósito interno | ¿La manguera continua está conectada y con pendiente correcta? |
| La producción cae durante el ensayo | ¿Se seca la habitación o limita la escarcha/desescarche? |
| Muchos L/día pero pocos L/kWh | ¿El aparato es ineficiente, cicla demasiado o rechaza mal el calor? |
| Olor o limo | ¿Queda agua entre ensayos en bandeja, tubo o recipiente? |
| Fugas alrededor del aparato | Detenga el ensayo y repare la vía de drenaje aprobada |

El objetivo es diagnosticar el **recorrido del agua y de la energía**, no “ajustar” el circuito de refrigerante.

<span id="el-agua-recogida-no-es-agua-destilada" aria-hidden="true"></span>

## Calidad del agua y limpieza

Enfriar vapor del aire a veces se describe de forma imprecisa como “destilar el aire”. Es engañoso. La destilación suele comenzar con agua que se hierve deliberadamente y cuyo vapor se condensa en un recorrido controlado.

Un AWG mueve **grandes volúmenes de aire ambiental** sobre superficies que pueden contener:
- polvo;
- compuestos volátiles;
- material microbiano;
- productos de corrosión;
- residuos de fabricación o limpieza;
- biofilm en drenajes y depósitos húmedos.

La evaluación de la EPA encontró que el condensado puede presentar buena calidad química en muchos aspectos y, aun así, niveles elevados de bacterias heterótrofas. El condensado atmosférico no es estéril y necesita tratamiento y verificación adecuados antes de cualquier uso potable. Por eso este procedimiento DIY termina en **medición no potable**.

<h3 id="por-qué-carbón-activado-o-uv-no-cierran-la-brecha-de-agua-potable">Filtros y límites del agua potable</h3>

Las tecnologías de tratamiento resuelven problemas distintos. El carbón activado puede reducir determinados compuestos orgánicos según medio, carga y tiempo de contacto. La UV puede inactivar microorganismos susceptibles solo si dosis, claridad, estado de la lámpara e hidráulica son adecuados.

Ninguna de las dos prueba por sí sola que:
- los metales estén controlados;
- se eliminen todos los químicos;
- el almacenamiento posterior permanezca limpio;
- el sistema cumpla los requisitos locales de agua potable.

Las guías de la OMS enfatizan gestión preventiva del riesgo, planes de seguridad del agua y verificación, no la suposición de que un componente convierte en segura una fuente desconocida. Por eso este banco DIY no debe crecer dentro de este artículo hasta convertirse en una línea casera de tratamiento potable.

<h3 id="la-limpieza-forma-parte-del-recorrido-del-agua">Limpiar el sistema</h3>

Las superficies húmedas no son simples accesorios. Forman parte de la fuente.

El recorrido debe ser, siempre que sea posible:
- visible;
- drenable;
- accesible;
- sin agua estancada persistente;
- mantenido según instrucciones.

Busque:
- limo;
- olor;
- drenaje bloqueado;
- bandeja o fijaciones corroídas;
- polvo en filtro o serpentín;
- fugas hacia elementos eléctricos o constructivos.

Si el desagüe está sucio, limpiar solo el recipiente final no limpia todo el recorrido.

<span id="hito-histórico-un-aparato-de-condensación-alimentado-de-1943" aria-hidden="true"></span>

## Historia y métodos relacionados

La física del rocío es antigua y las personas recogieron humedad atmosférica mucho antes de las máquinas eléctricas. Para esta línea concreta de condensación activa, un hito documentado útil es la solicitud estadounidense de Bernard Granville presentada en **1943** y publicada en 1946 como US2409624A.

La patente describe:
- forzar aire ambiente por pasos conductores;
- enfriarlos por debajo del punto de rocío del aire;
- condensar vapor;
- drenar el condensado a un depósito.

Su método frigorífico es histórico y no es una plantilla para un proyecto moderno.

Lo importante es la idea de sistema:

**mover aire → enfriar por debajo del punto de rocío → separar agua líquida → drenar**

Es la misma cadena física que mide este banco seguro.

<h3 id="diferencia-respecto-a-niebla-y-rocío">Niebla, rocío y sorción</h3>

Un AWG de condensación enfría activamente aire o una superficie por debajo del punto de rocío. Un captador de niebla no crea condensación: intercepta gotas líquidas que ya existen y las hace coalescer sobre una malla. La captación pasiva de rocío enfría una superficie radiativamente y depende del tiempo, no de un compresor. La captación por sorción fija vapor en un material y lo libera después durante regeneración. Todas obtienen agua de la atmósfera, pero el camino energético, el clima necesario y el mantenimiento son distintos.

<span id="dónde-termina-este-artículo" aria-hidden="true"></span>

## Usos y límites

Use el montaje para comparar ensayos en distintas condiciones ambientales, observar el drenaje y medir la electricidad necesaria por litro. Anote temperatura y humedad junto al resultado: una tarde húmeda muy productiva dice poco sobre un día frío y seco. Es un ejercicio de medición, no una fuente de agua de consumo. Al terminar, vacíe el recipiente y limpie las partes húmedas accesibles antes del siguiente ensayo.

### Conclusión

Un proyecto DIY útil no comienza cortando un aire acondicionado.

Comienza siguiendo el agua:

**medir el aire → usar un deshumidificador sellado → llevar el condensado visiblemente → medir litros → medir kWh → comparar condiciones → limpiar el recorrido húmedo → mantener la salida como no potable**

Así “agua del aire” pasa de novedad a sistema medible de agua y energía sin fingir que un colector casero es un equipo potable certificado.

## Fuentes

- [Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air](https://patents.google.com/patent/US2409624A/en)
- [U.S. EPA — Technical Brief: Atmospheric Water Generation Technology](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XZDN.txt)
- [U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality](https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997)
- [WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda](https://www.who.int/publications/i/item/9789240121225)
- [WHO — Guidelines for Drinking-water Quality: Small Water Supplies](https://www.who.int/publications/i/item/9789240088740)
- [ENERGY STAR — Dehumidifiers](https://www.energystar.gov/products/dehumidifiers)
- [Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems](https://doi.org/10.1016/j.rineng.2026.110278)
- [U.S. EPA — Section 608 Technician Certification](https://www.epa.gov/section608/section-608-technician-certification)
