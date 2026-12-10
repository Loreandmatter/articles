---
title: "Termossifão solar para água: física do fluxo, dimensionamento e segurança"
slug: "pt-aquecedor-solar-de-agua"
conceptId: "solarni-bojler"
description: "Como um termossifão solar aquece água sem bomba através de diferenças de densidade. Cálculo da impulsão térmica, proteção anticongelamento, estagnação e prevenção de queimaduras."
excerpt: "O aquecedor solar por termossifão aproveita a circulação natural por impulsão térmica. Descubra como a geometria de elevação, as válvulas misturadoras termostáticas e a gestão de estagnação garantem uma utilização segura."
legacyCategory: "nauka-otkrica"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2003
yearDisplay: "2003 — contexto documentado NREL/PNNL para aquecimento solar de água e termossifão; não é uma alegação de origem exclusiva"
region: "North America"
country: "United States"
originDisplay: "United States — contexto documentado NREL/PNNL de aquecimento solar de água; sistemas por termossifão têm uma história internacional anterior"
originBasis: "documented-context"
originCountries: ["United States"]
tags: ["ciência", "conhecimento", "métodos modernos", "energia solar térmica", "termossifão", "energia", "segurança"]
coverImage: "/images/pt/lab/gradnja-energija/pt-aquecedor-solar-de-agua/cover.webp"
coverImageAlt: "Aquecedor solar de água por termossifão"
gallery: []
related: ["termo-sifon"]
sources:
  - title: "DOE — Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
  - title: "DOE — Estimating Cost and Energy Efficiency of a Solar Water Heater"
    url: "https://www.energy.gov/cmei/systems/homeowners-guide-solar"
  - title: "FSEC (University of Central Florida) — Solar Water Heating System Types"
    url: "https://publications.energyresearch.ucf.edu/wp-content/uploads/2018/06/FSEC-EN-5-83.pdf"
  - title: "DOE — Solar Water Heating System Maintenance and Repair"
    url: "https://www.energy.gov/cmei/femp/equipment-operations-and-maintenance-summaries"
  - title: "PNNL Building America Solution Center — Solar Hot Water Heater Thermosiphon"
    url: "https://basc.pnnl.gov/resource-guides/solar-hot-water-heater-thermosiphon"
  - title: "U.S. Department of Energy — High-Performance Home Technologies: Solar Thermal & Photovoltaic Systems"
    url: "https://www.energy.gov/sites/prod/files/2013/11/f5/41085.pdf"
  - title: "Solar Victoria — Section 5: Planning a solar hot water system"
    url: "https://www.solar.vic.gov.au/solar-hot-water-buyers-guide/section-5-planning-solar-hot-water-system"
language: "pt"
dateCreated: "2026-06-23T23:22:55.349Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
video:
  youtubeId: "eDj6TjqWfv8"
  title: "Working of an Evacuated Tube Solar Water Heater"
  description: "Vídeo associado sobre coletores solares de tubos de vácuo e circulação por termossifão; gravações, instalação e resultados não foram verificados de forma independente. Temperaturas elevadas, dilatação térmica, sobrepressão, gelo e cargas na cobertura requerem cálculo técnico."
  url: "https://www.youtube.com/watch?v=eDj6TjqWfv8"
featured: false
readTime: 11
howToHeading: "Protocolo prático para uma instalação segura do termossifão"
---

<aside class="article-warning" role="note">
**Avisos críticos de segurança para sistemas solares térmicos:**
1. **Perigo severo de queimaduras por escaldão (água até 90 °C):** Os coletores solares em dias de sol no verão aquecem a água muito acima dos limites seguros. A água a 60 °C provoca queimaduras de terceiro grau em 5 segundos; a 68 °C, em menos de um segundo. É obrigatória a instalação de uma **válvula misturadora termostática (antiescaldamento)** na saída do acumulador: mistura água fria da rede para limitar a água quente nas torneiras a uns seguros 48–50 °C.
2. **Sobrepressão, estagnação e formação de vapor:** Na ausência de consumo (por exemplo, durante férias), o coletor entra em estagnação: o fluido ferve e gera vapor sob alta pressão. O circuito tem de possuir uma válvula combinada de alívio de temperatura e pressão (válvula T&P calibrada a 99 °C e 6–10 bar) com tubo rígido de cobre conduzido até um ralo. Nunca tape nem obstrua uma linha de purga de segurança.
3. **Carga estrutural no telhado:** Um acumulador termossifónico de 300 litros cheio de água pesa entre **400 kg e 450 kg** com a sua estrutura e painéis. Antes da instalação, um engenheiro de estruturas deve validar a capacidade portante das vigas e a resistência ao vento.
</aside>

O aquecedor solar por termossifão representa uma das mais notáveis aplicações da termodinâmica no edifício: produz e armazena centenas de litros de água quente sanitária recorrendo apenas à radiação solar e à gravidade, sem bombas circuladoras, sensores eletrónicos ou dependência da rede elétrica.

Contudo, a aparente simplicidade do princípio dá origem ao erro perigoso de considerá-lo um projeto simples de bricolagem. Na física real, a pressão motriz por impulsão térmica que movimenta o fluido é minúscula — habitualmente inferior a 200 Pascais. Um ligeiro defeito de inclinação, uma curva estrangulada ou uma tubagem subdimensionada podem deter o fluxo por bolsa de ar, sobreaquecer o coletor ou rebentar tubagens de cobre durante geadas de inverno.

Para compreender o princípio geral da circulação por diferença de densidade e os seus limites para além do aquecimento solar de água, consulte [o guia do termossifão](/pt/lore/construcao-energia/pt-termo-sifao/).

## Física do escoamento por termossifão

O efeito de termossifão assenta na alteração da densidade da água com a temperatura, analisada na mecânica dos fluidos através da **aproximação de Boussinesq**.

Quando a radiação solar atinge a placa absorvedora do coletor, o calor transfere-se por condução para a água nos tubos de cobre. O líquido dilata-se e a sua massa volúmica decresce:

$$\Delta \rho = \rho_{\text{frio}} - \rho_{\text{quente}} = \rho_0 \beta \Delta T$$

em que $\beta$ é o coeficiente de dilatação térmica volumétrica da água ($\beta \approx 3{,}5 \times 10^{-4} \text{ K}^{-1}$ a 50 °C) e $\Delta T$ é o salto térmico entre a entrada e a saída do coletor.

O fluido aquecido e mais leve sobe pela tubagem ascendente (*riser*), enquanto a água mais fria e densa do fundo do acumulador desce pela tubagem de retorno (*downcomer*) para o substituir.

A pressão motriz de impulsão térmica total ($\Delta P_{\text{impulsão}}$) no circuito fechado depende diretamente da distância vertical ($\Delta H$) entre o centro térmico do coletor e o do acumulador:

$$\Delta P_{\text{impulsão}} = g \cdot \Delta \rho \cdot \Delta H = g \cdot \rho_0 \beta \Delta T \cdot \Delta H$$

Num cenário habitual de $\Delta T = 20 \text{ °C}$ e um desnível vertical de $\Delta H = 1{,}0 \text{ m}$, a pressão de circulação gerada é muito reduzida:

$$\Delta P_{\text{impulsão}} \approx 9{,}81 \times 7 \times 1{,}0 \approx 70 \text{ Pa} \quad (0{,}7 \text{ mbar})$$

Este valor impõe um critério construtivo estrito: **a perda de carga hidráulica por atrito nas tubagens tem de ser inferior a esta impulsão diminuta**. Por essa razão, uma instalação termossifónica exige:
- Diâmetros generosos de tubagem (cobre de diâmetro interior mínimo $\ge 18\text{--}22\text{ mm}$ ou 3/4" a 1").
- Curvas suaves a 45° em vez de joelhos retos a 90°.
- Uma inclinação ascendente contínua mínima de **1:10 (10 cm de elevação por cada metro linear)** sem bolsas nem abatimentos, para evitar acumulações de ar que paralisariam a circulação.

### Evitar o termossifão inverso noturno
Quando o sol se põe, o painel no telhado arrefece rapidamente ao emitir radiação para a atmosfera fria noturna. A água no coletor torna-se mais densa do que a água do acumulador.
Se o reservatório estivesse ao mesmo nível ou abaixo do painel, a água fria do coletor afundar-se-ia no acumulador, empurrando a água quente para o telhado para aí se dissipar. Pela manhã, toda a energia útil estaria perdida.

Para travar o termossifão inverso:
- **A base do acumulador tem de ficar pelo menos 300 mm acima do topo do coletor**.
- Quando por razões estéticas ou arquitetónicas for necessário baixar o reservatório, instala-se uma válvula de retenção de charneira basculante de mínima resistência ou um sifão térmico invertido.

## Sistemas diretos versus sistemas indiretos

De acordo com o clima e o risco de ocorrência de gelo, os termossifões dividem-se em dois tipos construtivos:

| Parâmetro | Sistema Direto (Circuito Aberto) | Sistema Indireto (Circuito Fechado) |
|---|---|---|
| **Fluido em circulação** | Água potável da rede de distribuição | Fluido caloprotetor: mistura 40/60 de propilenoglicol e água |
| **Permutador térmico** | Nenhum; a água potável passa diretamente pelo coletor | Camisa dupla exterior ao acumulador ou serpentina interna |
| **Proteção anticongelamento** | Nula; a água congela a 0 °C e quebra os tubos de cobre | Total (até -25 °C ou -35 °C dependendo da fração de glicol) |
| **Rendimento térmico** | Ligeiramente superior (sem perda em permutador) | Levemente inferior (perda de 5 a 10 % pela parede metálica) |
| **Incrustações de calcário** | Risco elevado em regiões de água dura | Nulo no coletor; o circuito primário é estanque e fechado |
| **Área climática** | Apenas zonas costeiras ou tropicais sem geadas | Climas temperados, continentais e regiões de montanha |

Em climas com noites de geada, **os sistemas diretos são proibidos por defeito de projeto**. Uma única noite a -3 °C expande a água em 9 % ao congelar, rebentando o absorvedor. Para serviço anual contínuo é imperativo utilizar um sistema indireto com **propilenoglicol** não tóxico de grau farmacêutico (nunca etilenoglicol industrial tóxico).

## Estratificação térmica e segurança biológica (*Legionella*)

Num acumulador vertical, a água quente concentra-se espontaneamente no topo por impulsão e a água fria permanece no fundo, criando uma linha de separação nítida: a termoclina.

Preservar esta estratificação maximiza o rendimento:
1. A água fria da rede entra pelo fundo através de quebra-jatos para não misturar os estratos.
2. A alimentação do coletor parte do ponto mais frio, garantindo o maior $\Delta T$ e a maior força motriz.
3. O consumo doméstico é servido diretamente pelo topo quente do cilindro.

### Controlo da bactéria *Legionella pneumophila*
A bactéria *Legionella* multiplica-se em águas mornas paradas entre **20 °C e 45 °C**, causando pneumonia severa através da inalação de aerossóis no duche.

Para garantir a salubridade:
- No verão com céu limpo, a radiação solar pasteuriza a água acima de 60 °C (destruindo a bactéria em minutos).
- Durante semanas de inverno nublado, uma resistência elétrica ou caldeira de apoio no topo do acumulador tem de elevar a temperatura a **60 °C** pelo menos uma vez por semana.

## Protocolo prático para uma instalação segura do termossifão

A instalação em telhado obedece a uma sequência rigorosa:

1. **Fixação à estrutura da cobertura:** Aparafusar a bancada diretamente às vigas de madeira ou laje com parafusos de aço inoxidável e vedantes de borracha EPDM. Orientar o coletor a Sul com inclinação igual à latitude local + 10° a 15° para maximizar a colheita no inverno.
2. **Posicionamento do reservatório:** Instalar o depósito na parte cimeira da estrutura de modo a que a sua ligação inferior fique 30 cm acima da saída do painel.
3. **Tubagens:** Executar as ligações em cobre com subida constante para o cilindro. Isolar todos os troços exteriores com isolamento elastomérico EPDM para alta temperatura (Armaflex Solar, espessura mínima de 19 mm) com proteção anti-UV e anti-pássaros.
4. **Segurança hidráulica:**
   - Montar válvula de retenção e válvula de segurança de 6 bar na entrada de água fria.
   - Instalar uma válvula de alívio de temperatura e pressão (T&P 99 °C / 10 bar) no topo do depósito.
   - Acoplar uma válvula misturadora termostática ajustada a 48 °C na saída de água quente para a habitação.
5. **Carga do circuito primário (sistemas indiretos):** Injetar a mistura de propilenoglicol com bomba manual até uma pressão de 1,5 a 2 bar. Purgar todo o ar pelo purgador solar superior e fechar a sua torneira.
6. **Ensaio de pressão:** Submeter o circuito a teste hidrostático a 1,5 vezes a pressão de trabalho durante 24 horas antes do isolamento final.

## Diagnóstico de avarias em termossifões solares

| Sintoma verificado | Causa raiz | Medida de resolução |
|---|---|---|
| **O painel ferve, mas o depósito mantém-se frio** | Bolsa de ar no tubo ascendente ou inclinação insuficiente | Retificar a inclinação (mín. 10 %); purgar o ar no purgador superior |
| **O depósito está quente ao entardecer e frio de manhã** | Termossifão inverso noturno; depósito montado demasiado baixo | Subir o depósito 30–40 cm ou instalar válvula antirretorno de baixa pressão |
| **Água a ferver e vapor a sair pelas torneiras** | Válvula misturadora termostática em falta ou avariada | Instalar ou substituir com urgência a válvula misturadora; suspender o uso |
| **A válvula T&P deita fora água a ferver com frequência** | Estagnação solar por falta de consumo; vaso de expansão despressurizado | Verificar pressão do vaso de expansão; cobrir parcialmente os painéis em férias |
| **Tubo do coletor rebentado no inverno** | Sistema direto montado com geada ou perda de concentração do glicol | Testar glicol com refratómetro (mín. -25 °C); substituir grelha de cobre |

## Rendimento e sustentabilidade

Numa região com boa insolação, um termossifão solar assegura entre **65 % e 80 % da água quente anual** de uma família de quatro pessoas, evitando 2.000 a 3.000 kWh de eletricidade por ano.

O seu valor técnico superior face aos sistemas forçados reside na robustez: sem bombas que quebrem em cortes de energia, sem eletrónica que avarie com trovoadas e com consumo próprio nulo. Dimensionado segundo as regras da hidrostática e protegido com válvulas adequadas, o termossifão solar oferece décadas de água quente limpa, segura e fiável.
