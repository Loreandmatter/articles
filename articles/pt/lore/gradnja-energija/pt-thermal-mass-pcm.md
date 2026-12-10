---
title: "Massa térmica com PCM: armazenamento de calor latente em edifícios"
slug: "pt-thermal-mass-pcm"
conceptId: "termalna-masa-pcm"
description: "Guia científico e prático sobre materiais de mudança de fase (PCM) em edifícios: termodinâmica do calor latente, problema de Stefan na condutividade, parafinas vs hidratos de sal, regeneração noturna e segurança contra incêndios."
excerpt: "O PCM pode armazenar bastante calor latente, mas o desempenho instalado depende da transição térmica, fração ativa, transferência de calor e regeneração."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1946
yearDisplay: "1946 — Maria Telkes e o projeto de energia solar do MIT testam sulfato de sódio (sal de Glauber) como armazenamento de calor latente numa casa solar nos Estados Unidos; marco histórico de investigação, não a invenção de todos os PCM"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "research-context"
originDisplay: "Estados Unidos — a experiência solar do MIT de 1946 com sal de Glauber serve como marco de investigação de energia em edifícios; a física da mudança de fase e o armazenamento térmico têm história internacional mais ampla"
originCanonical: true
tags: ["construção", "energia", "PCM", "massa térmica", "armazenamento térmico", "envolvente"]
coverImage: "/images/pt/lore/gradnja-energija/pt-thermal-mass-pcm/cover.webp"
coverImageAlt: "Ilustração de massa térmica"
gallery: []
sources:
  - title: "U.S. Patent and Trademark Office — A Solar Life"
    url: "https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life"
  - title: "U.S. Department of Energy — Thermal Energy Storage"
    url: "https://www.energy.gov/cmei/buildings/thermal-energy-storage"
  - title: "U.S. Department of Energy — Multipurpose Latent Heat Storage System for Building Applications"
    url: "https://www.energy.gov/cmei/buildings/articles/multipurpose-latent-heat-storage-system-building-applications"
  - title: "U.S. Department of Energy — Novel Materials in Thermal Energy Storage for Buildings"
    url: "https://www.energy.gov/cmei/buildings/articles/thermal-energy-storage-webinar-series-novel-materials-thermal-energy"
  - title: "NIST — Phase Change Thermal Energy Storage and the Model Building Codes"
    url: "https://www.nist.gov/publications/phase-change-thermal-energy-storage-and-model-building-codes"
  - title: "Han & Lu — Phase Change Materials Integrated into Building Envelopes for Thermal Management"
    url: "https://doi.org/10.1016/j.jobe.2025.112063"
  - title: "Zhao et al. — Application Research and Effectiveness Analysis of Phase Change Materials in Building Envelope"
    url: "https://doi.org/10.1016/j.enbuild.2024.114923"
  - title: "MIT OpenCourseWare — Latent Heat"
    url: "https://ocw.mit.edu/courses/res-tll-004-stem-concept-videos-fall-2013/resources/latent-heat/"
  - title: "Phase Change Materials in Residential Buildings — peer-reviewed review"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12072427/"
  - title: "MIT Libraries — Dover Sun House"
    url: "https://libguides.mit.edu/c.php?g=175920&p=1160875"
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "jeKgmCOtifo"
  title: "Orange Climate - PCM in a Climate Ceiling"
  description: "Vídeo associado a materiais de mudança de fase num teto climático; fabricante original, montagem, medições de temperatura e resultados não foram verificados de forma independente. O PCM armazena e liberta calor latente apenas num ciclo térmico adequado; não substitui o isolamento nem o arrefecimento. O encapsulamento, fugas, reação ao fogo e aprovações exigem projeto qualificado."
  url: "https://www.youtube.com/watch?v=jeKgmCOtifo"
readTime: 12
related: []
---

<aside class="article-warning" role="note">
**Avisos críticos de segurança e dimensionamento: inflamabilidade de parafinas, perigo de fugas e a falha por «bateria descarregada»:**
1. **Segurança contra incêndio de PCM parafínicos:** As parafinas são combustíveis e podem vazar se o invólucro falhar. Microencapsulamento ou uma classe isolada de ensaio ao fogo não demonstram a conformidade de toda a parede ou teto. Usar produtos e sistemas aprovados para a aplicação, com testes de fogo, fumo e instruções de montagem adequados.
2. **Regeneração noturna incompleta:** O PCM armazena calor e precisa de o libertar para solidificar de novo. A recuperação depende da temperatura de cristalização, trocas térmicas, duração e condições de utilização; diferenças fixas de 3–5 °C e 4–6 renovações por hora não são requisitos universais.
3. **Proibição estrita de furar macrocápsulas:** Nunca corte, perfure ou aparafuse cassetes seladas de alumínio ou polímero com PCM. Fugas de parafina líquida no interior de paredes destroem isolamentos minerais, mancham o gesso cartonado e provocam corrosão em perfis metálicos.
</aside>

A massa térmica tradicional — paredes maciças de betão armado, alvenaria de pedra ou tijolo maciço — atenua as variações de temperatura interior através do **armazenamento de calor sensível**. Quando a radiação solar e os ocupantes aquecem a divisão, a massa do betão aquece absorvendo calor; quando o ar arrefece, liberta essa energia. Contudo, este método requer cargas estruturais colossais e tolera oscilações térmicas interiores de 4 °C a 8 °C para acumular calor significativo.

Os materiais de mudança de fase (PCM) absorvem calor ao fundir e libertam-no ao solidificar. A transição pode ocorrer numa faixa própria de cada formulação, não necessariamente em 1–2 °C nem a temperatura perfeitamente constante. O efeito útil depende das trocas térmicas, colocação e regeneração.

```
          DINÂMICA DE MUDANÇA DE FASE E ACUMULAÇÃO DE CALOR LATENTE

     Temperatura (°C)
          ^
          |                        /  Fase líquida (calor sensível)
          |                       /   Cp,l ≈ 2,1 kJ/(kg·K)
    T2 ---+----------------------/
          |                     +-----------------------------+
          |                     | TRANSIÇÃO DE FASE (Fusão)   |
    Tm ---+---------------------+ Calor latente ΔHf           +--------
          |                     | 150–240 kJ/kg a T constante |
          |                    /+-----------------------------+
    T1 ---+-------------------/
          |                  /  Fase sólida (calor sensível)
          |                 /   Cp,s ≈ 1,8 kJ/(kg·K)
          +------------------------------------------------------------>
                                                        Energia térmica Q
```

## Termodinâmica do calor latente: PCM face ao betão

A energia térmica acumulada por um PCM ao ser aquecido desde uma temperatura inicial $T_1$ (sólido) até uma temperatura final $T_2$ (líquido) expressa-se pela soma das componentes sensível e latente:

$$Q = m \cdot \left[ \int_{T_1}^{T_m} C_{p,s}(T)\,dT + \Delta H_f + \int_{T_m}^{T_2} C_{p,l}(T)\,dT \right]$$

em que:
- $m$ é a massa do PCM ($\text{kg}$),
- $C_{p,s}$ e $C_{p,l}$ são as capacidades térmicas mássicas nos estados sólido e líquido ($\text{kJ/(kg}\cdot\text{K)}$),
- $T_m$ é a temperatura nominal de fusão ($^\circ\text{C}$),
- $\Delta H_f$ é o calor latente específico de fusão ($\text{kJ/kg}$, habitualmente $150\text{--}240\text{ kJ/kg}$).

### Comparação quantitativa: 45 vezes mais compacidade por massa

Num intervalo de conforto ambiente onde a oscilação térmica diária é tolerada em apenas **4 °C** (ex.: de 20 °C a 24 °C):
- **Betão armado:** $C_p \approx 1{,}0\text{ kJ/(kg}\cdot\text{K)}$. Para uma subida de $\Delta T = 4\text{ K}$, um quilograma de betão armazena:
  $$Q_{\text{betão}} = 1\text{ kg} \cdot 1{,}0\text{ kJ/(kg}\cdot\text{K)} \cdot 4\text{ K} = 4\text{ kJ}$$
- **PCM parafínico ($T_m = 22\,^\circ\text{C}$, $\Delta H_f = 180\text{ kJ/kg}$):** Nessa mesma amplitude de 4 °C, um quilograma de parafina acumula calor sensível sólido ($2\text{ K} \cdot 1{,}8 = 3{,}6\text{ kJ}$), a totalidade do calor latente de fusão ($180\text{ kJ}$) e calor sensível líquido ($2\text{ K} \cdot 2{,}1 = 4{,}2\text{ kJ}$):
  $$Q_{\text{PCM}} = 3{,}6 + 180 + 4{,}2 = 187{,}8\text{ kJ}$$

Neste **exemplo idealizado por quilograma**, a fusão integral de parafina pura pode armazenar cerca de **47 vezes** a energia de 1 kg de betão aquecido 4 K. Isto não prova equivalência automática entre uma placa fina e uma parede espessa: a carga de PCM, cápsulas, ciclo térmico e transferência de calor afetam a capacidade útil.

## O gargalo da condutividade térmica: Problema de Stefan e cinética de troca

Apesar da sua colossal capacidade latente, os PCM orgânicos partilham uma desvantagem física crítica: **a condutividade térmica extremamente reduzida** ($k \approx 0{,}15\text{--}0{,}25\text{ W/(m}\cdot\text{K)}$ nas parafinas, face a $k \approx 1{,}5\text{ W/(m}\cdot\text{K)}$ no betão).

Quando a superfície em contacto com a divisão funde, a camada de cera líquida comporta-se como isolamento térmico, impedindo a penetração do calor até ao núcleo sólido. De acordo com o problema de Stefan para a frente de transição de fase, o tempo de fusão de uma camada de espessura $L$ cresce com o quadrado da espessura:

$$t_{\text{fusão}} \approx \frac{\rho \cdot \Delta H_f \cdot L^2}{2 \cdot k \cdot \Delta T}$$

Uma camada de parafina de 50 mm pode fundir lentamente, mas não se pode garantir um tempo universal superior a **15 horas** só a partir da espessura. Importam a diferença de temperatura, as resistências de superfície, a geometria e as propriedades do produto.

### Soluções tecnológicas para dinamizar a transferência de calor:
1. **Microencapsulamento:** Fechamento do PCM em microesferas de 2 a 20 µm em resina polimérica (melamina ou acrílico). A enorme área superficial específica ($A/V$) encurta as distâncias de difusão a uma fração milimétrica, assegurando resposta quase instantânea.
2. **Matrizes de grafite natural expandido (ENG):** A adição de redes porosas de grafite eleva a condutividade térmica efetiva de $0{,}2$ para mais de $3{,}0\text{ a }5{,}0\text{ W/(m}\cdot\text{K)}$, viabilizando regimes rápidos de carga e descarga.
3. **Alhetas e colmeias de alumínio:** As macrocassetes incorporam divisórias metálicas condutoras que canalizam o calor diretamente ao centro da matéria.

## Comparativo de materiais: Parafinas orgânicas vs hidratos de sal inorgânicos

| Propriedade | PCM orgânicos (Parafinas e ácidos gordos) | PCM inorgânicos (Hidratos de sal, ex. sal de Glauber) |
| --- | --- | --- |
| **Calor latente de fusão ($\Delta H_f$)** | $150\text{--}220\text{ kJ/kg}$ | **$180\text{--}280\text{ kJ/kg}$** (maior densidade volumétrica) |
| **Condutividade térmica ($k$)** | Baixa ($0{,}15\text{--}0{,}25\text{ W/(m}\cdot\text{K)}$) | **Moderada ($0{,}5\text{--}1{,}0\text{ W/(m}\cdot\text{K)}$)** |
| **Variação volumétrica na fusão** | Elevada (até 10–15 % de dilatação) | Moderada (~5 %) |
| **Estabilidade cíclica (>10.000 ciclos)** | **Excelente (fusão congruente)** | Sujeitos a segregação de fases sem espessantes |
| **Subarrefecimento (Supercooling)** | Praticamente nulo | **Severo ($5\text{--}15\,^\circ\text{C}$ sem nucleadores)** |
| **Reação ao fogo** | **Combustíveis (hidrocarbonetos)** | **Incombustíveis (sais minerais)** |
| **Corrosão sobre metais** | Não corrosivos | **Muito agressivos para o aço e alumínio** |

## O imperativo da regeneração noturna e o efeito de «bateria descarregada»

A falha mais habitual em edifícios que incorporam PCM é ignorar o arrefecimento noturno. O PCM comporta-se estritamente como um acumulador: **não pode armazenar energia térmica de dia se não tiver sido descarregado durante a noite**.

1. **Absorção diurna:** Quando o PCM atinge a faixa de transição, pode fundir parcial ou totalmente e absorver calor latente. Reduções de 2–4 °C no pico interior registadas em alguns estudos não são garantia para todos os edifícios.
2. **Descarga noturna (regeneração / solidificação):** Para se apresentar solidificado na manhã seguinte, o material tem de ceder essa energia a uma fonte fria:
   - **Ventilação noturna passiva:** Funciona quando o ar exterior e as superfícies estão suficientemente frios para retirar calor ao PCM escolhido; 18 °C não é limite universal.
   - **Ventilação ou arrefecimento ativos:** Dimensionar caudal, duração e controlo segundo o produto, clima e cargas térmicas; 4–6 renovações por hora não é regra geral.
3. **Descarga incompleta:** Se o PCM permanecer sobretudo líquido após uma noite quente, restará menos capacidade latente no dia seguinte. A temperatura real do material e a curva de solidificação importam mais do que um limiar universal de 22 °C; continua a existir capacidade sensível.

## Diagnóstico e resolução de anomalias

| Sintoma detetado | Causa provável | Correção de engenharia |
| --- | --- | --- |
| **O PCM não funde nos dias mais quentes de verão** | Temperatura de transição de fase demasiado alta para a região, ou PCM aplicado pelo exterior de um isolamento espesso. | Escolher um PCM com ponto de fusão mais baixo (ex.: 21 °C em vez de 26 °C); relocalizar o PCM na face interior aquecida. |
| **A eficácia diminui em dias sucessivos** | O PCM pode não solidificar totalmente entre períodos quentes. | Confirmar a faixa de solidificação, temperaturas medidas e disponibilidade de dissipação; projetar arrefecimento adequado em vez de impor uma diferença fixa. |
| **O sal hidratado perde capacidade ao fim de meses** | Fusão incongruente e segregação de fases (o sal anidro decanta para o fundo do recipiente sem se reidratar). | Substituir por fórmulas tixotrópicas espessadas com argila bentonítica ou sílica pirogénica anti-sedimentação. |
| **Manchas gordurosas no gesso ou odor a parafina** | Rutura acidental, fadiga mecânica ou vedação deficiente nas macrocassetes. | Substituir por gesso cartonado com PCM microencapsulado ou utilizar painéis de alumínio sem soldaduras testados a pressão. |
| **Pouco calor libertado apesar do arrefecimento** | Alguns sais hidratados apresentam sobrarrefecimento ou separação de fases. | Seguir dados do fabricante e formulações testadas; não adicionar bórax ou nucleantes a módulos instalados. |

## Evolução histórica: De Maria Telkes (1946) aos edifícios contemporâneos

O pioneirismo científico da integração de PCM na arquitetura pertence à biofísica húngaro-americana **Dra. Maria Telkes** («A Rainha do Sol») no Massachusetts Institute of Technology (MIT), no âmbito do *Godfrey L. Cabot Solar Energy Research Project*.

Em **1946**, Maria Telkes iniciou ensaios exaustivos com sulfato de sódio decahidratado ($\text{Na}_2\text{SO}_4 \cdot 10\text{H}_2\text{O}$, sal de Glauber), reconhecendo que a sua temperatura de fusão de **32,4 °C** e o seu elevado calor latente de $251\text{ kJ/kg}$ faziam dele o meio ideal para captação solar térmica passiva.

A **Dover Sun House** foi construída em Massachusetts em 1948 por Maria Telkes e a arquiteta Eleanor Raymond. Armazenava calor solar em depósitos de sal de Glauber; relatos indicam cerca de **20–21 toneladas**. Foi experiência pioneira, mas sofreu problemas de segregação e fiabilidade. Não se comprova garantia de dez dias consecutivos de aquecimento sem sol.

Apesar de o protótipo de Dover ter evidenciado os obstáculos dos sais inorgânicos — corrosão dos recipientes, sedimentação e perda de rendimento —, Telkes estabeleceu o postulado do armazenamento térmico: **um material de mudança de fase só é viável se o seu encapsulamento for absoluto e a cinética dos seus ciclos de carga e descarga for rigorosamente dominada**.

Hoje em dia, a indústria emprega microcápsulas poliméricas e compostos de grafite incorporados em tetos falsos e painéis de gesso, concretizando a visão de 1946 da Dra. Telkes de edifícios termicamente descarbonizados e autorregulados.

## Fontes

- [U.S. Patent and Trademark Office — A Solar Life](https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life)
- [U.S. Department of Energy — Thermal Energy Storage](https://www.energy.gov/cmei/buildings/thermal-energy-storage)
- [U.S. Department of Energy — Multipurpose Latent Heat Storage System for Building Applications](https://www.energy.gov/cmei/buildings/articles/multipurpose-latent-heat-storage-system-building-applications)
- [U.S. Department of Energy — Novel Materials in Thermal Energy Storage for Buildings](https://www.energy.gov/cmei/buildings/articles/thermal-energy-storage-webinar-series-novel-materials-thermal-energy)
- [NIST — Phase Change Thermal Energy Storage and the Model Building Codes](https://www.nist.gov/publications/phase-change-thermal-energy-storage-and-model-building-codes)
- [Han & Lu — Phase Change Materials Integrated into Building Envelopes for Thermal Management](https://doi.org/10.1016/j.jobe.2025.112063)
- [Zhao et al. — Application Research and Effectiveness Analysis of Phase Change Materials in Building Envelope](https://doi.org/10.1016/j.enbuild.2024.114923)
- [MIT OpenCourseWare — Latent Heat](https://ocw.mit.edu/courses/res-tll-004-stem-concept-videos-fall-2013/resources/latent-heat/)
- [Phase Change Materials in Residential Buildings — review](https://pmc.ncbi.nlm.nih.gov/articles/PMC12072427/)
- [MIT Libraries — Dover Sun House](https://libguides.mit.edu/c.php?g=175920&p=1160875)
