---
title: "Sonda geotérmica — bombas de calor geotérmicas e limites"
slug: "pt-sonda-geotermica"
conceptId: "geotermalna-sonda"
description: "As bombas de calor geotérmicas trocam calor com o solo ou águas subterrâneas através de um circuito de fonte concebido. Este guia explica furos, cargas, COP versus desempenho sazonal, proteção das águas subterrâneas e o que deve estar resolvido antes da perfuração."
excerpt: "Um sistema geotérmico é mais do que um circuito enterrado: carga do edifício, geologia, temperatura do circuito, energia de bombagem, grout, controlo e balanço térmico de longo prazo determinam o resultado."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1948
yearDisplay: "1948 · Commonwealth Building em Portland, sistema comercial inicial documentado de bomba de calor com água subterrânea; não é a invenção da sonda vertical de circuito fechado"
region: "North America"
country: "United States"
originDisplay: "Estados Unidos · Portland 1948, marco documentado de bomba de calor com água subterrânea na linhagem moderna mais ampla de sistemas ground-source"
originBasis: "documented-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construção", "energia", "bombas de calor geotérmicas", "geotermia", "conforto térmico", "águas subterrâneas"]
coverImage: "/images/pt/lab/gradnja-energija/pt-sonda-geotermica/cover.webp"
coverImageAlt: "Ilustração de uma sonda geotérmica"
gallery: []
sources:
  - title: "U.S. Department of Energy — Geothermal Heat Pumps"
    url: "https://www.energy.gov/hgeo/geothermal/geothermal-heat-pumps"
  - title: "U.S. Department of Energy — Consumer Guide to Geothermal Heat Pumps"
    url: "https://www.energy.gov/sites/default/files/2021-08/ES-Geothermal%20heat%20pumps_080221.pdf"
  - title: "ENERGY STAR — Geothermal Heat Pumps Key Product Criteria"
    url: "https://www.energystar.gov/products/geothermal_heat_pumps/key_product_criteria"
  - title: "ASHRAE Handbook — Ground-Source Heat Pumps and Geothermal Energy"
    url: "https://handbook.ashrae.org/Handbooks/A23/SI/A23_Ch35/a23_ch35_si.aspx"
  - title: "U.S. DOE FEMP — Purchasing Energy-Efficient Geothermal Heat Pumps"
    url: "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-geothermal-heat-pumps"
  - title: "U.S. EPA — Manual on Environmental Issues Related to Geothermal Heat Pump Systems"
    url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=7000040Q.TXT"
  - title: "ASME — Commonwealth Building Heat Pump"
    url: "https://www.asme.org/about-asme/engineering-history/landmarks/46-commonwealth-building-heat-pump"
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
featured: false
video:
  youtubeId: "SSwAhEdUITs"
  title: "Ground Loop Installation for a Ground-Source Heat Pump"
  description: "Vídeo associado a circuitos enterrados para bombas de calor geotérmicas; imagens originais, entidade atribuída, instalação e resultados não foram verificados de forma independente. Perfuração, proteção de aquíferos, selagem do furo, testes de pressão e seleção do fluido exigem projeto técnico local. O vídeo não comprova segurança da água subterrânea nem eficiência do sistema."
  url: "https://www.youtube.com/watch?v=SSwAhEdUITs"
readTime: 13
related: ["zemljani-tuberi", "diy-hrv"]
---


<aside class="article-warning" role="note">
<strong>Uma perfuração geotérmica não é um projeto DIY.</strong> Pode atravessar infraestruturas enterradas, terreno contaminado ou vários aquíferos e tornar-se um caminho permanente entre eles se não for devidamente selada. Uniões do circuito, ensaio de pressão, grout, fluido térmico, refrigerante e trabalhos elétricos exigem projeto e execução qualificados. O método prático abaixo termina na viabilidade antes da perfuração e nos requisitos de comissionamento.
</aside>

Uma bomba de calor geotérmica parte de uma ideia apelativa: em vez de usar o ar exterior como fonte de calor numa vaga de frio ou como dissipador durante uma vaga de calor, troca energia com um terreno cuja temperatura varia muito mais lentamente. A tubagem enterrada torna essa troca possível.

Mas a tubagem não é o sistema. Uma instalação sólida liga quatro elementos que respondem em escalas de tempo diferentes:

**carga do edifício → bomba de calor → circuito no terreno → terreno**

O edifício pode mudar a procura de minuto para minuto. A bomba reage em cada ciclo. A temperatura do fluido muda ao longo de horas e dias. O terreno em redor de um campo de sondas pode conservar durante anos a memória de um desequilíbrio térmico anual. Por isso copiar a profundidade de outra obra não é engenharia sólida, mesmo que o equipamento pareça semelhante.

<span id="o-que-uma-sonda-geotérmica-realmente-faz" class="article-fragment-alias" aria-hidden="true"></span>

## Como funciona uma sonda geotérmica

Num sistema vertical fechado, um ou vários furos contêm circuitos selados por onde circula água ou uma mistura aprovada de água e anticongelante. A bomba de calor normalmente não extrai água geotérmica quente de grande profundidade. Eleva ou reduz o nível de temperatura da energia trocada através do circuito.

No aquecimento:

**terreno → fluido → bomba de calor → edifício**

No arrefecimento:

**edifício → bomba de calor → fluido → terreno**

O mesmo princípio pode usar circuitos horizontais, circuitos fechados num corpo de água adequado ou uma fonte aberta de águas subterrâneas. O DOE agrupa estas soluções como ground-source/geothermal heat pumps, mas os riscos e limites de projeto são diferentes. A sonda vertical é atraente quando há pouca área disponível, porque coloca muito comprimento de troca num pequeno espaço superficial. Em troca, exige perfuração, geologia conhecida e selagem correta.

<span id="não-confunda-três-sistemas-subterrâneos-diferentes" class="article-fragment-alias" aria-hidden="true"></span>

### Três sistemas subterrâneos

| Sistema | O que entra no terreno? | Como move calor? | Principal questão de projeto |
| --- | --- | --- | --- |
| GSHP vertical fechado | Tubo selado com fluido térmico | Bomba de calor + circulação | campo de sondas, grout, terreno, temperatura do circuito |
| GSHP aberto com água subterrânea | Poços de captação/descarga ou reinjeção | Água subterrânea + bomba de calor | quantidade/qualidade da água, proteção de aquíferos, licenças |
| Tubo enterrado / EATEX | Ar de ventilação | Ar num canal enterrado | condensação, radão, higiene, pressão do ventilador |

Um tubo enterrado conduz sob o solo o ar que depois entra no edifício. Uma sonda fechada não conduz esse ar: o edifício troca calor com um circuito hidráulico selado. Um sistema aberto também não é apenas uma sonda vertical sem tubo plástico. As questões de captação, química, descarga, reinjeção e regulação são diferentes.

<span id="comece-pelo-edifício-não-pelo-furo" class="article-fragment-alias" aria-hidden="true"></span>

## Comece pelo edifício

O permutador no solo não pode ser dimensionado com responsabilidade antes de conhecer a procura térmica do edifício.

Pelo menos são necessários:

- cargas de projeto de aquecimento e arrefecimento;
- energia mensal e anual prevista;
- horários de ocupação e utilização;
- água quente sanitária, se incluída;
- temperaturas exigidas por radiadores, fan-coils, pavimento radiante ou sistemas de ar;
- melhorias de envolvente previstas antes da substituição do HVAC.

Bomba de calor e terreno funcionam como um conjunto. Reduzir a carga pode diminuir tanto a potência da bomba como o campo necessário. Uma distribuição que funcione a temperaturas mais baixas facilita o trabalho da bomba. Um campo sobredimensionado aumenta o investimento; um campo curto pode empurrar a temperatura do circuito para condições que reduzem capacidade e eficiência.

O metro de perfuração mais barato pode ser aquele que deixa de ser necessário depois de reduzir a carga do edifício.

<span id="o-estudo-do-local-decide-o-que-pode-ser-projetado" class="article-fragment-alias" aria-hidden="true"></span>

### Estude o local

Antes da perfuração é preciso mais do que morada e fatura de energia.

Devem ser conhecidos:

- redes enterradas e servidões;
- acesso e área de trabalho para equipamento;
- geologia e condições esperadas;
- nível freático, aquíferos e captações protegidas;
- terrenos contaminados;
- regras locais para furos, poços, grout e afastamentos;
- inundação e drenagem superficial;
- campos de sondas vizinhos quando a interação térmica puder importar.

Em campos maiores ou incertos pode justificar-se medir propriedades térmicas. O DOE/FEMP destaca condutividade e estabilidade térmica como parâmetros essenciais e refere que instalações maiores frequentemente os medem diretamente. Um ensaio de resposta térmica responde portanto a uma pergunta concreta: **com que facilidade este terreno transfere calor em torno de um furo de teste sob condições controladas?**

<span id="o-terreno-faz-parte-do-circuito-térmico" class="article-fragment-alias" aria-hidden="true"></span>

## O terreno e o campo de sondas

A “temperatura do solo” é apenas um ponto de partida. A ASHRAE inclui temperatura não perturbada, condutividade e difusividade, resistência térmica do furo, cargas do edifício, temperaturas do fluido e interferência entre sondas.

O calor atravessa:

**fluido → parede do tubo → grout → rocha/solo → terreno circundante**

Cada camada acrescenta resistência térmica. Por isso o material de preenchimento, ou grout, tem duas funções: sela o furo contra movimento vertical de água ou contaminantes e participa na ligação térmica entre tubo e terreno.

Um material ambientalmente aceitável mas termicamente fraco pode exigir mais comprimento. Uma solução termicamente boa que liga aquíferos também não é aceitável.

<span id="o-comprimento-do-furo-não-é-apenas-uma-conta-de-pico" class="article-fragment-alias" aria-hidden="true"></span>

### Dimensione para o longo prazo

Um campo tem de responder a picos curtos, cargas mensais e balanço anual de longo prazo. A ASHRAE separa efeitos térmicos de curto prazo, mensais e anuais. O terreno guarda a história térmica do edifício.

Um edifício dominado por aquecimento pode retirar anualmente mais calor do que devolve no verão. Um edifício dominado por arrefecimento pode fazer o contrário. Em campos densos, as sondas afetam-se mutuamente. Se o desequilíbrio persistir, as temperaturas do circuito podem derivar ao longo dos anos.

Isto não exige balanço anual perfeito em todos os projetos. Significa que a temperatura futura da fonte tem de entrar no cálculo. Uma solução híbrida pode fazer sentido precisamente porque um pequeno equipamento complementar reduz um extremo sazonal que, de outra forma, exigiria muito mais perfuração.

<span id="a-temperatura-importante-é-a-do-fluido-que-chega-à-bomba" class="article-fragment-alias" aria-hidden="true"></span>

### Verifique a temperatura do circuito

É comum falar em “temperatura constante do terreno”. A bomba de calor não trabalha diretamente com uma média anual abstrata. Vê a temperatura do fluido que entra no permutador do lado da fonte.

Essa temperatura depende de:

- carga atual;
- funcionamento recente;
- tamanho do campo;
- propriedades do solo/rocha;
- interação entre sondas;
- caudal;
- estação;
- balanço térmico de longo prazo.

Quando a fonte se afasta de condições favoráveis, capacidade e eficiência mudam. Por isso um bom projeto fornece um **intervalo esperado de temperaturas de entrada e saída do fluido**, não apenas “o solo está a cerca de 12°C”.

<span id="cop-é-uma-classificação-do-equipamento-não-a-fatura-de-eletricidade" class="article-fragment-alias" aria-hidden="true"></span>

## COP do equipamento e desempenho do sistema

No aquecimento:

**COP = calor útil fornecido / energia elétrica**

COP 4 significa quatro unidades de calor por unidade de eletricidade contada dentro da fronteira do ensaio.

Essa fronteira é essencial.

ENERGY STAR usa condições ISO padronizadas para classificar equipamentos geotérmicos. São úteis para comparar máquinas, mas não são automaticamente o COP sazonal da instalação real.

Também consomem eletricidade:

- bombas do circuito no terreno;
- bombas de distribuição;
- ventiladores;
- controlos;
- aquecedores auxiliares;
- apoio elétrico ou de caldeira;
- funções auxiliares de água quente.

A ASHRAE mostra que bombas e ventiladores podem reduzir significativamente o COP do sistema face ao COP nominal da unidade. Assim, podem ser verdadeiras as duas afirmações:

**“A unidade tem COP nominal superior a 4.”**

e

**“O sistema instalado tem desempenho sazonal claramente inferior a 4.”**

As fronteiras não são iguais.

<span id="a-energia-de-bombagem-pode-apagar-uma-boa-vantagem-térmica" class="article-fragment-alias" aria-hidden="true"></span>

### Inclua a energia de bombagem

Bom contacto térmico com o terreno não garante eficiência se exigir bombagem excessiva. A perda de pressão depende de comprimento e diâmetro, acessórios, coletores, permutadores, viscosidade e caudal. O anticongelante também altera as propriedades do fluido.

O projeto equilibra:

**caudal suficiente para transferência e funcionamento estável**

sem

**consumo desnecessário das bombas**

A bomba do circuito de fonte faz parte da eletricidade anual.

<span id="o-fluido-é-também-uma-decisão-ambiental" class="article-fragment-alias" aria-hidden="true"></span>

## Escolha o fluido e a selagem

Circuitos fechados usam água ou água com anticongelante quando é necessária proteção contra congelação. Produto e concentração dependem do equipamento, clima, temperaturas de projeto e regras locais. “Mais anticongelante por segurança” não é automaticamente melhor: altera viscosidade, potência de bombagem e transferência de calor, e os produtos têm perfis ambientais diferentes.

A EPA trata fugas de soluções anticongelantes como risco potencial para águas subterrâneas e salienta instalação, ensaio e desativação adequados. Por isso não existe aqui receita caseira nem concentração universal.

O registo de comissionamento deve identificar exatamente o fluido colocado no circuito.

<span id="um-furo-mal-selado-pode-ligar-aquíferos" class="article-fragment-alias" aria-hidden="true"></span>

### Proteja os aquíferos

A perfuração pode atravessar várias camadas de água. Um espaço anular não selado cria um caminho vertical novo, permitindo que contaminação superficial ou água de um aquífero chegue a outro.

A EPA trata por isso o grout como proteção ambiental e como parte do desempenho térmico. “Voltar a colocar no furo o material retirado” não é uma simplificação inofensiva. Material, método e hidrogeologia local importam.

A mesma lógica aplica-se no fim de vida: um furo abandonado não deve ficar como ligação permanente entre camadas.

<span id="revisão-prática-antes-da-perfuração" class="article-fragment-alias" aria-hidden="true"></span>

## Reveja o projeto antes da perfuração

O trabalho mais útil do proprietário acontece antes da máquina chegar. Prepare um caderno de projeto que um técnico qualificado possa validar ou rejeitar.

1. **Determine primeiro a carga do edifício.** Registe cargas de projeto e perfil mensal/anual depois das melhorias previstas na envolvente.
2. **Registe temperaturas de distribuição.** Que temperaturas de água ou ar são realmente necessárias nas condições de projeto?
3. **Compare fontes.** Vertical fechado, horizontal, corpo de água adequado e opção aberta legalmente viável devem ser comparados antes de assumir que é preciso perfurar.
4. **Mapeie restrições.** Infraestruturas, acesso, geologia, água subterrânea, contaminação, inundação, afastamentos e licenças num único plano.
5. **Exija um modelo preliminar da fonte.** Deve ficar claro quais propriedades, cargas e pressupostos do campo determinam a proposta; projetos maiores/incertos podem justificar ensaio térmico.
6. **Peça o intervalo de temperatura do circuito.** Inclua temperaturas esperadas de entrada/saída nas condições de projeto e ao longo da estação.
7. **Separe nominal de sistema.** COP/EER da unidade numa coluna; bombas, ventiladores e apoio incluídos na métrica anual noutra.
8. **Verifique o balanço térmico de longo prazo.** Avalie extração/rejeição líquida anual e interferência entre sondas.
9. **Compare alternativas com a mesma fronteira.** Bomba de calor aerotérmica, híbrido, rede térmica ou mais melhoria da envolvente com os mesmos preços e consumos auxiliares.
10. **Defina o comissionamento antes de perfurar.** Exija registos de furos/circuitos, grout, pressão, fluido/concentração, caudal, temperaturas de entrada/saída, potência elétrica, controlos, alarmes e valores-base.

Se uma proposta não consegue explicar estes dez pontos antes da perfuração, mais profundidade não substitui projeto.

<span id="o-comissionamento-torna-verificável-o-que-fica-enterrado" class="article-fragment-alias" aria-hidden="true"></span>

## Guarde os registos de comissionamento

Grande parte do sistema desaparece de vista. O proprietário deve receber o estado realmente executado: mapa de furos ou valas, identificação dos circuitos, registos de uniões, testes de pressão, grout, fluido, caudal de projeto, ajustes das bombas, temperaturas de comissionamento, modelo da bomba, controlos e licenças.

Essa base é essencial anos depois. Queda de caudal pode apontar para bomba, ar, válvula ou sujidade. Pressão anormal pode indicar fuga ou expansão. Temperaturas da fonte fora do intervalo esperado podem indicar mudança de carga, controlo ou o próprio campo.

Sem valores de referência, “já não aquece como antes” é muito mais difícil de diagnosticar.

<span id="quando-ground-source-não-é-a-melhor-resposta" class="article-fragment-alias" aria-hidden="true"></span>

## Compare as alternativas

As bombas ground-source podem trabalhar em climas muito frios ou quentes, mas a adequação continua específica do projeto. Perfuração difícil, pequena carga, boas alternativas aerotérmicas modernas, reforço elétrico caro, regras restritivas para água ou horizonte curto de propriedade podem alterar a economia.

A comparação justa não é:

**“COP geotérmico versus COP aerotérmico do catálogo.”**

É:

**custo total instalado + eletricidade sazonal + manutenção + vida do circuito + risco do local + alterações na distribuição + financiamento**

para sistemas que forneçam o mesmo conforto. Ground-source é mais convincente quando edifício, campo e vida útil longa justificam a infraestrutura subterrânea adicional.

<span id="portland-1948-foi-um-sistema-de-água-subterrânea-não-uma-sonda-fechada-moderna" class="article-fragment-alias" aria-hidden="true"></span>

### O sistema de águas subterrâneas de Portland

O Commonwealth Building em Portland é uma referência inicial importante. A ASME documenta bombas de calor para aquecimento e arrefecimento desde 1948 e quatro unidades alimentadas por água de dois poços quentes. O sistema histórico pertence portanto ao ramo **groundwater/open-loop**.

1948 é um marco documentado útil para a linhagem comercial moderna de ground-source heat pumps nos Estados Unidos. Não estabelece a invenção da bomba de calor, da sonda vertical fechada nem de todo o aquecimento geotérmico.

A distinção importa porque “geotermia” hoje reúne tecnologias tecnicamente diferentes.

## Fontes

- [U.S. Department of Energy — Geothermal Heat Pumps](https://www.energy.gov/hgeo/geothermal/geothermal-heat-pumps)
- [U.S. Department of Energy — Consumer Guide to Geothermal Heat Pumps](https://www.energy.gov/sites/default/files/2021-08/ES-Geothermal%20heat%20pumps_080221.pdf)
- [ENERGY STAR — Geothermal Heat Pumps Key Product Criteria](https://www.energystar.gov/products/geothermal_heat_pumps/key_product_criteria)
- [ASHRAE Handbook — Ground-Source Heat Pumps and Geothermal Energy](https://handbook.ashrae.org/Handbooks/A23/SI/A23_Ch35/a23_ch35_si.aspx)
- [U.S. DOE FEMP — Purchasing Energy-Efficient Geothermal Heat Pumps](https://www.energy.gov/cmei/femp/purchasing-energy-efficient-geothermal-heat-pumps)
- [U.S. EPA — Manual on Environmental Issues Related to Geothermal Heat Pump Systems](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=7000040Q.TXT)
- [ASME — Commonwealth Building Heat Pump](https://www.asme.org/about-asme/engineering-history/landmarks/46-commonwealth-building-heat-pump)
