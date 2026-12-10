---
title: "Ventilador casero de recuperación de calor (HRV)"
slug: "es-recuperador-calor"
conceptId: "diy-hrv"
description: "Un HRV intercambia calor entre corrientes separadas de aire de extracción y aire exterior. Esta guía explica el principio, un prototipo seguro de baja tensión para banco, las mediciones, el mantenimiento y los límites de la ventilación casera."
excerpt: "Prueba en un banco el principio de recuperación de calor sin presentar un equipo casero no certificado como sistema de ventilación residencial."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "ventilacija"
year: 1977
yearDisplay: "1977 · prototipo artesanal de intercambiador aire-aire en la Saskatchewan Conservation House de Regina; un hito temprano del HRV residencial, no la invención de la recuperación de calor"
region: "North America"
country: "Canada"
originDisplay: "Canadá · contexto residencial de ventilación con recuperación de calor en la Saskatchewan Conservation House de 1977, seguido por el desarrollo canadiense de HRV y normas"
originBasis: "documented-context"
originCountries: ["Canada"]
originCanonical: true
tags: ["construcción", "energía", "ventilación", "confort térmico", "hazlo tú mismo", "seguridad"]
coverImage: "/images/es/lab/gradnja-energija/es-recuperador-calor/cover.webp"
coverImageAlt: "Ilustración del dispositivo HRV"
gallery: []
sources:
  - title: "CMHC — Three Decades of Innovation in Housing Technology: 1966–1996"
    url: "https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf"
  - title: "Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing"
    url: "https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards"
  - title: "Natural Resources Canada — Energy and heat recovery ventilators"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators"
  - title: "Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications"
  - title: "Natural Resources Canada — Keeping The Heat In: Operating your house"
    url: "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems"
  - title: "U.S. Department of Energy — HVAC Energy Recovery Ventilation"
    url: "https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation"
  - title: "U.S. Environmental Protection Agency — Improving Indoor Air Quality"
    url: "https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality"
language: "es"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "wJB3dyHDa-8"
  title: "DIY Heat Recovery Ventilators for $50: How HRV Works"
  description: "Vídeo enlazado sobre un recuperador de calor (HRV) casero; no se han verificado de forma independiente el montaje, los caudales ni las mediciones de temperatura y ruido. Un prototipo de baja tensión sobre una mesa no es ventilación doméstica certificada. Equilibrio de caudales, aire interior, condensación, heladas, retorno de gases de combustión y seguridad eléctrica requieren evaluación del edificio."
  url: "https://www.youtube.com/watch?v=wJB3dyHDa-8"
featured: false
readTime: 12
related: ["pasivna-kuca", "zemljani-tuberi"]
---


<aside class="article-warning" role="note">
<strong>Mantenga la versión DIY como prototipo de banco de baja tensión.</strong> Un HRV residencial forma parte del sistema de ventilación, presiones, humedad y seguridad de combustión del edificio. El experimento siguiente no proporciona caudales de vivienda, dimensiones de conductos, sellado cortafuego, cableado de red, ajustes de desescarche ni aprobación para espacios ocupados. Una instalación permanente necesita equipos y diseño adecuados al edificio, al clima y a las normas locales.
</aside>

Una casa muy estanca crea una paradoja útil: al detener las fugas de aire no controladas se pierde menos calor, pero las personas siguen necesitando aire exterior de forma controlada.

Un recuperador de calor resuelve ese problema haciendo pasar dos corrientes de aire muy cerca una de otra sin mezclarlas intencionadamente. El aire interior usado sale. El aire exterior frío entra. Entre ambos, un intercambiador transfiere parte de la diferencia de temperatura a través de una pared separadora.

El principio cabe en un banco de trabajo. El sistema del edificio, no.

Ahí está el valor de estudiar un HRV DIY. Con cuatro bocas claramente identificadas, dos ventiladores de baja tensión y un núcleo desmontable, se puede ver por dónde va el calor, qué hace una fuga, cómo cambia el resultado con el caudal y por qué un producto real necesita mucho más que una buena lectura de temperatura.

## Piense en cuatro bocas de aire, no en una sola caja

Un HRV de placas tiene dos recorridos separados:

**aire exterior → núcleo → aire de impulsión hacia la estancia**

y

**aire interior/extracción → núcleo → aire expulsado al exterior**

Los recorridos se cruzan o pasan uno junto al otro dentro del núcleo, pero el aire debe seguir separado. El calor atraviesa la placa; el funcionamiento normal del HRV no debe convertir el aire viciado de extracción en aire de impulsión recirculado.

Las cuatro bocas importan porque cada una cuenta algo distinto:

- **exterior-entrada:** temperatura del aire que entra desde fuera;
- **impulsión-salida:** cuánto ha calentado la recuperación al aire entrante;
- **interior/extracción-entrada:** corriente caliente de referencia antes del núcleo;
- **expulsión-salida:** cuánto se ha enfriado el aire saliente antes de abandonar el equipo.

Si solo se miden exterior-entrada e impulsión-salida, se demuestra calentamiento, pero no si la corriente caliente era estable, si los caudales estaban equilibrados o si el resultado puede repetirse.

## El núcleo intercambia recuperación térmica por resistencia al flujo

Un núcleo fijo de placas crea superficie entre las dos corrientes. Más contacto útil puede mejorar la transferencia de calor, pero pasos estrechos y geometrías densas también aumentan la pérdida de presión.

Por eso la pregunta útil no es solo “¿cuánto calor recupera este núcleo?”

Es:

**¿cuánta recuperación de temperatura obtengo con un caudal medido y a costa de cuánta potencia de ventilador, fugas, ruido y mantenimiento?**

Un núcleo puede parecer excelente con un hilo de aire y volverse restrictivo a un caudal útil. Ventiladores más potentes pueden vencer esa resistencia, pero aumentan consumo y ruido. Un núcleo mal sellado puede incluso dar una temperatura de impulsión engañosamente buena porque aire caliente de extracción se filtra directamente hacia la impulsión en lugar de transferir calor a través de la placa.

Un buen HRV es a la vez intercambiador térmico y equipo de manejo de aire.

## Flujo cruzado, contracorriente y rotor no son equivalentes

En un núcleo de **flujo cruzado**, las dos corrientes se cruzan, a menudo aproximadamente a 90 grados. La geometría es clara mecánicamente y fácil de entender en un prototipo.

En un núcleo de **contracorriente**, las corrientes avanzan en sentidos opuestos durante una trayectoria compartida más larga. Puede aprovechar mejor la diferencia de temperatura, pero el reparto de canales y el sellado son más exigentes.

Un intercambiador **rotativo** usa una rueda que almacena y cede calor. Algunos también transfieren humedad y mueven material sucesivamente por ambas corrientes. Es otra máquina, con otras preguntas de arrastre, fugas y mantenimiento; no es un primer núcleo casero razonable.

Para una demostración, un núcleo fijo de placas desmontable permite ver la física sin fingir que se ha reproducido un equipo residencial certificado.

## Construya un prototipo desmontable de baja tensión

El prototipo más útil y seguro es una caja de cuatro bocas que pueda abrirse, inspeccionarse y secarse después de cada ensayo.

Use un pequeño núcleo aire-aire limpio y documentado o un núcleo de demostración desmontable; una carcasa rígida; juntas alrededor del perímetro y del panel de servicio; dos ventiladores protegidos de baja tensión; portafiltros accesibles; una bandeja o recorrido de condensado visible; e instrumentos adecuados para temperatura, caudal y mediciones eléctricas de baja tensión.

Monte y pruebe en este orden:

1. **Etiquete las cuatro bocas antes de cerrar el núcleo.** Marque exterior-entrada, impulsión-salida, interior/extracción-entrada y expulsión-salida. Siga físicamente ambos recorridos para evitar una conexión accidental entre corrientes.
2. **Asiente el núcleo en una carcasa rígida y desmontable.** Selle su perímetro para obligar al aire a pasar por los canales previstos y no alrededor de los bordes. El panel de servicio debe seguir siendo desmontable.
3. **Añada dos ventiladores protegidos de baja tensión.** Un recorrido es de impulsión y otro de extracción. No introduzca tensión de red en el prototipo. Fije los ventiladores para que no hagan vibrar paneles sueltos.
4. **Añada filtros accesibles.** Los portafiltros deben retirarse sin desmontar el núcleo. El filtro protege el intercambiador y el ventilador; no convierte cualquier aire exterior en aire seguro.
5. **Dé al agua un recorrido visible.** Si un ensayo frío puede producir condensación, coloque una bandeja desmontable o drenaje controlado bajo la zona correspondiente. No cree una cavidad húmeda oculta y mantenga el agua alejada de la electricidad.
6. **Marque cuatro puntos de temperatura.** Mida lo bastante cerca del núcleo para describir cada corriente, pero no junto al motor del ventilador, un calentador o una superficie fría que distorsione el sensor.
7. **Encienda primero cada ventilador por separado y luego ambos.** Confirme sentido, escuche vibraciones y busque pasos evidentes de aire que eviten el núcleo. Después mida caudal de impulsión y extracción con el mismo método.
8. **Espere a que las temperaturas se estabilicen y registre condiciones.** Anote las cuatro temperaturas, ambos caudales, tensión/corriente o potencia de ventiladores, condiciones ambientales, estado de filtros y ajuste de ventilación.
9. **Repita con otro caudal.** Un segundo punto de funcionamiento enseña más que repetir el primero. Observe cómo cambian a la vez recuperación de temperatura, ruido, potencia y equilibrio.
10. **Abra la caja al terminar.** Revise juntas, filtros, cara del núcleo y recorrido de condensado. Detenga el uso si las corrientes se mezclan, el agua alcanza partes eléctricas, un ventilador se calienta anormalmente, la carcasa se deforma o el flujo se vuelve inestable.

Así se obtiene un experimento real e inspeccionable de física de edificios sin convertirlo en un manual de conductos residenciales.

## Cuatro temperaturas permiten calcular una relación útil de banco

En un ensayo de invierno puede calcularse una efectividad térmica sencilla:

**ε_temp = (T_impulsión,salida − T_exterior,entrada) / (T_interior/extracción,entrada − T_exterior,entrada)**

Ejemplo: exterior-entrada 5°C, interior/extracción-entrada 21°C e impulsión-salida 17°C.

La diferencia disponible es 16°C. El aire entrante ha ganado 12°C. La efectividad térmica de banco es:

**12 / 16 = 0,75, es decir 75%**

Es un resultado experimental útil, pero hay que llamarlo correctamente.

**No es automáticamente un SRE del 75%.**

Natural Resources Canada define la Sensible Recovery Efficiency mediante procedimientos normalizados que tienen en cuenta, entre otros factores, energía de ventiladores, fugas o transferencia desde la extracción, desequilibrio de masas/caudales, control de escarcha y ganancias o pérdidas internas y externas. Por eso un SRE comercial no se compara directamente con una relación DIY de cuatro termómetros.

La distinción evita un error frecuente: convertir una lectura favorable en una afirmación de eficiencia certificada.

## El equilibrio cambia la medición y el edificio

Un HRV pretende ser un sistema de ventilación equilibrado, pero dos ventiladores aparentemente iguales no garantizan igual caudal. Filtros, conductos, pérdida de presión del núcleo y tolerancias de los ventiladores pueden separar ambas corrientes.

En el banco mida ambos caudales con el mismo instrumento y método. Si difieren, informe de la diferencia en vez de ocultarla promediando.

En un edificio el desequilibrio es aún más importante. Demasiada extracción puede crear depresión; demasiada impulsión, sobrepresión. Esas diferencias cambian por dónde se infiltra o exfiltra aire y pueden interactuar con aparatos de combustión.

Por eso poner ambos ventiladores al “mismo porcentaje” no equivale a una puesta en marcha residencial.

## La potencia de los ventiladores forma parte de la historia energética

Recuperar calor reduce la energía necesaria para acondicionar el aire de ventilación, pero los ventiladores consumen electricidad para moverlo a través del núcleo, filtros y conductos.

En un prototipo DC de baja tensión puede registrarse la potencia eléctrica en cada ajuste. Si tensión y corriente se miden correctamente:

**P_ventilador = V × I**

No reste sin más esa cifra de una estimación de “calor recuperado” para llamarla eficiencia certificada. El objetivo es comparar puntos de funcionamiento.

Si un núcleo más denso aporta solo una pequeña mejora de temperatura mientras aumentan mucho la potencia del ventilador, el ruido y la resistencia, el intercambiador “mejor” puede no ser el mejor sistema de ventilación.

## Condensación y escarcha son parte de la máquina

Con frío, el aire interior cálido de extracción puede enfriarse dentro del núcleo por debajo de su punto de rocío. Aparece condensación. Si el núcleo se enfría más, la escarcha puede estrechar los canales y reducir el caudal.

Los HRV de clima frío necesitan por eso una estrategia de condensado y gestión de escarcha. El desescarche puede cambiar temporalmente caudales y recuperación, otra razón por la que un SRE normalizado dice más que una única lectura DIY estable.

En el banco mantenga el agua visible y accesible. No oculte una zona húmeda bajo aislamiento solo para que la caja parezca terminada. Un panel de servicio fácil de abrir es más útil que una carcasa bonita pero sellada permanentemente.

## El filtro protege el equipo; la toma protege a las personas

Un HRV no es un purificador universal.

Los filtros pueden reducir partículas y mantener limpio el núcleo, pero no hacen segura cualquier ubicación de toma ni eliminan automáticamente monóxido de carbono, radón, vapores de disolventes, humo u otros gases. La EPA trata la ventilación como una parte de la estrategia de calidad del aire, junto con control de fuentes y filtración adecuada.

Una toma exterior permanente debe mantenerse alejada de salidas de aire, garajes, chimeneas, humo, tráfico intenso y otras fuentes locales de contaminación.

Es una decisión de diseño del edificio, no algo que pueda certificar un prototipo.

## HRV y ERV se diferencian en el núcleo

Un HRV transfiere principalmente calor sensible entre corrientes separadas.

Un ERV está diseñado para transferir calor **y humedad**. Su núcleo o rueda tiene por ello propiedades de material que no posee un simple intercambiador de placas metálicas o plásticas.

La diferencia importa en climas y edificios reales. Producción interior de humedad, sequedad invernal, humedad estival, escarcha y funcionamiento HVAC condicionan la elección.

Un núcleo casero de placas no se convierte en ERV perforándolo, usando material doméstico poroso o permitiendo fugas entre corrientes. La transferencia de humedad debe ocurrir mediante un material y sistema diseñados para ello.

## Por qué 1977 importa en la historia moderna del HRV

La Saskatchewan Conservation House de Regina se construyó como vivienda de demostración de bajo consumo y abrió al público en 1977. Su envolvente muy aislada y excepcionalmente estanca para la época mostró la otra cara del ahorro: cuando se reduce drásticamente la fuga casual de aire, hay que aportar aire fresco mecánicamente sin tirar el calor que la envolvente acaba de conservar.

La historia de tecnología residencial de CMHC describe el intercambiador aire-aire hecho a mano en aquella casa como precursor de los HRV. La misma fuente explica cómo aquella demostración alimentó investigación, normas y una industria canadiense, mientras se resolvían problemas como formación de escarcha y ruido de ventiladores.

Por eso 1977 es un hito bien documentado en la **línea residencial moderna del HRV**. No significa que Canadá inventara ese año los intercambiadores, la ventilación o la recuperación de calor.

## Del experimento al sistema del edificio

En el banco puede aprender si el calor atraviesa el núcleo, cómo el caudal cambia el resultado, si las juntas fugan, si aparece condensación y cómo varía la potencia de los ventiladores.

Una vivienda plantea otras preguntas:

- cuánto aire exterior necesita cada espacio ocupado;
- de dónde se extrae el aire viciado;
- cómo se dimensionan y equilibran los conductos;
- cómo resuelven las penetraciones fuego y continuidad de la envolvente;
- cómo trabaja el equipo durante escarcha y desescarche;
- dónde drena el condensado en invierno;
- qué ocurre cuando campana, extractor de baño o aparato de combustión cambian la presión;
- cómo se mantienen realmente filtros y núcleo;
- cómo llega el ruido a las habitaciones;
- si equipo e instalación cumplen los requisitos locales.

Por eso el proyecto DIY debe terminar en un prototipo medido, no en “ahora conéctelo a la casa”.

Un HRV de banco exitoso hace visibles el camino del calor, el camino del aire y los compromisos. Un HRV residencial exitoso es un sistema de edificio diseñado y puesto en marcha. Comparten física, no nivel de evidencia.

## Fuentes

- [CMHC — Three Decades of Innovation in Housing Technology: 1966–1996](https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf)
- [Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing](https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards)
- [Natural Resources Canada — Energy and heat recovery ventilators](https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators)
- [Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications](https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications)
- [Natural Resources Canada — Keeping The Heat In: Operating your house](https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems)
- [U.S. Department of Energy — HVAC Energy Recovery Ventilation](https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation)
- [U.S. Environmental Protection Agency — Improving Indoor Air Quality](https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality)
