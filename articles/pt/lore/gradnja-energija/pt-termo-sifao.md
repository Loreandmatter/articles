---
title: "Termosifão: física da convecção natural e aquecimento solar sem bomba"
slug: "pt-termo-sifao"
conceptId: "termo-sifon"
description: "Guia técnico sobre circuitos por termosifão: cálculo da pressão motriz por impulsão térmica, perdas de carga hidráulicas, prevenção do termosifão inverso noturno, dimensionamento de tubagens e evolução de Bonnemain a Bailey."
excerpt: "Um termosifão move o fluido unicamente pela diferença de densidade entre água quente e fria. Saiba por que tubos estreitos estrangulam o caudal, como evitar o arrefecimento noturno e como projetar um circuito solar fiável."
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1777
yearDisplay: "1777 — aparelho francês documentado de aquecimento por água quente; não é uma alegação de origem universal"
region: "Europe"
country: "France"
originDisplay: "França — contexto de Bonnemain para um aparelho documentado em 1777; não é prova de que todos os termosifões tenham começado aí"
originBasis: "documented-context"
originCountries: ["France"]
tags: ["construção", "energia", "aquecimento", "água quente solar", "termosifão", "engenharia", "segurança"]
coverImage: "/images/pt/lore/gradnja-energija/pt-termo-sifao/cover.webp"
coverImageAlt: "Diagrama esquemático de um sistema de aquecimento por termosifão"
gallery: []
related: ["solarni-bojler"]
video:
  youtubeId: "5IRLVCJ1olA"
  title: "Aquecimento por termosifão — demonstração em vídeo"
  description: "Vídeo associado à circulação de água por termosifão; equipamento original, condições operacionais e resultados não foram verificados de forma independente. A circulação natural não é isenta de riscos: bloqueios, sobrepressão ou vapor podem ser perigosos. Caldeiras a combustível trazem risco de gases; sistemas permanentes requerem projeto qualificado."
  url: "https://www.youtube.com/watch?v=5IRLVCJ1olA"
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
sources:
  - title: "Treccani — Riscaldamento"
    url: "https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/"
  - title: "Cnum — Bosc, Traité complet du chauffage et de la ventilation"
    url: "https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c"
  - title: "ASHRAE — Air Conditioning and Refrigeration Timeline"
    url: "https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline"
  - title: "Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
  - title: "Hawaii Energy — Solar Water Heating Program Handbook"
    url: "https://hawaiienergy.com/wp-content/uploads/solar-water-heating-handbook.pdf"
---

<aside class="article-warning" role="note">
**Avisos críticos de segurança e hidráulica: sobrepressão de vapor, queimaduras por escaldão, refluxo noturno e congelamento:**
1. **Estagnação e sobrepressão:** O coletor pode sobreaquecer e gerar vapor. Circuitos solares pressurizados precisam de expansão, válvula de segurança e descarga adequadas ao fluido e às temperaturas de estagnação. **A segurança do circuito solar e a válvula de temperatura/pressão da água sanitária são funções distintas**. Não universalizar 6 bar ou 99 °C; nunca isolar as proteções obrigatórias.
2. **Escaldões:** A água armazenada pode provocar queimaduras graves. Usar válvula misturadora termostática apropriada e verificar temperatura nas torneiras, higiene e regras locais; 45–50 °C não é temperatura universal de armazenamento.
3. **Geada e água potável:** Sistemas diretos desprotegidos podem congelar. Escolher proteção indireta, drenagem ou outra solução certificada para o clima. Propilenoglicol inibido para uso solar requer separação sanitária e concentração segundo ficha de produto.
</aside>

Para um exemplo específico de aquecimento solar de água com depósito elevado e proteção contra sobreaquecimento, consulte [Aquecedor solar de água por termossifão](/pt/matter/construcao-energia/pt-aquecedor-solar-de-agua/). Este artigo explica o princípio geral de circulação natural.

O termosifão é um circuito hidráulico passivo capaz de manter a circulação contínua de um fluido sem recorrer a qualquer bomba elétrica, motor ou energia externa. O movimento é produzido exclusivamente pela **convecção natural originada pela diferença de densidade entre as colunas de fluido quente e frio no campo gravítico terrestre**.

Apesar de ser mecanicamente elementar — sem peças móveis, chumaceiras nem empanques rotativos —, um circuito por termosifão é extraordinariamente sensível do ponto de vista hidráulico. A pressão motriz gerada pela impulsão térmica é muito reduzida (frequentemente inferior a 100 ou 300 pascais, equivalente a meros milímetros de coluna de água). Se os diâmetros das tubagens, inclinações, desníveis e perdas de carga não forem dimensionados com precisão, o caudal estagna por completo ou inverte-se durante a noite, dissipando o calor do acumulador para o céu noturno.

```
ESQUEMA: DEPÓSITO ACIMA DO COLETOR
  [Depósito isolado]
       ^ subida quente    | retorno frio
       +---- [Coletor] ---+
Altura, perdas e segurança segundo projeto
```

## Física da pressão motriz por impulsão térmica e atrito hidráulico

A pressão motriz resultante num termosifão ($\Delta P_{\text{impulsão}}$) é calculada integrando a variação de densidade do fluido ao longo da altura vertical do traçado:

$$\Delta P_{\text{impulsão}} = \oint \rho(T) \cdot g \, dz \approx g \cdot \rho_0 \cdot \beta \cdot (T_{\text{quente}} - T_{\text{fria}}) \cdot \Delta h$$

em que:
- $g$ é a aceleração da gravidade ($9{,}81\text{ m/s}^2$),
- $\rho_0$ é a densidade de referência da água ($\approx 1000\text{ kg/m}^3$),
- $\beta$ é o coeficiente de dilatação térmica volumétrica da água ($\approx 3{,}5 \times 10^{-4}\text{ K}^{-1}$ a 50 °C de temperatura operacional),
- $\Delta T = T_{\text{quente}} - T_{\text{fria}}$ é o diferencial térmico entre a saída e a entrada do coletor ($^\circ\text{C}$),
- $\Delta h$ é o desnível vertical entre o centro térmico do coletor e o centro térmico do acumulador ($\text{m}$).

### Por que tubos estreitos paralisam o termosifão

Numa instalação solar padrão onde $\Delta h = 1{,}2\text{ m}$ e o diferencial térmico de funcionamento é $\Delta T = 20\text{ K}$ ($T_{\text{quente}} = 60\,^\circ\text{C}$, $T_{\text{fria}} = 40\,^\circ\text{C}$):

$$\Delta P_{\text{impulsão}} \approx 9{,}81 \cdot 1000 \cdot (3{,}5 \times 10^{-4}) \cdot 20 \cdot 1{,}2 \approx 82{,}4\text{ Pa}$$

A força motriz total disponível é de escassos **82,4 Pa (cerca de 8,4 mm de coluna de água)**!

Para que exista escoamento contínuo, este impulso mínimo tem de vencer todas as perdas de carga lineares e singulares dos acessórios (segundo a equação de Darcy-Weisbach):

$$\Delta P_{\text{impulsão}} = \sum \left( f \frac{L}{D} \frac{\rho v^2}{2} \right) + \sum \left( K_L \frac{\rho v^2}{2} \right)$$

1. **Dimensionamento dos tubos:** O empuxo térmico deve superar perdas em coletores, permutadores, tubos e acessórios. DN22/DN28 são exemplos e não mínimos universais; dimensionar o circuito completo.
2. **Válvulas e segurança:** Usar peças de baixa perda adequadas a circulação natural. Nenhuma válvula de seccionamento deve bloquear segurança ou expansão exigidas; não existe um único tipo obrigatório para todos os sistemas.
3. **Inclinação e purga:** Evitar bolsas de ar e seguir o traçado e purga aprovados. Inclinação 2–3 % e purgador automático em ponto alto não servem universalmente, sobretudo com vapor de estagnação.

## O problema do termosifão inverso noturno

Durante o dia, o sol aquece o coletor e o fluido sobe para o depósito. No entanto, mal o sol se põe, o vidro do coletor passa a atuar como um radiador de infravermelhos voltado para o céu noturno gelado.

A água dentro do painel arrefece, torna-se mais densa e cai. Sem salvaguardas hidráulicas, despoleta-se o **termosifão inverso**:
- A água fria e densa do painel desce pelo tubo de retorno para o fundo do acumulador;
- A água quente do topo do depósito é aspirada para o coletor;
- O painel solar funciona durante a noite como um radiador de exterior que dissipa para o ar todo o calor armazenado durante o dia!

```
CIRCULAÇÃO INVERSA: DEPÓSITO -> COLETOR FRIO
Apenas proteção e percurso validados.
Nenhum laço padrão de 15-20 cm.
```

### Medidas de proteção contra o refluxo noturno:
1. **Altura do depósito:** Deve facilitar circulação natural, mas a diferença de níveis depende dos centros térmicos e perdas. Os 300–600 mm não são mínimo universal nem evitam sempre o fluxo reverso.
2. **Prevenir circulação inversa:** Adotar percurso ou antirretorno aprovado para baixo empuxo. Uma descida arbitrária de 150–200 mm na subida quente pode prejudicar a circulação normal e não deve ser regra.
3. **Válvulas de retenção:** Medir pressão de abertura e perdas face à pressão motriz existente; valores fixos de 30 Pa e 2 000–5 000 Pa não são válidos para todas as válvulas.

## Estagnação de verão, alívio de pressão e proteção contra congelamento

Sem controlos eletrónicos digitais, o circuito tem de dispor de salvaguardas mecânicas autónomas:

1. **Estagnação:** O coletor pode ferver em função do tipo, pressão e carga. Dimensionar para estagnação e não abrir nem purgar sistemas pressurizados quentes.
   - **Abertos:** Respiro necessita encaminhamento seguro de vapor, proteção contra escaldões e dimensionamento apropriado; não é inerentemente inofensivo.
   - **Fechados:** Vaso de expansão e válvula de segurança solar segundo fluido, deslocação de vapor, pressão máxima e temperatura; depósito sanitário protegido separadamente. Nem 10 % nem 6 bar são regras universais.
2. **Proteção contra geadas:**
   - **Diretos:** Sem proteção contra gelo adequada podem romper, dependendo do clima e fabricante.
   - **Indiretos:** Fluido solar inibido e concentração conforme temperatura de projeto, viscosidade, envelhecimento e segurança sanitária; 35–40 % não garante sempre −25 °C.

## Diagnóstico e resolução de anomalias

| Sintoma detetado | Causa provável | Resolução de engenharia |
| --- | --- | --- |
| **Coletor quente e depósito frio** | Ar, bloqueio ou má hidráulica | Deixar arrefecer; inspeção profissional, não purgar fluido pressurizado quente. |
| **Depósito arrefece à noite** | Retorno ou perdas térmicas | Verificar isolamento e fluxo; aplicar proteção aprovada. |
| **Golpes ou vapor** | Possível estagnação/sobrepressão | Afastar-se, não abrir; pedir assistência urgente. |
| **Tubos rotos por gelo** | Proteção insuficiente | Não pressurizar antes de reparar e testar. |
| **Água escaldante** | Falha da misturadora | Evitar uso até verificar misturadora certificada e temperaturas. |

## Evolução histórica: De Bonnemain (1777) a Bailey (1909)

A história do termosifão une a zootecnia da Europa do Iluminismo à génese da indústria solar contemporânea:

Em **1777**, o cientista e inventor francês **Jean-Simon Bonnemain** concebeu nos arredores de Paris o primeiro circuito fechado documentado de aquecimento de água por convecção natural. O engenho destinava-se a climatizar com rigor chocadeiras e criadouros avícolas. A caldeira integrava um vaso de expansão superior e um engenhoso termóstato bimetálico de controlo de tiragem, circulando a água sem qualquer bomba graças à impulsão do termosifão.

Nas décadas de 1820 e 1830, o Marquês de Chabannes e engenheiros britânicos transpuseram o princípio para o aquecimento de estufas, hospitais e edifícios públicos em Londres e Paris através de pesadas tubagens de ferro fundido.

O grande salto para a energia solar deu-se no sul da Califórnia:
- Em **1891**, Clarence Kemp patenteou o aquecedor solar "Climax" (tanques de ferro pintados de preto no interior de uma caixa de madeira com vidro no telhado). Contudo, mal a noite caía, o reservatório exposto irradiava todo o calor de volta para o ar.
- Em **1909**, o engenheiro **William J. Bailey** solucionou o dilema ao patentear o **sistema solar "Day and Night"**. A inovação genial de Bailey consistiu em **separar fisicamente o coletor do reservatório de armazenamento**: colocou um coletor plano de tubos de cobre no telhado e instalou um reservatório fortemente isolado acima dele, no sótão.

Ligados por um circuito termosifónico, a água quente subia durante o dia para o depósito no sótão, onde o espesso isolamento a preservava quente para os banhos matinais. O esquema concebido por Bailey em 1909 mantém-se até hoje como o modelo universal de centenas de milhões de termosifões solares em funcionamento no Mediterrâneo, na Austrália, na América Latina e na Ásia.

## Fontes

- [Treccani — Riscaldamento](https://www.treccani.it/enciclopedia/riscaldamento_%28Enciclopedia-Italiana%29/)
- [Cnum — Bosc, Traité complet du chauffage et de la ventilation](https://cnum.cnam.fr/pgi/redir.php?ident=8KI32&onglet=c)
- [ASHRAE — Air Conditioning and Refrigeration Timeline](https://www.ashrae.org/about/mission-and-vision/ashrae-industry-history/air-conditioning-and-refrigeration-timeline)
- [Pacific Northwest National Laboratory — Building America Solution Center: Solar Hot Water Heater Thermosiphon](https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon)
- [U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems](https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf)
- [Solar Victoria — Section 5: Planning a solar hot water system](https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system)
