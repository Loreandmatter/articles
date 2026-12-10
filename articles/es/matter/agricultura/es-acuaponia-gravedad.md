---
title: "Acuaponía por gravedad: lo que la gravedad puede y no puede hacer"
slug: "es-acuaponia-gravedad"
conceptId: "akvaponika-gravitacija"
description: "La acuaponía por gravedad reduce la altura de bombeo, pero no impide todos los vaciados del tanque; hay que comprobar sifones inversos, fugas, rebosaderos obstruidos y aireación de emergencia."
excerpt: "La gravedad baja el agua gratis, pero no la puede subir. La clave del éxito es una bomba protegida en el depósito de recogida (sistema CHOP) y aireación continua."
legacyCategory: "poljoprivreda"
era: "lab"
topic: "poljoprivreda"
subcategory: "tlo-navodnjavanje"
year: 1975
yearDisplay: "1975 — publicación estadounidense que documenta la integración de piscicultura e hidroponía; hito de investigación moderna, no fecha de invención"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Estados Unidos — contexto documentado de investigación moderna en peces e hidroponía; las prácticas integradas tradicionales tienen historias independientes"
originCanonical: true
tags: ["agricultura", "acuaponia", "calidad del agua", "peces", "plantas", "seguridad"]
coverImage: "/images/es/lab/poljoprivreda/es-acuaponia-gravedad/cover.webp"
coverImageAlt: "Sistema acuapónico doméstico con tanques de peces y bancales"
gallery: []
related: ["vertikalna-poljoprivreda"]
video:
  youtubeId: "T15gXm6ha_I"
  title: "Backyard Aquaponics — Fish and Vegetables in a Closed Loop"
  description: "Vídeo asociado sobre acuaponía doméstica; tanques, filtración y circuitos filmados no comprobados de forma independiente. La gravedad mueve el agua hacia abajo, pero un circuito cerrado debe elevarla, airearla y mantener la biofiltración para amoníaco, nitrito y salud de los peces. Ver fluir agua no demuestra una calidad segura; proteja la electricidad del agua y prevea bloqueos o fallos de bombeo."
  url: "https://www.youtube.com/watch?v=T15gXm6ha_I"
language: "es"
dateCreated: "2026-06-10T12:00:00.000Z"
dateUpdated: "2026-09-23T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "USGS — Fish farming and hydroponics (1975)"
    url: "https://www.usgs.gov/publications/fish-farming-and-hydroponics"
  - title: "University of the Virgin Islands — Aquaculture Research (Dr. James Rakocy UVI System)"
    url: "https://www.uvi.edu/research/agricultural-experiment-station/aquaculture-home/"
  - title: "FAO — Small-scale aquaponic food production: Integrated fish and plant farming"
    url: "https://www.fao.org/family-farming/detail/en/c/1743023/"
  - title: "Kentucky State University — Aquaponics Production Manual: Water Quality Parameters"
    url: "https://farmhub.ag/resources/library/aquaponics-production-manual/6-water-quality-parameters"
  - title: "Oklahoma State University Extension — Principles of Small-Scale Aquaponics"
    url: "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics.html"
  - title: "Southern Regional Aquaculture Center — Building a Simple At-home Aquaponics System (SRAC 5010)"
    url: "https://www.srac.msstate.edu/pdfs/Fact%20Sheets/5010.pdf"
---

<aside class="article-warning" role="note">
**Seguridad animal y eléctrica:** Fallos de aireación, bloqueos y sifonados pueden poner peces en peligro rápidamente, pero **no existe un plazo fijo universal de muerte en 60 minutos**. Instalar aireación de reserva, alarmas y dispositivos diferenciales conformes con la normativa, con ayuda de un electricista. Comprobar compatibilidad alimentaria e historial de recipientes; **el sello HDPE solo no demuestra inocuidad**.
</aside>

La acuaponía integra la acuicultura de recirculación con la hidroponía vegetal en un circuito cerrado. No obstante, el término «acuaponía por gravedad» induce con frecuencia al error de pensar que un sistema biológico puede funcionar sin bombas de agua.

La termodinámica es taxativa: la gravedad permite que el agua descienda sin coste energético, pero en un circuito cerrado es imprescindible aportar trabajo mecánico ($W = m \cdot g \cdot \Delta h$) para elevarla de nuevo al punto de origen. La función primordial de la gravedad es evitar la multiplicación de bombas y garantizar que el tanque de peces jamás pueda vaciarse accidentalmente.

## Configuración hidráulica CHOP

En montajes aficionados incorrectos, se coloca una bomba sumergible en el fondo del estanque de peces que bombea directamente a las plantas. Si revienta un tubo o se desborda un bancal, la bomba vaciará el estanque en minutos, matando a todos los peces.

La ingeniería acuapónica resuelve este riesgo mediante el esquema **CHOP** (*Constant Height, One Pump* — Altura constante, una bomba):

1. **Tanque y rebosadero:** Un rebosadero bien dimensionado mantiene un nivel aproximadamente constante en condiciones normales. **Averías, obstrucciones, retro-sifonado o fugas pueden reducir o vaciar el tanque**; no queda «100 % lleno» en todo fallo. Probar corte eléctrico, entrada de aire, desbordamiento de emergencia y nivel mínimo.
2. **Caída por gravedad a través de filtros y bancales:** El agua efluente pasa por gravedad a un decantador de sólidos (filtro vórtex), entra al biofiltro y riega los bancales de cultivo.
3. **Depósito de recogida (*sump tank*):** El agua drenada de los bancales cae al punto más bajo del sistema: el depósito sumidero.
4. **Bomba en el sumidero:** La bomba de retorno limita algunos escenarios de vaciado, pero **no garantiza la seguridad de los peces** ante una fuga, atasco o sifón inverso. Instalar protección contra funcionamiento en seco, detección de fugas y aireación de respaldo independiente.

## Bioquímica del ciclo del nitrógeno

Los peces excretan nitrógeno amoniacal total (TAN) por sus branquias. Las bacterias aerobias convierten este desecho tóxico en nitrato asimilable:

$$\text{NH}_4^+ + 1,5\,\text{O}_2 \xrightarrow{\text{Nitrosomonas}} \text{NO}_2^- + \text{H}_2\text{O} + 2\,\text{H}^+$$
$$\text{NO}_2^- + 0,5\,\text{O}_2 \xrightarrow{\text{Nitrobacter / Nitrospira}} \text{NO}_3^-$$

- **Consumo de oxígeno:** La oxidación de 1 mg de amoníaco consume **4,57 mg de oxígeno disuelto ($\text{O}_2$)**. Sin aireación forzada, peces y bacterias mueren por asfixia conjunta.
- **Acidificación del agua:** Se liberan iones de hidrógeno ($\text{H}^+$), consumiendo 7,14 mg de alcalinidad ($\text{CaCO}_3$) por mg de TAN oxidado. El pH desciende de forma continua y debe corregirse con carbonato potásico o hidróxido cálcico.

| Parámetro | Rango óptimo | Límite crítico | Efecto biológico |
|---|---|---|---|
| **Oxígeno disuelto (DO)** | Objetivo general próximo a 5–8 mg/L | Alerta según especie y temperatura | El estrés y la mortalidad no ocurren a un umbral idéntico para todas las especies. |
| **pH** | Compromiso FAO orientativo 6–7 | Controlar tendencia y población | La nitrificación se reduce con pH bajo sin detenerse exactamente en 6,0; el hierro disponible depende de química y pH. |
| **Nitrógeno amoniacal total (TAN) y NH₃ libre** | Medir TAN y estimar NH₃ con pH y temperatura | Toxicidad según especie y unidades | La fracción tóxica de NH₃ aumenta con pH y temperatura; distinguir mg NH₃/L de mg NH₃-N/L. |
| **Nitrito (NO₂⁻ o NO₂-N)** | Mantener bajo; vigilar el biofiltro | Umbral según especie, cloruros y unidades | Riesgo de metahemoglobinemia; mg NO₂⁻/L no equivale a mg NO₂-N/L. |
| **Nitrato (NO₃⁻ o NO₃-N)** | Equilibrio entre plantas y peces | No hay umbral inocuo universal | La exposición crónica y las unidades de laboratorio importan. |

**Nota química:** Los 4,57 mg de O₂ y 7,14 mg de alcalinidad como CaCO₃ se consumen **por mg de nitrógeno amoniacal (TAN-N) oxidado totalmente a nitrato**, no por mg de moléculas de amoníaco. No añadir bases concentradas directamente a un tanque con peces; ajustar solo tras medir pH y alcalinidad.

## Sifón de campana (*Bell Siphon*)

En bancales rellenos de arcilla expandida o grava, el sifón de campana automatiza el ciclo de inundación y vaciado (*flood-and-drain*):
1. **Llenado:** El agua sube despacio hasta rebasar el tubo vertical central.
2. **Cebado:** El agua evacua aire y llena gradualmente la salida. **La diferencia de altura y presión** mantiene el flujo hasta que entra aire; caudal, geometría y fugas determinan si el sifón arranca. No se vacía automáticamente todo el depósito.
3. **Descebe (*burp*):** Al bajar el nivel al mínimo, entra aire por el tubo auxiliar (*snorkel*), interrumpiendo el vacío y reanudando el llenado.

## Separación de sólidos: protección del biofiltro

**El tratamiento de sólidos depende del sistema:** La eliminación mecánica protege los biofiltros en sistemas con peces, pero un separador de vórtice no es una centrífuga y **una retención del 80–90 % no es universal**. Los decantadores por gravedad y separadores ciclónicos dependen del tiempo de residencia hidráulico y de la sedimentación; elija y mantenga el equipo según la carga de alimentación, el caudal y el sustrato de cultivo. La acumulación de sólidos puede crear zonas anóxicas, pero las bacterias desnitrificantes no son patógenos obligados ni se produce $\text{H}_2\text{S}$ en todos los lechos.

## Contexto histórico: línea de investigación moderna

La publicación de 1975 *Fish farming and hydroponics* constituye un **hito documentado de investigación moderna**, no una prueba de que la acuaponía de recirculación se inventase ese año. Las prácticas tradicionales combinadas y los sistemas UVI posteriores tienen cronologías distintas.

Durante la década de 1980, el Dr. James Rakocy en la Universidad de las Islas Vírgenes (UVI) estableció la referencia técnica mundial para la acuaponía comercial en cultivo en aguas profundas (DWC). El indicador `year: 1975` sitúa esta transición hacia la bioponía técnica contemporánea.

## Matriz de diagnóstico de averías (5 niveles)

| Síntoma | Causa principal | Solución |
|---|---|---|
| **Peces boquean en superficie** | Hipoxia, nitrito o deterioro del agua | **Activar aireación de emergencia, suspender alimentación, medir DO, TAN, pH, nitrito y temperatura y consultar especialista.** Cambiar parcialmente agua solo cuando sea necesario y esté declorada, a temperatura y pH compatibles; no imponer 25 % universal. |
| **El sifón no se ceba** | Caudal o diseño incorrectos, aire atrapado o fuga | Asegurar desbordamiento, ensayar caudal y campana sin peces; **dos codos de 90° no garantizan solución**. |
| **El sifón no se desceba (drena continuo)** | Caudal excesivo o tubo de aireación (*snorkel*) obstruido | Reducir entrada de agua con llave de paso o limpiar el tubo de aireación. |
| **Clorosis entre nervios** | Falta de hierro, pH o desequilibrio nutricional | Analizar agua y plantas antes de escoger quelato y dosis; **no ajustar pH ni hierro por receta universal**. |
| **Sumidero seco y bancal inundado** | Atasco del desagüe por raíces invasivas | Limpiar la rejilla del sifón y retirar raíces. |

## Preguntas frecuentes (FAQ)

### ¿Cuáles son los mejores peces para principiantes?
La tilapia del Nilo (*Oreochromis niloticus*) es la más recomendada por su extrema tolerancia a cambios de oxígeno y amoníaco. En aguas frías, la carpa o la trucha arcoíris (ésta exige temperaturas $< 18\,^\circ\text{C}$ y oxígeno $> 7\text{ mg/L}$).

### ¿Se cambia el agua del sistema?
No necesariamente. Además de reponer evaporación, pueden hacer falta cambios parciales por sales, contaminación, enfermedad o emergencia. **Nunca cambiar agua y perder siempre 1–3 % diario no son reglas universales**.

### ¿Son aptos los depósitos IBC?
Usar recipientes con procedencia, uso anterior y material documentados para agua de peces y plantas alimentarias. **El símbolo HDPE no demuestra por sí solo aptitud**; descartar envases de contenido químico peligroso o desconocido.
