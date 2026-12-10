---
title: "Fornos e fogões solares: modelos, alinhamento e termodinâmica prática"
slug: "pt-forno-solar-para-cozinhar"
conceptId: "solarni-sporet-za-kuvanje"
howToHeading: "Protocolo de execução: Preparar uma refeição no fogão solar"
description: "Os fogões solares convertem a luz solar direta em calor útil de confeção. Comparação de modelos de caixa, painel e parabólicos: balanços térmicos, potência ASAE S580.1 e segurança alimentar."
excerpt: "Um fogão solar é um sistema termodinâmico aberto e não um simples cronómetro ao sol. Domine as razões de concentração ótica, as zonas de perigo bacteriano e as perdas térmicas ambientais."
legacyCategory: "dom-svakodnevica"
era: "lore"
topic: "gradnja-energija"
subcategory: ""
year: 1767
yearDisplay: "1767 · contexto suíço documentado de confeção solar"
region: "Europe"
country: "Switzerland"
originDisplay: "Suíça · contexto documentado de confeção solar"
originBasis: "documented-context"
originCountries: ["Switzerland"]
originCanonical: true
tags: ["casa", "vida quotidiana", "métodos tradicionais", "cozinha solar", "energia", "segurança", "sustentabilidade"]
coverImage: "/images/pt/lore/gradnja-energija/pt-forno-solar-para-cozinhar/cover.webp"
coverImageAlt: "Forno solar para cozinhar"
gallery: []
video:
  youtubeId: "A18Dab6B1uY"
  title: "Forno solar para cozinhar — demonstração em vídeo"
  description: "O vídeo associado ilustra a confeção solar mas não estabelece a temperatura interna dos alimentos, o tempo de cozedura nem a segurança microbiológica. O desempenho varia com a radiação e equipamento; os alimentos perecíveis exigem medição térmica e orientações de segurança."
  url: "https://www.youtube.com/watch?v=A18Dab6B1uY"
related: ["sunceva-pec", "solarni-kolektor-rast"]
sources:
  - title: "U.S. Department of Energy / EERE — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "University of Central Florida, Florida Solar Energy Center — Solar Cookers"
    url: "https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/"
  - title: "Solar Cookers International — Solar Cookers: How to Make, Use and Enjoy"
    url: "https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf"
  - title: "Evaluation of performance of household solar cookers — peer-reviewed comparative study"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/"
  - title: "USDA FSIS — Safe Minimum Internal Temperature Chart"
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart"
  - title: "CDC — Drinking Water Advisories: Boiling Water"
    url: "https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"
  - title: "FDA — Food Code (time-temperature safety and preformed toxins)"
    url: "https://www.fda.gov/media/110822/download"
language: "pt"
dateCreated: "2026-06-23T23:21:51.800Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
---

<aside class="article-warning" role="note">
**Avisos críticos de segurança: queimaduras térmicas, lesões na retina e microbiologia alimentar:**
1. **Risco ocular dos fogões parabólicos:** A luz solar concentrada e os reflexos especulares podem causar lesões oculares graves. Nunca olhe para o foco, para o sol ou para reflexos intensos. A indicação UV400 refere-se à proteção ultravioleta e não demonstra proteção adequada contra luz visível concentrada e outras radiações. Cubra o refletor ou rode-o para longe do sol durante ajustes e quando se afastar; mantenha outras pessoas afastadas.
2. **Risco de ignição súbita (perigo de incêndio):** O foco de um refletor parabólico atinge temperaturas de 300 °C a mais de 400 °C. Folhas secas, papel, roupa ou madeira que cruzem o ponto focal incendeiam-se em segundos. Nunca deixe um fogão parabólico sem vigilância enquanto estiver orientado para o sol. Ao afastar-se, rode o espelho para longe do sol ou cubra-o com uma manta opaca.
3. **Segurança alimentar durante aquecimento lento:** Não mantenha alimentos perecíveis por longos períodos na zona de risco aproximada de 4–60 °C. Os perigos diferem: enterotoxinas previamente produzidas por *Staphylococcus aureus* podem resistir ao calor, enquanto esporos de *Clostridium perfringens* podem sobreviver à cozedura. Ferver depois não garante a segurança de alimentos mal conservados. Meça as temperaturas internas (USDA FSIS: aves 74 °C, carne picada 71 °C, peças inteiras 63 °C com 3 minutos de repouso). Se faltar sol, termine a cozedura com outra fonte de calor apenas se a exposição anterior a tempo e temperatura tiver permanecido segura.
</aside>

Um fogão solar não funciona segundo o conceito de um temporizador de cozinha ("deixar duas horas ao sol"). Constitui um **sistema termodinâmico** aberto ou semicerrado onde decorre uma disputa ininterrupta entre a taxa de energia solar absorvida e as perdas térmicas para a atmosfera exterior.

A equação fundamental do balanço térmico expressa-se como:

$$\dot{Q}_{\text{útil}} = \dot{Q}_{\text{absorvido}} - \dot{Q}_{\text{perdas}} = (I \cdot A_{\text{abertura}} \cdot \eta_0) - [U_L \cdot A_{\text{coletor}} \cdot (T_{\text{panela}} - T_{\text{amb}})]$$

onde:
- $I$ representa a irradiância solar direta incidente ($\text{W/m}^2$),
- $A_{\text{abertura}}$ é a área de captação que interceta a luz solar ($\text{m}^2$),
- $\eta_0$ é o rendimento ótico do sistema (transmitância do vidro $\times$ absortividade da panela $\times$ refletividade dos espelhos),
- $U_L$ é o coeficiente global de perdas térmicas por condução, radiação e convecção pelo vento ($\text{W/(m}^2\cdot\text{K)}$),
- $T_{\text{panela}} - T_{\text{amb}}$ é o gradiente de temperatura entre a panela de cozedura e o ar ambiente.

A confeção culinária efetiva só tem início quando $\dot{Q}_{\text{útil}} > 0$ eleva a massa dos alimentos além dos limiares térmicos e biológicos necessários.

## Três arquiteturas fundamentais: Caixa, Painel e Parabólica

Embora utilizem os mesmos fotões solares, a sua razão de concentração ótica ($C$), regimes de temperatura e necessidades de intervenção diferem substancialmente.

A razão de concentração ótica é a relação entre a área de abertura e a área do absorvedor:

$$C = \frac{A_{\text{abertura}}}{A_{\text{absorvedor}}}$$

```
     FOGÃO DE CAIXA                    FOGÃO DE PAINEL                FOGÃO PARABÓLICO
  (Box Cooker, C ≈ 1–2)            (Panel Cooker, C ≈ 1–3)         (Parabólico, C ≈ 20–100+)
     \    Vidro    /                  \  Painéis  /                       \            /
      \___________/                    \ refletores /                      \          /
      |  Panela   |                     \  Panela  /                        \   *    /  Foco central
      +-----------+                      \________/                          \______/  T > 250 °C
  Forno isolado (120–165 °C)        Panela em saco (90–120 °C)         Fritar e ferver
```

| Parâmetro | Fogão de caixa (Forno solar) | Fogão de painel | Fogão parabólico |
| --- | --- | --- | --- |
| **Fator de concentração ($C$)** | 1 a 2 | 1 a 3 | 20 a mais de 100 |
| **Temperaturas de operação** | 110 °C a 165 °C | 85 °C a 125 °C | 180 °C a 350 °C |
| **Mecanismo térmico dominante** | Efeito de estufa + câmara isolada | Radiação refletida + saco térmico | Ponto focal ótico concentrado |
| **Dinâmica culinária** | Suave (estufados, assados, pães) | Lenta (cozer cereais, pasteurização) | Rápida (fritura, saltear, fervura viva) |
| **Frequência de alinhamento** | A cada 60 a 90 minutos | A cada 30 a 60 minutos | A cada 10 a 15 minutos (crítico) |
| **Sensibilidade ao vento** | Baixa (paredes isoladas e vedantes) | Elevada (o vento arrefece o saco exterior) | Moderada (o vento arrefece a panela no foco) |
| **Aplicações culinárias** | Pão, assados de carne, leguminosas | Arroz, lentilhas, pasteurização de água | Salteados em frigideira, frituras, ferver |

### 1. Fogões de caixa (Fornos solares)
Consistem numa câmara isolada dotada de tampa de vidro simples ou duplo e refletores ajustáveis. A radiação solar de onda curta ($\lambda = 0{,}3\text{--}2{,}5\ \mu\text{m}$) penetra pelo vidro e atinge as panelas e a placa de fundo pretas mates. As superfícies aquecidas reemitem calor na gama do infravermelho térmico de onda longa ($\lambda = 8\text{--}15\ \mu\text{m}$). Como o vidro é opaco a estes comprimentos de onda ($>95\%$ de absorção e reflexão interna), o calor fica retido. O isolamento de lã de rocha ou cortiça reduz ao mínimo as perdas condutivas.

### 2. Fogões de painel
Utilizam painéis refletores planos dobráveis (cartão ou plástico alveolar revestido a folha de alumínio espelhada) posicionados para canalizar raios adicionais em direção a uma panela preta central. Como carecem de paredes rígidas isolantes, o vento arrastaria a energia térmica; para evitar isso, a panela é envolvida por um saco transparente de poliéster (PET) para forno ou por uma campânula de vidro, formando uma micro-estufa isolante.

### 3. Fogões parabólicos
Empregam um espelho côncavo com secção parabólica precisa ($y = x^2 / 4f$) que converge todos os raios paralelos num único ponto focal. A densidade de fluxo térmico é tremenda: um litro de água entra em ebulição em 10 a 15 minutos e o óleo atinge rapidamente temperaturas de fritura ($>180\,^\circ\text{C}$). Devido à rotação terrestre (a posição aparente do sol desloca-se cerca de 1 grau a cada 4 minutos), o foco sai da base da panela em 10 a 15 minutos, exigindo ajustamento manual contínuo.

Para explorar em detalhe um **forno solar de caixa isolada**, consulte [o guia específico sobre o forno solar](/pt/lore/construcao-energia/pt-forno-solar/). Este artigo compara sistemas de caixa, painel e parabólicos, com diferenças de eficiência e segurança.

## Medição da potência solar de cozedura (Norma ASAE S580.1)

Para caracterizar o rendimento de forma científica e independente, as normas internacionais (ASAE S580.1 e ISO 19867-1) definem o ensaio normalizado de potência térmica de cozedura ($P_s$) a partir do aquecimento de uma massa de água conhecida:

$$P = \frac{M_{\text{água}} \cdot C_p \cdot (T_2 - T_1)}{\Delta t}$$

onde:
- $M_{\text{água}}$ é a massa de água de teste ($\text{kg}$),
- $C_p$ é o calor específico da água ($4186\text{ J/(kg}\cdot\text{K)}$),
- $T_2 - T_1$ é o aumento de temperatura no intervalo $\Delta t$ ($\text{s}$).

Para desassociar o resultado das flutuações atmosféricas do local, a potência calculada é normalizada para uma irradiância de referência padrão de $I_{\text{ref}} = 700\text{ W/m}^2$:

$$P_s = P \cdot \left(\frac{700\text{ W/m}^2}{I_{\text{medida}}}\right)$$

Um forno de caixa atinge tipicamente entre 150 e 250 W de potência estandardizada, enquanto uma parábola de 1,4 m disponibiliza entre 600 e mais de 1000 W de potência culinária direta.

## Física dos recipientes e massa térmica

A panela utilizada influencia diretamente a eficácia da transferência térmica:
- **Absortividade superficial:** A panela deve ser exteriormente preta mate ($\alpha \ge 0{,}92$). O aço inoxidável polido ou o alumínio refletem entre 70% e 85% dos fotões solares. Utilize aço esmaltado preto (graniteware) ou ferro fundido mate.
- **Retenção de vapor e calor latente:** Cada gramo de água evaporada drena $2260\text{ J}$ de calor latente de vaporização. Tampas pesadas e herméticas são indispensáveis para forçar o vapor a condensar no topo e restituir o seu calor ao alimento.
- **Massa térmica do recipiente:** Panelas muito pesadas de ferro fundido consomem imensa energia solar apenas para aquecer as suas próprias paredes. Na cozinha solar, onde o fluxo disponível é comedido, recipientes de aço esmaltado fino aquecem substancialmente mais depressa.

## Protocolo de execução: Preparar uma refeição no fogão solar

1. **Avaliação da radiação solar:** Confirme que o céu está limpo e projeta sombras de contornos definidos. Sob névoa ou cirros espessos, a irradiância direta desce abaixo dos $400\text{ W/m}^2$, tornando insuficiente a compensação das perdas térmicas.
2. **Escolha do local e proteção contra o vento:** Assente o equipamento num piso nivelado, firme e resguardado de rajadas. Preveja a trajetória das sombras projetadas por árvores e paredes ao longo das próximas 3–4 horas.
3. **Pré-alinhamento ótico:** Aponte o fogão para o sol. No forno de caixa, elimine a sombra da aba lateral; na parábola, alinhe a sombra do pino central de mira.
4. **Preparação dos alimentos:** Corte os ingredientes em cubos uniformes de 2 a 3 cm para acelerar a condução térmica até ao núcleo. Reduza a água ao mínimo: no forno solar fechado praticamente não há evaporação.
5. **Colocação no recipiente escuro:** Disponha a comida na panela preta e vede a tampa com firmeza. No fogão de painel, enfie a panela no saco de poliéster para forno (PET) e ate o fecho mantendo uma almofada de ar isolante em redor.
6. **Carregamento expedito:** Abra a porta envidraçada do forno, coloque a panela sobre a grelha e feche em menos de 15 segundos. Abrir a câmara por mais de 20 segundos dissipa 20 °C a 30 °C instantaneamente.
7. **Rotina de reorientação (Tracking):**
   - Forno de caixa: rode cerca de 15° para oeste a cada 60 minutos.
   - Fogão de painel: reajuste a cada 45 minutos.
   - Fogão parabólico: ajuste elevação e azimute a cada 10 a 15 minutos.
8. **Verificação da segurança térmica:** Assim que o preparado aparentar estar cozinhado, meça a temperatura interna na zona mais espessa com um termómetro digital ($> 74\,^\circ\text{C}$ em aves, $> 71\,^\circ\text{C}$ em carne picada).
9. **Remoção em segurança:** Na parábola, rode obrigatoriamente o espelho para longe do sol antes de tocar na panela. Use luvas térmicas grossas, dado que panelas e vidros superam facilmente os 120 °C a 150 °C.
10. **Tratamento seguro da água para consumo (opcional):** A regra fixa de 65 °C durante cinco minutos não valida universalmente o tratamento de água de origem desconhecida. Para água microbiologicamente insegura, os CDC recomendam manter água límpida em ebulição vigorosa durante um minuto (três minutos acima de cerca de 2.000 m de altitude). Se o fogão solar não atingir ebulição verificável, não declare a água segura com base numa temperatura estimada; use outro método validado.

## Três receitas de ensaio para avaliar o desempenho térmico

1. **Arroz integral aromático (Forno de caixa):**
   - **Ingredientes:** 200 g de arroz integral, 350 ml de água, 1 colher de chá de sal, 1 fio de azeite.
   - **Comportamento térmico:** Exige temperaturas sustentadas acima de 85 °C para a gelatinização do amido sem secar. No forno isolado, fica pronto em 2,5 a 3 horas, solto e macio, sem queimar no fundo.
2. **Estufado de lentilhas vermelhas e legumes (Fogão de painel):**
   - **Ingredientes:** 150 g de lentilhas vermelhas, 1 cenoura, 1 cebola, 400 ml de caldo de legumes.
   - **Comportamento térmico:** Confeccionado dentro do saco PET no fogão de painel. Atinge entre 90 °C e 95 °C. Em 2 horas de sol forte, as lentilhas cozem na perfeição, demonstrando o efeito da estufa plástica.
3. **Salteado estaladiço de vegetais e cogumelos (Fogão parabólico):**
   - **Ingredientes:** 300 g de cogumelos e curgete fatiados, 2 colheres de sopa de óleo vegetal, temperos.
   - **Comportamento térmico:** Uma frigideira no foco parabólico pode ficar muito quente, mas o tempo varia com o aparelho, o sol e o vento. Cozinhe apenas com vigilância contínua. Não olhe para o foco ou para reflexos intensos; UV400 por si só não garante proteção adequada.

## Diagnóstico e resolução de anomalias

| Problema observado | Causa provável | Intervenção de engenharia |
| --- | --- | --- |
| **A comida mantém-se morna ($< 50\,^\circ\text{C}$) após 2 horas** | Arrefecimento pelo vento, nuvens cirros ou panela espelhada que reflete os raios solares. | Utilizar tacho preto mate esmaltado; erguer um corta-vento; envolver a panela num saco PET térmico. |
| **O aquecimento cessa subitamente após a primeira hora** | O sol saiu da janela ótica de alinhamento; o ângulo oblíquo aumentou as perdas por reflexão no vidro. | Reorientar o fogão acompanhando a rotação solar; corrigir a inclinação do chassis. |
| **O vidro do forno de caixa embacia por dentro** | Tampa da panela mal vedada; o vapor condensa no vidro frio e bloqueia a passagem da luz solar. | Utilizar panela com tampa plana e pesada; secar o vidro interior; verificar os vedantes da porta. |
| **A parábola queima um ponto do alimento enquanto o resto fica cru** | A panela encontra-se rigorosamente no ponto focal pontual; o metal do fundo é demasiado fino. | Desfocar ligeiramente afastando a panela 1–2 cm do foco; empregar panelas de fundo difusor espesso e mexer sempre. |
| **Pão ou bolo no forno solar permanece cru e massudo no centro** | Quantidade excessiva de massa para a potência da caixa; o núcleo não atingiu os 100 °C. | Cozer porções mais pequenas ($\le 400\text{ g}$); pré-aquecer o forno solar vazio a 130 °C antes de introduzir a forma. |

## Evolução histórica: Da caixa quente de de Saussure aos modelos atuais

A exploração científica do potencial térmico da luz solar teve o seu marco inaugural em **1767 em Genebra, na Suíça**.

O naturalista e físico genebrino **Horace-Bénédict de Saussure** desenhou e construiu a primeira "caixa quente" (*hot box*) — um conjunto de caixas de pinho concêntricas, isoladas termicamente com cortiça prensada e cobertas por três lâminas paralelas de vidro transparente. De Saussure atingiu no seu interior uma temperatura de **110 °C**, provando pela primeira vez na história que a radiação solar por si só podia ferver água e cozinhar alimentos sem recorrer a lenha ou carvão.

Um século mais tarde, entre **1869 e 1875**, o inventor francês **Augustin Mouchot** concebeu em França e na Argélia os primeiros concentradores solares parabólicos de escala operacional. Patrocinado pelo imperador Napoleão III, Mouchot demonstrou com sucesso o assado de carne, a confeção de pão e a alimentação de motores a vapor através de refletores parabólicos orientáveis.

No século XX, organizações internacionais como a *Solar Cookers International* transformaram estes conceitos em modelos dobráveis de painel e caixa, assumindo um papel humanitário crucial no combate à desflorestação e à escassez de combustível nas regiões áridas do globo — um desenvolvimento direto da linhagem histórica de 1767.

## Fontes

- [U.S. Department of Energy / EERE — *The History of Solar*](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [University of Central Florida, Florida Solar Energy Center — *Solar Cookers*](https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/)
- [Solar Cookers International — *Solar Cookers: How to Make, Use and Enjoy*](https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf)
- [*Evaluation of performance of household solar cookers* — peer-reviewed comparative study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/)
- [USDA FSIS — Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart)
- [CDC — Drinking Water Advisories: Boiling Water](https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html)
- [FDA — Food Code (time-temperature control and preformed toxins)](https://www.fda.gov/media/110822/download)
