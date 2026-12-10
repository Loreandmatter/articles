---
title: "Parede de Trombe — Aquecimento solar passivo"
slug: "pt-parede-trombe"
conceptId: "trombov-zid"
description: "Guia técnico baseado em evidências sobre a parede de Trombe: física do desfasamento térmico, cálculo da espessura, termossifão inverso e sombreamento."
excerpt: "A parede Trombe acumula energia solar e liberta parte mais tarde. O atraso depende de material, clima, vidro e perdas; ventilação e sombra precisam de projeto integrado."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1881
yearDisplay: "1881 — patente norte-americana de Edward S. Morse para aquecimento e ventilação solar; não é a data do modelo posterior de Trombe-Michel"
region: "North America"
country: "United States"
originBasis: "documented-context"
originCountries: ["United States"]
originDisplay: "Estados Unidos · 1881 · precursor documentado pela patente de Morse; o desenvolvimento posterior da parede acumuladora é associado a França"
originCanonical: true
tags: ["construção", "energia", "métodos tradicionais", "materiais naturais", "materiais de construção", "conforto térmico"]
coverImage: "/images/pt/lore/gradnja-energija/pt-parede-trombe/cover.webp"
coverImageAlt: "Parede de Trombe com barreira de vidro na fachada sul"
gallery: []
related: []
video:
  youtubeId: "ssbFioLX_Os"
  title: "Parede de Trombe — Demonstração em vídeo"
  description: "Vídeo associado sobre aquecimento solar passivo por parede de Trombe; os dados originais e o comportamento térmico não foram verificados de forma independente. O rendimento depende do vidro, da massa térmica e do sombreamento. Alterações estruturais exigem cálculo técnico."
  url: "https://www.youtube.com/watch?v=ssbFioLX_Os"
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-26T00:00:00.000Z"
featured: false
readTime: 8
sources:
  - title: "Edward S. Morse — U.S. Patent 246,626, Warming and ventilating apartments by the sun's rays (1881 precursor)"
    url: "https://patents.google.com/patent/US246626A/en"
  - title: "Canadian Centre for Architecture — In absence of... false starts (history of the French Trombe wall development)"
    url: "https://www.cca.qc.ca/en/articles/73106/in-absence-offalse-starts"
  - title: "U.S. Department of Energy — ZEB Technologies: Passive Design Techniques (thermal mass)"
    url: "https://www.energy.gov/cmei/buildings/zeb-technologies-passive-design-techniques"
  - title: "U.S. Department of Energy / Los Alamos National Laboratory — Sustainable Design Guide, Chapter 4 (Trombe wall and shading)"
    url: "https://www.energy.gov/sites/prod/files/2013/12/f5/sustainable_guide_ch4.pdf"
  - title: "ScienceDirect / Renewable and Sustainable Energy Reviews — A review on the application of Trombe wall system in buildings"
    url: "https://doi.org/10.1016/j.rser.2016.12.003"
  - title: "OSTI / NREL — Trombe Walls in Low-Energy Buildings: Practical Experiences; Preprint"
    url: "https://www.osti.gov/biblio/15009462"
  - title: "Whole Building Design Guide — Passive solar heating"
    url: "https://www.wbdg.org/resources/passive-solar-heating"
  - title: "Australian Government — YourHome, glazing U-value and solar heat gain"
    url: "https://www.yourhome.gov.au/passive-design/glazing"
---

<aside class="article-warning" role="note">
**Limites de segurança estrutural e térmica do edifício.** A parede de Trombe é um elemento construtivo pesado que altera a estática, as cargas na fundação e o equilíbrio de humidade da envolvente. Nunca efetue aberturas em paredes mestras existentes nem monte fachadas de vidro pesadas sem a aprovação de um engenheiro de estruturas. A ausência de proteção solar no verão pode provocar sobreaquecimento extremo superior a 45 °C e quebra de vidros por choque térmico.
</aside>

A parede de Trombe é um sistema clássico de **ganho solar indireto**. Em vez de permitir a entrada direta dos raios solares através de grandes janelas (o que frequentemente gera encandeamento e picos de calor excessivo no ar interior), a parede de Trombe interpõe uma massa térmica maciça entre o envidraçamento exterior e os compartimentos habitados.

A parede absorve o calor do sol durante o dia, armazena-o no seu núcleo de alta densidade e liberta-o lentamente por radiação para o interior durante a noite, com um desfasamento temporal precisamente calculado.

O conceito original foi patenteado em 1881 pelo cientista norte-americano Edward S. Morse (patente US 246,626). No final dos anos 1950 e na década de 1960, o químico Félix Trombe e o arquiteto Jacques Michel desenvolveram o sistema em Font-Romeu-Odeillo (Pirenéus franceses), transformando-o num ícone da arquitetura bioclimática mundial.

## Funcionamento físico: desfasamento térmico e onda de calor

A vantagem operacional da parede de Trombe reside no **desfasamento térmico** ($\Delta t$) — o atraso com que uma onda de temperatura se propaga através de um elemento sólido.

Quando o sol atravessa o vidro exterior, atinge a face escura da parede (com absorvância $\alpha \ge 0,85\text{--}0,95$). Num dia de inverno desimpedido, esta face atinge facilmente entre 60 °C e 75 °C. O calor viaja lentamente para o interior por pura condução térmica.

```
Corte transversal de uma parede de Trombe:
Sol baixo de inverno
       │
       ▼
[Vidro duplo exterior] ──► Caixa de ar (5–10 cm) ──► [Superfície escura absorvente]
                                                               │
                                                               ▼ (Condução lenta através da massa densa)
[Parede maciça 30–40 cm: exemplo, não regra universal]
                                                               │
                                                               ▼ (Calor radiante suave durante a noite)
=> Atraso depende do material e condições exteriores
```

A velocidade de condução através do material depende da sua **difusividade térmica** ($\alpha$):

$$\alpha = \frac{k}{\rho \cdot C_p}$$

onde $k$ é a condutibilidade térmica ($\text{W/(m}\cdot\text{K)}$), $\rho$ a densidade aparente ($\text{kg/m}^3$) e $C_p$ o calor específico ($\text{J/(kg}\cdot\text{K)}$).

Para um ciclo diário de 24 horas, o desfasamento temporal ($\Delta t$) num elemento de espessura $L$ calcula-se por:

$$\Delta t \approx \frac{L}{2} \sqrt{\frac{T_0}{\pi \alpha}}$$

com $T_0 = 86.400\text{ segundos}$ (24 horas).

No betão armado ou tijolo maciço ($\alpha \approx 6,5\text{--}7,5 \times 10^{-7}\text{ m}^2/\text{s}$), cada centímetro de espessura acrescenta cerca de 18 a 20 minutos de atraso térmico.

| Espessura da parede (Betão / Tijolo maciço) | Desfasamento térmico | Chegada do calor ao quarto (para pico solar às 13h) |
|---|---|---|
| **15–20 cm (exemplo)** | Cerca de 4–6 h no modelo considerado | Nem sempre é cedo demais para a habitação |
| **30–40 cm (exemplo, não ótimo universal)** | Cerca de 8–12 h para a difusividade assumida | Não garante entrega 21h–01h nem temperatura fixa |
| **Superior a 50 cm (exemplo)** | Maior atraso e atenuação | O efeito útil exige análise de todo o sistema |

O atraso de 8–12 h é **exemplo idealizado** de difusão, não garantia de aquecimento ou temperatura. Material, sol, vidro, perdas e construção determinam o efeito.

## Tipologias: parede não ventilada versus ventilada

Distinguem-se duas variantes construtivas:

### 1. Parede de Trombe não ventilada (massa radiante pura)
A parede não tem aberturas de comunicação com o interior. O calor viaja unicamente por condução pela massa e emite radiação infravermelha suave para o compartimento.
- **Limitação:** A transferência ocorre de modo contínuo e variável; a divisão não tem de esperar exatamente oito horas por qualquer ganho.
- **Desvantagem:** Não fornece aquecimento imediato durante as horas de sol; o compartimento tem de aguardar o desfasamento da massa.

### 2. Parede de Trombe ventilada (convecção por termossifão)
Possui aberturas de ventilação na parte superior e inferior. O ar retido na caixa de 5 a 10 cm entre o vidro e o muro aquece rapidamente. Por ter menor densidade, sobe e entra na sala pelo topo, puxando o ar mais frio do chão pela abertura inferior (ciclo termossifónico).
- **Vantagens:** As aberturas podem antecipar o calor da divisão, mas não garantem 45–60 minutos após nascer do sol.

### O risco crítico: o termossifão inverso noturno

A parede ventilada encerra uma armadilha mecânica: o **termossifão inverso**.

Nas noites frias de inverno, o envidraçamento arrefece abruptamente. O ar na caixa de ar fica frio e denso, caindo para o fundo. Sem registos de fecho, o fluxo inverte-se: o ar gélido sai pela base da parede para o chão da casa, enquanto o ar quente do teto é puxado pelo topo da parede, arrefecendo em contacto com o vidro.

```
Termossifão inverso noturno sem proteção (Perda térmica massiva):
[Vidro exterior gelado] ◄── Ar quente do teto puxado pela abertura superior
       │
       ▼ (O ar arrefece fortemente e desce)
Ar gélido despejado sobre o chão pela abertura inferior ──► Arrefecimento súbito da casa
```

> **Proteção noturna:** Aberturas para a divisão precisam de fechos ou antirretorno validados. Folhas improvisadas não garantem segurança contra fogo, fumo, humidade ou falhas de manutenção.

## Desempenho do vidro e perdas da envolvente

Vidro simples pode perder muito calor à noite, mas nem toda parede de Trombe com ele tem balanço anual negativo. Avaliar clima, ganhos solares, área, vidro e operação.

O padrão atual exige:
- **Vidro isolante apropriado ao solar:** Considerar **valor U e fator solar g/SHGC**. Alguns Low-E reduzem também ganhos solares úteis; árgon e U ≤1,2–1,4 não são regras universais.
- **Isolamento móvel noturno:** Estores térmicos exteriores acionados ao entardecer reduzem para metade as perdas térmicas da noite.

## Proteção contra o sobreaquecimento de verão

Sem sombreamento estacional, uma parede orientada a sul transforma a habitação numa estufa intolerável durante o verão.

1. **Sombra de verão:** Dimensionar pela latitude, orientação, geometria e obstáculos; uma pala fixa não garante sombra completa durante vários meses.
2. **Exaustão de verão:** Saída exterior adequada pode libertar calor, mas ar fresco e seguro não é automático; verificar fumaça, chuva, temperatura e incêndio.

## Matriz de diagnóstico e intervenção

| Sintoma verificado | Causa provável | Intervenção recomendada |
|---|---|---|
| **Corrente de ar gelado pelo chão da sala à noite** | Termossifão inverso: ar frio da caixa de ar desce para o quarto | Instalar registos antirretorno leves nas aberturas superiores ou fechar as grelhas ao entardecer. |
| **Calor excessivo e sufocante durante o verão** | Falta de sombreamento estival; incidência solar direta sobre o vidro | Instalar palas, toldos ou pérgulas de folha caduca; abrir as grelhas exteriores de topo para libertar o ar quente. |
| **Parede interior fica fria** | Sol insuficiente, perdas, sombra, materiais ou espessura | Avaliar o conjunto; não perfurar parede estrutural sem projeto. |
| **Sujidade, insetos e condensação na caixa de ar** | Infiltração por caixilharia deficiente e falta de acesso para manutenção | Instalar redes mosquiteiras em aço inoxidável em todas as grelhas; projetar caixilharia com folhas de abrir para limpeza. |
| **Fissuração no acabamento escuro absorvente** | Dilatação térmica extrema por temperaturas elevadas (>75 °C) | Utilizar tintas minerais de silicato elásticas resistentes a altas temperaturas; prever juntas de dilatação no reboco. |

## Conclusão

A parede Trombe pode apoiar aquecimento passivo com massa, vidro, ventilação e sombreamento apropriados. O atraso de 8–12 horas é um modelo, não uma garantia de conforto.
