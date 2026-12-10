---
title: "AutoFlush descarga automática"
slug: "pt-autoflush-descarga-automatica"
conceptId: "autoflush-automatsko-ispitiranje"
description: "Um retrofit prático de descarga sem contacto com sensor PIR, controlador compatível com Arduino e servo, ligação reversível, lógica por estados e proteções específicas para humidade e alimentação."
excerpt: "A parte difícil de uma descarga automática não é mover a alavanca, mas saber quando o utilizador terminou realmente. Este retrofit começa pela mecânica do autoclismo e só depois adiciona deteção de movimento, uma descarga por visita e acionamento manual de reserva."
legacyCategory: "dom"
era: "lab"
topic: "dom-svakodnevica"
subcategory: "kućni aparati"
year: 1965
region: "Asia"
country: "Japan"
originBasis: "documented-context"
originCountries: ["Japan"]
originCanonical: true
yearDisplay: "1965 — pedido de patente de um sistema automático de descarga com deteção de utilizador por Minoru Teshima, de Tóquio; mecanismos automáticos anteriores acionados pelo assento já existiam"
originDisplay: "Japão — contexto de Tóquio para um sistema automático documentado com deteção de utilizador, usado aqui como marco da descarga sensorial sem contacto e não como alegação de invenção exclusiva"
tags: ["casa", "vida cotidiana", "métodos modernos", "segurança", "faça você mesmo", "sustentabilidade", "descarga automática"]
coverImage: "/images/pt/lab/dom-svakodnevica/pt-autoflush-descarga-automatica/cover.webp"
coverImageAlt: "Mecanismo de servo motor montado no manípulo do autoclismo ligado a um sensor de movimento PIR de parede para descarga automática"
gallery: []
related: []
sources:
  - title: "Adafruit Learning System — PIR Motion Sensor"
    url: "https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor"
  - title: "Arduino Documentation — Servo Library"
    url: "https://docs.arduino.cc/libraries/servo/"
  - title: "Arduino Help Center — What power supply can I use with my Arduino board?"
    url: "https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board"
  - title: "Arduino Help Center — Troubleshoot servo motors"
    url: "https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors"
  - title: "Google Patents — US1249258A, Flushing Mechanism"
    url: "https://patents.google.com/patent/US1249258A/en"
  - title: "Google Patents — US2628363A, Automatic Toilet Flush Device"
    url: "https://patents.google.com/patent/US2628363A/en"
  - title: "Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets"
    url: "https://patents.google.com/patent/US3482268A/en"
  - title: "Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus"
    url: "https://patents.google.com/patent/US20120317709A1/en"
language: "pt"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "4k899QWsJwI"
  title: "Arduino Automatic Toilet Flush"
  description: "Vídeo associado a um protótipo de descarga automática de sanita controlado por Arduino. O tipo de sensor, a sequência de acionamento e a cablagem da gravação não foram verificados de forma independente; o vídeo não comprova segurança elétrica em zonas húmidas nem substitui alimentação protegida de baixa tensão e acionamento manual."
  url: "https://www.youtube.com/watch?v=4k899QWsJwI"
readTime: 10
howToHeading: "Como construir um retrofit AutoFlush reversível"
---

<aside class="article-warning" role="note"><strong>Mantenha separadas a zona húmida e a tensão de rede.</strong> Este retrofit deve usar eletrónica de corrente contínua de baixa tensão perto do autoclismo. Não coloque adaptador de rede exposto, cablagem de rede ou montagem elétrica sem classificação adequada dentro do autoclismo ou na zona de salpicos. Teste primeiro o circuito numa bancada seca, desligue a alimentação antes de qualquer trabalho mecânico, use uma caixa resistente à humidade e cumpra as regras locais de eletricidade e canalização.</aside>

Uma descarga sem contacto parece um projeto de cinco minutos: apontar um sensor de movimento para o autoclismo, ligar um servo à alavanca e dizer ao controlador para descarregar quando a pessoa sair.

A alavanca é, na verdade, a parte fácil.

Os problemas incómodos aparecem por causa da **temporização e do encaixe mecânico**. Um PIR pode deixar de indicar movimento enquanto alguém continua sentado quase imóvel. Um servo pode puxar mais do que o mecanismo precisa e ficar a zumbir contra o batente. Uma fonte insuficiente pode reiniciar o controlador exatamente quando o servo se move. E um retrofit “inteligente” deixa de ser inteligente se uma bateria descarregada também retirar a descarga manual normal.

Por isso, um AutoFlush útil começa com uma regra doméstica: **o autoclismo deve continuar a funcionar normalmente quando a eletrónica está desligada.** Tudo o resto é acrescentado à volta disso.

## Comece pelo autoclismo, não pelo Arduino

Antes de escolher um ângulo de servo ou escrever código, acione a descarga à mão com a tampa removida e a alimentação totalmente desligada.

Observe o que o comando existente realmente faz.

Alguns autoclismos precisam de um movimento curto da alavanca. Outros levantam mais uma corrente ou cabo. Um botão superior pode usar uma ligação vertical. Um autoclismo embutido ou botão pneumático pode não ser um bom candidato para um retrofit simples com servo de hobby.

As primeiras medições são mecânicas:

- que peça se move na descarga;
- em que direção;
- quanto curso é necessário para iniciar a descarga de forma fiável;
- se o mecanismo regressa sozinho;
- quanto espaço existe para suporte e ligação; e
- se a nova ligação pode ser adicionada sem bloquear o comando original.

Não projete o servo para “puxar o máximo possível”. Projete-o para reproduzir apenas o movimento que o autoclismo já exige.

## PIR é sensor de movimento, não presença garantida

Esta diferença explica a maioria das descargas prematuras.

Um sensor infravermelho passivo reage a **alterações** de energia infravermelha entre os seus elementos. A Adafruit descreve PIRs como detetores de movimento: um corpo quente em movimento produz a variação de sinal relevante. Uma pessoa sentada quase sem se mexer pode, por isso, parecer muito diferente para o sensor de alguém que atravessa o seu campo.

Uma regra simples como «sem movimento detetado → descarregar a água» pode provocar descargas prematuras. Um sensor PIR deteta variações associadas ao movimento; assim, uma pessoa sentada quase imóvel pode deixar de produzir novos impulsos de movimento, embora continue presente. Consoante os ajustes de duração do sinal e de redisparo (retrigger) do módulo, a saída do sensor pode acabar por regressar ao estado inativo. A ausência de movimento, por si só, não constitui uma prova fiável de que a pessoa tenha saído; a descarga intempestiva ocorre quando o controlador interpreta erradamente a falta de movimento como confirmação de saída.

Uma lógica melhor exige uma sequência de acontecimentos. O controlador precisa primeiro de evidência suficiente de que o autoclismo foi provavelmente utilizado. Só depois de existir esse estado “em uso” é que um período posterior de calma deve ser avaliado como uma possível saída. A gestão de estados e os temporizadores de inatividade reduzem substancialmente os falsos disparos, embora a lógica do programa não consiga garantir uma deteção de presença perfeita se o PIR for o único sensor instalado. Onde a deteção por infravermelhos passivos for insuficiente devido à disposição da casa de banho, um sinal independente — como um sensor no tampo ou um detetor de presença dedicado — oferece uma base muito mais fiável para a descarga.

A posição do sensor também conta. Um PIR com campo largo apontado para a porta pode detetar quem apenas passa pelo espaço. Um campo estreito demais pode perder movimentos relevantes. A posição útil vê atividade suficiente junto do autoclismo sem transformar toda a casa de banho numa zona de disparo.

## Construa a lógica à volta de uma visita completa

Uma versão doméstica robusta pode ser entendida como quatro estados:

| Estado | O que o controlador espera |
| --- | --- |
| Repouso | atividade credível junto do autoclismo |
| Em uso | atividade continuada ou repetida que confirma uma visita real |
| Verificação de saída | um período de calma testado depois da utilização |
| Bloqueio | o servo termina uma descarga e o sistema ignora novos comandos até ao reset |

Os tempos exatos devem ser testados na divisão real; não existe um valor universal para todos os módulos PIR e todas as geometrias de casa de banho.

O importante é a ordem. Uma pausa casual de um segundo não deve tornar-se imediatamente uma descarga. Da mesma forma, um PIR que permanece ativo não deve produzir descargas repetidas. O software deve criar **uma descarga por visita aceite** e regressar ao estado inicial apenas depois de o atuador terminar e a condição de reset estar cumprida.

## O que precisa

| Peça | Função | Nota de seleção |
| --- | --- | --- |
| Controlador compatível com Arduino | Lê o sensor e executa a lógica de estados | Use uma placa com requisitos de alimentação documentados |
| Sensor PIR | Indica alterações de atividade infravermelha | Escolha módulo com tensão e comportamento de retrigger documentados |
| Servo de hobby | Move o comando de descarga existente | Dimensione para a carga e curso reais |
| Fonte regulada de baixa tensão CC | Alimenta controlador e atuador | Inclua a corrente exigida pelo servo |
| Caixa resistente à humidade | Protege eletrónica de condensação e salpicos | As entradas de cabo importam tanto como a caixa |
| Suporte e ligação removível | Ligam servo à alavanca/corrente | A descarga manual deve permanecer disponível |
| Indicador temporário | Permite afinar lógica sem descarregar de verdade | LED ou saída série são suficientes |

O servo é normalmente a peça que muda o desenho da alimentação. A Arduino assinala que motores e servos podem exigir bastante mais corrente do que a placa sozinha. Se o servo usar alimentação separada, o sinal de controlo e o controlador continuam a precisar de uma referência elétrica comum: as massas são ligadas, enquanto a alimentação positiva é dimensionada corretamente para cada dispositivo.

## Como construir um retrofit AutoFlush reversível

1. **Mapeie o movimento manual.** Com a alimentação desligada, acione várias vezes a descarga e marque o curso mínimo fiável da alavanca, corrente ou ligação do botão. Confirme que o mecanismo regressa livremente.
2. **Experimente a ligação do servo sem energia.** Posicione o servo e uma ligação facilmente removível para seguir a direção natural da descarga. O comando original deve continuar utilizável e a nova ligação não pode bloquear tampa, válvula ou corte de água.
3. **Monte a eletrónica numa bancada seca.** Ligue o PIR a uma entrada digital documentada, o sinal do servo a uma saída suportada e confirme a alimentação na documentação antes de aproximar qualquer componente da canalização.
4. **Teste a alimentação do servo sob carga.** Mova o servo repetidamente na bancada. Se a placa reiniciar, o servo tremer ou o movimento ficar irregular, corrija a alimentação antes de continuar. Um condensador não substitui uma fonte subdimensionada.
5. **Implemente lógica de visita.** Exija primeiro atividade plausível para entrar em “em uso”. Depois espere um período de calma testado, crie um único comando de descarga e bloqueie novos comandos até terminar o movimento e a condição de reset.
6. **Afine o PIR sem acionar o autoclismo.** Use LED ou mensagens série para observar quando o software considera que a visita começa e termina. Sente-se imóvel, mova-se normalmente, levante-se, passe pela porta e volte a entrar. Ajuste direção, sensibilidade/retrigger disponíveis e temporização a partir destas observações.
7. **Limite os extremos do servo.** Com a ligação desligada ou apenas ligeiramente acoplada, aumente o curso só até o mecanismo atingir de forma fiável o ponto de descarga. Pare aí. Um servo pressionado contra um batente mecânico zumbe, consome corrente e desgasta a ligação.
8. **Instale o conjunto de baixa tensão num local protegido.** Mantenha eletrónica e conectores fora de trajetórias diretas de água e condensação, use caixa adequada e encaminhe a ligação de modo a permitir retirar a tampa para manutenção.
9. **Teste modos de falha antes de uso sem vigilância.** Verifique pessoa imóvel, falsos acionamentos próximos, impulsos PIR repetidos, bloqueio do servo, perda de alimentação, reset do controlador e descarga manual com a eletrónica desligada. O comando manual tem de continuar funcional.
10. **Inspecione como mecanismo doméstico.** Reveja periodicamente suporte, ligação, cabos, caixa e fonte. Um parafuso solto ou sensor deslocado pode mudar o comportamento sem qualquer alteração de software.

Este é deliberadamente um **método de mecânica e lógica**, não um esquema universal de cablagem. Pinos, ângulos de servo, segundos de espera e binário necessário dependem da placa, sensor, atuador e autoclismo reais.

## Resolver os problemas irritantes

| Sintoma | Causa provável | O que verificar primeiro |
| --- | --- | --- |
| Descarrega enquanto alguém ainda está sentado | O período de calma é confundido com saída | Confirme que “em uso” permanece retido e afine a lógica de saída em vez de depender de um único PIR LOW |
| Descarrega quando alguém passa | Campo do sensor cobre a porta ou área excessiva | Reoriente/limite o sensor ou exija evidência mais forte de visita |
| Nunca descarrega depois do uso | O sensor não percorre a sequência esperada | Observe transições PIR HIGH/LOW com indicador antes de alterar o código do servo |
| Descarrega mais de uma vez | Falta bloqueio ou condição de reset | Permita apenas uma ordem por visita aceite |
| Servo zumbe no fim | Posição ordenada empurra contra batente | Reduza o extremo ou mude a geometria da ligação |
| Controlador reinicia quando o servo se move | Tensão/corrente cai sob carga | Verifique alimentação externa, capacidade, cablagem e massa comum |
| Alavanca manual fica dura | Ligação aplica pré-carga ou prende o mecanismo | Reposicione suporte/ligação e recupere movimento manual livre |

Esta tabela é mais útil do que um “atraso mágico”, porque o mesmo sintoma pode vir do sensor, lógica, alimentação ou mecânica.

## Mantenha a instalação da casa de banho aborrecidamente simples

A melhor versão instalada deve parecer menos excitante do que o protótipo na bancada.

Use CC de baixa tensão do lado do autoclismo. Mantenha o adaptador de rede fora da cisterna e da zona de salpicos. Breadboards, conectores expostos e jumpers soltos não são hardware permanente de casa de banho. Monte o servo onde a condensação não possa pingar diretamente sobre ele, salvo se o componente for realmente classificado para isso.

Mantenha também o retrofit reversível. Suporte e ligação removíveis facilitam manutenção, troca do servo ou remoção total da automatização sem danificar o mecanismo original.

Um autoclismo é um equipamento doméstico que tem de funcionar durante falhas de energia. Por isso, a descarga manual não é uma função opcional de “backup”; é um requisito básico do desenho.

## No uso diário, o objetivo é não incomodar

Quando o curso mecânico está certo, o teste real de qualidade é as pessoas deixarem de reparar no sistema.

Um bom conjunto deve:
- ignorar passagem normal que não represente uso;
- não descarregar sob uma pessoa imóvel;
- descarregar uma vez depois de uma visita real;
- regressar ao estado pronto sem o servo ficar a zumbir;
- sobreviver a reset ou perda de alimentação sem bloquear o autoclismo; e
- continuar fácil de limpar e inspecionar.

Se a geometria da divisão tornar o PIR inerentemente pouco fiável, não continue a aumentar atrasos até o sistema ficar imprevisível. Outro tipo de sensor — distância, assento ou ocupação dedicada — pode encaixar melhor. A arquitetura do protótipo importa menos do que o comportamento diário previsível.

## A descarga automática é mais antiga do que o Arduino

A descarga automática não começou com microcontroladores.

Uma patente norte-americana apresentada em **1915** descrevia um mecanismo de descarga posterior (after-flush) controlado pela pressão no assento. Outro dispositivo automático apresentado em **1950** usava o ato de sentar e levantar para preparar e acionar a descarga. São antecessores mecânicos, não sistemas sem contacto.

Um antepassado muito mais próximo da descarga sensorial atual surge numa patente apresentada em **1965** por **Minoru Teshima, de Tóquio, Japão**. O sistema detetava a presença de um corpo humano junto do assento e acionava a descarga depois de a pessoa se afastar. A eletrónica era muito diferente de um conjunto PIR + Arduino, mas a lógica é familiar: detetar utilizador, reconhecer saída, depois descarregar.

Patentes posteriores de retrofit combinaram sensores externos com atuadores motorizados em autoclismos manuais existentes. A versão DIY pertence a essa longa linhagem de adaptação, não à invenção de um novo tipo de sanita.

## O que vale a pena lembrar

A parte útil do AutoFlush não é o servo. É a lógica de decisão e o facto de o retrofit respeitar o autoclismo que já existe.

Meça primeiro a mecânica. Trate PIR como evidência de movimento, não presença garantida. Teste a alimentação na bancada. Permita uma descarga por visita aceite. Mantenha eletrónica em baixa tensão e protegida da humidade. Sobretudo, preserve a descarga manual.

Feito corretamente, o protótipo torna-se aquilo que um bom projeto prático para a casa e o dia a dia deve ser: uma pequena conveniência que ganha silenciosamente o seu lugar em vez de criar uma nova tarefa doméstica.

## Fontes

- [Adafruit Learning System — PIR Motion Sensor](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor)
- [Arduino Documentation — Servo Library](https://docs.arduino.cc/libraries/servo/)
- [Arduino Help Center — What power supply can I use with my Arduino board?](https://support.arduino.cc/hc/en-us/articles/360018922259-What-power-supply-can-I-use-with-my-Arduino-board)
- [Arduino Help Center — Troubleshoot servo motors](https://support.arduino.cc/hc/en-us/articles/360017053760-Troubleshoot-servo-motors)
- [Google Patents — US1249258A, Flushing Mechanism](https://patents.google.com/patent/US1249258A/en)
- [Google Patents — US2628363A, Automatic Toilet Flush Device](https://patents.google.com/patent/US2628363A/en)
- [Google Patents — US3482268A, Apparatus for the Automatic Flushing of Toilets](https://patents.google.com/patent/US3482268A/en)
- [Google Patents — US20120317709A1, Retrofit Automatic Toilet Flush Apparatus](https://patents.google.com/patent/US20120317709A1/en)
