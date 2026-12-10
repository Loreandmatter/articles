---
title: "Gerador DIY de água do ar — ensaio seguro de condensação"
slug: "pt-gerador-diy-de-agua-do-ar"
conceptId: "diy-generator-vode-iz-vazduha"
description: "Monte um ensaio não potável em torno de um desumidificador intacto: siga a água do ar húmido ao condensado, meça litros por kWh, diagnostique baixa produção e entenda porque a água recolhida não é automaticamente potável."
excerpt: "O DIY útil não é construir um circuito frigorífico caseiro. É uma experiência controlada: desumidificador selado, drenagem limpa, produção medida, energia medida e limite explícito de água não potável."
legacyCategory: "voda"
era: "lore"
topic: "voda-sistemi"
subcategory: "water harvesting"
year: 1943
yearDisplay: "1943 — Bernard Granville apresenta nos Estados Unidos uma patente para um aparelho que arrefece ar abaixo do ponto de orvalho e drena o condensado; marcador inicial de recolha atmosférica ativa, não origem do orvalho nem de todos os métodos de água do ar"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Estados Unidos — o pedido de Granville de 1943 serve como marcador inicial de um aparelho atmosférico por condensação; orvalho passivo, nevoeiro e sistemas de sorção têm histórias distintas"
originCanonical: true
tags: ["água", "sistemas de água", "água atmosférica", "DIY", "condensação", "desumidificador", "recolha de água"]
coverImage: "/images/pt/lore/voda-sistemi/pt-gerador-diy-de-agua-do-ar/cover.webp"
coverImageAlt: "Um desumidificador intacto recolhe condensado não potável para medição, não para beber."
gallery: []
sources:
  - title: "Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air"
    url: "https://patents.google.com/patent/US2409624A/en"
  - title: "U.S. EPA — Technical Brief: Atmospheric Water Generation Technology"
    url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XZDN.txt"
  - title: "U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality"
    url: "https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997"
  - title: "WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda"
    url: "https://www.who.int/publications/i/item/9789240121225"
  - title: "WHO — Guidelines for Drinking-water Quality: Small Water Supplies"
    url: "https://www.who.int/publications/i/item/9789240088740"
  - title: "ENERGY STAR — Dehumidifiers"
    url: "https://www.energystar.gov/products/dehumidifiers"
  - title: "Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems"
    url: "https://doi.org/10.1016/j.rineng.2026.110278"
  - title: "U.S. EPA — Section 608 Technician Certification"
    url: "https://www.epa.gov/section608/section-608-technician-certification"
language: "pt"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-10-05T00:00:00.000Z"
featured: false
video:
  youtubeId: "ksOr7lX_RVU"
  title: "DIY Atmospheric Water Generator"
  description: "O vídeo associado contextualiza a condensação da humidade do ar, mas as imagens exatas, o aparelho e as medidas de segurança não foram verificados de forma independente. O condensado de um desumidificador improvisado não é água comprovadamente potável e pode conter micróbios e químicos. Esta é uma experiência com água não potável: não abra nem altere o circuito de refrigerante e não anule proteções elétricas."
  url: "https://www.youtube.com/watch?v=ksOr7lX_RVU"
related: ["generatori-vode-iz-vazduha"]
readTime: 12
---


<aside class="article-warning" role="note">
<strong>Este projeto é uma experiência de condensação não potável, não uma construção de água para consumo.</strong> Mantenha o desumidificador ou aparelho frigorífico selado de fábrica e use-o apenas como o fabricante permite. Não abra, corte, recarregue ou reutilize o circuito de refrigerante e não neutralize ligação à terra, tampas, boias ou outras proteções elétricas. O condensado atmosférico não é estéril e pode incorporar químicos do ar, metais, microrganismos e contaminação de serpentinas, tabuleiros, tubos ou armazenamento. Não o beba, use para cozinhar ou higiene oral, coloque em humidificadores/nebulizadores ou apresente como potável com base no aspeto, num filtro de carvão ou numa lâmpada UV.
</aside>

Um desumidificador já faz a parte interessante: transforma a humidade do ar em gotas que se podem recolher. Esta experiência acompanha a água da superfície fria até ao recipiente de medição e compara depois o volume obtido com a eletricidade consumida. O circuito frigorífico permanece selado de fábrica e a água recolhida não é potável.

**ar ambiente → entrada → superfície fria do evaporador → tabuleiro de condensado → tubo de drenagem → recipiente de medição → descarte ou uso não potável aprovado separadamente**

<span id="este-artigo-e-geradores-de-água-do-ar-têm-funções-diferentes" aria-hidden="true"></span>

Um desumidificador intacto, a drenagem aprovada, um recipiente de medição e um medidor de energia bastam para um ensaio útil. O artigo **Geradores de água do ar** compara tecnologias e instalações maiores; aqui, o objetivo é montar uma pequena experiência e compreender os resultados.

<span id="a-água-já-está-no-ar--mas-não-em-igual-quantidade" aria-hidden="true"></span>

Para comparar condensação e sorção e avaliar todo o percurso da água de abastecimento, consulte [Geradores de água do ar](/pt/lore/agua-sistemas/pt-geradores-de-agua-do-ar/); este ensaio mede água e energia de um aparelho intacto e mantém o condensado não potável.

## Condensação e clima

Humidade relativa não é uma medida direta dos litros disponíveis. Ar quente pode conter mais vapor de água do que ar frio. A mesma humidade relativa a temperaturas diferentes pode representar quantidades absolutas muito distintas.

Um AWG de condensação precisa de:
1. mover ar húmido suficiente através de um permutador;
2. arrefecer parte do ar ou uma superfície abaixo do **ponto de orvalho**.

Quando a superfície fica abaixo desse ponto, parte do vapor passa a água líquida. É o mesmo fenómeno observado numa bebida fria, numa serpentina de ar condicionado ou no evaporador de um desumidificador. Mas “é possível condensar” não significa “produz água útil com boa eficiência”.

<h3 id="porque-a-produção-cai-em-más-condições">Clima e rendimento</h3>

Um sistema pode impressionar num dia húmido e desiludir depois.

### Há menos humidade disponível

Ar seco contém simplesmente menos água recuperável.

### É necessário arrefecer mais

Um ponto de orvalho mais baixo exige uma superfície mais fria antes de começar a condensação.

### O gelo pode tornar-se o gargalo

Se a superfície fria ficar abaixo de 0 °C, a água pode acumular-se como gelo em vez de drenar. O aparelho pode então parar ou inverter parte do ciclo para descongelar.

### A rejeição de calor muda a divisão

Um desumidificador devolve à divisão o calor latente removido mais a sua potência elétrica. Num espaço fechado isso pode elevar a temperatura e alterar a parte seguinte do ensaio.

### O humidóstato reduz o tempo do compressor

À medida que a divisão seca, o compressor pode trabalhar menos. É o comportamento correto, mas significa que uma capacidade nominal de “24 horas” não é a produção contínua da sua divisão.

<span id="porque-um-desumidificador-é-a-fronteira-diy-correta" aria-hidden="true"></span>

## Peças e preparação

Um circuito frigorífico completo contém:
- compressor;
- refrigerante;
- evaporador;
- condensador;
- ventiladores;
- controlos elétricos;
- tubos e uniões sob pressão;
- proteção de temperatura e sobrecarga.

Reconstruir esse sistema com peças recuperadas deixa de ser um projeto simples de água. Um desumidificador portátil já mantém os riscos frigoríficos e elétricos dentro de um aparelho testado cuja função normal é retirar água do ar.

O trabalho DIY pode assim permanecer **fora** do núcleo selado:
- escolha do local;
- drenagem aprovada do condensado;
- recipiente de recolha;
- registo de temperatura e humidade;
- medição de volume e energia.

Isso cria um sistema experimental real sem fingir que a engenharia de refrigeração desapareceu.

<h3 id="peças-para-um-ensaio-não-potável">Peças e materiais</h3>

Use:
- desumidificador portátil intacto com depósito normal ou saída contínua aprovada;
- mangueira especificada pelo fabricante ou substituta compatível;
- recipiente de medição limpo, estável e, idealmente, coberto;
- termómetro/higrómetro;
- medidor de energia de tomada adequado à carga e rede local;
- jarro graduado ou balança;
- etiqueta clara **NÃO POTÁVEL**;
- caderno ou folha de cálculo para tempo, temperatura, RH, volume e energia.

Opcional:
- pequeno trecho transparente de tubo, se compatível;
- tabuleiro secundário para derrames.

Não adicione:
- circuito frigorífico caseiro;
- cablagem Peltier exposta em zona húmida;
- tratamento UV improvisado;
- filtros de água potável apresentados como prova de potabilidade;
- reservatório aberto para armazenamento prolongado.

<h3 id="compressor-versus-peltier-pequeno-não-significa-mais-simples">Compressor ou Peltier</h3>

Módulos termoelétricos parecem atraentes porque não têm refrigerante.

Mas o sistema completo ainda exige:
- permutador no lado frio;
- grande dissipador no lado quente;
- fluxo de ar;
- gestão de condensado;
- alimentação elétrica;
- isolamento contra transferência parasita;
- proteção da cablagem contra condensação.

Revisões de 2026 consideram termoeletricidade uma rota possível, mas destacam eficiência e rejeição de calor como limites fundamentais. Este artigo não recomenda um “AWG Peltier” universal nem promete que um pequeno módulo supera um desumidificador. Para aprender o percurso da água e medir desempenho, o desumidificador não modificado é a experiência mais limpa.

<span id="construa-o-percurso-da-água-não-outro-circuito-frigorífico" aria-hidden="true"></span>

## Montar o percurso da água

### 1. Escolha o local de ensaio

Use um espaço interior limpo onde o manual permita operar o desumidificador.

Afaste de:
- vapores de tinta, solventes ou combustível;
- gases de combustão;
- fumo intenso;
- lixagem e poeira ativa;
- pulverização de pesticidas;
- zonas de salpicos.

A fonte de ar faz parte da fonte de água. Trabalhos da EPA sobre AWG indicam que compostos orgânicos voláteis presentes no ar podem dissolver-se no condensado. Respeite as folgas de entrada de ar e rejeição de calor exigidas pelo fabricante.

### 2. Use o percurso de drenagem normal

Utilize:
- o depósito removível do próprio aparelho; ou
- a ligação de drenagem contínua aprovada.

Se a drenagem depende de gravidade, conduza a mangueira sempre para baixo. Evite laços e pontos altos onde a água fique presa. Não perfure o aparelho para criar outro dreno.

### 3. Adicione um recipiente medido

Coloque-o abaixo da saída e de forma estável. Mantenha a abertura tão pequena e protegida quanto possível sem criar uma ligação selada sob pressão.

Identifique claramente:

**CONDENSADO ATMOSFÉRICO — NÃO POTÁVEL**

Não o deixe onde uma criança ou outro utilizador possa confundi-lo com água para beber.

### 4. Registe as condições ambientais

Anote:
- temperatura interior;
- humidade relativa;
- hora de início.

Estes valores importam porque tanto a água disponível como a carga de arrefecimento mudam com o estado do ar. Um ensaio quente e húmido não deve ser comparado diretamente com outro frio e seco como se apenas a máquina tivesse mudado.

### 5. Meça a eletricidade

Ligue o aparelho apenas através de um medidor intacto e adequado para a carga e para a rede local. Não use adaptadores ou extensões que contrariem o manual. Registe a leitura inicial.

### 6. Faça um período fixo de observação

Deixe o equipamento funcionar normalmente. Não neutralize humidóstato, interruptor de depósito cheio, controlo de descongelação ou lógica dos ventiladores.

Registe:
- tempo de funcionamento;
- temperatura/RH em intervalos razoáveis;
- ciclos do compressor;
- drenagem visível;
- gelo ou descongelação;
- volume final;
- energia final.

### 7. Calcule duas métricas úteis

Primeiro:

**rendimento de água = litros recolhidos ÷ horas**

Segundo:

**eficiência medida = litros recolhidos ÷ kWh consumidos**

ENERGY STAR usa o conceito relacionado de **Integrated Energy Factor (L/kWh)** em ensaios normalizados de desumidificadores. O ensaio doméstico não é um teste ENERGY STAR, mas L/kWh continua a ser útil para comparar os seus próprios ensaios. Não compare diretamente com um IEF certificado sem indicar diferenças de temperatura, humidade, proporção do tempo de funcionamento e método.

### 8. Termine esvaziando e limpando

Não deixe condensado cru morno entre ensaios. Esvazie o recipiente e limpe/seque as partes acessíveis em contacto com condensado segundo as instruções do aparelho e do recipiente. Estudos da EPA sobre AWG mostram que o condensado não é estéril e que pode ocorrer crescimento microbiano em tubagens e armazenamento.

<span id="o-que-os-números-realmente-dizem" aria-hidden="true"></span>

## Medição e diagnóstico

Um ensaio pode produzir mais litros e simultaneamente usar muito mais eletricidade. Por isso **litros por dia, isoladamente, é uma métrica fraca**.

Um registo útil mantém pelo menos quatro variáveis juntas:

| Condição | Porque importa |
|---|---|
| Temperatura | Altera a quantidade de vapor que o ar pode conter e a carga de arrefecimento |
| Humidade relativa | Altera disponibilidade de humidade e ponto de orvalho |
| Litros recolhidos | Mostra a produção real |
| kWh consumidos | Mostra o custo energético dessa produção |

A literatura de 2026 sobre captação atmosférica destaca as mesmas variáveis: clima, rejeição de calor, design do condensador, drenagem, gelo, controlos e balanço energético.

<h3 id="diagnóstico-de-ensaios-fracos">Resolver problemas</h3>

| Sintoma | Primeira pergunta |
|---|---|
| Nenhuma água | Temperatura/RH permitem atingir o ponto de orvalho e o compressor está ativo? |
| Água apenas de forma intermitente | O humidóstato está a ciclar normalmente ou há descongelação? |
| Água fica no depósito interno | A mangueira contínua está ligada e com declive correto? |
| Produção cai durante o ensaio | A divisão está a secar ou gelo/descongelação limita a recolha? |
| Muitos L/dia mas poucos L/kWh | O aparelho é ineficiente, liga e desliga com demasiada frequência ou rejeita mal o calor? |
| Odor ou limo | Fica água parada entre ensaios? |
| Fuga junto do aparelho | Pare o ensaio e repare o percurso de drenagem aprovado |

O objetivo é diagnosticar o **percurso da água e da energia**, não “afinar” o circuito de refrigerante.

<span id="a-água-recolhida-não-é-água-destilada" aria-hidden="true"></span>

## Qualidade da água e limpeza

Arrefecer vapor do ar é por vezes descrito como “destilar o ar”. É enganador. Destilação normalmente começa com água que é deliberadamente fervida e cujo vapor é condensado num percurso controlado.

Um AWG move **grandes volumes de ar ambiente** sobre superfícies que podem conter:
- poeira;
- químicos voláteis;
- material microbiano;
- produtos de corrosão;
- resíduos de fabrico ou limpeza;
- biofilme em drenos e depósitos húmidos.

A avaliação da EPA encontrou condensado com boa qualidade química em muitos aspetos mas, ainda assim, contagens elevadas de bactérias heterotróficas. O condensado atmosférico não é estéril e requer tratamento e verificação adequados antes de qualquer uso potável. Por isso este procedimento DIY termina na **medição não potável**.

<h3 id="porque-carvão-ativado-ou-uv-não-fecham-a-lacuna-potável">Filtros e limites da água potável</h3>

Tecnologias de tratamento resolvem problemas diferentes. Carvão ativado pode reduzir determinados compostos orgânicos conforme o meio, carga e tempo de contacto. UV pode inativar microrganismos suscetíveis apenas quando dose, transparência da água, estado da lâmpada e hidráulica são adequados.

Nenhuma destas etapas prova, sozinha, que:
- os metais estão controlados;
- todos os químicos foram removidos;
- o armazenamento posterior permanece limpo;
- o sistema cumpre requisitos locais de água potável.

As orientações da OMS enfatizam gestão preventiva de risco, planos de segurança da água e verificação, e não a ideia de que uma única etapa torna segura uma fonte desconhecida. Por isso este sistema DIY não deve transformar-se aqui numa linha caseira de tratamento potável.

<h3 id="a-limpeza-faz-parte-do-percurso-da-água">Limpar o sistema</h3>

As superfícies húmidas não são meros acessórios. Fazem parte da fonte.

O percurso deve permanecer, sempre que possível:
- visível;
- drenável;
- acessível;
- sem água estagnada persistente;
- mantido de acordo com as instruções.

Procure:
- limo;
- odor;
- dreno bloqueado;
- tabuleiro ou fixações corroídos;
- pó no filtro/serpentina;
- fugas em direção a componentes elétricos ou superfícies do edifício.

Se o dreno estiver sujo, limpar apenas o recipiente final não limpa o percurso completo.

<span id="marco-histórico-aparelho-de-condensação-alimentado-de-1943" aria-hidden="true"></span>

## História e métodos relacionados

A física do orvalho é antiga e a humanidade recolheu humidade atmosférica muito antes de máquinas elétricas. Para esta linhagem específica de condensação ativa, um marco documentado útil é o pedido de patente de Bernard Granville apresentado em **1943** e publicado em 1946 como US2409624A.

A patente descreve:
- forçar ar ambiente através de passagens condutoras;
- arrefecê-las abaixo do ponto de orvalho;
- condensar vapor de água;
- drenar o condensado para um depósito.

O método frigorífico histórico não é um modelo para um projeto DIY moderno.

Importa a ideia do sistema:

**mover ar → arrefecer abaixo do ponto de orvalho → separar água líquida → drenar**

É a mesma cadeia física medida por este ensaio seguro.

<h3 id="diferença-em-relação-a-nevoeiro-e-orvalho">Nevoeiro, orvalho e sorção</h3>

Um AWG de condensação arrefece ativamente ar ou uma superfície abaixo do ponto de orvalho. Um coletor de nevoeiro não cria condensação: interceta gotas líquidas já existentes e deixa-as coalescer numa rede. A recolha passiva de orvalho arrefece uma superfície radiativamente e depende das condições meteorológicas em vez de um compressor. A captação por sorção liga vapor a um material e liberta-o mais tarde durante regeneração. Todas obtêm água da atmosfera, mas o percurso energético, clima necessário e manutenção são diferentes.

<span id="onde-este-artigo-termina" aria-hidden="true"></span>

## Usos e limites

Use o sistema para comparar ensaios em diferentes condições do ar, observar a drenagem e medir a eletricidade necessária por litro. Anote temperatura e humidade junto do resultado: uma tarde húmida muito produtiva diz pouco sobre um dia frio e seco. É um exercício de medição, não uma fonte de água para consumo. No fim, esvazie o recipiente e limpe as partes húmidas acessíveis antes do próximo ensaio.

### Conclusão

Um projeto DIY útil não começa por cortar um ar condicionado.

Começa por seguir a água:

**medir o ar → usar desumidificador selado → encaminhar condensado visivelmente → medir litros → medir kWh → comparar condições → limpar o percurso húmido → manter a saída não potável**

Assim “água do ar” passa de novidade a sistema mensurável de água e energia, sem fingir que um coletor caseiro é um aparelho potável certificado.

## Fontes

- [Google Patents — US2409624A Apparatus for Extracting Water from Atmospheric Air](https://patents.google.com/patent/US2409624A/en)
- [U.S. EPA — Technical Brief: Atmospheric Water Generation Technology](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100XZDN.txt)
- [U.S. EPA — Evaluation of Atmospheric Water Generation Technology: Microbial Water Quality](https://cfpub.epa.gov/si/si_public_record_report.cfm?dirEntryId=343997)
- [WHO — Guidelines for Drinking-water Quality, Fourth Edition Incorporating the First, Second and Third Addenda](https://www.who.int/publications/i/item/9789240121225)
- [WHO — Guidelines for Drinking-water Quality: Small Water Supplies](https://www.who.int/publications/i/item/9789240088740)
- [ENERGY STAR — Dehumidifiers](https://www.energystar.gov/products/dehumidifiers)
- [Results in Engineering — Atmospheric Water Harvesting for Climate-Resilient Water–Energy Systems](https://doi.org/10.1016/j.rineng.2026.110278)
- [U.S. EPA — Section 608 Technician Certification](https://www.epa.gov/section608/section-608-technician-certification)
