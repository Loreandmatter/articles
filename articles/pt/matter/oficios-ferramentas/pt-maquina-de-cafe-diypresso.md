---
title: "Máquina de café diyPresso"
slug: "pt-maquina-de-cafe-diypresso"
conceptId: "diypresso-masina-za-kafu"
description: "O que se monta realmente num kit de espresso diyPresso, por que a ordem oficial importa, como reconhecer um trabalho limpo e onde a experimentação open-source deve ceder ao manual de segurança atual."
excerpt: "O diyPresso é mais interessante como máquina que se monta, inspeciona e passa a compreender do que como atalho para espresso barato. O ofício está no alinhamento, encaminhamento, montagem por fases e verificação — não em improvisar com rede elétrica ou pressão."
legacyCategory: "zanati"
era: "lab"
topic: "zanati-alati"
subcategory: "alati"
year: 2022
region: "Europe"
country: "Netherlands"
originBasis: "documented-context"
originCountries: ["Netherlands"]
originCanonical: true
yearDisplay: "2022 — Bernard Hulshof e Pieter Raat documentam publicamente o início do projeto diyPresso em outubro de 2022 nos Países Baixos; é um marco do projeto, não a origem das máquinas de espresso nem das máquinas de café DIY"
originDisplay: "Países Baixos — contexto documentado do início do projeto diyPresso, sem alegar uma origem mais ampla das máquinas de espresso autoconstruídas"
tags: ["ofícios", "ferramentas", "métodos modernos", "máquinas de espresso", "faça você mesmo", "montagem", "sustentabilidade"]
coverImage: "/images/pt/lab/zanati-alati/pt-maquina-de-cafe-diypresso/cover.webp"
coverImageAlt: "Máquina de café diyPresso"
gallery: []
sources:
  - title: "diyPresso One — Assembly Manual V1.1.4"
    url: "https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf"
  - title: "diyPresso — official website"
    url: "https://www.diypresso.com/"
  - title: "diyPresso — Quick Installation & User Guide"
    url: "https://www.diypresso.com/quick-installation-and-user-guide/"
  - title: "diyPresso/diyPresso-One — GitHub repository"
    url: "https://github.com/diyPresso/diyPresso-One"
  - title: "diyPresso-One v2.0.0 — GitHub release"
    url: "https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0"
  - title: "KoffieTcacao — diyPresso Two gets steam pipe"
    url: "https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/"
  - title: "Pieter Raat — diyPresso project launch and October 2022 start"
    url: "https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI"
language: "pt"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "jITehdEHGqI"
  title: "Homemade Espresso Machine"
  description: "Vídeo associado intitulado Homemade Espresso Machine. Autor, gravação, componentes, controlador, pressão, temperaturas e proteções elétricas não foram verificados. Um projeto caseiro não é um aparelho certificado nem um plano de construção seguro e completo. Água e vapor quentes, pressão, eletricidade da rede e materiais em contacto com alimentos exigem verificações específicas."
  url: "https://www.youtube.com/watch?v=jITehdEHGqI"
readTime: 10
howToHeading: "Como abordar o diyPresso One como um verdadeiro trabalho de montagem"
---


<aside class="article-warning" role="note"><strong>Esta é uma máquina ligada à rede, com água quente e um circuito hidráulico pressurizado.</strong> Use os manuais oficiais atuais para a revisão exata do kit. Não improvise cablagem de rede, não contorne proteções, não altere componentes que contenham pressão e não trate salvaguardas de software como failsafe. Se não tiver competência para verificar o trabalho elétrico e de pressão, obtenha uma inspeção qualificada antes da primeira ligação.</aside>

O ponto interessante do diyPresso não é receber cobre bruto e fabricar uma máquina de espresso do zero.

É quase o contrário.

As peças de precisão já existem. O trabalho é transformar perfis, painéis, hidráulica, sensores, eletrónica e fixadores em **uma máquina alinhada em que os sistemas mecânico, hidráulico e de controlo concordam entre si**.

É aí que está o ofício: orientação, encaixe, encaminhamento, sequência e verificação antes de a fase seguinte esconder a anterior.

## O que está realmente a montar

O diyPresso One junta estrutura de perfis de alumínio, painéis de aço inoxidável e acrílico, grupo E61, **caldeira de cobre de 0,6 L**, bomba vibratória ULKA, **reservatório de 1,5 L**, sensor PT1000, Arduino MKR1010, interface MAX31865, célula de carga sob o reservatório e comutação solid-state com a respetiva cablagem.

A documentação atual do One indica **230 V AC, 50 Hz**, **1300 W**, **18 kg** e bomba de **1–16 bar, com máximo recomendado de 10 bar**.

Estes dados pertencem ao **One**.

O Two posterior acrescenta um sistema de vapor separado e tem outras especificações. Misturar os dois modelos é precisamente o tipo de erro de oficina a evitar.

## diyPresso One e Two não são a mesma montagem

O Two mantém automontagem e software aberto, mas acrescenta vapor para leite.

O material atual do fabricante lista **termobloco de 1200 W**, **2500 W totais** e **21 kg**. A KoffieTcacao registou a apresentação no Amsterdam Coffee Festival em abril de 2026.

| Item | diyPresso One | diyPresso Two |
| --- | --- | --- |
| Calor para espresso | Caldeira de cobre 0,6 L | Caldeira de cobre 0,6 L |
| Vapor | Sem tubo integrado | Termobloco 1200 W + tubo |
| Potência total | 1300 W | 2500 W |
| Massa | 18 kg | 21 kg |
| Documentação pública | Manual One V1.1.4 disponível | Verificar documentação específica |

Não transfira números, suposições de cablagem ou procedimentos apenas porque as máquinas são parecidas.

## A montagem oficial são seis trabalhos

O manual divide o One em seis blocos:

| Secção | Passos | Estimativa |
| --- | ---: | ---: |
| Estrutura | 30 | ~60 min |
| Painel eletrónico | 7 | ~20 min |
| Hardware | 11 | ~30 min |
| Painel frontal e caldeira | 13 | ~60 min |
| Eletrónica | 11 | ~75 min |
| Painéis laterais/superior e bandeja | 16 | ~45 min |

A soma é aproximadamente **290 minutos — 4 h 50 min**.

O site atual fala em **cerca de 7 horas**. São números de planeamento, não metas de velocidade. O manual soma blocos nominais; a estimativa mais ampla deixa espaço para organizar, verificar e corrigir.

**Não transforme a montagem numa corrida.**

## Porque a ordem importa

A estrutura vem primeiro porque toda a geometria seguinte depende dela.

O painel eletrónico é montado enquanto o acesso está aberto. Bomba, balança e hardware interno entram antes de os painéis fecharem o espaço. Caldeira e frontal são alinhados antes da eletrónica final e do fecho.

A sequência cria janelas de inspeção.

Isto tem uma consequência prática: cada etapa deve deixar visível aquilo que ainda precisa de confirmação. Se uma zona for fechada cedo demais, um parafuso em falta, um tubo mal encaminhado ou uma peça invertida deixa de ser um erro fácil de ver e transforma-se numa desmontagem posterior.

Vale a pena tratar cada mudança de acesso como ponto de controlo. Antes de um painel ou a caldeira esconder uma zona, compare-a com o desenho e confirme que a posição de cada componente pode ser explicada sem depender da peça seguinte para o manter no lugar.

Antes de uma peça esconder um fixador, consegue ver o trabalho. Antes de os cabos ocuparem a traseira, consegue verificar o encaminhamento. Antes de fechar painéis, consegue perceber se as peças estão alinhadas ou apenas forçadas.

O manual contém orientações específicas — célula de carga, alinhamento da caldeira/painel e componentes eletrónicos — porque uma peça assimétrica pode parecer montada mesmo estando invertida.

## Como abordar o diyPresso One como um verdadeiro trabalho de montagem

1. **Fixe a revisão antes de abrir sacos.** Confirme One, revisão do kit, manual atual, Quick Guide e firmware previsto. Não monte a partir de capturas antigas.
2. **Faça inventário antes de apertar.** Separe estrutura, painéis, fixadores, hidráulica, eletrónica e ferramentas por etapa.
3. **Construa a estrutura como geometria de referência.** Siga o manual e confirme estabilidade/alinhamento. Não use painéis posteriores para corrigir uma estrutura torta.
4. **Monte mecanicamente o painel eletrónico sem alimentação.** O objetivo é posição e acesso. A máquina permanece desligada durante a montagem.
5. **Instale o hardware interno na orientação documentada.** Bomba, célula de carga, tubos e ligações têm rotas definidas. Vigie pinçamentos e curvas forçadas.
6. **Alinhe frontal, grupo e caldeira antes de fechar.** Um bom encaixe vem da posição certa, não de apertar até forçar peças desalinhadas.
7. **Trate a etapa elétrica como documentação exata.** Use diagramas e etiquetas atuais; não improvise rotas nem contorne proteções.
8. **Feche o invólucro só depois de verificar o encaminhamento.** Confirme fixadores, cabos, tubos, passa-cabos e ausência de peças soltas.
9. **Faça a inspeção mecânica final sem alimentação.** A máquina deve estar estável, com parafusos fixos e sem peças soltas. Pare perante dano, tubo sob tensão ou isolamento danificado.
10. **Separe montagem de commissioning.** Use o Quick Installation/User Guide atual para enchimento, arranque e colocação em serviço; peça inspeção qualificada quando necessário.

O método é completo como controlo de montagem, mas não reproduz publicamente instruções críticas de rede ou pressão.

## Como se reconhece um bom trabalho

Uma montagem limpa mostra qualidade antes do primeiro café.

A estrutura não abana. Os painéis encaixam sem funcionarem como grampos de um chassis torto. Caldeira e grupo ficam na posição prevista. Cabos passam pelas rotas e grommets definidos, sem chapa a esmagá-los. Tubos têm espaço. Não sobra uma peça inexplicável.

O próprio manual termina com uma verificação de parafusos, estabilidade e peças soltas.

A regra artesanal: **a fase seguinte não deve esconder nem compensar um erro da anterior**.

Isto é especialmente importante num kit de peças de precisão. O trabalho não está em fabricar cada componente, mas em preservar a geometria prevista à medida que as camadas são adicionadas. Se um painel posterior só encaixa porque força outra peça, o aparelho pode parecer concluído e, ainda assim, ficar pior para inspecionar, manter ou diagnosticar.

Uma boa montagem também continua legível meses depois: percebe-se que tubo pertence a cada percurso, que cabo chega a cada subsistema e por que uma peça está orientada daquela forma. Essa legibilidade faz parte da reparabilidade, não apenas da aparência.

## Onde a montagem falha conceptualmente

| Sinal | Verificar antes de continuar |
| --- | --- |
| Painel só alinha com força | Estrutura e alinhamento anterior |
| Cabo/tubo precisa de deslocamento brusco | Rota e orientação documentadas |
| Peça assimétrica entra de duas formas | Ilustração do manual |
| Sobra fixador após uma etapa | Lista de peças antes de esconder a área |
| Passo posterior não combina com o layout atual | Reveja primeiro a montagem anterior |
| Vontade de “melhorar” rede/pressão no primeiro build | Termine primeiro a máquina documentada |

Open source convida a experimentar, mas estrear uma alteração elétrica ou hidráulica ao mesmo tempo que o primeiro build dificulta o diagnóstico e pode introduzir risco.

## Open source não significa failsafe

O repositório diyPresso-One permite inspecionar o controlo.

O repositório público do firmware diyPresso usa licença **GPL-3.0**. A versão estável publicada mais recente, verificada em **12 de novembro de 2026**, é **v2.0.0 (29 de outubro de 2026)**, com deteção One/Two e controlo de vapor para Two. **Isso não implica instalar esta versão automaticamente em todos os One**: confirme a revisão do kit, a compatibilidade, a cópia das definições e as instruções oficiais de colocação em serviço.

O próprio repo avisa que sanity checks e watchdogs oferecem alguma proteção, **mas não são failsafe**.

Open source permite estudar e alterar lógica. Não garante que cada mudança seja segura, que a branch de desenvolvimento esteja pronta para uso ou que software substitua proteção física.

O repo separa main de releases testados. Saiba sempre se está a experimentar ou a operar uma versão conhecida.

Essa separação também melhora a repetibilidade. Se a máquina funciona com uma release concreta, registar essa versão cria uma referência conhecida. Alterar hardware e firmware ao mesmo tempo remove essa referência e torna mais difícil perceber se um comportamento novo veio da montagem, da configuração ou do software.

## O tempo de montagem serve para planear, não competir

As seis estimativas do manual somam cerca de **4 h 50 min**. O material atual do produto diz **cerca de 7 horas**.

Nenhum valor é recorde.

Uma primeira montagem pode demorar mais por ordenar parafusos, rever orientação, reler desenho ou corrigir alinhamento.

A pergunta útil não é “terminei em sete horas?”, mas “cada etapa concluída tornou a próxima mais fácil de montar e inspecionar?”

A diferença entre **4 h 50 min** de blocos nominais e **cerca de 7 horas** no material geral também impede uma falsa promessa de tempo. Os dois números não contabilizam necessariamente da mesma forma organização, conferência e correção. Numa primeira montagem, parar para distinguir fixadores semelhantes ou regressar ao desenho pode ser sinal de bom trabalho.

Velocidade só é uma vantagem quando não elimina os pontos de controlo.

## A reparabilidade começa na montagem

Uma máquina é mais fácil de reparar quando conhece as camadas antes de as fechar.

Quem montou a bomba, encaminhou os tubos, instalou a interface do sensor e viu onde fica o controlo começa a futura procura de avarias com um mapa físico, não com uma caixa preta.

Isso não torna todas as reparações DIY.

Falhas elétricas, fugas sob pressão, proteções danificadas e peças incertas no circuito quente continuam a exigir competência adequada. Conhecer o conjunto ajuda a identificar o subsistema; não qualifica automaticamente para trabalho energizado.

A vantagem prática surge quando é necessário reabrir a máquina: já existe um mapa mental da ordem das camadas. Vale a pena guardar fotografias próprias da montagem terminada, a revisão do kit e o release de firmware, mas essas notas complementam — nunca substituem — o manual atual. Se uma peça aprovada for substituída, registar o que foi alterado e porquê reduz a incerteza numa intervenção futura.

Guarde a revisão do kit, o release de firmware, os manuais atuais e o registo de substituições, e restaure o encaminhamento e as proteções ao fechar a máquina.

## O projeto começa em 2022; o Two é uma evolução posterior

Pieter Raat e Bernard Hulshof documentaram publicamente o início do diyPresso em **outubro de 2022** nos Países Baixos.

É um marcador defensável para **este projeto**, não para espresso DIY em geral.

Mais tarde, o One tornou-se o kit de espresso de automontagem estabelecido. O Two foi apresentado em **abril de 2026** no Amsterdam Coffee Festival com vapor integrado.

A história útil é a evolução de um projeto de máquina montável para uma plataforma de barista mais ampla, mantendo automontagem e software aberto.

## O que vale a pena lembrar

O diyPresso faz mais sentido como exercício de construção de uma máquina do que como atalho.

As peças de precisão fornecidas evitam fabricar caldeira, grupo ou controlador de matéria-prima. Ainda resta verdadeiro trabalho de oficina: geometria de referência, orientação, encaminhamento, fecho por fases e separação entre montagem e commissioning.

Para o diyPresso One use **230 V AC / 1300 W / 18 kg**. Não importe os 2500 W do Two.

E mantenha a fronteira: firmware aberto convida a aprender, mas tensão de rede, calor e pressão não se tornam triviais porque o código é visível.

## Fontes

- [diyPresso One — Assembly Manual V1.1.4](https://www.diypresso.com/wp-content/uploads/2025/09/diyPresso-V1.1.4-Assembly-Manual_.pdf)
- [diyPresso — official website](https://www.diypresso.com/)
- [diyPresso — Quick Installation & User Guide](https://www.diypresso.com/quick-installation-and-user-guide/)
- [diyPresso/diyPresso-One — GitHub repository](https://github.com/diyPresso/diyPresso-One)
- [diyPresso-One v2.0.0 — GitHub release](https://github.com/diyPresso/diyPresso-One/releases/tag/v2.0.0)
- [KoffieTcacao — diyPresso Two gets steam pipe](https://koffietcacao.com/en/blog/koffietcacao-news-may-2026/)
- [Pieter Raat — diyPresso project launch and October 2022 start](https://nl.linkedin.com/posts/pieterraat_aankondiging-nieuw-bedrijf-gelanceerd-activity-7239209827728576512-UZoI)
