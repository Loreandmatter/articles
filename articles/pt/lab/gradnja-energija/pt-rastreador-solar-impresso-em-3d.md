---
title: "Rastreador solar impresso em 3D"
slug: "pt-rastreador-solar-impresso-em-3d"
conceptId: "3d-stampani-solarni-tracker"
description: "Um pequeno rastreador solar usa um suporte motorizado e um controlador para manter um painel fotovoltaico melhor alinhado com o sol. As peças impressas em 3D podem servir para um protótipo de baixa potência, mas não substituem uma estrutura resistente às intempéries nem um projeto elétrico adequado."
excerpt: "Uma introdução prática aos pequenos rastreadores solares: o que um suporte móvel pode melhorar, como o controlador funciona e por que as cargas do vento, a cablagem e o desempenho medido no local importam mais do que uma percentagem chamativa."
legacyCategory: "gradnja"
era: "lab"
topic: "gradnja-energija"
subcategory: "energija"
year: 2015
yearDisplay: "2015 — protótipo de investigação documentado de uma plataforma de seguimento solar impressa em 3D na Universidade Nazarbayev; não é a data de invenção do seguimento solar nem da impressão 3D"
region: "Asia"
country: "Kazakhstan"
originDisplay: "Cazaquistão — protótipo de investigação documentado de um rastreador solar impresso em 3D da Universidade Nazarbayev, apresentado no IEEE/SICE 2015 no Japão"
originBasis: "research-context"
originCountries: ["Kazakhstan"]
originCanonical: true
tags: ["construção", "energia", "métodos modernos", "sustentabilidade", "faça você mesmo", "seguimento solar", "segurança"]
coverImage: "/images/pt/lab/gradnja-energija/pt-rastreador-solar-impresso-em-3d/cover.webp"
coverImageAlt: "Rastreador solar impresso em 3D"
gallery: []
sources:
  - title: "IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design"
    url: "https://tasbolat.com/assets/pdf/omarali2015.pdf"
  - title: "VIII CBENS — Printed Solar Tracker: An Open Source Project"
    url: "https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917"
  - title: "U.S. Department of Energy — Solar Photovoltaic System Design Basics"
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics"
  - title: "NREL — PVWatts Calculator"
    url: "https://pvwatts.nlr.gov/"
  - title: "NREL — Solar Position and Intensity (SOLPOS)"
    url: "https://www.nlr.gov/grid/solar-resource/solpos"
  - title: "NREL — Bifacial PV Trackers: Weather Resilience Responses"
    url: "https://docs.nlr.gov/docs/fy24osti/85262.pdf"
language: "pt"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-21T00:00:00.000Z"
video:
  youtubeId: "DKfOjN8vaLY"
  title: "How to Make a Dual-Axis Solar Tracker with Arduino"
  description: "Vídeo associado a um protótipo de seguidor solar impresso em 3D; imagens originais, cablagem, sensores, código e produção medida não foram verificados de forma independente. Suportes móveis podem entalar ou tombar com o vento e os painéis iluminados geram tensão contínua. Um ensaio de bancada não comprova segurança no telhado ou na rede nem maior rendimento energético líquido."
  url: "https://www.youtube.com/watch?v=DKfOjN8vaLY"
featured: false
related: ["solarni-panel-diy"]
---


<aside class="article-warning" role="note"><strong>Segurança:</strong> Mantenha um pequeno rastreador experimental num suporte de ensaio estável e separado da cablagem do edifício, de baterias, inversores e da rede elétrica. Um suporte móvel pode prender, tombar ou ser deslocado pelo vento, enquanto um módulo fotovoltaico iluminado pode produzir corrente contínua. Sistemas permanentes, instalados em telhados ou ligados à rede exigem projeto estrutural e elétrico específico para o local.</aside>

Um painel fotovoltaico fixo aceita um compromisso geométrico: fica orientado numa direção escolhida e não se move. Um rastreador abdica dessa simplicidade para manter o painel melhor orientado para o Sol ao longo do dia. Por isso, a pergunta útil não é se o seguimento consegue captar mais luz solar. Consegue. A pergunta útil é se a energia adicional compensa as articulações móveis, o controlo, a exposição ao vento, o movimento dos cabos e a manutenção necessários para a obter.

A impressão 3D torna esse compromisso mais fácil de estudar, porque suportes, engrenagens, fixações de sensores e elos cinemáticos podem ser alterados rapidamente. Não faz desaparecer o resto do sistema.

## Menos erro angular significa mais mecânica

A produção fotovoltaica começa com a luz que chega ao módulo. Quando a radiação solar direta atinge uma superfície plana com um ângulo cada vez mais oblíquo, é intercetada menos irradiância direta por unidade de área. O rastreador roda o módulo para que a normal da sua superfície acompanhe melhor o Sol. Um mecanismo de um eixo elimina grande parte do erro diário este-oeste com uma rotação controlada; um de dois eixos também pode corrigir a segunda orientação, mas acrescenta outra articulação, outro acionamento e novas limitações.

O Departamento de Energia dos EUA descreve o seguimento como uma forma de aumentar a energia de sistemas fotovoltaicos montados no solo, assinalando ao mesmo tempo custos iniciais e manutenção superiores aos de estruturas fixas. Essa é também a fronteira correta para um pequeno rastreador impresso em 3D: o mecanismo móvel só é útil se a captação adicional superar as suas próprias perdas e complicações.

Um marco diretamente documentado para esta combinação concreta aparece num artigo IEEE/SICE de 2015 de investigadores da Universidade Nazarbayev, no Cazaquistão. A plataforma experimental de seguimento solar utilizava um protótipo impresso em 3D de um manipulador paralelo esférico com sensores solares e de orientação. O trabalho foi apresentado em 2015 em Nagoya, Japão. Trata-se de um marcador documentado de um protótipo de investigação, não de uma afirmação de que o seguimento solar ou a impressão 3D tenham sido inventados ali.

## Energia e movimento percorrem caminhos ligados

A máquina torna-se mais clara quando vista como dois percursos acoplados.

O **caminho da energia** é luz solar → módulo fotovoltaico → saída elétrica em corrente contínua → carga, armazenamento ou eletrónica de potência. O seguimento modifica o primeiro passo ao alterar a geometria de incidência. Um rastreador ativo consome depois alguma energia no controlador e nos atuadores. O motor não cria energia solar; consome energia e desgasta o mecanismo para colocar o módulo onde pode receber mais irradiância útil.

O **caminho do movimento** é controlador → motor ou atuador → transmissão → junta ou eixo rotativo → suporte do painel. Cada interface pode alterar o resultado. A folga nas engrenagens pode fazer o ângulo real diferir do comandado. A flexão de um suporte impresso pode deixar o vento deslocar o painel mesmo com o motor a manter a posição. Um conjunto mal equilibrado aumenta o binário necessário. Um cabo mal encaminhado através de um eixo pode tornar-se, sem intenção, no limitador do curso.

O controlo também pode seguir estratégias diferentes. Um sistema com sensores de luz compara iluminação e desloca-se para um alinhamento melhor. Um sistema de posição calculada usa hora e localização para estimar onde o Sol deve estar; o SOLPOS do NREL é um exemplo desse princípio e calcula a posição aparente do Sol a partir da data, hora e localização. Nenhuma das abordagens elimina a necessidade de limites mecânicos e de uma posição de referência conhecida.

## O que as peças impressas realmente mudam

“Rastreador solar impresso em 3D” pode dar a impressão de que a máquina inteira sai da impressora. Os protótipos documentados mostram algo mais interessante: a fabricação aditiva é especialmente útil onde a geometria precisa de ser alterada de forma rápida e económica.

O protótipo de 2015 da Universidade Nazarbayev usou ABS na parte mecânica impressa e combinou-o com três servomotores comerciais, sensores, controladores e hardware de comunicação. Um protótipo open source de dois eixos apresentado em 2020 no Congresso Brasileiro de Energia Solar tornou a divisão ainda mais explícita: 23 das suas 67 peças eram impressas em 3D e 44 eram componentes comerciais, como motores, rolamentos, parafusos e porcas. A impressão formava a estrutura e a transmissão; não substituía rolamentos, atuadores, eletrónica ou o módulo fotovoltaico.

Essa distinção interessa porque cada material desempenha um trabalho diferente. Um polímero impresso permite criar rapidamente um suporte leve ou uma engrenagem leve e geometricamente complexa, mas a rigidez, a orientação das camadas, a temperatura, a fluência ao longo do tempo e a exposição exterior determinam se a forma se mantém sob carga. Um elemento de fixação em aço transmite uma força de aperto concentrada de forma diferente de uma rosca impressa. Um rolamento concentra a rotação numa interface própria em vez de obrigar duas superfícies impressas a deslizar entre si. Uma base rígida faz com que o binário do motor se transforme no movimento pretendido, e não em deformação do quadro.

Num protótipo de bancada, estas relações são mais importantes do que escolher o filamento mais popular. Num rastreador exterior permanente, uma peça impressa não deve ser considerada resistente às intempéries ou adequada à carga apenas porque uma versão pequena funcionou no interior.

## Do mecanismo em CAD ao protótipo controlado

Uma sequência de construção útil começa pelo movimento que a experiência pretende estudar, não por uma lista de compras.

1. **Defina a fronteira do sistema.** Use um módulo pequeno e uma montagem de ensaio isolada e de baixa tensão. Decida se a experiência estuda geometria de um eixo, controlo de dois eixos, realimentação por sensores ou posição solar calculada. Mantenha baterias, inversores, telhado e ligação à rede fora do protótipo, a menos que sejam projetados separadamente por pessoas qualificadas.
2. **Desenhe o caminho das cargas.** No CAD, posicione o suporte do painel, eixo de rotação, rolamentos ou pivôs, ligação do atuador e limites mecânicos de curso. Coloque a massa móvel tão perto do equilíbrio quanto for razoável para que o atuador não esteja continuamente a trabalhar contra um grande momento gravitacional.
3. **Imprima e monte a seco o mecanismo antes de instalar o painel.** Verifique o encaixe dos eixos, se os elementos de fixação apertam superfícies capazes de suportar a carga, se as engrenagens engrenam durante todo o curso e se o conjunto chega às posições previstas sem prender.
4. **Adicione o atuador e o controlador como subsistemas separados.** O controlador produz comandos; o driver do motor ou a eletrónica do servo fornecem a potência ao atuador. Teste primeiro direção, referência e limites de curso com o mecanismo sem carga.
5. **Monte o pequeno painel e encaminhe o cabo para acompanhar o movimento.** O cabo precisa de folga controlada suficiente para todo o curso sem se enrolar no eixo nem puxar um conector. Percorra lentamente toda a amplitude antes de ativar o seguimento automático.
6. **Coloque a lógica de seguimento em serviço e depois meça.** Confirme que um sistema por sensores se desloca para um alinhamento melhor, ou que um sistema baseado em hora e localização coincide com uma referência independente de posição solar. Uma comparação energética só faz sentido quando o mecanismo repete as posições de forma fiável.

O protótipo open source de 2020 seguia a mesma arquitetura geral: mecanismo impresso de dois eixos, fixadores e rolamentos comerciais, acionamentos separados por motor de passo e servo, microcontrolador e controlo baseado na posição solar calculada. As suas dimensões exatas, motores e intervalos de atualização pertencem àquele protótipo; não são valores universais de projeto.

## O ganho mede-se na fronteira do sistema inteiro

A potência instantânea é tentadora porque o número pode mudar assim que o painel roda. Também é fácil interpretá-la em excesso. Um rastreador pode mostrar mais watts num dado momento e, ainda assim, não fornecer uma vantagem energética suficiente ao longo de um dia, estação ou ano.

Uma comparação justa mantém função e condições equivalentes: módulos comparáveis, cargas elétricas comparáveis ou seguimento do ponto de máxima potência, o mesmo período de medição e o mesmo local. Registe energia, não apenas potência de pico. Anote sombreamento, nuvens, períodos de indisponibilidade e a energia consumida pelo próprio mecanismo. Se os sistemas forem medidos em dias diferentes, a mudança do tempo pode ser maior do que o efeito que se pretende medir.

Para estimativas de sistemas maiores, o PVWatts atual do NREL separa configurações de campo fotovoltaico e modela a produção a partir de dados de local e sistema, em vez de aplicar um “ganho do rastreador” universal. Por isso, uma percentagem obtida num grande sistema de um eixo não deve ser copiada para um pequeno protótipo de dois eixos. Latitude, proporção de radiação direta e difusa, sombreamento entre filas, backtracking (ajuste do ângulo para reduzir o sombreamento entre filas), temperatura, tempo em posição de proteção e disponibilidade mecânica alteram o resultado.

Uma boa experiência responde, portanto, a duas perguntas em simultâneo: **Quanta energia elétrica adicional entregou o painel móvel?** e **Que esforço mecânico e elétrico adicional foi necessário para a obter?**

## Vento, folga e cabos definem o limite prático

O Sol move-se lentamente; o tempo pode mudar depressa. Quando a área do painel aumenta, a pressão do vento pode criar uma solicitação mecânica muito maior e mais rápida do que o movimento normal de seguimento. É por isso que grandes rastreadores utilizam estratégias de stow ou posição defensiva. O NREL documenta controladores que recebem sinais de vento ou granizo e movem os campos para posições de proteção. Um pequeno protótipo impresso não é uma prova em escala reduzida de que a mesma estrutura seja segura no exterior.

À escala do protótipo, os primeiros sinais de limite costumam ser mais simples: uma junta ganha folga, uma engrenagem salta, um suporte amolece ou sofre fluência, a posição de referência deriva, um motor bloqueia ou um cabo começa a torcer-se. Estes problemas alteram simultaneamente o apontamento e a carga. Aumentar a corrente do motor não corrige uma mecânica que prende; recalibrar software não repara uma junta solta.

É também aqui que se percebe por que um eixo pode produzir uma experiência mais clara do que dois. Com menos interfaces móveis, é mais fácil distinguir o efeito do seguimento dos efeitos de folga, flexão e erro de controlo. O segundo eixo deve ser acrescentado quando a experiência o exige, não porque dois eixos façam automaticamente uma máquina melhor.

## Quando o mecanismo adicional faz sentido

Um rastreador impresso em 3D faz mais sentido como pequena plataforma mecatrónica: transforma geometria solar em movimento visível, liga o CAD a caminhos de carga reais e permite comparar a lógica de controlo com a produção fotovoltaica medida. É especialmente útil para comparar estratégias de seguimento ou iterar rapidamente um mecanismo.

Um suporte fixo é muitas vezes a solução de engenharia mais forte quando o painel é pequeno, predomina a luz difusa, o acesso para manutenção é mau, a exposição ao vento é elevada ou a energia adicional tem pouco valor. A ausência de motores, cabos móveis e lógica de controlo é, por si só, uma característica de desempenho: há menos elementos a consumir energia, derivar, prender ou exigir manutenção.

A lição útil é, portanto, mais ampla do que “o seguimento produz mais”. Um rastreador solar é um sistema móvel completo. A impressão 3D torna a sua geometria mais acessível, mas o resultado real nasce da interação entre luz solar, orientação do painel, trabalho dos atuadores, rigidez estrutural, precisão do controlo, condições meteorológicas e tempo.

## Fontes

- [IEEE/SICE — System Integration of a Solar Sensor and a Spherical Parallel Manipulator for a 3-Axis Solar Tracker Platform Design](https://tasbolat.com/assets/pdf/omarali2015.pdf)
- [VIII CBENS — Printed Solar Tracker: An Open Source Project](https://anaiscbens.emnuvens.com.br/cbens/article/download/917/917)
- [U.S. Department of Energy — Solar Photovoltaic System Design Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics)
- [NREL — PVWatts Calculator](https://pvwatts.nlr.gov/)
- [NREL — Solar Position and Intensity (SOLPOS)](https://www.nlr.gov/grid/solar-resource/solpos)
- [NREL — Bifacial PV Trackers: Weather Resilience Responses](https://docs.nlr.gov/docs/fy24osti/85262.pdf)
