---
slug: "pt-solar-collector"
conceptId: "solarni-kolektor-rast"
title: "Coletores solares térmicos: curvas de rendimento, termodinâmica e segurança"
description: "Como os coletores solares térmicos a líquido convertem a radiação em calor útil. Curvas de eficiência ISO 9806, coletores planos versus tubos de vácuo, pressão em estagnação e conversão de radiadores."
excerpt: "O coletor é o elemento nevrálgico de uma instalação solar térmica. Descubra como o rendimento ótico e os coeficientes de perdas definem o regime de trabalho, os riscos da sobrepressão e as regras para testar um absorvedor com segurança."
coverImage: "/images/pt/lore/gradnja-energija/pt-solar-collector/cover.webp"
coverImageAlt: "Coletor solar fabricado a partir de um radiador de aquecimento reutilizado colocado no telhado"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "energija"
year: 1908
yearDisplay: "1908 · Coletor de serpentina de cobre em caixa isolada de William J. Bailey, marco documentado do coletor plano moderno"
region: "North America"
country: "United States"
originDisplay: "Estados Unidos · marco do coletor de cobre de Bailey de 1908; armadilhas de calor solares anteriores já existiam e os sistemas completos de aquecimento de água têm uma linhagem separada"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
video:
  youtubeId: "4lL6K467rgI"
  title: "Solar Thermal Copper-Pipe Water Heater: Full DIY Build"
  description: "Vídeo associado a um coletor solar térmico plano; montagem de tubos de cobre, ligação de água, testes de pressão e rendimento não foram verificados de forma independente. Um ensaio sem pressão ao nível do solo não valida um sistema de água quente doméstica. Estagnação, vapor, queimaduras, pressão, gelo e cargas na cobertura exigem projeto qualificado."
  url: "https://www.youtube.com/watch?v=4lL6K467rgI"
readTime: 12
tags: ["energia", "solar térmico", "coletores solares", "sistemas do edifício", "desempenho térmico"]
gallery: []
related: ["solarni-bojler", "solarni-grejac-vazduha", "solarni-panel-diy", "pasivno-solarno-grejanje"]
howToHeading: "Guia de execução: dimensionamento, fabrico e comissionamento"
sources:
  - title: "U.S. Department of Energy — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "ICC-SRCC — Solar Thermal Standards"
    url: "https://solar-rating.org/standards-specs/standards/"
  - title: "ICC-SRCC — Understanding OG-100 Collector Ratings"
    url: "https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/"
  - title: "ICC-SRCC — Solar Thermal Product and Collector Types"
    url: "https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/"
  - title: "FSEC/UCF — Solar Certification"
    url: "https://energyresearch.ucf.edu/solar-certification/"
  - title: "IEA Solar Heating & Cooling — Solar Heat Worldwide"
    url: "https://www.iea-shc.org/publications-category?CategoryID=101"
  - title: "DOE Building Science Education — Thermosiphon Solar Water Heaters"
    url: "https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters"
---

<aside class="article-warning" role="note">
**Avisos críticos de segurança hidráulica, vapor a alta pressão e química do fluido:**
1. **Perigo de sobrepressão explosiva e vapor escaldante em estagnação:** Se a bomba circuladora parar ou faltar eletricidade numa tarde de sol forte, o coletor solar entra em regime de estagnação. A temperatura interna num coletor plano sobe aos 160 °C–200 °C, e nos tubos de vácuo ultrapassa os 250 °C. Num circuito fechado, o fluido caloporter evapora-se instantaneamente criando pressões de vapor superiores a 10–16 bar. Caso o sistema não disponha de um vaso de expansão solar dimensionado para 100 % do volume de líquido dos coletores e de uma válvula de segurança solar calibrada a 6 bar, as tubagens rebentarão. A descarga da válvula de segurança tem de ser feita através de tubo metálico rígido para um recipiente estanque.
2. **Degradação e acidificação do glicol:** O anticongelante para automóveis é tóxico e instável sob temperaturas solares; o seu uso é terminantemente proibido. Deve utilizar-se exclusivamente propilenoglicol solar virgem atóxico com inibidores de corrosão e tampão de pH. Acima de 170 °C, o glicol sofre craqueamento térmico gerando ácidos glicólico e fórmico que corroem cobre e aço. O pH do fluido solar tem de ser medido todos os anos ($\text{pH} \ge 7{,}5$).
3. **Corrosão galvânica na reutilização de radiadores:** Ligar tubos de cobre diretamente a um radiador de chapa de aço recuperado cria um par galvânico destrutivo. O cobre acelera o ataque eletroquímico do aço de 1,2 mm, perfurando o radiador em menos de 24 meses. A instalação de uniões dielétricas isolantes de latão ou compósito é mandatória.
</aside>

O objetivo de um coletor solar térmico é direto: captar a radiação solar incidente e transferir o máximo possível dessa energia em calor útil para um fluido de transporte (água ou mistura de propilenoglicol). No entanto, o valor de um coletor não se mede pela temperatura escaldante do seu vidro parado, mas **a que nível de temperatura e sob que perdas térmicas ele entrega quilowatts-hora aproveitáveis**.

O coletor é apenas a componente de captação. O depósito acumulador, o vaso de expansão, o grupo de circulação e as válvulas termostáticas garantem que a energia é armazenada e distribuída com segurança.

## Curva de rendimento segundo as normas ISO 9806 e SRCC OG-100

Afirmar que um coletor solar tem «80 % de rendimento» não tem significado prático sem especificar a temperatura de trabalho. À medida que a temperatura do fluido aumenta em relação à temperatura ambiente exterior, as perdas térmicas por condução, convecção e radiação através do vidro e do caixilho disparam.

De acordo com as normas internacionais de ensaio (ISO 9806, EN 12975 e ICC-SRCC OG-100), o rendimento térmico instantâneo ($\eta$) é regido por uma equação quadrática de temperatura reduzida:

$$\eta = \eta_0 - a_1 \cdot \frac{T_m - T_a}{G} - a_2 \cdot \frac{(T_m - T_a)^2}{G}$$

Onde:
- $\eta_0$ — rendimento ótico de perdas nulas (quando $T_m = T_a$), determinado pelo produto do fator de eficácia do absorvedor pela transmitância-absortância ($\eta_0 = F' \cdot (\tau \alpha)$),
- $a_1$ — coeficiente de perdas térmicas linear ($\text{W/(m}^2\cdot\text{K)}$), somando condução e convecção,
- $a_2$ — coeficiente de perdas quadrático ($\text{W/(m}^2\cdot\text{K}^2)$), traduzindo a radiação infravermelha com a temperatura,
- $T_m = \frac{T_{\text{entrada}} + T_{\text{saída}}}{2}$ — temperatura média do fluido no coletor ($^\circ\text{C}$),
- $T_a$ — temperatura do ar exterior ($^\circ\text{C}$),
- $G$ — irradiância solar global incidente no plano do coletor ($\text{W/m}^2$).

### Comparação das quatro principais famílias de coletores

| Família de coletores | Rendimento ótico ($\eta_0$) | Perda linear ($a_1$) | Perda quadrática ($a_2$) | Salto térmico ótimo ($T_m - T_a$) | Aplicação predominante |
| --- | --- | --- | --- | --- | --- |
| **Polimérico não envidraçado** | $0{,}85\text{--}0{,}90$ | $12{,}0\text{--}18{,}0$ | $0{,}050$ | $0\text{ a }15\,^\circ\text{C}$ | Piscinas exteriores de verão, pré-aquecimento de água |
| **Plano padrão (tinta preta)** | $0{,}75\text{--}0{,}78$ | $4{,}5\text{--}6{,}0$ | $0{,}020$ | $20\text{ a }45\,^\circ\text{C}$ | Água quente sanitária em climas amenos |
| **Plano seletivo (revestimento TiNOX)** | $0{,}78\text{--}0{,}83$ | $3{,}2\text{--}4{,}0$ | $0{,}012$ | $30\text{ a }65\,^\circ\text{C}$ | Água quente sanitária anual e apoio ao aquecimento |
| **Tubos de vácuo (Heat Pipe)** | $0{,}68\text{--}0{,}74$ | $1{,}2\text{--}1{,}8$ | $0{,}006$ | $50\text{ a }110\,^\circ\text{C}$ | Invernos frios, apoio ao aquecimento e calor industrial |

Esta comparação demonstra que as esteiras sem vidro possuem a maior eficiência ótica inicial ($\eta_0 \approx 88\%$) por não terem reflexos do vidro; no entanto, sem isolamento, o seu rendimento colapsa se a água estiver mais quente que o ar. Em contrapartida, os coletores de tubos de vácuo apresentam uma curva de perdas muito plana ($a_1 \le 1{,}8$), conservando elevada produção de energia mesmo em dias com temperaturas negativas.

## Física do absorvedor: coberturas seletivas versus tinta preta mate

O rendimento da chapa absorvedora assenta em duas grandezas radiativas:
1. **Coeficiente de absorção solar ($\alpha$):** Fração da radiação solar de onda curta (0,3 a 2,5 µm) absorvida pela placa.
2. **Coeficiente de emissão térmica ($\epsilon$):** Tendência do metal quente de irradiar calor infravermelho de onda longa (2,5 a 25 µm) de volta para o vidro.

- **Tinta preta mate vulgar:** Apresenta boa absorção ($\alpha \approx 0{,}90\text{--}0{,}93$), mas uma emissividade térmica também muito alta ($\epsilon \approx 0{,}85\text{--}0{,}90$). À medida que aquece, irradia intensamente calor para o vidro frontal, que o perde para o ambiente.
- **Tratamentos de superfície seletivos (ex.: TiNOX ou crómio negro):** Aplicados por pulverização catódica em vácuo (PVD), atingem $\alpha \ge 0{,}95$ com emissividade inferior a $\epsilon \le 0{,}05$. Funcionam como uma armadilha térmica: deixam entrar a luz, mas impedem fisicamente que o metal emita radiação infravermelha para fora.

## Análise da conversão de radiadores de aquecimento usados

Uma solução muito experimentada na autoconstrução é o aproveitamento de radiadores de aço de aquecimento central dentro de uma caixa com vidro:

### Pontos fortes
- **Grande superfície de contacto com o fluido:** A água circula através dos canais estampados em toda a chapa, assegurando excelente transferência térmica.
- **Resistência mecânica à pressão:** São testados em fábrica a pressões de 6 a 10 bar.

### Limitações e riscos graves de engenharia
- **Volume excessivo de fluido (alta inércia térmica):** Um radiador de painel simples ($1000 \times 600\text{ mm}$, Tipo 11) comporta entre 4 e 7 litros de água. Um coletor profissional em cobre com a mesma área contém menos de 1,2 litros. Esta massa de água elevada faz com que o radiador demore muito tempo a aquecer em dias de sol intermitente e consuma a maior parte da energia apenas no seu próprio aquecimento.
- **Corrosão por oxigénio dissolvido:** Os radiadores de aço são produzidos exclusivamente para circuitos fechados de água desarejada. Ao passar água potável fresca carregada de oxigénio dissolvido, a chapa de 1,2 mm enferruja e perfura em poucos meses. **Um radiador só pode operar num circuito primário fechado com glicol solar e serpentina no depósito.**
- **Peso estrutural:** Cheio de água, o radiador pesa entre 30 e 45 kg por metro quadrado (sem contar com o caixilho e vidro), obrigando a validar a capacidade de carga da cobertura.

## Hidráulica de baterias de coletores: a ligação Tichelmann

Ao associar múltiplos coletores em paralelo, a água procura o caminho de menor resistência. O primeiro coletor recebe um fluxo desproporcionado, enquanto o último fica estagnado e entra em ebulição.

A interligação de baterias de coletores deve ser executada segundo o **princípio de Tichelmann (retorno invertido)**:
- A soma do comprimento dos tubos de ida e de retorno é rigorosamente igual para cada um dos coletores da linha.
- As perdas de carga hidráulica equilibram-se naturalmente, assegurando caudais homogéneos em todos os painéis sem recurso a válvulas manuais de estrangulamento.

O caudal de projeto padrão em coletores planos é de **$30\text{ a }50\text{ L/(h}\cdot\text{m}^2)$** em regime convencional (*High-Flow*), ou de **$12\text{ a }20\text{ L/(h}\cdot\text{m}^2)$** para carregamento estratificado lento (*Low-Flow*).

## Guia de execução: dimensionamento, fabrico e comissionamento

1. **Definir o consumo de energia:** Calcule entre $1{,}0\text{ e }1{,}5\text{ m}^2$ de coletor por utilizador para água quente sanitária (AQS).
2. **Construir o caixilho:** Estrutura estanque em perfis de alumínio ou chapa de aço galvanizado com 80 a 100 mm de profundidade e fecho traseiro em chapa de alumínio.
3. **Colocar isolamento térmico para altas temperaturas:** Revestir o fundo com 40 a 50 mm de lã de rocha de alta densidade ($\ge 60\text{ kg/m}^3$) com folha de alumínio e as laterais com 20 mm, capaz de resistir a 200 °C em estagnação.
4. **Construir a harpa do absorvedor:** Montar grelha em tubos de cobre (tubos verticais de 8–10 mm soldados a cada 100 mm em coletores horizontais de 22 mm). Se reutilizar um radiador de aço, lave-o exaustivamente para retirar óleos de prensagem e ferrugem.
5. **Pintar o absorvedor:** Aplicar camada fina de tinta preta mate resistente a 600 °C. Deixar curar ao sol durante 48 horas antes da colocação do vidro.
6. **Instalar o vidro temperado:** Montar vidro solar temperado de baixo teor em ferro de 3,2 ou 4 mm (transmissão $\ge 91\%$). Vedar com juntas perimetrais em borracha EPDM com folga perimetral de 4 mm para dilatações.
7. **Teste de estanquidade a frio:** Antes de colocar o vidro, pressurizar a tubagem com água a 1,5 vezes a pressão de serviço (pelo menos 6 bar durante 60 minutos) e inspecionar todas as soldaduras.
8. **Drenagem de condensados:** Furar pelo menos dois orifícios de 5 mm na parte inferior do caixilho com rede de aço inoxidável para escoamento de humidade interna sem entrada de insetos.
9. **Instalar grupo de segurança e vaso de expansão:** Ligar vaso de expansão solar pré-carregado com $P_0 = P_{\text{estática}} + 0{,}3\text{ bar}$, válvula de segurança de 6 bar e purgador automático com válvula de corte manual (que deve ser fechada após o enchimento).
10. **Ensaio térmico no solo:** Testar o coletor no chão num circuito provisório aberto com bomba de 12V sob sol de meio-dia antes da subida para o telhado para verificar caudal e dilatações.

## Matriz de diagnóstico e solução de anomalias

| Sintoma verificado | Causa provável | Intervenção recomendada |
| --- | --- | --- |
| **Válvula de segurança purga glicol ao meio-dia** | Vaso de expansão subdimensionado, membrana rompida ou pressão de pré-carga desajustada. | Verificar e calibrar a pressão de ar ($P_0 = P_{\text{estática}} + 0{,}3\text{ bar}$) ou substituir por vaso para 100 % do volume do coletor. |
| **Coletor a ferver mas água do depósito não aquece** | Bolha de ar retida nas tubagens ou bomba a cavitar numa bolsa de vapor. | Lavar e purgar com máquina de enchimento solar a pressão; calibrar a pressão de serviço para 2,0–2,5 bar. |
| **Fluido solar torna-se castanho-escuro e com odor a vinagre (pH < 7)** | Degradação térmica e craqueamento do propilenoglicol devido a estagnações severas. | Lavar o circuito com água limpa e atestar com propilenoglicol solar virgem com inibidores de corrosão. |
| **Fugas por picada de ferrugem no radiador reciclado** | Corrosão por oxigénio dissolvido de água potável ou corrosão galvânica com cobre. | Substituir o radiador; instalar casquilhos dielétricos e operar obrigatoriamente em circuito fechado. |
| **Vidro embaciado permanentemente por dentro com gotas** | Orifícios de purga do aro tapados ou vedantes perimetrais de EPDM ressequidos. | Desobstruir as ranhuras de escoamento inferiores e renovar as borrachas de vedação do vidro. |

## Contexto histórico: o coletor de William J. Bailey (1908)

O aquecimento de água através do sol remonta às experiências da caixa térmica (*hot box*) de Horace-Bénédict de Saussure (**1767**) e ao primeiro sistema comercial patenteado por Clarence Kemp (*Climax*, **1891**). O sistema de Kemp, contudo, colocava pesados tanques cilíndricos negros diretamente dentro de uma caixa envidraçada na cobertura: durante a noite fria, a água armazenada perdia todo o calor acumulado.

A viragem determinante ocorreu em **1908 em Monrovia (Califórnia)** com o engenheiro **William J. Bailey**:
1. **Coletor plano leve de baixa capacidade:** Bailey dissociou a captação térmica do reservatório. Criou uma caixa rasa de madeira com vidro contendo uma serpentina de tubos de cobre soldados a uma chapa de cobre. Este coletor com pouca água aquecia-se minutos após o nascer do sol.
2. **Depósito acumulador separado e isolado:** Bailey instalou o depósito no sótão, acima do painel, com isolamento térmico grosso e interligado por canalizações em termosifão. A água quente subia por impulsão para o depósito, mantendo-se quente toda a noite.

Comercializado com a famosa marca *Day and Night Solar Water Heater*, o coletor de Bailey de 1908 estabeleceu o formato de chapa absorvedora e tubagens de cobre que ainda hoje define a construção dos coletores solares planos em todo o planeta.

## Fontes

- [U.S. Department of Energy — The History of Solar](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [ICC-SRCC — Solar Thermal Standards (ICC 901/SRCC 100)](https://solar-rating.org/standards-specs/standards/)
- [ICC-SRCC — Understanding OG-100 Collector Ratings](https://solar-rating.org/faq/where-can-i-find-more-information-on-the-ratings-provided-in-the-og-100-certificates/)
- [ICC-SRCC — Solar Thermal Product and Collector Types](https://solar-rating.org/faq/which-products-does-icc-srcc-offer-listings-for/)
- [FSEC/UCF — Solar Certification](https://energyresearch.ucf.edu/solar-certification/)
- [IEA Solar Heating & Cooling — Solar Heat Worldwide](https://www.iea-shc.org/publications-category?CategoryID=101)
- [DOE Building Science Education — Thermosiphon Solar Water Heaters](https://bsesc.energy.gov/energy-basics/hvac-thermosiphon-solar-water-heaters)
