---
title: "Aquecedor solar de ar: termodinâmica de fluxo, geometria do absorvedor e segurança"
slug: "pt-aquecedor-solar-de-ar"
conceptId: "solarni-grejac-vazduha"
description: "Como um aquecedor solar de ar transforma a radiação em potência térmica útil. Cálculo do caudal mássico, aerodinâmica, controlo diferencial e proteção contra gases tóxicos."
excerpt: "Uma temperatura de insuflação muito alta esconde frequentemente um rendimento térmico deficiente. Conheça a equação de transferência de calor, as vantagens do fluxo dorsal e as regras para uma integração segura no edifício."
legacyCategory: "gradnja"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1881
yearDisplay: "1881 · Edward S. Morse patenta em Salem, Massachusetts, um aquecedor solar de ar envidraçado montado em parede"
region: "North America"
country: "United States"
originDisplay: "Salem, Massachusetts, Estados Unidos · patente de Edward S. Morse de 1881 para um aquecedor de ar envidraçado montado em parede · marco documentado do aquecimento solar de ar, não uma afirmação de que o aquecimento solar nasceu lá"
originCountries: ["United States"]
originBasis: "research-context"
originCanonical: true
tags: ["energia", "aquecimento", "energia solar térmica", "ventilação", "segurança"]
coverImage: "/images/pt/lore/gradnja-energija/pt-aquecedor-solar-de-ar/cover.webp"
coverImageAlt: "Aquecedor solar de ar"
gallery: []
related: ["solarni-kolektor-rast", "pasivno-solarno-grejanje", "solarni-dimnjak", "solarni-bojler"]
howToHeading: "Guia de execução: dimensionamento, fabrico e instalação"
sources:
  - title: "IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems"
    url: "https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf"
  - title: "U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays"
    url: "https://patents.google.com/patent/US246626A/en"
  - title: "DOE/NREL — Solar Ventilation Preheating"
    url: "https://www.nrel.gov/docs/fy99osti/26012.pdf"
  - title: "DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System"
    url: "https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf"
  - title: "IEA SHC Task 73 — Testing transpired air collectors"
    url: "https://pubs.iea-shc.org/article?NewsID=607"
  - title: "Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat"
    url: "https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm"
language: "pt"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "VhhJt-ZzRwI"
  title: "DIY Solar Air Heater: Step-by-Step Building Guide"
  description: "Vídeo associado sobre aquecedores solares de ar; o autor original, os componentes, a montagem e a segurança não foram verificados de forma independente. Temperatura elevada na saída não é prova de elevado calor útil entregue. Superfícies quentes, sobreaquecimento em estagnação e qualidade do ar interior exigem projeto qualificado."
  url: "https://www.youtube.com/watch?v=VhhJt-ZzRwI"
featured: false
readTime: 12
---

<aside class="article-warning" role="note">
**Avisos críticos de qualidade do ar interior e segurança contra incêndios:**
1. **Emissão de gases tóxicos em estagnação térmica:** Se o ventilador parar ou houver corte de energia num dia de sol intenso, a temperatura no interior do coletor atinge rapidamente entre 130 °C e 160 °C (regime de estagnação). A estas temperaturas, tintas em spray vulgares, esferovite (EPS), poliestireno extrudido (XPS) e espumas de poliuretano sofrem pirólise, libertando vapores cancerígenos de estireno, benzeno e formaldeído. Se o coletor estiver ligado à habitação, estes compostos são insuflados diretamente nos quartos. Para o isolamento, utilize exclusivamente lã de rocha de alta densidade sem ligantes orgânicos com face em folha de alumínio, e pinte o absorvedor apenas com tinta anticalórica para recuperadores, curada ao sol antes da montagem.
2. **Arrefecimento noturno e condensação:** Sem um registo de gravidade ou motorizado estanque, o coletor funciona de noite como um radiador frio. O ar glacial desce pelo duto para dentro de casa, enquanto a humidade ambiente condensa no vidro frio, favorecendo o aparecimento de fungos nos dutos.
3. **Travessia de paredes e proteção contra incêndio:** Todas as passagens através de paredes ou lajes devem incorporar mangas de aço e registos corta-fogo com fusível térmico (72 °C) para impedir a propagação de chamas pelas condutas.
</aside>

É muito frequente construtores amadores celebrarem uma temperatura de 65 °C na boca de saída do coletor, enquanto a divisão permanece desconfortavelmente fria. A grandeza física ignorada é o **caudal mássico de ar**.

Aquecer um fio de ar em 45 °C transporta uma quantidade desprezível de energia térmica quando comparado com aquecer um caudal cinco vezes superior em 15 °C. Quando um coletor opera a temperaturas internas extremas, as perdas térmicas por radiação e convecção através do vidro frontal disparam, e o rendimento global cai para perto de zero.

Um aquecedor solar de ar não é uma caixa quente estática: é um **permutador de calor por convecção forçada**. A sua eficácia mede-se nos quilowatts-hora de calor útil entregues à habitação, e não no valor máximo registado num termómetro de saída.

## Termodinâmica da transferência de calor: potência versus temperatura

A potência térmica útil entregue pelo aquecedor solar à corrente de ar ($\dot{Q}_u$, em Watts) é governada pela equação fundamental do calor sensível:

$$\dot{Q}_u = \dot{m} \cdot C_p \cdot (T_{\text{saída}} - T_{\text{entrada}}) = \rho \cdot \dot{V} \cdot C_p \cdot \Delta T$$

Onde:
- $\dot{m}$ — caudal mássico do ar ($\text{kg/s}$),
- $\dot{V}$ — caudal volumétrico ($\text{m}^3\text{/s}$),
- $\rho$ — densidade do ar (cerca de $1{,}20\text{ kg/m}^3$ em condições normais de pressão e temperatura),
- $C_p$ — capacidade térmica mássica do ar seco ($1005\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T = T_{\text{saída}} - T_{\text{entrada}}$ — salto térmico através do coletor ($\text{K}$ ou $^\circ\text{C}$).

### Comparação de regimes num painel coletor de $2\text{ m}^2$

| Regime de operação | Caudal volumétrico ($\dot{V}$) | Temperatura de saída ($T_{\text{saída}}$) | Salto térmico ($\Delta T$) | Potência térmica útil ($\dot{Q}_u$) | Rendimento do coletor ($\eta$) |
| --- | --- | --- | --- | --- | --- |
| **Caudal estrangulado ("busca de temperatura")** | $20\text{ m}^3\text{/h}$ ($0{,}0056\text{ m}^3\text{/s}$) | $65\,^\circ\text{C}$ | $45\,^\circ\text{C}$ | **$303\text{ W}$** | ~**19%** |
| **Caudal nominal otimizado** | $120\text{ m}^3\text{/h}$ ($0{,}0333\text{ m}^3\text{/s}$) | $38\,^\circ\text{C}$ | $18\,^\circ\text{C}$ | **$724\text{ W}$** | ~**45%** |

No segundo cenário, embora o ar pareça «menos quente» ao toque, a casa recebe **2,4 vezes mais calor útil a cada segundo**.

Este comportamento decorre da equação de Hottel-Whillier-Bliss: as perdas de calor pelo vidro frontal aumentam linearmente com a diferença de temperatura entre a placa absorvedora e o ar exterior ($U_L \cdot [T_{\text{placa}} - T_{\text{exterior}}]$). Um caudal de ar generoso arrefece ativamente a placa, baixa a temperatura do vidro exterior e retém a energia solar na corrente de ventilação.

O caudal de referência recomendado para aquecedores solares de ar envidraçados situa-se entre **$35\text{ e }65\text{ m}^3\text{/h}$ de ar por metro quadrado de abertura do coletor**.

## Topologias internas de circulação do ar

A geometria interior da passagem de ar condiciona as perdas de carga hidráulicas e o coeficiente de convecção térmica ($h_c$):

```
1. Fluxo frontal (Front-pass)
[ VIDRO ] === O ar circula diretamente aqui ===> [ ABSORVEDOR ] [ ISOLAMENTO ]

2. Fluxo dorsal ou traseiro (Back-pass)
[ VIDRO ] --- Lâmina de ar imóvel isolante --- [ ABSORVEDOR ] === O ar circula aqui ===> [ ISOLAMENTO ]

3. Fluxo matricial ou perfurado (Through-pass)
[ VIDRO ] --- [ ABSORVEDOR PERFURADO / MALHA ] ===> O ar atravessa a chapa ===> [ ISOLAMENTO ]
```

1. **Fluxo frontal (Front-pass):** O ar circula entre o vidro e o absorvedor. É o mais simples de construir, mas termicamente o mais fraco: o ar aquecido encostado ao vidro frio exterior aumenta fortemente as perdas para a atmosfera.
2. **Fluxo dorsal ou traseiro (Back-pass):** O ar circula exclusivamente atrás da chapa absorvedora, no espaço entre o metal e o isolamento traseiro. A câmara entre o vidro e o absorvedor funciona como uma barreira de ar estanque isolante, reduzindo as perdas frontais em 25–35 %.
3. **Fluxo matricial ou perfurado (Through-pass / Transpirado):** O ar é aspirado através de milhares de pequenas furações numa chapa de alumínio ou rede metálica escura. A passagem pelos orifícios quebra a camada-limite laminar, cria microturbulências e multiplica a área de troca térmica.

### O mito dos coletores feitos com latas de refrigerante

Em projetos artesanais é muito comum empilhar latas de alumínio furadas.
- **A realidade:** As deformações internas das latas impõem uma perda de carga drástica ($\Delta P > 150\text{--}250\text{ Pa}$). Vencer essa resistência requer ventiladores potentes e ruidosos que consomem muita eletricidade. Além disso, as centenas de uniões coladas com silicone acabam por fissurar com as dilatações térmicas repetidas.
- **A alternativa recomendada:** Chapas de alumínio perfuradas ou malhas de metal expandido oferecem excelente troca térmica com perda de carga inferior a 40 Pa, permitindo o uso de ventiladores brushless de 12V silenciosos e muito económicos.

## Arquiteturas de sistema: recirculação interna versus pré-aquecimento de ar novo

Os coletores de ar servem dois propósitos fundamentais:

| Parâmetro | Coletor de recirculação (circuito fechado) | Pré-aquecedor de ar novo (circuito aberto / Transpired) |
| --- | --- | --- |
| **Origem do ar** | Aspira ar ambiente interior ($20\,^\circ\text{C}$). | Aspira ar exterior frio ($0\,^\circ\text{C}$). |
| **Regime térmico** | Ar insuflado mais quente ($35\text{--}45\,^\circ\text{C}$); atua como aquecedor puro. | Ar insuflado temperado, mas com rendimento térmico muito elevado (65 %–75 %). |
| **Qualidade do ar** | Não renova o ar; faz recircular os poluentes existentes. | Introduz ar exterior novo e temperado, aliviando a fatura do aquecimento central. |
| **Aplicação típica** | Habitações secundárias, oficinas, aquecimento pontual de divisões. | Pavilhões fabris, armazéns, ginásios, escolas e explorações agrícolas. |

## Automatização: termostato diferencial e registos antirretorno

Sem controlo automatizado, um coletor arrefece ativamente a casa em dias nublados. Dois elementos são cruciais:

1. **Termostato diferencial ($\Delta T$):** Nunca utilize um temporizador ou um termostato mecânico simples. O controlo diferencial lê continuamente duas sondas: temperatura do coletor ($T_c$) e temperatura da divisão ($T_d$). O ventilador liga apenas se $T_c \ge T_d + 5\,^\circ\text{C}$. Se a passagem de nuvens fizer descer o coletor para $T_c \le T_d + 2\,^\circ\text{C}$, o sistema desliga logo, evitando insuflar ar fresco desagradável.
2. **Registo de gravidade ultraleve:** Nas condutas de entrada e saída, coloque portinholas em folha de alumínio ou silicone. De noite, quando o coletor exterior congela, as abas fecham por gravidade, impedindo o retorno de ar gélido por termosifão inverso.
3. **Registo de alívio estival (Bypass):** No verão, o coletor é desacoplado da casa. Abre-se um registo superior voltado para o exterior para libertar o ar quente diretamente para a atmosfera, evitando sobreaquecer a fachada.

## Guia de execução: dimensionamento, fabrico e instalação

1. **Dimensionar a área de abertura:** Como referência de aquecimento auxiliar, calcule $1\text{ m}^2$ de coletor para cada $10\text{ a }15\text{ m}^2$ de área habitável bem isolada.
2. **Localização e orientação:** Monte o painel na vertical numa parede virada a Sul (no hemisfério norte, com desvio máximo de $\pm 15^\circ$). A fixação vertical a $90^\circ$ é ideal para aquecimento: maximiza os ganhos do sol baixo de inverno e minimiza o calor no verão.
3. **Construção do caixilho:** Estrutura sólida em chapa de aço galvanizado, perfis de alumínio ou contraplacado marítimo ignifugado (profundidade de 12 a 18 cm).
4. **Isolamento sem compostos orgânicos voláteis:** Forrar o fundo e as laterais com 30 a 50 mm de lã de rocha de alta densidade ($\ge 50\text{ kg/m}^3$) com revestimento a folha de alumínio. É estritamente proibido o uso de esferovite ou espuma de poliuretano.
5. **Fabrico do absorvedor:** Utilizar chapa de alumínio de 0,8 a 1,2 mm para fluxo traseiro ou chapa perfurada para fluxo matricial. Desengordurar e aplicar tinta preta mate para altas temperaturas (600 °C). Deixar o absorvedor exposto ao sol durante pelo menos 48 horas para curar e desgaseificar completamente antes de fechar.
6. **Instalação do vidro:** Vidro de segurança temperado de baixo teor em ferro (4 mm, transmissão solar $\ge 91\%$). Vedar as juntas periféricas com perfis de EPDM resistentes até 85 °C.
7. **Ventilador e condutas:** Empregar ventiladores axiais sem escovas (12V CC) com rolamentos resistentes até 70 °C. Atravessar as paredes com condutas de chapa espiralada de 125 ou 150 mm.
8. **Estanquidade:** Vedar todas as uniões do caixilho com silicone neutro para altas temperaturas (250 °C).
9. **Ligação do controlador:** Ligar o termostato diferencial com sondas PT1000/NTC e calibrar os limites ($\Delta T_{\text{on}} = 6\,^\circ\text{C}$, $\Delta T_{\text{off}} = 2\,^\circ\text{C}$).
10. **Comissionamento:** Medir a velocidade de insuflação com um anemómetro e afinar o ventilador para garantir pelo menos $40\text{ m}^3\text{/h}$ de ar por metro quadrado de painel.

## Tabela de diagnóstico de avarias e resolução

| Sintoma | Causa provável | Correção recomendada |
| --- | --- | --- |
| **Cheiro forte a solvente ou plástico queimado** | Degradação térmica de isolamento sintético ou tinta fresca no absorvedor. | Desligar o ventilador de imediato. Substituir o isolamento por lã de rocha e repintar com tinta para fornos curada ao sol. |
| **Corrente de ar gelado à noite pela grelha de insuflação** | Registo de gravidade encravado ou inexistente; termosifão invertido. | Instalar um registo antirretorno leve com aba de alumínio ou um registo motorizado com mola de retorno. |
| **Ar de saída escaldante ($>70\,^\circ\text{C}$), mas a divisão não aquece** | Caudal de ar manifestamente insuficiente; elevadas perdas térmicas pelo vidro. | Aumentar a velocidade do ventilador, limpar os filtros e alargar o diâmetro das condutas para 125–150 mm. |
| **Ventilador insufla ar frio com céu nublado** | Controlo feito por termostato simples em vez de controlador diferencial. | Instalar um termostato diferencial $\Delta T$ calibrado para desligar com $\Delta T \le 2\,^\circ\text{C}$. |
| **Condensação abundante a escorrer pelo interior do vidro** | Infiltração de humidade exterior ou fuga de ar húmido da casa com o coletor parado. | Desobstruir os orifícios de drenagem na base do perfil e refazer a vedação com borracha EPDM. |

## Contexto histórico: a patente de Edward S. Morse (1881)

O aquecedor solar de ar moderno tem um marco fundador perfeitamente documentado no final do século XIX. O naturalista e inventor norte-americano **Edward Sylvester Morse, residente em Salem (Massachusetts)**, requereu e obteve em 1881 a patente [US246626A](https://patents.google.com/patent/US246626A/en), intitulada *„Warming and ventilating apartments by the sun's rays“* («Aquecimento e ventilação de habitações através dos raios solares»).

Morse fixou uma caixa de madeira rasa e envidraçada na fachada virada a sul da sua residência, com uma chapa de ferro ondulada pintada a preto colocada atrás do vidro. O aparelho incluía registos reguláveis na parte inferior e superior que permitiam selecionar o modo de funcionamento: recirculação de ar interior para aquecimento ou aspiração de ar exterior para ventilação pré-aquecida no inverno.

O Programa de Aquecimento e Arrefecimento Solar da Agência Internacional de Energia (AIE) reconhece formalmente o dispositivo de Morse de 1881 como o primeiro aquecedor solar de ar patenteado no mundo. O seu conceito estabeleceu os princípios arquitetónicos dos coletores de ar de fachada que continuam a ser aplicados na construção sustentável contemporânea.

## Fontes

- [IEA Solar Heating & Cooling — The Coming of Age of Solar Air Systems](https://www.iea-shc.org/Data/Sites/1/publications/shc_annual_report_1998.pdf)
- [U.S. Patent US246626A — Warming and ventilating apartments by the sun's rays](https://patents.google.com/patent/US246626A/en)
- [DOE/NREL — Solar Ventilation Preheating](https://www.nrel.gov/docs/fy99osti/26012.pdf)
- [DOE/FEMP — System Performance Measurement Supports Design Recommendations for Solar Ventilation Preheat System](https://www1.eere.energy.gov/femp/pdfs/svp_techbrief.pdf)
- [IEA SHC Task 73 — Testing transpired air collectors](https://pubs.iea-shc.org/article?NewsID=607)
- [Scientific American (1877) — A New Apparatus for Storing and Utilizing Solar Heat](https://teq.nyc/mirrors/gutenberg/3/8/4/8/38481/38481-h.htm)
