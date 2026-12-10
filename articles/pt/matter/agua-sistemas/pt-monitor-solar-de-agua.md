---
title: "Monitor solar de água — medição off-grid do nível"
slug: "pt-monitor-solar-de-agua"
conceptId: "solarni-monitor-vode"
description: "Como construir e colocar em serviço um monitor solar de nível para tanque ou reservatório remoto: escolher sensor, definir referência, calibrar, medir o orçamento de energia, tornar dados antigos visíveis e separar monitorização de controlo de bombas."
excerpt: "Um bom monitor solar não é apenas um sensor numa bateria. É uma cadeia da superfície da água à medição, ao registador de dados, à alimentação solar, à marca temporal e ao alerta, com calibração e falhas visíveis."
legacyCategory: "voda"
era: "lab"
topic: "voda-sistemi"
subcategory: "monitoring"
year: 1996
yearDisplay: "1996 — uma estação NOAA em Yaupon Beach, Carolina do Norte, documenta painel solar, medidor Sutron 8200 e sensor de nível de água ligado; instalação de campo inicial diretamente documentada, não invenção da monitorização solar da água"
region: "North America"
country: "United States"
originCountries: ["United States"]
originBasis: "documented-context"
originDisplay: "Estados Unidos — o registo NOAA de Yaupon Beach de 1996 documenta diretamente uma instalação solar de nível de água; a hidrometria e o registo de dados ambientais com alimentação solar já existiam noutros contextos"
originCanonical: true
tags: ["água", "sistemas de água", "nível de água", "energia solar", "monitorização remota", "sensores", "registo de dados"]
coverImage: "/images/pt/lab/voda-sistemi/pt-monitor-solar-de-agua/cover.webp"
coverImageAlt: "Monitor solar de água"
gallery: []
sources:
  - title: "NOAA — Yaupon Beach Tide Station Note, 1996"
    url: "https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf"
  - title: "NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide"
    url: "https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf"
  - title: "NOAA — Guidance for Capturing Water Levels, 2025"
    url: "https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf"
  - title: "U.S. Geological Survey — How the USGS Monitors Water"
    url: "https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water"
  - title: "U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment"
    url: "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf"
  - title: "Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System"
    url: "https://www.sciencedirect.com/science/article/pii/S0920548922000113"
  - title: "U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "pt"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
featured: false
video:
  youtubeId: "qbyozevxLK4"
  title: "I Built a Solar-Powered Water Tank Level Sensor"
  description: "Vídeo de referência sobre um monitor solar do nível de um reservatório; imagens, componentes e desempenho não foram verificados de forma independente. Os sensores exigem calibração e manutenção, e a eletrónica exterior proteção contra intempéries e falhas elétricas. A indicação do nível não comprova potabilidade nem proteção fiável contra transbordo."
  url: "https://www.youtube.com/watch?v=qbyozevxLK4"
readTime: 12
related: []
---


<aside class="article-warning" role="note">
<strong>Este monitor serve para observação e alertas testados, não como única proteção contra transbordo, funcionamento de bombas em seco ou perda de abastecimento de água potável.</strong> Mantenha o sistema em baixa tensão, use um pacote de bateria protegido e um controlador de carga compatível, e mantenha a eletrónica fora da água salvo se for especificamente classificada para essa instalação. Não entre num depósito, cisterna ou espaço confinado para instalar ou manter um sensor. O controlo automático de bomba ou válvula exige proteção fail-safe independente e uma revisão de projeto separada.
</aside>

Um depósito remoto pode falhar silenciosamente.

O nível desce e ninguém vê. Uma boia prende. O rádio fica offline. Uma bateria pequena passa três dias nublados a descarregar. O dashboard continua a mostrar o valor de ontem e parece completamente normal.

É por isso que um monitor solar de água útil não é apenas sensor mais painel.

É uma cadeia:

**superfície da água → sensor → leitura bruta → referência/calibração → registador de dados → bateria/alimentação solar → registo local → comunicação → marca temporal/estado → decisão humana**

Se qualquer elo falhar, o monitor deve tornar essa falha visível em vez de a transformar num nível aparentemente credível.

<span id="o-que-este-artigo-cobre"></span>

## O que um monitor de nível pode fazer

Um **monitor autónomo do nível de água** fornece medições e informações sobre o seu estado.

Uma cadeia de medição útil inclui:
- medir nível em depósito, cisterna, poço ou reservatório;
- escolher entre sensores sem contacto, de pressão e mecânicos;
- converter distância ou pressão bruta num nível útil;
- calibrar com referência física;
- alimentar um registador de dados com energia solar e bateria;
- registo local e comunicação remota opcional;
- estados de dados antigos, bateria baixa e falha de sensor;
- comissionamento e manutenção práticos.

São necessários sistemas separados para:
- bombagem solar;
- projeto de controlo de rega;
- sensores de qualidade da água;
- tratamento de água potável;
- ligação automática de bombas;
- proteção contra cheias.

Um monitor de nível pode informar esses sistemas, mas não é o mesmo sistema.

## Comece pela pergunta sobre a água, não pela eletrónica

Antes de escolher um sensor, decida o que precisa realmente de saber.

Num depósito, as perguntas úteis podem ser:
- “Há água suficiente para amanhã?”
- “O depósito deixou de encher?”
- “O nível está a aproximar-se do transbordo?”
- “A que velocidade está a reserva a cair?”

Estas perguntas nem sempre exigem precisão milimétrica.

Num poço, rio ou reservatório, a medição pode exigir um datum fixo e uma elevação de superfície rastreável.

Essa distinção altera sensor, instalação e calibração.

Um visor de hobby com **63%** pode ser útil num depósito doméstico e inadequado para registos hidrológicos.

## Três famílias práticas de sensores

### Ultrassónico ou acústico sem contacto

Um sensor acima da água mede a distância até à superfície.

**Útil quando:**
- existe um caminho vertical livre;
- o contacto com a água é indesejado;
- o espaço superior é acessível.

**Atenção a:**
- condensação na face do sensor;
- espuma;
- turbulência;
- travessas ou tubos internos;
- depósitos estreitos que criem reflexos;
- distância mínima/máxima;
- efeitos de temperatura.

Projetos de campo mostram repetidamente que um sensor estável numa bancada seca pode tornar-se errático num espaço húmido. Isto deve ser testado como questão de projeto, e não escondido depois por médias cegas.

### Transdutor de pressão submersível

Um sensor perto do fundo estima profundidade pela pressão hidrostática.

**Útil quando:**
- a superfície é difícil de observar por cima;
- o depósito ou poço é profundo;
- uma instalação submersa protegida é prática.

**Atenção a:**
- compensação ventilada versus absoluta;
- esforço no cabo;
- sedimentos;
- incrustação;
- drift;
- compatibilidade com a água;
- correção de pressão atmosférica quando necessária.

### Boia, encoder de eixo ou interruptor de nível

Uma boia acompanha mecanicamente a superfície.

**Útil quando:**
- basta uma indicação alto/baixo;
- a água está calma e há movimento livre;
- a simplicidade mecânica é valiosa.

**Atenção a:**
- detritos;
- bloqueio;
- desgaste de cabo/guia;
- obstáculos mecânicos.

O “melhor” sensor é aquele cujos modos de falha combinam com o depósito real.

## O ponto de referência faz parte do instrumento

Um valor bruto do sensor ainda não é um nível útil.

Para um sensor ultrassónico, defina duas distâncias físicas:

- **d_empty** = distância da face do sensor ao nível utilizável mais baixo;
- **d_full** = distância da face do sensor ao nível utilizável mais alto.

Para uma distância medida **d**, um depósito simples de paredes verticais pode usar:

**fraction full = (d_empty − d) / (d_empty − d_full)**

e depois:

**percent full = 100 × fraction full**

Só limite o resultado a 0–100% depois de verificar se a leitura bruta é fisicamente plausível. Um sensor avariado com um número absurdo deve gerar **FAULT**, não “0%”.

Num depósito irregular, nível não é proporcional a volume. Use uma tabela do fabricante, curva medida de calibração ou outra relação verificada.

## Construa um monitor capaz de dizer “não sei”

Cada registo deve conter mais do que o nível.

Um pacote útil inclui:
- nível medido ou distância/pressão bruta;
- marca temporal;
- tensão ou estado da bateria;
- estado do sensor;
- estado da comunicação;
- opcionalmente estado do painel/carga;
- identificador de firmware/dispositivo se houver vários nós.

Defina estados visíveis:

| Estado | Significado |
|---|---|
| VALID | leitura passou os testes de intervalo e frescura |
| STALE | última leitura válida é mais antiga do que o intervalo permitido |
| SENSOR_FAULT | valor ausente, implausível ou fora de intervalo |
| LOW_BATTERY | reserva energética abaixo do limiar escolhido |
| COMMS_LOST | podem existir dados locais, mas falhou a entrega remota |

Isto importa porque **silêncio não é um nível de água**.

## Uma arquitetura representativa de baixa tensão

Um primeiro sistema prático pode usar:

- sensor de nível adequado ao local;
- registador de dados ou microcontrolador de baixo consumo;
- armazenamento local não volátil;
- ligação opcional rádio/LoRa/celular;
- controlador solar de carga de fábrica compatível com a bateria;
- pacote de bateria recarregável protegido;
- painel fotovoltaico;
- fusível adequado ao circuito e condutores de baixa tensão;
- caixa resistente ao tempo e prensa-cabos;
- suporte rígido do sensor;
- método manual independente para verificar o nível.

A ligação conceptual:

**painel solar → controlador de carga → bateria protegida → monitor de baixa tensão com fusível**

e separadamente:

**sensor de nível → registador de dados → armazenamento local → rádio opcional**

Não ligue bomba ou válvula durante o primeiro comissionamento.

## Meça o orçamento de energia antes de dimensionar o solar

O erro comum é escolher painel por intuição.

Meça primeiro o monitor.

Um nó remoto tem vários estados:
- sleep;
- aquecimento do sensor;
- medição;
- registo local;
- transmissão de rádio;
- receção/escuta;
- indicação de estado.

A energia diária é a soma desses estados.

Se medir corrente diretamente:

**energia (Wh) = tensão × corrente (A) × tempo (h)**

Num sistema real, um medidor DC em linha pode ser mais simples do que estimar cada estado de firmware.

Depois dimensione bateria e painel a partir de:
- energia diária medida;
- autonomia desejada sem sol;
- profundidade de descarga permitida pelo fabricante;
- perdas do controlador;
- piores condições solares sazonais relevantes;
- limites de carga a baixa temperatura;
- sombra e orientação.

Não existe resposta universal “painel 5 W + 18650”.

A orientação USGS descreve sistemas profissionais de 12 V em que sensores e loggers usam bateria recarregada por solar. Isso valida a arquitetura, não um tamanho hobby específico.

## Porque a comunicação muitas vezes consome mais energia do que medir

A medição pode durar milissegundos ou segundos.

A rádio pode dominar o consumo se:
- ficar ligada continuamente;
- repetir muitas vezes;
- usar celular com sinal fraco;
- mantiver Wi-Fi acordado;
- transmitir muito mais frequentemente do que o necessário.

Separe **intervalo de amostragem** de **intervalo de transmissão**.

Por exemplo, o monitor pode registar localmente com maior frequência do que transmite. O cronograma deve acompanhar a velocidade de mudança da água e as consequências de informação atrasada.

Sistemas profissionais USGS dão um precedente útil: registo local mais frequente e telemetria menos frequente. É um padrão de arquitetura, não um calendário universal.

## Comissionamento em bancada antes do telhado ou campo

### 1. Defina a referência

Meça posição do sensor, nível útil mínimo e máximo.

Registe-os fisicamente, não apenas no firmware.

### 2. Teste pontos conhecidos

Teste várias distâncias ou níveis conhecidos ao longo do intervalo.

No mínimo:
- perto do limite baixo;
- perto do meio;
- perto do limite alto.

Registe:
- referência;
- leitura do sensor;
- diferença;
- temperatura/condições se relevantes.

### 3. Teste leituras impossíveis

Desligue ou obstrua o sensor.

Confirme que o software produz **FAULT**, não uma percentagem plausível.

### 4. Teste dados antigos

Interrompa comunicação mantendo o registador de dados ativo.

O visor remoto deve mostrar a última marca temporal e aviso de dados desatualizados ou falha de comunicação.

### 5. Teste bateria baixa

Use um modo seguro do controlador ou uma fonte de bancada controlada quando apropriado; não descarregue deliberadamente a bateria abaixo do limite seguro.

Confirme que baixa tensão fica visível e que os dados são preservados.

### 6. Teste recuperação

Restaure sensor, alimentação e comunicação.

Confirme que o sistema regressa a VALID sem preencher silenciosamente a lacuna com dados inventados.

## Instale sem tornar o sistema de água difícil de manter

O monitor não deve dificultar a manutenção do depósito.

Para sensor superior sem contacto:
- use suporte rígido;
- mantenha livre o caminho acústico/radar;
- evite instalação diretamente sobre a turbulência da entrada quando possível;
- deixe a face do sensor inspecionável sem entrar no depósito;
- use drip loops onde apropriado;
- vede passagens sem aprisionar água na caixa.

Para sensor de pressão:
- proteja cabo contra tração e abrasão;
- mantenha o sensor longe de sedimento pesado quando possível;
- preserve a ventilação/referência exigida;
- permita a remoção desde o exterior, sem entrar no espaço confinado.

As orientações NOAA e USGS tratam referência, geometria de instalação e verificações independentes como parte da própria medição.

## Calibre depois da instalação

Precisão de bancada não é precisão de campo.

Depois de instalar:
1. faça uma medição manual independente a partir de uma referência repetível;
2. registe simultaneamente a leitura do monitor;
3. repita em vários níveis;
4. calcule a diferença;
5. investigue offset sistemático, não linearidade ou outliers intermitentes.

Se o sensor for movido, a geometria mudar, o transdutor for substituído ou os depósitos forem limpos, volte a verificar a calibração.

Um monitor remoto deve ter registo de manutenção tal como o sistema de água que observa.

## Nível não é volume

Um depósito retangular vertical pode ter relação quase linear entre nível e volume.

Um cilindro horizontal, uma cisterna cónica ou um reservatório irregular não.

Se o dashboard apresentar litros, precisa de uma relação nível-volume para essa geometria exata.

Caso contrário mostre **nível** ou **percentagem do intervalo útil calibrado**.

Isso evita falsa precisão.

## A alimentação solar precisa do seu próprio sinal de saúde

O monitor pode medir a água corretamente enquanto a alimentação se degrada lentamente.

Registe pelo menos um indicador:
- tensão da bateria;
- estado de carga, quando fiável;
- estado do controlador;
- corrente do painel, quando útil.

Pergunte:
- A bateria recupera depois do nascer do sol?
- A queda noturna aumenta ao longo das semanas?
- A sombra de inverno impede carga completa?
- Uma falha de rádio coincide com baixa tensão?
- Novo firmware aumentou o consumo?

O subsistema solar não é “instalar e esquecer”.

## Bateria: use um pacote, não células soltas

Para um monitor remoto pequeno, use um pacote completo de bateria recarregável com proteção adequada e carregador/controlador compatível com a química.

Não construa o sistema à volta de células 18650 soltas de origem desconhecida.

A CPSC alerta que células de iões de lítio soltas podem entrar em curto-circuito, sobreaquecer e sofrer thermal runaway, especialmente com carregadores inadequados.

Também importam os limites de temperatura. Siga a documentação da bateria e do controlador para carga fora do intervalo permitido.

## Armazenamento local é mais importante do que um dashboard bonito

Um sistema remoto deveria continuar a registar mesmo quando a rede falha.

Se cada medição existir apenas na cloud, perder Wi-Fi, gateway LoRa, serviço celular ou acesso à conta significa perder o registo de água.

Uma arquitetura mais forte é:

**sensor → registo local com marca temporal → transmissão opcional → visor remoto**

Assim o visor pode distinguir:
- não existe uma nova medição;
- existe localmente, mas não foi transmitida;
- o próprio sensor falhou.

É um modelo de falha muito mais útil.

## Alerta não é controlo

Um alerta “depósito abaixo de 20%” é informação.

Ligar uma bomba é controlo.

O segundo sistema acrescenta:
- falha de relé/contactor;
- risco de funcionamento em seco;
- risco de transbordo;
- sensor preso;
- comunicação perdida;
- ciclagem da bomba;
- rede elétrica ou tensões mais altas;
- consequências de uma falha de software.

Por isso o âmbito técnico termina em registo e alertas testados.

Uma bomba ou válvula deve ter proteções locais independentes e um projeto adequado ao equipamento, tensão e consequências de falha.

## Padrões comuns de falha

| O que vê | Pergunta provável |
|---|---|
| Nível salta brevemente | reflexão, condensação, turbulência, interferência ou suporte solto? |
| Leitura deriva lentamente | drift, referência de pressão, depósito ou suporte alterado? |
| O painel de controlo fica congelado num valor plausível | falta lógica para as marcas temporais e a deteção de dados desatualizados? |
| Bateria nunca recupera totalmente | sombra, inverno, bateria envelhecida ou carga maior? |
| Rádio só funciona em dias de sol | reserva de energia ou queda de tensão ao transmitir? |
| Depósito diz 60%, litros estão errados | conversão geométrica errada? |
| Sensor desligado indica cheio | tratamento de falha converte dados ausentes num valor válido? |

Um bom monitor é desenhado à volta destas falhas antes de ser considerado fiável.

## Porque 1996 é o marco histórico

A medição de níveis de água é muito mais antiga do que eletrónica fotovoltaica.

Para a combinação específica **sensor de nível + equipamento remoto de dados + carga solar**, a nota NOAA de Yaupon Beach fornece um exemplo de campo diretamente documentado.

A estação foi instalada em **16 de maio de 1996** e a nota descreve:
- painel solar;
- medidor de maré Sutron 8200;
- sensor de nível ligado;
- estação costeira remota.

O manual acústico NOAA de agosto de 1998 documenta depois a mesma família mais explicitamente: medição acústica, logging digital, telemetria GOES, bateria interna e recarga solar.

É uma linhagem operacional documentada, não uma afirmação de invenção.

<span id="onde-este-artigo-termina"></span>

## Monitorização e proteção independente

Uma **monitorização remota do nível de água alimentada por solar** fiável exige:
- escolha de sensor;
- datum/referência;
- calibração;
- conversão nível/volume;
- orçamento solar/bateria;
- registo local e telemetria;
- estados de dados desatualizados e falhas;
- comissionamento;
- manutenção;
- limite de automação apenas por alertas.

Não substitui:
- projeto de controlador de bomba;
- engenharia de controlo de cheias;
- avaliação de água potável;
- instrumentação de qualidade da água;
- dimensionamento de bomba solar.

## Conclusão

Um monitor solar fiável é construído à volta de **verdade da medição e falha visível**, não do painel de controlo.

A sequência prática é:

**definir a pergunta sobre a água → escolher sensor → estabelecer referência → testar níveis conhecidos → medir orçamento de energia → instalar o sistema solar e o registador de dados → calibrar no local → tornar visíveis os dados desatualizados e as falhas → registar localmente → manter e voltar a verificar**

Se o monitor consegue dizer claramente tanto **“o depósito está neste nível”** como **“neste momento não posso confiar nesta leitura”**, está a cumprir o seu verdadeiro papel.

## Fontes

- [NOAA — Yaupon Beach Tide Station Note, 1996](https://data.ngdc.noaa.gov/platforms/ocean/nos/coast/H10001-H12000/H10689/DR/H10689.pdf)
- [NOAA — Sutron 8200 Acoustic Water Level Gauge User's Guide](https://tidesandcurrents.noaa.gov/publications/hy8200aco_manual.pdf)
- [NOAA — Guidance for Capturing Water Levels, 2025](https://tidesandcurrents.noaa.gov/education/tech-assist/training/water-level/pdf/Capturing%20Water%20Levels%20Resource%20Guide_2025.pdf)
- [U.S. Geological Survey — How the USGS Monitors Water](https://www.usgs.gov/water-science-school/science/how-us-geological-survey-monitors-water)
- [U.S. Geological Survey — Guidance for Evaluating Hydrologic Instruments and Equipment](https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/atoms/files/USGS_HIF_EvaluationGuidance_508.pdf)
- [Computer Standards & Interfaces — Water Supply Monitoring System with Self-Powered LoRa-Based Wireless Sensor System](https://www.sciencedirect.com/science/article/pii/S0920548922000113)
- [U.S. Consumer Product Safety Commission — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
