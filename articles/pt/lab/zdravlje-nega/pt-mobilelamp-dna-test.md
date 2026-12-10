---
title: "Teste de ADN MobileLAMP"
slug: "pt-mobilelamp-dna-test"
conceptId: "mobilelamp-dna-test"
description: "O MobileLAMP é um incubador isotérmico open-source alimentado por USB, com BOM de 4,98 dólares no estudo PLOS ONE de 2026. O hardware pode ser reproduzido e verificado termicamente; um teste diagnóstico válido continua a exigir controlos, validação, qualidade e contexto clínico."
excerpt: "O ponto surpreendente não é o diagnóstico molecular custar cinco dólares. Os 4,98 dólares referem-se a uma parte estreita do sistema: incubação portátil estável. Ensaio, amostra, controlos, contaminação e interpretação continuam separados."
legacyCategory: "zdravlje"
era: "lab"
topic: "zdravlje-nega"
subcategory: "diagnostika"
year: 2026
region: "Europe"
country: null
originCountries: ["Ireland", "United Kingdom"]
originBasis: "documented-context"
originCanonical: true
yearDisplay: "2026 — o artigo do MobileLAMP foi publicado em 16 de abril de 2026 com afiliações de autores na Irlanda e no Reino Unido; é um marco do MobileLAMP, não a origem do próprio LAMP"
originDisplay: "Irlanda e Reino Unido — contexto documentado das afiliações da colaboração MobileLAMP; não se infere um único país exclusivo de invenção apenas pelas afiliações"
tags: ["saúde", "cuidados", "métodos modernos", "diagnóstico", "faça você mesmo", "segurança", "conhecimento"]
coverImage: "/images/pt/lab/zdravlje-nega/pt-mobilelamp-dna-test/cover.webp"
coverImageAlt: "Teste de ADN MobileLAMP"
gallery: []

sources:
  - title: "Notomi T, et al. Loop-mediated isothermal amplification of DNA. Nucleic Acids Res. 2000;28(12):E63."
    url: "https://pubmed.ncbi.nlm.nih.gov/10871386/"
  - title: "Mori Y, Notomi T. Loop-mediated isothermal amplification (LAMP): a rapid, accurate, and cost-effective diagnostic method for infectious diseases. J Infect Chemother. 2009;15(2):62-69."
    url: "https://pubmed.ncbi.nlm.nih.gov/19396514/"
  - title: "Bhupathi M, et al. MobileLAMP: A low-cost, portable incubation device for isothermal nucleic acid amplification. PLOS ONE. 2026;21(4):e0346874."
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874"
  - title: "WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis"
    url: "https://www.who.int/publications/i/item/9789240107984"
  - title: "WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection"
    url: "https://tbksp.who.int/en/node/3075"
  - title: "WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics"
    url: "https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics"
  - title: "WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0"
    url: "https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual"
language: "pt"
dateCreated: "2026-06-24T00:00:00.000Z"
dateUpdated: "2026-09-24T00:00:00.000Z"
featured: false
video:
  youtubeId: "UJE9SBMrh20"
  title: "Loop Mediated Isothermal Amplification (LAMP Protocol Explained)"
  description: "Vídeo associado intitulado Loop Mediated Isothermal Amplification (LAMP Protocol Explained). Gravação, apresentador, detalhes do método e demonstração não foram verificados de forma independente. Explica um princípio laboratorial de amplificação de ácidos nucleicos, mas não valida o protótipo MobileLAMP para diagnóstico doméstico ou clínico. Qualidade das amostras, controlo de contaminação, desempenho e autorização regulamentar exigem provas próprias."
  url: "https://www.youtube.com/watch?v=UJE9SBMrh20"
related: []
readTime: 12
howToHeading: "Como construir e realizar a verificação térmica inicial do hardware MobileLAMP"
---


<aside class="article-warning" role="note"><strong>O MobileLAMP é um dispositivo de incubação, não um teste médico autónomo.</strong> O procedimento prático abaixo termina na montagem do hardware e na verificação térmica inicial com material não biológico. Não ensina a testar amostras humanas ou animais, a trabalhar com agentes patogénicos, a preparar amostras clínicas, a desenhar iniciadores, a misturar reagentes diagnósticos nem a interpretar uma mudança de cor como diagnóstico. Um teste molecular real exige um ensaio validado para o alvo, controlos adequados, controlo de contaminação, biossegurança, garantia da qualidade, pessoal formado e qualquer autorização regulamentar necessária. O bloco de aquecimento pode causar queimaduras e uma montagem elétrica incorreta pode sobreaquecer ou falhar.</aside>

O número que chama imediatamente a atenção é:

**4,98 dólares.**

Esse foi o custo de componentes reportado para o protótipo MobileLAMP no artigo da PLOS ONE de 2026. É também o número mais fácil de interpretar mal. O estudo não demonstrou um diagnóstico molecular completo por 4,98 dólares. Demonstrou que uma parte muito específica do sistema — um aparelho portátil que mantém um pequeno tubo perto de uma temperatura isotérmica definida — pode ser construída por esse custo de componentes.

Um aquecedor pode ser barato. Mas a temperatura é apenas uma condição da reação. O aparelho não consegue saber se a amostra foi colhida corretamente, se os reagentes pertencem ao ensaio certo, se um controlo foi contaminado ou se um sinal positivo tem significado clínico. Um diagnóstico fiável é uma cadeia de hardware, química do ensaio, amostra, controlos, gestão de contaminação, qualidade, interpretação e validação.

O MobileLAMP torna apenas uma dessas ligações especialmente acessível.

## Um incubador de cinco dólares não é um teste de cinco dólares

Pense no MobileLAMP como uma pequena fonte de calor controlada.

A função é:
- segurar um microtubo;
- aquecê-lo na gama típica de LAMP;
- monitorizar a temperatura com um termistor;
- funcionar com 5 V USB; e
- usar componentes simples e disponíveis.

Isto já é útil. O LAMP é atraente porque a amplificação pode decorrer a uma temperatura única em vez dos ciclos repetidos da PCR. Mas reduzir o custo do aquecedor não elimina o resto.

Os **4,98 dólares** não incluem ensaio validado, reagentes, preparação de amostra, controlos positivos/negativos, fluxo contra contaminação, sistema de qualidade, tempo de pessoal, validação clínica, resíduos ou requisitos regulamentares.

A pergunta útil não é “posso fazer um teste de ADN por cinco dólares?”, mas:

**“Que problema resolveu realmente o hardware de cinco dólares?”**

## O que o MobileLAMP realmente resolve

O artigo de 2026 identifica um gargalo: um ensaio isotérmico continua a precisar de uma temperatura estável.

O projeto utiliza:
- controlador W1209;
- termistor;
- entrada USB de 5 V;
- cartucho de aquecimento de impressora FDM;
- bloco de alumínio;
- elemento de carga de 100 ohm no configuração publicada com bateria externa;
- fixação de 3 mm; e
- **sete peças impressas em 3D**.

O bloco recebe **um tubo**. O protótipo **não tem tampa aquecida**. Isto define o limite do equipamento. Uma posição de tubo não automatiza amostras e controlos, e a ausência de tampa aquecida significa que o aparelho não reproduz todas as funções de um sistema laboratorial completo. O valor do projeto está precisamente em resolver uma função estreita de forma simples, não em fingir que o resto do laboratório desapareceu.

Isso descreve um incubador mínimo, não um analisador molecular integrado.

## 2000 para LAMP e 2026 para MobileLAMP são marcos diferentes

Notomi e colegas descreveram o LAMP em **2000**. O método original usava quatro iniciadores especialmente desenhados que reconheciam seis regiões distintas do alvo, com uma polimerase de deslocamento de cadeia. Os autores estavam ligados à Eiken Chemical e à University of Tokyo, Japão. O MobileLAMP surge depois. O artigo foi publicado em **16 de abril de 2026** e apresenta afiliações em Cork, Irlanda, e na University of Cambridge, Reino Unido.

Por isso, o conceito MobileLAMP fica ancorado em **2026 / Europa / Irlanda + Reino Unido** como contexto documentado de colaboração, sem inventar um único país de invenção.

## Como o LAMP funciona sem exageros

A PCR usa ciclos de temperatura.

O LAMP usa química de deslocamento de cadeia para amplificar em condições isotérmicas.

O método original de 2000 usava:
- polimerase com deslocamento de cadeia;
- quatro iniciadores;
- seis regiões-alvo; e
- estruturas de haste e laço (stem-loop).

Variantes posteriores podem acrescentar iniciadores de laço e outros elementos.

A mensagem correta não é que mais iniciadores garantem maior especificidade.

**A especificidade pertence ao ensaio validado completo.**

Alvo, desenho dos iniciadores, matriz, contaminação, química, controlos e leitura do resultado influenciam o resultado.

## O que o artigo de 2026 demonstrou

O estudo trabalhou com **alvos sintéticos** de SARS-CoV-2 e *Salmonella enterica* serovar Typhi. Para SARS-CoV-2 foram testados **602, 6.022 e 60.221 cópias/µL**, em duplicado e com controlo sem matriz, comparando MobileLAMP e um termociclador comercial. Para *S. Typhi*, a demonstração usou o alvo sintético STY1607 a **60.221 cópias/µL**.

A incubação experimental durou **60 minutos**. Isto não estabelece sensibilidade clínica, especificidade clínica, desempenho em amostras reais, um LOD validado de 602 cópias/µL nem equivalência universal com termocicladores. É a fronteira do que foi testado, não uma promessa maior.

Em particular, **602 cópias/µL foi um ponto experimental testado, não um limite de deteção (LOD) validado**. Um LOD exige um estudo concebido para estimar a deteção perto do limite, com repetições e critérios definidos. Uma concentração que produziu sinal num experimento não recebe automaticamente esse estatuto.

## O hardware é deliberadamente simples

O W1209 é um controlador sem código com ecrã e termistor. O cartucho de aquecimento entra num bloco de alumínio comum em extrusoras FDM. O arranjo publicado inclui 100 ohms de carga porque algumas baterias externas desligam com consumo demasiado baixo. A caixa usa **sete peças impressas**. Não há PCB personalizada nem programação do controlador.

Essa simplicidade é real. A validação molecular continua separada. A simplicidade reduz peças, fabrico e programação; não reduz automaticamente o trabalho de qualidade de um ensaio. Um incubador sem PCB personalizada pode controlar temperatura muito bem e continuar sem dizer nada sobre a validade da preparação da amostra, dos iniciadores, dos controlos ou da interpretação clínica.

A capacidade de **um único tubo de reação** também é uma limitação real. Amostra e controlos não cabem simultaneamente no mesmo bloco. O artigo discute múltiplas unidades ou execução sequencial em contextos apropriados, mas isso não transforma uma sequência improvisada num sistema de controlo clínico doméstico.

## O que significam os números térmicos

Para a condição reportada de 65 °C:
- **64,7 °C de média**;
- **0,2 °C de desvio-padrão**;
- durante **uma hora**;
- em **três repetições**.

Para 55 °C:
- **54,57 °C de média**;
- **0,17 °C de desvio-padrão**;
- três repetições.

O artigo descreve **55–65 °C** como intervalo funcional. A 65 °C, o consumo reportado foi **365 mA a 5 V**. Uma bateria de **10.000 mAh** daria, no cálculo do artigo, cerca de **27 horas**.

É autonomia do aquecedor, não 27 diagnósticos válidos. O cálculo usa a capacidade nominal de **10.000 mAh** e o consumo de cerca de **365 mA** para estimar tempo de funcionamento. Não inclui preparação de amostras, reagentes, controlos, repetições de corridas inválidas, limpeza, interpretação nem qualquer outro elemento do processo diagnóstico.

<span id="como-construir-e-fazer-o-commissioning-térmico-do-hardware-mobilelamp" aria-hidden="true"></span>

## Como construir e realizar a verificação térmica inicial do hardware MobileLAMP

1. **Use a revisão publicada.** Ficheiros de desenho assistido por computador (CAD), lista de componentes e esquema elétrico devem ser usados em conjunto, sem retirar dimensões de fotografias.
2. **Inspecione peças e eletrónica.** As sete peças não devem estar deformadas e os componentes de baixa tensão devem corresponder ao desenho documentado.
3. **Instale o termistor na posição prevista.** A localização define a temperatura que o controlador realmente vê.
4. **Assente o bloco de alumínio e a cobertura.** Deve ficar estável sem deformar a caixa.
5. **Instale e prenda mecanicamente o cartucho de aquecimento.** Respeite a orientação e a fixação de 3 mm.
6. **Monte o W1209 e faça apenas as ligações documentadas de 5 V.** Siga o esquema. A configuração publicada com bateria externa usa também 100 ohm de carga; não improvise ligações de rede nem assuma terminais iguais numa revisão desconhecida.
7. **Monte os botões e feche a caixa.** Evite fios comprimidos e peças quentes ou condutoras soltas.
8. **Teste primeiro com uma fonte USB de 5 V limitada em corrente.** Confirme o funcionamento do ecrã, a resposta do termistor e aquecimento controlado; pare se houver sobreaquecimento.
9. **Faça a verificação térmica inicial com um tubo fictício não biológico.** Use água e um termómetro/termistor independente. Registe a temperatura real ao longo do tempo em vez de assumir que o ecrã representa o líquido.
10. **Documente estabilidade e falhas.** Registe média, variação, ultrapassagem da temperatura de referência, corrente, temperatura da caixa e comportamento após perda de energia. Repita depois de alterar o aquecedor, o termistor, a caixa ou a fonte.

O método termina intencionalmente antes do ensaio molecular. Na caracterização nominal de 65 °C, o estudo reportou também intervalo de confiança de 95% de **64,2–65,2 °C**. Isto descreve o comportamento daquele protótipo nas condições testadas; não é uma especificação garantida para qualquer réplica e não valida automaticamente uma reação molecular.

O controlador mede o seu próprio sensor. A verificação térmica inicial com uma referência independente existe precisamente para verificar a diferença entre temperatura de referência, bloco e carga térmica. A pergunta de hardware é limitada: **este aparelho mantém temperatura de forma reproduzível?** A resposta não diz se extração, inibição, especificidade ou desempenho clínico são aceitáveis.

## O ensaio é a parte que o aquecedor não valida

Um ensaio molecular precisa de definir:
- alvo;
- tipo de amostra;
- preparação do ácido nucleico;
- iniciadores e reagentes;
- controlos;
- execuções inválidas;
- controlo de contaminação;
- leitura do resultado;
- desempenho analítico; e
- para uso clínico, validação na população e contexto pretendidos.

O aquecedor fornece temperatura. O ensaio fornece significado biológico. Esta separação também torna a resolução de problemas mais clara. Se a temperatura real do tubo não acompanha a temperatura de referência, investigam-se termistor, contacto térmico, aquecedor, alimentação e controlo. Se a temperatura está estável mas os controlos moleculares falham, a investigação passa para reagentes, preparação, contaminação e desenho do ensaio. Uma caixa não pode validar essas duas camadas ao mesmo tempo.

## Uma mudança de cor não é um diagnóstico

Nos ensaios MobileLAMP, reações positivas mudaram de rosa para amarelo por uma química do indicador de pH ligada à amplificação. Mas “amarelo” só tem significado num ensaio validado com controlos válidos. Não demonstra sozinho colheita correta, ausência de contaminação, ausência de reação cruzada, ausência de inibição ou adequação para decisão clínica.

A leitura visual simplifica a **leitura**, não a **validação**. Também é preciso distinguir uma amostra de um conjunto de controlos válido. Se o controlo negativo produzir uma mudança inesperada, a corrida pode ficar inválida mesmo que a amostra pareça positiva. Se o controlo positivo falhar, uma amostra sem mudança de cor não demonstra automaticamente ausência do alvo. Essa lógica pertence ao ensaio validado, não ao aquecedor.

## Porque a contaminação muda a resposta

O LAMP pode gerar grande quantidade de material amplificado. Uma pequena quantidade de material de uma amplificação anterior pode contaminar uma nova reação e produzir sinal falso positivo. Um aquecedor mais estável não resolve isto.

Controlo de contaminação pertence ao laboratório: separação adequada, controlos, manipulação validada, descontaminação e sistema de qualidade. O fluxo entre material antes e depois da amplificação é especialmente importante porque o produto amplificado pode existir em enorme quantidade. Uma gota, aerossol ou superfície contaminada pode introduzir material numa reação posterior. O facto de o MobileLAMP ser pequeno e portátil não altera essa biologia. Por isso, este texto explica a razão do risco sem oferecer um procedimento de trabalho doméstico de amostras ou reagentes. Por isso o protocolo molecular do estudo não é convertido numa receita doméstica.

## TB-LAMP mostra porque a validação é específica do produto

No enquadramento WHO de 2025, **Loopamp MTBC Detection Kit (TB-LAMP)** pertence à classe low-complexity manual NAAT. A plataforma atual da WHO diz que é o produto cujos dados elegíveis cumprem os critérios da classe e que as conclusões **não devem ser extrapoladas para outros testes de marca**. Um incubador genérico não se torna automaticamente um teste TB-LAMP.

A avaliação WHO do **Loopamp MTBC Detection Kit** pertence a esse produto e à evidência avaliada e **não deve ser extrapolada para qualquer teste LAMP ou incubador**. Isso inclui não transferir automaticamente sensibilidade, especificidade, tipo de amostra ou critérios de interpretação de um kit validado para um aquecedor genérico. O incubador pode cumprir uma função térmica semelhante e ainda assim não reproduzir o sistema diagnóstico que foi realmente avaliado. Partilhar a técnica ou a temperatura não transfere automaticamente desempenho clínico, controlo de qualidade ou autorização.

## Malária mostra que mais sensibilidade não resolve toda a decisão clínica

A WHO inclui LAMP entre NAAT para malária. Estes métodos podem detetar infeções de baixa densidade que microscopia/RDT não veem. Mesmo assim, a WHO diz atualmente que NAAT deve ser considerado **para investigação** até haver mais evidência sobre o impacto de saúde pública de detetar e tratar essas infeções. Sensibilidade analítica não é sinónimo de melhor estratégia clínica em todos os contextos.

Um resultado muito sensível só é clinicamente útil quando se sabe o que a deteção representa e que ação deve seguir. Em infeções de malária com baixa densidade parasitária, a capacidade técnica de encontrar mais infeções precisa de ser ligada a evidência sobre benefício, implementação e impacto de saúde pública. É esse segundo passo que impede transformar “deteta menos material” em “é automaticamente melhor para todos”.

É preciso saber o que muda depois do resultado: quem é testado, que consequência tem uma deteção de baixa densidade, quão reproduzível é o método e que ação é sustentada pela evidência. A razão para a WHO manter garantia externa da qualidade para NAAT para malária é justamente separar capacidade analítica de desempenho confiável no mundo real. Qualidade e reprodutibilidade continuam a ser necessárias; a WHO mantém por isso um esquema externo de garantia da qualidade para NAAT para malária.


A WHO é explícita: **Loopamp MTBC Detection Kit (TB-LAMP)** é o produto cujos dados elegíveis cumprem os critérios atuais da classe LC-mNAAT e essa evidência não deve ser extrapolada para outros testes específicos de marca. O contexto inclui amostras, procedimento de trabalho, sistema de qualidade e avaliação clínica — não apenas uma temperatura de incubação. Esse produto deteta MTBC, mas não fornece informação sobre resistência à rifampicina; por isso um resultado positivo não encerra toda a decisão diagnóstica. É um exemplo claro de como até um teste recomendado continua inserido num algoritmo e numa cadeia de confirmação/seguimento.

Na malária, a WHO mantém garantia externa da qualidade para NAAT porque sensibilidade elevada não elimina problemas de reprodutibilidade. Materiais de referência, comparação entre laboratórios e monitorização ao longo do tempo continuam a ser parte da confiança no método.

## Falhas e manutenção

Verifique:
- posição do termistor;
- retenção do aquecedor;
- cabo e conector USB;
- ligações soltas;
- deformação térmica da caixa;
- ecrã contra referência independente;
- corrente após trocar alimentação; e
- perfil térmico ao longo do tempo.

Uma temperatura de referência mostrada não é temperatura verificada do tubo. A temperatura vista no controlador pode diferir da temperatura real do líquido por posição do termistor, contacto térmico, temperatura ambiente e alimentação. A colocação em serviço deve por isso ficar associada à revisão específica do aparelho e ser repetida quando muda qualquer elemento que afete a transferência de calor.

A posição do termistor, o contacto entre cartucho e bloco, a temperatura ambiente e a própria fonte USB podem alterar a temperatura real. Por isso, depois de qualquer reparação ou alteração mecânica, o aparelho deve ser tratado como uma nova configuração até repetir o perfil térmico com referência independente. Repita a colocação em serviço após alterar termistor, aquecedor, caixa, revisão do controlador ou alimentação.


Nem todas as falhas fazem o aparelho apagar. Um termistor deslocado pode continuar a mostrar números plausíveis; um aquecedor parcialmente solto pode alterar transferência térmica; outro cabo ou bateria externa pode mudar o comportamento; uma caixa deformada pode mudar a posição mecânica dos sensores. Depois de trocar termistor, cartucho, controlador, caixa ou alimentação, repita o perfil térmico. Guarde revisão de hardware, substituições, configuração, referência de temperatura, data, fonte de energia e resultados da colocação em serviço com a unidade. Uma versão modificada não deve herdar silenciosamente a caracterização da anterior.

## MobileLAMP e DIY Tricorder resolvem problemas diferentes

O artigo **Tricorder DIY** trata da medição com vários sensores, da calibração, do posicionamento dos sensores, da incerteza, da qualidade dos dados e da diferença entre avaliar o bem-estar e realizar um diagnóstico.

Ali a pergunta central é se um sinal físico ou ambiental é medido e interpretado corretamente. Não há amplificação de ácidos nucleicos, reagentes ou controlo de amplicon.

**MobileLAMP**, pelo contrário, resolve uma função térmica dentro de um fluxo molecular. A semelhança superficial — eletrónica portátil e sensores — não significa que os dois aparelhos tenham a mesma função.

**MobileLAMP** trata da incubação isotérmica, do equipamento térmico para LAMP, da distinção entre validar o ensaio e validar o incubador, da contaminação e da qualidade molecular.

São tecnologias próximas apenas superficialmente.


A diferença em relação ao DIY Tricorder também é de evidência. O tricorder pergunta se um canal mede de forma útil um fenómeno físico. O MobileLAMP adiciona uma segunda camada: mesmo que a temperatura esteja correta, uma reação molecular só ganha significado através de um ensaio específico, controlado e validado. Por isso os dois conceitos partilham o rigor da medição, mas não sustentam as mesmas alegações de saúde.

## O que vale a pena lembrar

O MobileLAMP documenta:
- **4,98 dólares** de componentes;
- **5 V USB**;
- **sete peças impressas**;
- **um tubo**;
- **sem tampa aquecida**;
- **55–65 °C**;
- **64,7 °C ± 0,2 °C** durante uma hora na condição reportada de 65 °C; e
- **365 mA**.

Isto é evidência de hardware.

Um diagnóstico requer ensaio, controlos, amostra, controlo de contaminação, exatidão, sistema de qualidade, população e interpretação.

**Um incubador barato pode tornar o hardware molecular mais acessível sem tornar a validação diagnóstica opcional.**

## Fontes

- [Notomi et al. — Loop-mediated isothermal amplification of DNA](https://pubmed.ncbi.nlm.nih.gov/10871386/)
- [Mori and Notomi — LAMP as a diagnostic method](https://pubmed.ncbi.nlm.nih.gov/19396514/)
- [Bhupathi et al. — MobileLAMP: A low-cost, portable incubation device](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0346874)
- [WHO — Consolidated guidelines on tuberculosis: module 3: diagnosis](https://www.who.int/publications/i/item/9789240107984)
- [WHO TB Knowledge Sharing — Initial diagnostic tests without drug-resistance detection](https://tbksp.who.int/en/node/3075)
- [WHO Global Malaria Programme — Nucleic acid amplification-based diagnostics](https://www.who.int/teams/global-malaria-programme/case-management/diagnosis/nucleic-acid-amplification-based-diagnostics)
- [WHO — External quality assurance scheme for malaria nucleic acid amplification testing, version 2.0](https://www.who.int/publications/m/item/WHO-external-quality-scheme-for-malaria-naat-operational-manual)