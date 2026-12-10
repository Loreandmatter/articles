---
slug: "pt-solar-shower"
conceptId: "solarni-tus"
title: "Duche solar: física, térmica, legionela e pressão hidrostática"
description: "Como funciona um duche solar por gravidade: balanço térmico do absorvedor, pressão hidrostática, dinâmica de fluidos, prevenção de queimaduras e legionela."
excerpt: "Um duche solar conjuga coletor solar, reservatório térmico e coluna de pressão hidrostática. Descubra a física do aquecimento, a cinética de queimaduras a 60 °C e os riscos de Legionella pneumophila."
coverImage: "/images/pt/lab/gradnja-energija/pt-solar-shower/cover.webp"
coverImageAlt: "Sistema de chuveiro solar com tubos pretos instalados no telhado"
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1977
yearDisplay: "1977 — pedido alemão de patente para unidade de duche móvel aquecida a energia solar, com tubos coletores, vidro e mistura de água fria/quente; marco inicial documentado"
region: "Europe"
country: "Germany"
originDisplay: "Alemanha — pedido de patente de 1977 documenta um duche móvel com aquecimento solar direto; sacos portáteis e outros sistemas desenvolveram-se mais tarde"
originCountries: ["Germany"]
originBasis: "documented-context"
originCanonical: true
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "JC0oKbPmpsQ"
  title: "Building a Homemade Solar Shower"
  description: "Vídeo associado sobre um chuveiro solar caseiro; a gravação original, o reservatório e as etapas de montagem não foram verificados de forma independente. A água retida pode sobreaquecer ou estagnar, com riscos de queimaduras e microrganismos; misturar a água, a manutenção e a higiene são importantes. O vídeo não certifica segurança de canalização, pressão ou água potável."
  url: "https://www.youtube.com/watch?v=JC0oKbPmpsQ"
readTime: 11
tags: ["construção", "energia", "solar térmica", "duche exterior", "campismo", "segurança da água"]
gallery: []
related: ["solarni-bojler", "solarni-kolektor-rast"]
sources:
  - title: "Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating"
    url: "https://patents.google.com/patent/DE2724513A1/en"
  - title: "FSEC/UCF — Showering in the Sun"
    url: "https://stars.library.ucf.edu/fsec/517/"
  - title: "U.S. Department of Energy — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "CDC — Public Health Strategies for Legionella Control"
    url: "https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html"
  - title: "CDC — How Legionella Spreads"
    url: "https://www.cdc.gov/legionella/causes/index.html"
  - title: "U.S. National Park Service — How to Maintain Personal Hygiene While Camping"
    url: "https://www.nps.gov/articles/hygienewhilecamping.htm"
  - title: "Kendrick et al. — Preventing Childhood Scalds Within the Home"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/"
---

<aside class="article-warning" role="note">
**Avisos críticos de segurança: queimaduras por escaldão, infeção por legionela e colapso de carga suspensa:**
1. **Escaldões:** A água pode aquecer demasiado para contacto com a pele, mas **55–65 °C não é um intervalo garantido**. Medir e testar antes do banho, sobretudo para crianças.
2. **Legionela:** Água morna estagnada e biofilme podem favorecer bactérias. O CDC indica crescimento favorecido entre **25–45 °C**, com possível crescimento perto dos 20 °C; a temperatura não confirma contaminação.
3. **Carga suspensa:** 20 L de água pesam aproximadamente 20 kg e 30 L cerca de 30 kg, sem contar o saco. Usar suporte estável com capacidade comprovada; evitar ramos frágeis e varas de tenda.
</aside>

Um duche solar de campismo é vulgarmente encarado como o utensílio mais elementar: um saco plástico preto, uma mangueira e um crivo com torneira. Contudo, sob a ótica da termodinâmica e da mecânica dos fluidos, este dispositivo flexível desempenha três funções conjuntas essenciais:
1. **Coletor solar plano:** absorve a radiação solar incidente e transforma a energia eletromagnética em calor útil.
2. **Armazenamento de calor sensível:** retém a energia acumulada na capacidade térmica volumétrica da massa de água.
3. **Coluna hidrostática por gravidade:** a elevação vertical entre a água e o crivo gera a pressão motriz indispensável ao escoamento sem bombas elétricas.

A análise rigorosa destes princípios explica porque razão o mesmo duche pode fornecer um fio de água morno num dia e, noutro, água a escaldar suscetível de queimar a pele.

## Termodinâmica do aquecimento solar: Balanço térmico

O aquecimento da água contida no saco ($M$) segue a equação de calor sensível:

$$Q = M \cdot C_p \cdot \Delta T$$

onde:
- $M$ representa a massa de água ($\text{kg}$, com $1\text{ L} \approx 1\text{ kg}$),
- $C_p$ é a capacidade térmica mássica da água ($4186\text{ J/(kg}\cdot\text{K)}$),
- $\Delta T$ é a subida de temperatura pretendida ($T_{\text{final}} - T_{\text{inicial}}$, em $\text{K}$ ou $^\circ\text{C}$).

Para aquecer um saco típico de 20 litros desde a temperatura inicial de $18\,^\circ\text{C}$ até aos confortáveis $42\,^\circ\text{C}$ ($\Delta T = 24\,^\circ\text{C}$):

$$Q = 20\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 24\text{ K} \approx 2{,}01 \times 10^6\text{ J} \approx 0{,}56\text{ kWh}$$

### Balanço dos fluxos térmicos
A velocidade de aquecimento efetiva depende do fluxo de energia líquido:

$$\dot{Q}_{\text{líquido}} = \dot{Q}_{\text{absorvido}} - \dot{Q}_{\text{convecção}} - \dot{Q}_{\text{radiação}} - \dot{Q}_{\text{condução}}$$

1. **Radiação solar absorvida ($\dot{Q}_{\text{absorvido}} = I \cdot A \cdot \alpha$):**
   A película de PVC ou TPU com negro de fumo apresenta uma absortividade $\alpha \ge 0{,}90$. Um saco de 20 L estendido apresenta uma área exposta de $A \approx 0{,}25\text{ m}^2$. Sob sol direto de verão ($I = 800\text{ W/m}^2$), a potência solar captada ascende a cerca de $180\text{ W}$.
2. **Dissipação condutiva para o solo ($\dot{Q}_{\text{condução}} = k \cdot A \cdot \frac{\Delta T}{\Delta x}$):**
   O solo frio ou húmido pode retirar calor ao saco. Um tapete isolante adequado pode reduzir essa perda, mas não garante uma temperatura final nem aquecimento em três horas: a radiação solar, o vento, o volume de água e o material também influenciam.
3. **Vento:** O vento pode aumentar a convecção, mas o efeito depende da geometria e exposição; **5 m/s não duplicam sempre a perda térmica**.

## Hidrostática e dinâmica de escoamento por gravidade

O duche solar não requer bombas; a pressão hidrostática motriz resulta da coluna de líquido, segundo o princípio de Torricelli:

$$\Delta P = \rho \cdot g \cdot \Delta h$$

onde:
- $\rho \approx 1000\text{ kg/m}^3$ é a massa volúmica da água,
- $g = 9{,}81\text{ m/s}^2$ é a aceleração gravítica,
- $\Delta h$ é a distância vertical entre o nível superior da água no saco e o crivo de saída ($\text{m}$).

```
       [Ponto de ancoragem (Carga admissível > 50 kg)]
                             |
                       +-----------+
                       |   SACO    |  Nível de água (h1)
                       |   20 L    |
                       +-----+-----+
                             |
                             |  Δh = Desnível útil (h1 - h2) ≈ 1,5–2,0 m
                             |  ΔP = ρ·g·Δh ≈ 0,15–0,20 bar
                             |
                       +-----+-----+
                       |   CRIVO   |  Saída difusora (h2)
                       +-----------+
                             |
                             v  Fluxo de água (variável com altura e chuveiro)
```

Com o saco içado para que o nível de água se encontre $1{,}5\text{ m}$ acima do crivo, a pressão estática obtida é:

$$\Delta P = 1000\text{ kg/m}^3 \cdot 9{,}81\text{ m/s}^2 \cdot 1{,}5\text{ m} \approx 14\,715\text{ Pa} \approx 0{,}15\text{ bar}$$

Em comparação, a canalização doméstica comum opera entre **2 e 4 bar** (15 a 30 vezes superior).

### Perdas de carga e estrangulamento do fluxo
Com um **desnível ilustrativo de 1,5 m**, a pressão hidrostática ideal é cerca de **0,15 bar**; a altura real e as perdas nos tubos afetam o caudal.
- **Diâmetro interno da mangueira:** Tubagens estreitas de 6 mm oferecem elevada resistência ao fluxo. Mangueiras de 10 a 12 mm de diâmetro livre asseguram um caudal muito mais generoso.
- **Dobragem da mangueira:** O vinil amolecido pelo calor dobra facilmente; uma curvatura acentuada gera uma perda de carga pontual ($K_{\text{curva}} \gg 10$) que bloqueia completamente a saída de água por gravidade.
- **Crivo de baixa pressão:** Escolher modelo para gravidade. Caudal e duração variam com desnível, mangueira, válvula e volume; **2,5–3,5 L/min não é valor garantido**.

## Microbiologia: Legionela e estagnação de água morna

Assumir que o calor solar esteriliza a água no interior de um saco escuro constitui um grave engano de segurança.

1. **Condições de crescimento:** A legionela pode crescer em água quente e biofilme. Segundo o CDC, **25–45 °C** é uma gama favorável, com crescimento possível perto de 20 °C. O saco não está automaticamente contaminado.
2. **Exposição:** A inalação de aerossóis ou aspiração de água contaminados pode transmitir doença. **Não é preciso que todas as gotículas tenham menos de 5 µm**. Evitar pulverizar água estagnada.
3. **Procedimentos sanitários obrigatórios:**
   - Abasteça sempre o saco com água potável e límpida.
   - Não conservar água morna usada de um dia para o outro. **O cheiro não permite excluir legionela**.
   - Após o banho, esvaziar saco, mangueira e crivo e secar segundo o fabricante; não soprar com a boca nas ligações de água.
   - Limpe ou desinfete o saco, a mangueira e o chuveiro apenas com produtos compatíveis e tempos de contacto aprovados pelo fabricante. Não utilize uma receita universal de lixívia nem misture produtos de limpeza; substitua o equipamento se não for possível remover o biofilme de forma fiável.

## Protocolo de montagem e utilização segura

1. **Inspeção estrutural prévia:** Verifique as soldaduras plásticas, a pega de suporte, a vedação da tampa e as uniões da mangueira. Rejeite sacos cujo polímero esteja ressequido, quebradiço ou pegajoso devido à degradação pelos raios UV.
2. **Abastecimento:** Usar água limpa e respeitar a capacidade indicada pelo fabricante; **80–90% não é uma regra geral**.
3. **Exposição ao sol:** Colocar sobre superfície limpa, estável e ensolarada. Uma esteira isolante pode ajudar, **mas não é obrigatória em todos os modelos**.
4. **Orientação:** Expor ao sol sem risco de deslizamento. A inclinação depende do lugar e estação; **20–30° e 15–20% de ganho não são universais**.
5. **Verificação de temperatura antes do içamento:** Pressione o saco suavemente para quebrar a estratificação térmica (a água quente tende a subir). Meça a temperatura com um termómetro; caso supere os 43 °C, adicione água fria ou deixe-o repousar à sombra.
6. **Fixação:** Usar estrutura com capacidade verificada para o peso total. **Não testar ramos pendurando o próprio corpo**, nem colocar cargas suspensas sobre a cabeça.
7. **Elevação segura:** Não içar saco pesado acima da cabeça sem suporte e equipamento apropriados. Nunca puxar pela mangueira; usar recipiente menor quando necessário.
8. **Preparação do piso de banho:** Coloque um estrado de madeira limpo ou seixos para evitar que os pés fiquem em contacto com o lodo.
9. **Águas residuais:** Seguir regras locais. O National Park Service recomenda frequentemente lavar-se com sabão a **200 pés (cerca de 61 m)** da água e do acampamento; sabão biodegradável não deve chegar diretamente a cursos de água.
10. **Depois do banho:** Esvaziar saco e mangueira, limpar segundo fabricante e deixar secar aberto. **Não soprar com a boca na mangueira**; substituir se houver depósito que não possa ser retirado.

## Diagnóstico e resolução de avarias

| Problema detetado | Causa provável | Intervenção de engenharia |
| --- | --- | --- |
| **Água continua tépida** | Nuvens, vento, sombra ou solo frio possíveis | Rever exposição e apoio; não presumir uma causa só |
| **Caudal fraco** | Desnível, dobra, válvula ou crivo possíveis | Verificar componentes sem elevar peso numa fixação insegura |
| **Temperatura variável** | Mistura e estratificação possíveis | Misturar e medir antes de usar; parar se demasiado quente |
| **Cheiro ou película viscosa** | Possível biofilme; cheiro não identifica legionela | Parar uso; limpar apenas segundo fabricante ou substituir se não for seguro |
| **Rutura da pega de suspensão ou do olhal** | Fragilização do polímero por fotólise UV aliada a choques mecânicos ao abrir a torneira. | Não remendar com cola; substituir o saco; armazenar o material ao abrigo do sol quando em desuso. |

## Evolução histórica: Do coletor móvel de 1977 ao saco atual

O pedido alemão **DE2724513A1 (1977)** documenta um duche transportável aquecido pelo sol. **Não prova que tenha sido o primeiro duche solar do mundo**.

A patente germânica detalhava um módulo transportável com tubos coletores solares sob uma cobertura envidraçada, cuja inovação primordial era uma **válvula misturadora termostática** para dosar a água quente e a água fria. Os técnicos da época compreenderam precocemente a dicotomia térmica do sistema: maximizar a absorção no coletor mantendo a água numa temperatura segura para a pele.

Na década de 1980, os novos polímeros elásticos resistentes à radiação UV viabilizaram os sacos flexíveis modernos. Um modelo de utilidade patenteado na China em **1987** fixou o formato atual de saco estanque com mangueira gravítica. Estudos realizados em 2005 pelo *Florida Solar Energy Center* (FSEC) vieram demonstrar o rendimento térmico surpreendente destes sistemas simples, atestando a sua viabilidade prática sempre que se respeitem as regras de isolamento de solo e de controlo microbiológico.

## Fontes

- [Google Patents — DE2724513A1 Mobile Shower Unit with Solar Heating](https://patents.google.com/patent/DE2724513A1/en)
- [FSEC/UCF — Showering in the Sun](https://stars.library.ucf.edu/fsec/517/)
- [U.S. Department of Energy — Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
- [CDC — Public Health Strategies for Legionella Control](https://www.cdc.gov/control-legionella/php/public-health-strategy/index.html)
- [CDC — How Legionella Spreads](https://www.cdc.gov/legionella/causes/index.html)
- [U.S. National Park Service — How to Maintain Personal Hygiene While Camping](https://www.nps.gov/articles/hygienewhilecamping.htm)
- [Kendrick et al. — Preventing Childhood Scalds Within the Home](https://pmc.ncbi.nlm.nih.gov/articles/PMC4504085/)
