---
title: "Tricorder DIY"
slug: "pt-tricorder-diy"
conceptId: "diy-tricorder"
description: "Um tricorder DIY pode ser um instrumento educativo multissensor útil quando cada leitura é tratada como uma medição com condições e incerteza, não como diagnóstico de saúde automático."
excerpt: "A parte difícil não é colocar mais sensores numa caixa. É saber em que números confiar, quais mostram apenas tendências, quando a posição altera o resultado e onde um instrumento educativo deve parar antes de uma decisão de saúde."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "environmental-monitoring"
year: 2007
region: "North America"
country: "Canada"
originCountries: ["Canada"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2007 — Peter Jansen documenta o início do desenvolvimento do Science Tricorder Mark 1 na primavera de 2007 enquanto estava na McMaster University em Hamilton, Ontario; é um marco documentado do Tricorder Project, não uma afirmação sobre o primeiro aparelho DIY inspirado num tricorder"
originDisplay: "Canadá — contexto documentado do desenvolvimento do Tricorder Project na McMaster University, sem alegar uma origem universal para todos os tricorders DIY"
tags: ["saúde", "sensores", "métodos modernos", "faça você mesmo", "segurança"]
coverImage: "/images/pt/lab/zdravlje-nega/pt-tricorder-diy/cover.webp"
coverImageAlt: "Tricorder DIY"
gallery: []
related: []
sources:
  - title: "The Tricorder Project — About and Development History"
    url: "https://www.tricorderproject.org/about.html"
  - title: "The Tricorder Project — Science Tricorder Mark 2"
    url: "https://tricorderproject.org/tricorder-mark2.html"
  - title: "U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols"
    url: "https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols"
  - title: "U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors"
    url: "https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors"
  - title: "U.S. FDA — General Wellness: Policy for Low Risk Devices"
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices"
  - title: "U.S. FDA — Pulse Oximeter Basics"
    url: "https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics"
  - title: "Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist"
    url: "https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html"
  - title: "U.S. CPSC — Lithium-Ion Battery Cell Safety Warning"
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices"
language: "pt"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UQ0_3EDFNVc"
  title: "Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build"
  description: "Vídeo associado intitulado Make it real: I Made a TRICORDER That Actually Works! | Star Trek Prop Build. Criador, gravação, componentes, calibração e desempenho não foram verificados de forma independente. O título descreve um projeto maker inspirado num tricorder, não um scanner médico validado. As leituras dos sensores exigem calibração separada e não comprovam precisão clínica, diagnósticos ou segurança para pacientes."
  url: "https://www.youtube.com/watch?v=UQ0_3EDFNVc"
readTime: 11
howToHeading: "Como construir e colocar em serviço um tricorder educativo"
---


<aside class="article-warning" role="note"><strong>Este é um projeto educativo de medição, não um instrumento médico, de segurança ocupacional, radiológica ou regulamentar.</strong> Use-o para aprender como os sensores se comportam e observar tendências ambientais. Não use as leituras para diagnosticar doença, detetar febre, decidir se deve procurar cuidados médicos, certificar que o ar é seguro ou tomar decisões de exposição. Um sensor voltado para o corpo continua a precisar da validação apropriada ao uso médico. Para alimentação portátil use um conjunto de bateria completo e protegido com carregamento compatível, não células de iões de lítio soltas.</aside>

A parte mais fácil de um tricorder DIY é pôr números no ecrã. A parte difícil é saber o que significam. Cinco sensores podem mostrar cinco valores muito precisos em poucos minutos. Mas um pode aquecer dentro da caixa, outro medir ar estagnado, outro apresentar um índice derivado em vez de uma grandeza direta e outro repetir o último valor válido depois de perder comunicação.

Por isso, um tricorder útil deve parecer menos uma caixa de diagnóstico de ficção científica e mais um pequeno laboratório de medição. A melhor pergunta não é **“quantas coisas consigo medir?”** É **“o que precisa de ser verdade para esta leitura merecer confiança na decisão que quero tomar?”**

## O ecrã é a parte fácil

Um aparelho portátil de sensores costuma ter quatro camadas:

- sensores que respondem a uma grandeza física ou química;
- um controlador como uma placa ESP32;
- firmware que converte, identifica, guarda ou transmite leituras; e
- ecrã ou registador de dados.

O utilizador vê sobretudo a última camada. “23,4 °C”, “612 ppm” ou “97%” podem aparecer com a mesma aparência de certeza apesar de terem incertezas, calibração, tempo de resposta e significados muito diferentes. O problema, portanto, não é só eletrónico.

É a **proveniência da medição**: origem do valor, condições, processamento, idade do dado e finalidade para a qual é válido.

## 2007: um marco documentado do Tricorder de ciência aberta

Não existe um “primeiro tricorder DIY” universalmente estabelecido. Existe, no entanto, um marco bem documentado. Peter Jansen afirma que fundou o Tricorder Project enquanto estudante de pós-graduação em computação neuronal e modelação cognitiva na McMaster University, Hamilton, Ontario, Canadá, e que o desenvolvimento do Science Tricorder Mark 1 começou na **primavera de 2007**.

Assim, **2007 / Canadá** é um ponto de referência histórico documentado e defensável. Não significa que ninguém tenha construído antes um aparelho inspirado num tricorder. O projeto é relevante porque pretendia mais do que uma réplica: reunir sensores acessíveis num instrumento portátil e tornar visíveis fenómenos como temperatura, magnetismo e pressão.

O Science Tricorder Mark 2 desenvolveu essa ideia.

## Dez sensores continuam a não ser dez medições fiáveis

O protótipo Mark 2 tinha **dez modalidades de deteção**, agrupadas em categorias atmosféricas, eletromagnéticas e espaciais. A variedade impressiona, mas a própria documentação também regista funções não testadas e limitações. Essa transparência é uma excelente regra para um aparelho moderno.

Um módulo pode estar fisicamente presente sem que o canal esteja tão maduro quanto os restantes.

| Classe | Pergunta educativa | O que pode alterar a resposta |
| --- | --- | --- |
| Temperatura / humidade / pressão | Como muda esta divisão ao longo do dia? | Autoaquecimento, fluxo da caixa, janelas/HVAC, condensação, calibração |
| Luz / cor | Como varia a iluminação entre locais? | Espectro, ângulo, abertura, saturação |
| Partículas / gás | O sinal muda com uma fonte local conhecida? | Sensibilidade cruzada, humidade, aquecimento, deriva, percurso de amostra |
| Distância | A que distância está o alvo? | Material, ângulo, refletividade, campo de visão |
| Magnético / inercial | Como mudam campo ou movimento com posição? | Eletrónica próxima, offset, orientação, hard/soft iron |
| Temperatura IR | Como varia a temperatura aparente de uma superfície? | Emissividade, distância, ótica, ambiente, tamanho do alvo |

O objetivo não é evitar multissensores.

Cada canal deve levar consigo as próprias condições e incerteza.

## Os cinco passos entre um sensor e uma decisão de saúde

Há pelo menos cinco níveis:

1. **Sinal do sensor** — registo, tensão, contagem, pulsos, espectro, imagem ou outra resposta bruta.
2. **Medição** — sinal convertido numa grandeza com unidade.
3. **Medição caracterizada** — comportamento comparado com referência apropriada em condições definidas, incluindo erro, deriva, intervalo e interferências.
4. **Interpretação** — o que o valor pode significar para a pergunta.
5. **Decisão clínica ou de segurança** — ação sobre doença, tratamento, exposição ou segurança.

Um tricorder DIY pode ser excelente nos níveis 1 e 2. Com testes disciplinados, alguns canais tornam-se úteis no nível 3 para educação e ambiente. O salto perigoso é passar diretamente de um número plausível para o nível 5.

Combinar mais sensores não substitui a validação em falta.

## O que pertence num tricorder educativo

Um primeiro aparelho deve responder a perguntas ambientais que continuem úteis sem validação clínica.

Pode incluir:
- temperatura e humidade;
- pressão barométrica;
- luz/cor;
- PM opcional para tendências;
- movimento, campo magnético ou distância opcionais; e
- ecrã ou registador de dados.

A documentação é mais importante do que a peça exata.

Para cada sensor registe:
- grandeza física real;
- unidade;
- intervalo;
- interface;
- alimentação;
- aquecimento/estabilização;
- interferências conhecidas;
- se entrega uma grandeza direta ou um índice derivado; e
- como aparecem dados inválidos, saturados ou ausentes.

Se só consegue explicar um canal pela cor de um ícone, ele ainda não está pronto para orientar decisões.

## Porque a posição pode mudar a resposta

A EPA mostra nos sensores de ar que **a localização faz parte do sistema de medição**. É necessário fluxo de ar livre. Um sensor junto de uma fonte local responde a outra pergunta que um sensor destinado a representar uma divisão inteira. Janelas, HVAC, purificadores, paredes, sol e eletrónica quente alteram o que chega ao sensor. O mesmo acontece num tricorder.

Um sensor de temperatura/humidade sobre um processador quente pode medir parcialmente o próprio aparelho. Uma entrada PM escondida atrás de uma grelha reage mais devagar. Um sensor de luz muito recuado vê outro campo. Por isso, a caixa vem **depois** do sensor funcionar bem na bancada.

A mesma placa pode comportar-se de forma diferente depois de ser fechada junto de um regulador, ecrã e bateria. Isso não prova automaticamente que o sensor ficou defeituoso; pode significar que passou a medir um microambiente criado pelo próprio dispositivo. Fotografe a posição, registe orientação e revisão da caixa para que uma alteração posterior possa ser investigada. Se a leitura mudar após a montagem, não adicione logo uma correção. Primeiro determine se a caixa mudou a medição.

## Como construir e colocar em serviço um tricorder educativo

1. **Defina uma pergunta não médica antes de comprar sensores.** Por exemplo: “Como variam temperatura, humidade e PM2.5 nesta divisão durante um dia?” Cada canal passa a ter finalidade.
2. **Escolha controlador e sensores documentados.** Verifique tensão, interface, endereço, intervalo, aquecimento, interferências e significado no fabricante.
3. **Crie um mapa de sensores.** Registe grandeza, unidade, bus/pino/endereço, intervalo de amostragem, aquecimento, faixa válida, indicador de falha e referência necessária.
4. **Teste primeiro por USB ou outra baixa tensão adequada.** Adicione um sensor de cada vez antes de bateria e caixa. Um módulo desligado deve falhar visivelmente.
5. **Registe valores brutos e unidades antes de interpretar.** Guarde identidade, marca temporal, firmware, valor, unidade e estado. Não comece com “bom/mau/saudável”.
6. **Compare com referência apropriada quando possível.** Para ar, colocação junto de um instrumento de referência e condições definidas valem mais do que dois aparelhos aleatórios. Teste mais de um ponto.
7. **Integre a caixa sem destruir a medição.** Preserve fluxo e aberturas óticas, separe fontes de calor e não deixe grelhas, cabos ou ecrã bloquear sensores.
8. **Torne a qualidade visível.** Mostre aquecimento, não calibrado, dado desatualizado, saturação, desligado, fora do intervalo ou verificação de referência em atraso. Um aviso é melhor que um valor antigo tranquilizador.
9. **Faça um teste de entrada em serviço repetível.** Com a caixa final, repita referências, documente IDs, posição, firmware/configuração e limites, e teste o reinício, armazenamento cheio, rede perdida e sensor desligado.
10. **Adicione alimentação portátil no fim.** Só depois de o sistema cabeado estar estável use um pack protegido e carregador compatível. Repita testes térmicos e de deriva. Não use células 18650 soltas retiradas de packs.

O resultado não fica “validado medicamente”.

Fica melhor como projeto educativo: limitações visíveis e medições reproduzíveis.

## Torne a falha visível

Uma boa interface às vezes deve recusar mostrar um número.

**Falha má:** o sensor PM deixa de comunicar, mas continua “PM2.5 = 4 µg/m³”.

**Melhor:** “PM2.5 — dado desatualizado / comunicação perdida / última amostra válida 14:32”.

Estados úteis:
- aquecimento;
- sensor ausente;
- dado desatualizado;
- saturação;
- fora do intervalo;
- estado de calibração desconhecido;
- relógio não sincronizado;
- armazenamento cheio;
- bateria fraca; e
- algoritmo indisponível por falta de entrada.

Um instrumento próximo da saúde não deve transformar ausência de evidência em certeza visual.

Isso também vale para algoritmos derivados. Se um dos canais necessários estiver desatualizado, saturado ou sem calibração conhecida, o resultado derivado deve ficar indisponível ou carregar o mesmo aviso. Não crie um **índice global de saúde** único a partir de canais ambientais ou fisiológicos não validados; um número agregado esconde precisamente qual entrada estava fraca.

## Calibrar não é “fazer o número bater certo”

Um hábito comum é colocar o sensor junto de outro aparelho, calcular a diferença e guardar essa correção para sempre. Por vezes ajuda. Um ponto igual não demonstra exatidão em todo o intervalo, ambiente e tempo.

Também importa a qualidade da referência. Dois monitores de consumo que mostram o mesmo número não se tornam, por concordarem, um método de referência. Uma correção criada numa combinação de temperatura, humidade e poluentes pode falhar noutra. Caracterizar um sensor significa descobrir como se comporta e onde falha — não obrigá-lo a parecer certo. A EPA enfatiza métricas definidas, avaliação de campo/laboratório, instrumentos de referência e teste específico da aplicação. Os objetivos destinam-se a **monitorização complementar e informativa não destinada a decisões regulamentares**, não a equivalência regulamentar. Uma correção exterior também pode não funcionar no interior.

Registe:
- referência;
- data;
- condições;
- intervalo testado;
- tipo de correção;
- firmware;
- estado da caixa/posição; e
- quando repetir.

Alterar sensor, firmware, amostragem ou caixa pode tornar a caracterização anterior inadequada.

Isto é particularmente importante num aparelho com muitos canais. Um sensor pode continuar eletricamente funcional e, ainda assim, passar a responder de forma diferente depois de uma alteração de ventilação, alimentação ou ciclo de amostragem. Por isso, uma nova revisão do hardware não deve herdar automaticamente o rótulo “calibrado” da anterior; a cadeia de medição precisa de ser verificada novamente nas partes que mudaram.

## O que muda quando um sensor olha para o corpo

Quando um sensor está voltado para o corpo, o número pode parecer médico. A oximetria de pulso é um bom exemplo. A FDA explica que a exatidão pode ser afetada por circulação deficiente, pigmentação e espessura da pele, temperatura da pele, uso atual de tabaco e verniz nas unhas. Também distingue oxímetros médicos de produtos de bem-estar/desporto não avaliados da mesma forma para decisões clínicas.

Logo:

**adicionar um módulo SpO2 não cria um tricorder médico.**

O mesmo vale para temperatura da pele, sinais tipo ECG, frequência cardíaca ótica e índices de “stress”, “recuperação” ou “saúde”.

Um projeto pode mostrar sinais fisiológicos para aprendizagem, mas isso não fornece limiares para diagnóstico, tratamento ou procura de cuidados médicos.

<span id="general-wellness-não-é-diagnóstico" aria-hidden="true"></span>

## Bem-estar geral não é diagnóstico

Nos Estados Unidos, a orientação FDA de **janeiro de 2026** distingue produtos de baixo risco para bem-estar de funções destinadas a diagnóstico, cura, mitigação, prevenção ou tratamento de doença. É contexto regulatório dos EUA, não regra legal universal. Como fronteira de design, é útil.

Compare:
- “A divisão esteve mais quente e húmida esta tarde.”
- “Está desidratado.”

A primeira é uma observação ambiental.

A segunda é uma conclusão de saúde que os sensores não demonstraram.

Da mesma forma:
- “sinal ótico de pulso detetado” ≠ “ritmo normal”;
- “temperatura superficial mudou” ≠ “sem febre”;
- “sinal de partículas menor que ontem” ≠ “ar seguro”.

Bom software preserva essas diferenças em vez de as esconder num índice global de saúde.

## Limites da bateria e da caixa

Um instrumento portátil também falha mecanicamente.

A CPSC alerta especificamente contra células 18650 soltas separadas de packs devido a terminais expostos, falta de proteção, curto-circuito, carregamento inadequado e sobreaquecimento descontrolado.

Para um tricorder:
- desenvolvimento primeiro com USB ou uma fonte de alimentação de bancada;
- pack completo protegido;
- carregador compatível;
- alívio da tração nos cabos;
- terminais protegidos;
- bateria afastada de fontes de calor; e
- retirar packs inchados, com fuga, cheiro, sobreaquecimento ou dano.

A caixa também altera dados.

Resistência à água, proteção contra a entrada de poeiras e líquidos, impacto, contacto com a pele, inflamabilidade e UV são alegações diferentes. Impressão 3D não as concede automaticamente.

## Manutenção e proveniência dos dados

Um tricorder perde confiança quando perde a história.

Mantenha registo de:
- revisão da placa;
- fabricante/número de peça;
- ID do sensor;
- firmware/configuração;
- revisão da caixa;
- data da verificação de referência;
- notas de posição;
- canais inválidos; e
- substituições.

Um CSV com apenas “23,4” tem pouco contexto. A proveniência torna a manutenção verificável. Uma mudança que aparece depois de novo firmware, nova caixa ou substituição de sensor pode ser comparada com esse evento. Sem revisão de hardware e configuração, é fácil confundir uma mudança introduzida pelo próprio instrumento com uma mudança real no ambiente. “23,4 °C, sensor X, firmware Y, local Z, válido, caixa B, marca temporal, data de referência” é muito mais útil.

A manutenção inclui limpeza conforme fabricante, conectores, nova comparação após alterações e documentação da deriva. Esse histórico também ajuda a diagnosticar o próprio instrumento. Se apenas um canal muda depois de uma atualização de firmware, pode existir uma transformação de software; se vários canais mudam quando a bateria é instalada, alimentação ou calor interno podem ser suspeitos. O objetivo é conseguir separar uma mudança real no ambiente de uma mudança produzida pelo tricorder.

## DIY Tricorder e MobileLAMP resolvem problemas diferentes

MobileLAMP é um conceito separado com um âmbito técnico diferente. A fronteira deve permanecer clara. DIY Tricorder é uma **plataforma de medição multissensor**: medição, calibração, posição, incerteza, qualidade e interpretação.

MobileLAMP é uma **plataforma de incubação para ensaios moleculares**: amplificação de ácidos nucleicos, ensaios específicos, controlo de contaminação, controlos e validação diagnóstica. Um sensor de temperatura não torna o tricorder um diagnóstico molecular. Um bloco LAMP não é uma plataforma geral de ambiente.

## O que vale a pena lembrar

Um bom tricorder DIY deve tornar a incerteza mais visível, não mais fácil de esquecer.

Não é necessariamente melhor o que tem mais ícones.

Importa saber:
- o que cada canal mede;
- que condições o mudam;
- quão antigo é o valor;
- que referência foi usada;
- como aparece uma falha; e
- que decisões o aparelho **não** está qualificado para tomar.

O Tricorder Project dá ao conceito um marco documentado em **2007, Canadá**.

A lição moderna mais útil é simples:

**um sensor pode tornar visível um fenómeno invisível sem tornar automaticamente correta a interpretação.**

## Fontes

- [The Tricorder Project — About and Development History](https://www.tricorderproject.org/about.html)
- [The Tricorder Project — Science Tricorder Mark 2](https://tricorderproject.org/tricorder-mark2.html)
- [U.S. Environmental Protection Agency — Air Sensor Performance Targets and Testing Protocols](https://www.epa.gov/air-sensor-toolbox/air-sensor-performance-targets-and-testing-protocols)
- [U.S. Environmental Protection Agency — A Guide to Siting and Installing Air Sensors](https://www.epa.gov/air-sensor-toolbox/guide-siting-and-installing-air-sensors)
- [U.S. FDA — General Wellness: Policy for Low Risk Devices](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices)
- [U.S. FDA — Pulse Oximeter Basics](https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics)
- [Espressif — ESP32-S3 Hardware Design Guidelines: Schematic Checklist](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html)
- [U.S. CPSC — Lithium-Ion Battery Cell Safety Warning](https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices)
