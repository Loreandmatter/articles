---
title: "Anemómetro — como o vento se tornou um número"
slug: "pt-anemometro"
conceptId: "anemometar"
description: "Como os anemómetros transformam ar em movimento numa leitura repetível, desde a placa oscilante de Alberti às conchas de Robinson, calibração em túnel de vento, sensores ultrassónicos e medições de rajadas com significado."
excerpt: "O vento é fácil de sentir e surpreendentemente difícil de medir. Um anemómetro tem de transformar o movimento do ar numa resposta física, calibrá-la e definir quando um escoamento variável se torna uma velocidade fiável."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: 1450
yearDisplay: "1450 — o Museo Galileo data deste ano o antigo anemómetro de placa de Leon Battista Alberti; os Ludi rerum mathematicarum associados são geralmente datados de cerca de 1450–1452, por isso este é um contexto antigo documentado e não uma data universal de invenção"
region: "Europe"
country: "Italy"
originBasis: "documented-context"
originCountries: ["Italy"]
originDisplay: "Itália — contexto documentado da descrição de 1450 de Leon Battista Alberti de um instrumento de placa para o vento; os anemómetros de velocidade posteriores desenvolveram-se através de outros mecanismos e de muitos construtores."
originCanonical: false
tags: ["ciência", "medição", "anemómetro", "vento", "meteorologia", "calibração", "história dos instrumentos"]
coverImage: "/images/pt/lore/nauka-otkrica/pt-anemometro/cover.webp"
coverImageAlt: "Anemómetro de conchas a medir a velocidade do vento"
gallery: []
related: ["barometar"]
sources:
  - title: "Museo Galileo — Windvanes and anemometers"
    url: "https://catalogue.museogalileo.it/multimedia/WindvanesAnemometersBis.html"
  - title: "Springer Nature — The Measuring Instruments"
    url: "https://link.springer.com/chapter/10.1007/978-3-031-30118-6_7"
  - title: "Science Museum Group — Four-cup anemometer, 1846"
    url: "https://collection.sciencemuseumgroup.org.uk/objects/co54684/four-cup-anemometer-1846"
  - title: "Met Office Library — Robinson's Improved Anemometer"
    url: "https://library.metoffice.gov.uk/Portal/Default/en-GB/recordview/index/631883"
  - title: "Met Office — How we measure wind"
    url: "https://weather.metoffice.gov.uk/guides/observations/how-we-measure-wind"
  - title: "World Meteorological Organization — Guide to Instruments and Methods of Observation (WMO-No. 8)"
    url: "https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/instruments-and-methods-of-observation-programme-imop/guide-instruments-and-methods-of-observation-wmo-no-8-0"
  - title: "NIST — Fluid Metrology Calibration Services: Air Speed"
    url: "https://www.nist.gov/pml/sensor-science/fluid-metrology/fluid-metrology-calibration-services-air-speed"
  - title: "NASA Glenn Research Center — Drag Equation"
    url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/"
  - title: "NOAA Ocean Service — Build Your Own Weather Station"
    url: "https://oceanservice.noaa.gov/education/dyw-weather-station.html"
language: "pt"
dateCreated: "2026-06-20T23:46:03.022Z"
dateUpdated: "2026-09-20T00:00:00.000Z"
video:
  youtubeId: "Af0LB3abBsk"
  title: "Como fazer um anemómetro (medidor da velocidade do vento)"
  description: "A Science Buddies mostra como construir um anemómetro de copos simples com copos de papel, palhinhas e um pionés. É possível comparar as rotações sob diferentes correntes de ar, mas convertê-las numa velocidade real do vento exige uma calibração que este modelo escolar não oferece."
  url: "https://www.youtube.com/watch?v=Af0LB3abBsk"
featured: false
readTime: 12
---


O vento anuncia-se antes de o conseguirmos ver. Empurra uma porta, dobra a relva, faz uma janela vibrar e retira calor à pele exposta. Nenhum desses efeitos, porém, responde de forma limpa a uma pergunta aparentemente simples: **a que velocidade se move realmente o ar exatamente aqui?**

O problema é mais difícil do que parece porque o vento não é um objeto uniforme que passa por uma régua. Muda de segundo para segundo, acelera em torno de edifícios, abranda atrás de árvores e torna-se turbulento perto de telhados e paredes. Até o próprio instrumento colocado no escoamento altera um pouco o ar à sua volta.

Por isso, a história do anemómetro não é apenas uma sequência de aparelhos. É a história de transformar um movimento invisível e inquieto num número repetível:

**movimento do ar → resposta física → sinal do sensor → calibração → velocidade do vento reportada**

Fazer algo mexer-se com o vento não é especialmente difícil. As bandeiras fazem-no há séculos. A parte difícil é saber o que esse movimento significa.

## A direção podia ser indicada muito antes de a velocidade ser fácil de medir

A direção é o problema mais simples. Uma veleta que roda livremente pode alinhar-se com o escoamento e indicar de onde sopra o vento. O Museo Galileo assinala que as veletas eram conhecidas desde a Antiguidade e mencionadas por Vitrúvio.

A velocidade exige mais um passo. Alguma coisa tem de reagir mais intensamente quando o ar se move mais depressa, e essa reação tem de ser traduzida numa escala.

No seu panorama histórico, o Museo Galileo identifica uma descrição de **Leon Battista Alberti, de 1450**, como o primeiro tipo de anemómetro. O instrumento de Alberti usava uma pequena placa móvel. O vento afastava-a da posição de repouso e o ângulo de inclinação dava uma indicação da força do vento. Uma história académica dos instrumentos de medição situa a descrição em *Ex ludis rerum mathematicarum*, de Alberti, obra geralmente datada de cerca de **1450–1452**.

Assim, o contexto italiano de 1450 é um marcador histórico útil, mas não a data em que nasceu todo e qualquer anemómetro posterior. A placa de Alberti não tinha a mesma cadeia de medição de um sensor moderno de conchas, térmico ou ultrassónico. O seu passo essencial era mais fundamental: deixar o ar em movimento produzir um efeito mecânico que pudesse ser lido.

### Por que razão uma placa oscilante não é automaticamente um velocímetro do ar

A placa também expõe de forma elegante o problema da medição.

Em termos aerodinâmicos modernos e simplificados, a força de arrasto pode escrever-se como:

[
D = \frac{1}{2} C_d \rho A v^2
]

em que (D) é a força de arrasto, (C_d) o coeficiente de arrasto, (ρ) a densidade do ar, (A) a área de referência e (v) a velocidade do ar. A explicação da NASA sobre a equação de arrasto sublinha ainda que o resultado depende da forma, da inclinação e das condições do escoamento.

Logo, o ângulo da placa não é uma leitura pura de velocidade, independente do contexto. A sua posição resulta de um equilíbrio entre a força aerodinâmica e o peso e a geometria da própria placa. Se mudarem a placa, a densidade do ar, o atrito do eixo ou o ângulo em relação ao escoamento, a mesma velocidade do vento pode não produzir a mesma deflexão.

Esta distinção acompanha toda a história da anemometria: **uma resposta visível só se torna medição quando a relação entre a resposta e a velocidade do ar é suficientemente conhecida.**

## O que mede realmente um anemómetro

Num boletim meteorológico, “velocidade do vento” soa como um número que pertence a toda uma zona. Um anemómetro faz algo muito mais limitado: amostra o movimento do ar num sensor específico, a determinada altura, com determinada exposição e durante determinado intervalo de tempo.

O vento também tem direção, portanto é fisicamente um vetor. Uma estação meteorológica tradicional separa muitas vezes as funções: o anemómetro de conchas fornece a velocidade e a veleta fornece a direção. Um anemómetro ultrassónico pode obter componentes do escoamento a partir dos tempos de propagação do som e determinar velocidade e direção sem um rotor de conchas.

O número também depende do tempo. O Met Office, por exemplo, distingue rajadas rapidamente amostradas de um vento médio calculado durante um intervalo maior. Nas suas observações padrão, uma rajada é definida pelo maior valor médio de três segundos, enquanto a intensidade geral do vento de superfície é representada por uma média de dez minutos. Um pico de um segundo, uma rajada de três segundos e uma média de dez minutos podem todos descrever corretamente o mesmo escoamento variável, mas não são a mesma grandeza.

Por isso, dizer “o meu anemómetro marcou 80 km/h” é informação incompleta sem saber como o valor foi calculado. Foi uma estimativa instantânea a partir de uma fração da rotação, uma rajada de três segundos, uma média mais longa ou um valor deformado por turbulência local?

## As conchas de Robinson tornaram a velocidade do vento fácil de transformar em rotação

Os instrumentos de placa perguntam até onde o vento consegue desviar alguma coisa. Um anemómetro rotativo faz outra pergunta: a que velocidade consegue o escoamento manter um rotor a girar?

No século XIX, **Thomas Romney Robinson**, do Observatório de Armagh, desenvolveu o padrão de conchas que se tornou um dos instrumentos mais reconhecíveis da meteorologia. O Science Museum Group conserva um anemómetro de quatro conchas de 1846 e identifica Robinson como um dos designers desse tipo.

O princípio é fácil de observar. Várias conchas são montadas em braços horizontais em torno de um eixo vertical. Os lados côncavo e convexo de cada concha não sofrem o mesmo arrasto aerodinâmico. Essa assimetria produz binário e o rotor gira. Num escoamento razoavelmente uniforme, a velocidade de rotação está relacionada com a velocidade do vento.

Forma-se então uma cadeia útil:

**velocidade do vento → arrasto desigual nas conchas → binário do rotor → velocidade de rotação → rotações ou impulsos contados → velocidade calibrada**

Os instrumentos antigos podiam acionar contadores mecânicos. Os anemómetros de conchas modernos registam muitas vezes a rotação por meios magnéticos, óticos ou outros sensores eletrónicos. O visor pode ser digital, mas a primeira conversão continua a acontecer nas conchas em movimento.

Uma grande vantagem é o rotor poder receber vento de qualquer direção horizontal sem ser necessário orientar primeiro uma hélice para o escoamento.

## A parte mais importante é a que não se vê: calibração

Um rotor de conchas pode girar perfeitamente e mesmo assim indicar o número errado.

O Met Office explica que os anemómetros de conchas padrão são calibrados num túnel de vento para identificar desvios da relação entre rotação e velocidade especificada pelo fabricante e aplicar correções. O NIST também calibra instrumentos de conchas, hélice, térmicos e ultrassónicos por comparação direta com uma referência rastreável num túnel de vento controlado.

A história oferece um excelente aviso contra transformar uma relação conveniente numa lei da natureza. A Met Office Library descreve um anemómetro do tipo Robinson construído em torno de uma suposta relação de **3:1** entre a velocidade do vento e a velocidade dos centros das conchas, e assinala que essa relação foi mais tarde demonstrada como errada.

É aqui que a história deixa de ser apenas uma história de invenção. As conchas de Robinson resolveram o problema mecânico de produzir um sinal rotativo robusto, mas a anemometria precisa ainda exigia experiências. O instrumento tinha de ser testado a velocidades de ar conhecidas, a sua curva de resposta determinada e as alterações posteriores causadas por atrito, desgaste ou danos mantidas sob controlo.

Uma leitura moderna, portanto, não é simplesmente “rpm convertidas em km/h”. É mais próxima de:

**resposta do sensor + relação de calibração + regra de amostragem + exposição = medição de vento reportada**

É por isso que um multiplicador universal copiado de um modelo de conchas não deve ser aplicado automaticamente a outro.

## Sensores diferentes fazem o ar em movimento revelar-se de formas diferentes

Não existe um único efeito físico utilizado por todos os anemómetros. A família é definida pela grandeza estimada, não por um mecanismo único.

| Família de sensor | O que reage fisicamente | Como a resposta se transforma em leitura |
| --- | --- | --- |
| Conchas | O rotor gira devido a diferenças de arrasto aerodinâmico | A velocidade de rotação ou impulsos são convertidos por calibração |
| Hélice/veleta | A hélice gira enquanto o conjunto se alinha com o escoamento | A rotação dá velocidade; a orientação dá direção |
| Térmico ou fio quente | O ar em movimento altera a perda de calor de um elemento aquecido | Potência elétrica, resistência ou alteração de temperatura é relacionada com a velocidade |
| Ultrassónico | O vento altera o tempo de propagação do som entre transdutores | Diferenças de tempo são resolvidas em componentes do escoamento |
| Doppler remoto | Luz ou som é dispersado por alvos em movimento no ar | O desvio Doppler é processado como velocidade ao longo da linha de visão |

Dois instrumentos podem discordar sem que qualquer deles esteja avariado. Podem amostrar volumes diferentes de ar, responder em escalas temporais diferentes, perturbar o escoamento de forma distinta e usar processamento de sinal diferente.

O exemplo ultrassónico torna isto muito claro. O Met Office usa anemómetros ultrassónicos aquecidos em ambientes extremos porque não têm conchas rotativas que possam gelar ou bloquear da mesma forma. O som viaja entre pares de transdutores; o vento altera o tempo de percurso conforme o sinal viaja a favor ou contra o escoamento. Ainda assim, os braços de suporte podem deformar a corrente de ar, pelo que continuam a ser necessárias correções baseadas em calibração.

Mudar o sensor não elimina o problema de medição. Apenas muda o lugar onde o problema aparece.

## Um modelo de copos de papel mostra onde começa a calibração

Um modelo escolar seguro não se transforma numa estação meteorológica profissional, mas mostra muito bem a cadeia de medição. O modelo educativo da NOAA usa cinco copos de papel, duas palhinhas retas, um alfinete, um lápis com borracha, um agrafador, um furador, um marcador e um cronómetro.

O objetivo não é reconstruir um instrumento Robinson do século XIX. Trata-se de um modelo educativo moderno feito com materiais comuns.

1. Faça um furo lateral em cada um de quatro copos exteriores. No quinto, faça quatro furos laterais equidistantes e um no centro da base.
2. Passe uma palhinha por um copo exterior, achate a ponta por dentro e agrafe-a. Repita com a segunda palhinha e outro copo.
3. Passe a primeira palhinha por dois furos opostos do copo central e fixe outro copo na extremidade livre, de modo que as aberturas dos dois copos apontem em sentidos opostos.
4. Repita com a segunda palhinha. Oriente os quatro copos exteriores para que a abertura de cada um fique voltada para o lado fechado do seguinte.
5. Passe o alfinete pelo cruzamento das palhinhas. Introduza a extremidade do lápis com borracha pelo fundo do copo central e pressione o alfinete na borracha.
6. Confirme que o rotor está centrado e gira livremente sem roçar. Marque um copo para que seja fácil contar rotações completas.
7. Segure o lápis verticalmente num local aberto e seguro e conte as rotações durante um intervalo fixo. Use o mesmo intervalo ao comparar locais.

Nesta fase, o aparelho já deteta uma diferença: mais escoamento tende a produzir rotação mais rápida. Mas ainda não “sabe” metros por segundo.

A atividade da NOAA fornece uma conversão aproximada específica deste modelo. Em unidades SI, a mesma aritmética pode ser escrita aproximadamente como:

[
\text{m/s} \approx \text{rpm} \times \text{diâmetro do rotor em m} \times 0.0528
]

O fator **0,0528** não é um coeficiente de calibração universal medido de forma independente. É apenas a conversão da regra escolar aproximada da NOAA, expressa em mph e polegadas, para m/s e metros; um instrumento real precisa de calibração própria.

A fórmula original da NOAA usa polegadas e milhas por hora:

[
\text{mph} \approx \text{rpm} \times \text{diâmetro do rotor em polegadas} \times 0.003
]

Isto é útil precisamente porque **não** é uma equação universal para todos os anemómetros de conchas. Alterar a forma dos copos, o diâmetro do rotor, o atrito, o equilíbrio ou a geometria altera a resposta. Um instrumento sério é calibrado contra uma velocidade de ar conhecida; as suas conchas girarem não é suficiente para lhe conferir exatidão.

<aside class="article-warning" role="note">
**Mantenha a demonstração a uma altura estável e alcançável.** Não suba a telhados ou mastros, não trabalhe perto de linhas elétricas aéreas e não use um anemómetro escolar para decisões de aviação, elevação de cargas, estruturas, energia eólica ou outras situações críticas para a segurança.
</aside>

## O local do sensor pode alterar a resposta

A calibração pode ser excelente e a medição no terreno continuar má.

Perto do solo, o vento é alterado pelo atrito e por obstáculos. Um edifício pode acelerar o ar sobre uma aresta, criar uma esteira abrigada atrás de si ou gerar remoinhos turbulentos que mudam repetidamente de direção. As árvores produzem efeitos semelhantes, mas de forma mais irregular. É por isso que os proprietários de estações meteorológicas domésticas descobrem muitas vezes que a pergunta difícil não é que sensor comprar, mas onde o colocar.

O Met Office explica que a velocidade do vento normalmente aumenta com a altura acima da superfície e é fortemente afetada pela rugosidade do terreno, edifícios e árvores. Na sua configuração padrão, anemómetro e veleta ficam no topo de um **mastro de 10 m**, com exposição aberta sempre que possível. O guia de instrumentos da WMO trata a medição do vento de superfície, a exposição, a calibração e o controlo de qualidade como partes do mesmo problema de observação.

Um registo útil deve incluir pelo menos:

- tipo e modelo do sensor;
- altura acima da superfície local;
- obstáculos próximos e exposição;
- unidades;
- se o valor é uma média ou rajada e durante que intervalo;
- estado de manutenção ou calibração, quando relevante.

Estes detalhes não são burocracia acrescentada depois da medição. Definem o que o número significa.

### Por que uma leitura no telhado pode ser real e mesmo assim pouco representativa

Imagine que um sensor no telhado regista uma rajada mais forte do que uma estação oficial próxima. Isso não prova imediatamente que um dos instrumentos esteja errado. O ar pode acelerar sobre a aresta do telhado ou tornar-se turbulento em torno de chaminés e cumeeiras. O sensor doméstico pode medir fielmente o seu escoamento local e, ainda assim, representar mal o vento numa área aberta mais ampla.

Atrás de uma parede ou de árvores pode acontecer o contrário: o sensor regista muito menos vento porque está numa esteira protegida.

Esta é a diferença essencial entre **medir o ar junto ao sensor** e **afirmar que a leitura representa um lugar maior**.

## As observações de Beaufort e o anemómetro respondem a perguntas relacionadas, mas não iguais

Muito antes de cada observador ter um instrumento calibrado, o vento podia ser classificado pelos seus efeitos visíveis: fumo, folhas, ondas, velas ou danos. A escala de Beaufort preserva essa tradição de observação e continua útil para comunicar condições, sobretudo no mar.

Mas uma categoria baseada em efeitos não é o mesmo que uma leitura direta de um instrumento. O estado do mar depende de mais do que a velocidade instantânea local do vento, e a vegetação ou as estruturas respondem segundo as suas próprias propriedades. As descrições de Beaufort são, portanto, observações valiosas, não um substituto de um sensor calibrado quando é necessário um valor numérico.

A distinção resume toda a história da anemometria. Ver o que o vento faz é fácil. Transformar esse efeito num número comparável é o passo científico.

## De uma placa oscilante a um fluxo de dados calibrado

A placa de Alberti do século XV e um sensor ultrassónico moderno parecem pertencer a mundos diferentes. O problema fundamental, porém, continua surpreendentemente estável.

Algo tem de interagir com o ar em movimento. Essa interação tem de criar um sinal detetável. O sinal tem de possuir uma relação conhecida com a velocidade do ar. Depois, a medição tem de ser amostrada e comunicada de modo a preservar o seu significado.

As tecnologias mudaram porque cada geração melhorou uma parte diferente desta cadeia. As placas tornaram a força do vento visível. As conchas rotativas criaram um sinal contínuo e fácil de contar. Os ensaios em túnel de vento mostraram o perigo de assumir uma relação universal do rotor. A eletrónica automatizou a contagem. Os sensores ultrassónicos eliminaram peças móveis. Os sistemas modernos conseguem registar rajadas curtas e médias longas ao mesmo tempo.

Mesmo assim, o número continua a ser apenas tão bom quanto o sistema de medição completo.

A forma mais útil de compreender um anemómetro é, portanto, não como um aparelho que de algum modo “sabe o vento”, mas como um tradutor cuidadosamente calibrado entre **ar em movimento e um número que podemos comparar**.

## Fontes

- [Museo Galileo — Windvanes and anemometers](https://catalogue.museogalileo.it/multimedia/WindvanesAnemometersBis.html)
- [Springer Nature — The Measuring Instruments](https://link.springer.com/chapter/10.1007/978-3-031-30118-6_7)
- [Science Museum Group — Four-cup anemometer, 1846](https://collection.sciencemuseumgroup.org.uk/objects/co54684/four-cup-anemometer-1846)
- [Met Office Library — Robinson's Improved Anemometer](https://library.metoffice.gov.uk/Portal/Default/en-GB/recordview/index/631883)
- [Met Office — How we measure wind](https://weather.metoffice.gov.uk/guides/observations/how-we-measure-wind)
- [World Meteorological Organization — Guide to Instruments and Methods of Observation (WMO-No. 8)](https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/instruments-and-methods-of-observation-programme-imop/guide-instruments-and-methods-of-observation-wmo-no-8-0)
- [NIST — Fluid Metrology Calibration Services: Air Speed](https://www.nist.gov/pml/sensor-science/fluid-metrology/fluid-metrology-calibration-services-air-speed)
- [NASA Glenn Research Center — Drag Equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/)
- [NOAA Ocean Service — Build Your Own Weather Station](https://oceanservice.noaa.gov/education/dyw-weather-station.html)
