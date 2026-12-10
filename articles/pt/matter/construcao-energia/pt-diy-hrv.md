---
title: "Ventilador de recuperação de calor feito em casa (VRC)"
slug: "pt-diy-hrv"
conceptId: "diy-hrv"
description: "Um VRC troca calor entre correntes separadas de ar extraído e ar exterior. Este guia explica o princípio, um protótipo seguro de baixa tensão para bancada, as medições, a manutenção e os limites da ventilação caseira."
excerpt: "Teste numa bancada o princípio da recuperação de calor sem apresentar um equipamento caseiro não certificado como sistema de ventilação residencial."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "ventilacija"
year: 1977
yearDisplay: "1977 · protótipo artesanal de permutador ar-ar na Saskatchewan Conservation House, em Regina; um marco inicial do VRC residencial, não a invenção da recuperação de calor"
region: "North America"
country: "Canada"
originDisplay: "Canadá · contexto residencial de ventilação com recuperação de calor na Saskatchewan Conservation House de 1977, seguido pelo desenvolvimento canadiano de VRC e normas"
originBasis: "documented-context"
originCountries: ["Canada"]
originCanonical: true
tags: ["construção", "energia", "ventilação", "conforto térmico", "faça você mesmo", "segurança"]
coverImage: "/images/pt/lab/gradnja-energija/pt-diy-hrv/cover.webp"
coverImageAlt: "Ilustração de um ventilador de recuperação de calor"
gallery: []
sources:
  - title: "CMHC — Three Decades of Innovation in Housing Technology: 1966–1996"
    url: "https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf"
  - title: "Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing"
    url: "https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards"
  - title: "Natural Resources Canada — Energy and heat recovery ventilators"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators"
  - title: "Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications"
    url: "https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications"
  - title: "Natural Resources Canada — Keeping The Heat In: Operating your house"
    url: "https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems"
  - title: "U.S. Department of Energy — HVAC Energy Recovery Ventilation"
    url: "https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation"
  - title: "U.S. Environmental Protection Agency — Improving Indoor Air Quality"
    url: "https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality"
language: "pt"
dateCreated: 2026-06-05T18:56:57.141Z
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "wJB3dyHDa-8"
  title: "DIY Heat Recovery Ventilators for $50: How HRV Works"
  description: "Vídeo associado a um ventilador com recuperação de calor (VRC) caseiro; a construção, os caudais e as medições de temperatura e ruído não foram verificados de forma independente. Um protótipo de baixa tensão na bancada não é um sistema doméstico certificado. Equilíbrio do ar, qualidade do ar interior, condensação, gelo, retorno de gases de combustão e segurança elétrica exigem avaliação do edifício."
  url: "https://www.youtube.com/watch?v=wJB3dyHDa-8"
featured: false
readTime: 12
related: ["pasivna-kuca", "zemljani-tuberi"]
---


<aside class="article-warning" role="note">
<strong>Mantenha a versão DIY como protótipo de bancada de baixa tensão.</strong> Um VRC residencial faz parte do sistema de ventilação, pressão, humidade e segurança de combustão do edifício. A experiência abaixo não fornece caudais residenciais, dimensões de condutas, selagem corta-fogo, cablagem de rede, parâmetros de descongelação nem aprovação para espaços ocupados. Uma instalação permanente exige equipamento e projeto adequados ao edifício, clima e regras locais.
</aside>

Uma casa muito estanque cria um paradoxo útil: ao reduzir fugas de ar não controladas perde-se menos calor, mas as pessoas continuam a precisar de ar exterior de forma controlada.

Um ventilador de recuperação de calor resolve esse problema fazendo duas correntes de ar passar muito perto uma da outra sem as misturar de propósito. O ar interior usado sai. O ar exterior frio entra. Entre ambos, um permutador transfere parte da diferença de temperatura através de uma parede separadora.

O princípio cabe numa bancada. O sistema do edifício, não.

É precisamente essa diferença que torna um VRC DIY interessante como experiência. Com quatro bocas identificadas, dois ventiladores de baixa tensão e um núcleo removível, torna-se possível ver para onde vai o calor, o que uma fuga faz, como o caudal altera o resultado e por que razão um produto real precisa de muito mais do que uma leitura de temperatura impressionante.

## Pense em quatro bocas de ar, não numa única caixa

Um VRC de placas tem dois percursos separados:

**ar exterior → núcleo → ar de insuflação para o espaço**

e

**ar interior/extração → núcleo → ar rejeitado para o exterior**

Os percursos cruzam-se ou seguem lado a lado dentro do núcleo, mas o ar deve continuar separado. O calor atravessa a placa; o funcionamento normal do VRC não deve transformar ar extraído em ar de insuflação recirculado.

As quatro bocas importam porque cada uma descreve algo diferente:

- **exterior-entrada:** temperatura do ar que entra de fora;
- **insuflação-saída:** quanto a recuperação aqueceu o ar de entrada;
- **interior/extração-entrada:** corrente quente de referência antes do núcleo;
- **rejeição-saída:** quanto o ar extraído arrefeceu antes de sair.

Se medir apenas exterior-entrada e insuflação-saída, mostra aquecimento, mas não se a corrente quente estava estável, se os caudais estavam equilibrados ou se o resultado é repetível.

## O núcleo troca recuperação térmica por resistência ao escoamento

Um núcleo fixo de placas cria superfície entre as duas correntes. Mais contacto útil pode melhorar a transferência de calor, mas canais estreitos e geometria densa também aumentam a perda de pressão.

Por isso a pergunta útil não é apenas “quanto calor este núcleo recupera?”

É:

**Quanta recuperação de temperatura obtenho com um caudal medido e com quanta potência de ventilador, fuga, ruído e manutenção?**

Um núcleo pode parecer excelente com pouco ar e tornar-se restritivo a um caudal útil. Ventiladores mais fortes vencem a resistência, mas consomem mais eletricidade e fazem mais ruído. Um núcleo mal vedado pode até produzir uma temperatura de insuflação enganadoramente boa porque ar quente de extração passa diretamente para a insuflação em vez de transferir calor através da placa.

Um bom VRC é simultaneamente permutador térmico e equipamento de movimentação de ar.

## Fluxo cruzado, contracorrente e rotor não são equivalentes

Num núcleo de **fluxo cruzado**, as correntes cruzam-se, muitas vezes aproximadamente a 90 graus. A geometria é mecanicamente clara e fácil de compreender numa demonstração.

Num núcleo de **contracorrente**, as correntes seguem em sentidos opostos ao longo de um percurso comum maior. Pode aproveitar melhor a diferença de temperatura, mas a divisão dos canais e a vedação tornam-se mais exigentes.

Um permutador **rotativo** usa uma roda que armazena e devolve calor. Alguns também transferem humidade e movimentam material sucessivamente através das duas correntes. É outra máquina, com outras questões de arrastamento, fugas e manutenção; não é um primeiro núcleo caseiro razoável.

Para demonstrar o princípio, um núcleo fixo de placas removível mostra a física sem fingir reproduzir um produto residencial certificado.

## Construa um protótipo removível de baixa tensão

O protótipo mais útil e seguro é uma caixa de quatro bocas que pode ser aberta, inspecionada e seca após cada ensaio.

Use um pequeno núcleo ar-ar limpo e documentado ou um núcleo demonstrativo removível; uma caixa rígida; juntas em torno do núcleo e do painel de serviço; dois ventiladores protegidos de baixa tensão; suportes de filtro acessíveis; um tabuleiro ou percurso visível para condensado; e instrumentos adequados para temperatura, caudal e medições elétricas de baixa tensão.

Monte e teste nesta ordem:

1. **Identifique as quatro bocas antes de fechar o núcleo.** Marque exterior-entrada, insuflação-saída, interior/extração-entrada e rejeição-saída. Siga fisicamente ambos os percursos para evitar uma ligação acidental entre correntes.
2. **Assente o núcleo numa caixa rígida e desmontável.** Vede o perímetro para obrigar o ar a passar pelos canais previstos, não em torno das bordas. O painel de serviço deve continuar removível.
3. **Adicione dois ventiladores protegidos de baixa tensão.** Um percurso é de insuflação, o outro de extração. Não introduza tensão de rede no protótipo. Monte os ventiladores sem fazer vibrar painéis soltos.
4. **Adicione filtros acessíveis.** Os suportes devem sair sem desmontar o núcleo. O filtro protege o permutador e o ventilador; não torna seguro qualquer ar exterior.
5. **Dê à água um percurso visível.** Se um ensaio frio puder gerar condensado, coloque um tabuleiro removível ou drenagem controlada sob a zona relevante. Não crie uma cavidade húmida escondida e mantenha água longe da eletricidade.
6. **Marque quatro pontos de temperatura.** Meça suficientemente perto do núcleo para descrever cada corrente, mas não junto do motor do ventilador, aquecedor ou superfície fria que distorça o sensor.
7. **Ligue primeiro cada ventilador separadamente e depois ambos.** Confirme o sentido, escute vibrações e procure passagens evidentes de ar que contornem o núcleo. Depois meça insuflação e extração com o mesmo método.
8. **Espere pela estabilização e registe as condições.** Anote as quatro temperaturas, ambos os caudais, tensão/corrente ou potência dos ventiladores, condições ambientais, estado dos filtros e ajuste dos ventiladores.
9. **Repita com outro caudal.** Um segundo ponto de funcionamento ensina mais do que repetir o mesmo. Observe em conjunto recuperação de temperatura, ruído, potência e equilíbrio.
10. **Abra a caixa no fim.** Inspecione juntas, filtros, face do núcleo e percurso do condensado. Pare se as correntes se misturarem, água chegar à eletricidade, um ventilador aquecer anormalmente, a caixa deformar ou o caudal ficar instável.

Assim obtém uma experiência real e inspecionável de física dos edifícios sem a transformar num manual de condutas residenciais.

## Quatro temperaturas permitem calcular uma relação útil de bancada

Num ensaio de inverno pode calcular-se uma efetividade térmica simples:

**ε_temp = (T_insuflação,saída − T_exterior,entrada) / (T_interior/extração,entrada − T_exterior,entrada)**

Exemplo: exterior-entrada 5°C, interior/extração-entrada 21°C e insuflação-saída 17°C.

A diferença disponível é 16°C. O ar de entrada ganhou 12°C. A efetividade térmica de bancada é:

**12 / 16 = 0,75, ou 75%**

É um resultado experimental útil, mas deve ter o nome certo.

**Não é automaticamente um SRE de 75%.**

Natural Resources Canada define Sensible Recovery Efficiency através de métodos laboratoriais normalizados que consideram, entre outros fatores, energia dos ventiladores, fugas ou transferência do ar extraído, desequilíbrio de massas/caudais, controlo de gelo e outros ganhos e perdas. Um SRE comercial não é portanto diretamente comparável a uma relação DIY de quatro termómetros.

Isso evita um erro comum: transformar uma leitura favorável numa alegação de eficiência certificada.

## O equilíbrio altera a medição e o edifício

Um VRC pretende ser um sistema de ventilação equilibrado, mas dois ventiladores visualmente iguais não garantem o mesmo caudal. Filtros, condutas, perda de pressão no núcleo e tolerâncias dos ventiladores podem separar os dois lados.

Na bancada, meça ambos os caudais com o mesmo instrumento e método. Se diferirem, registe a diferença em vez de a esconder numa média.

Num edifício, o desequilíbrio é ainda mais importante. Extração excessiva pode criar depressão; insuflação excessiva, sobrepressão. Essas diferenças mudam os caminhos de infiltração e podem interagir com aparelhos de combustão.

Por isso definir ambos os ventiladores para a “mesma percentagem” não equivale a comissionamento residencial.

## A potência dos ventiladores pertence à história energética

Recuperar calor reduz a energia necessária para aquecer ou arrefecer o ar de ventilação, mas os ventiladores gastam eletricidade para mover ar através do núcleo, filtros e condutas.

Num protótipo DC de baixa tensão pode registar a potência elétrica em cada ajuste. Se tensão e corrente forem medidas corretamente:

**P_ventilador = V × I**

Não subtraia simplesmente esse valor de uma estimativa de “calor recuperado” e chame-lhe eficiência certificada. A utilidade está em comparar pontos de funcionamento.

Se um núcleo mais denso der apenas um pequeno ganho de temperatura enquanto potência, ruído e resistência aumentam muito, o permutador “melhor” pode não ser o melhor sistema.

## Condensado e gelo fazem parte da máquina

Com frio, o ar interior quente de extração pode arrefecer dentro do núcleo abaixo do ponto de orvalho. Surge condensação. Se o núcleo arrefecer ainda mais, gelo pode estreitar passagens e reduzir o caudal.

VRC para climas frios precisam por isso de estratégia de condensado e gestão de gelo. O descongelamento pode alterar temporariamente caudais e recuperação, mais uma razão para um SRE normalizado dizer mais do que uma única leitura DIY estável.

Na bancada, mantenha a água visível e acessível. Não esconda uma zona molhada sob isolamento apenas para a caixa parecer acabada. Um painel de serviço fácil de abrir é mais útil do que uma caixa bonita mas permanentemente selada.

## O filtro protege o equipamento; a entrada protege as pessoas

Um VRC não é um purificador universal.

Filtros podem reduzir partículas e manter o núcleo limpo, mas não tornam segura qualquer localização de entrada nem eliminam automaticamente monóxido de carbono, radão, vapores de solventes, fumo ou outros gases. A EPA trata a ventilação como uma parte do controlo da qualidade do ar, juntamente com controlo da fonte e filtragem adequada.

Uma entrada exterior permanente deve por isso ficar afastada de saídas de ar, garagens, chaminés, fumo, tráfego intenso e outras fontes locais de contaminação.

É uma decisão de projeto do edifício, não algo que uma bancada possa certificar.

## VRC e VRE diferem no núcleo

Um VRC transfere sobretudo calor sensível entre correntes separadas.

Um VRE é concebido para transferir calor **e humidade**. O seu núcleo ou roda tem portanto propriedades de material que um simples permutador de placas metálicas ou plásticas não possui.

A diferença importa em climas e edifícios reais. Produção interior de humidade, secura no inverno, humidade no verão, gelo e funcionamento do HVAC influenciam a escolha.

Um núcleo caseiro de placas não se transforma em VRE por perfuração, uso de material doméstico poroso ou permissão de fugas entre correntes. A transferência de humidade deve ocorrer através de material e sistema concebidos para isso.

## Porque 1977 importa na história moderna do VRC

A Saskatchewan Conservation House, em Regina, foi construída como casa demonstrativa de baixo consumo e abriu ao público em 1977. A envolvente muito isolada e excecionalmente estanque para a época revelou a outra face da poupança: reduzida a fuga casual de ar, é preciso fornecer ar fresco mecanicamente sem desperdiçar o calor que a envolvente acabou de conservar.

A história tecnológica da CMHC descreve o permutador ar-ar artesanal daquela casa como precursor dos VRC. A mesma fonte acompanha a evolução da demonstração para investigação, normas e indústria canadiana, enquanto problemas como gelo e ruído dos ventiladores tiveram de ser resolvidos.

Assim, 1977 é um marco documentado da **linha residencial moderna dos VRC**. Não significa que os permutadores, a ventilação ou a recuperação de calor tenham sido inventados no Canadá nesse ano.

## Da experiência ao sistema do edifício

Na bancada pode aprender se o calor atravessa o núcleo, como o caudal altera o resultado, se as juntas deixam passar ar, se aparece condensação e como muda a potência dos ventiladores.

Uma habitação levanta outras perguntas:

- quanto ar exterior cada espaço ocupado necessita;
- de onde é extraído o ar usado;
- como as condutas são dimensionadas e equilibradas;
- como as passagens cumprem requisitos de incêndio e continuidade da envolvente;
- como o equipamento se comporta com gelo e descongelação;
- onde o condensado drena no inverno;
- o que acontece quando exaustor de cozinha, casa de banho ou aparelho de combustão altera a pressão;
- como filtros e núcleo são realmente mantidos;
- como o ruído chega aos quartos;
- se equipamento e instalação cumprem requisitos locais.

Por isso o projeto DIY deve terminar num protótipo medido, não em “agora ligue-o à casa”.

Um VRC de bancada bem-sucedido torna visíveis o caminho do calor, o caminho do ar e os compromissos. Um VRC residencial bem-sucedido é um sistema do edifício projetado e comissionado. Partilham a física, não o nível de prova.

## Fontes

- [CMHC — Three Decades of Innovation in Housing Technology: 1966–1996](https://publications.gc.ca/collections/collection_2015/schl-cmhc/NH15-340-1999-eng.pdf)
- [Saskatchewan Research Council — How Saskatchewan Pioneered Energy-Efficient Housing](https://www.src.sk.ca/blog/how-saskatchewan-pioneered-energy-efficient-houses-and-influenced-building-standards)
- [Natural Resources Canada — Energy and heat recovery ventilators](https://natural-resources.canada.ca/energy-efficiency/energy-efficiency-regulations/energy-heat-recovery-ventilators)
- [Natural Resources Canada — ENERGY STAR HRV/ERV technical specifications](https://natural-resources.canada.ca/energy-efficiency/energy-star/heatenergy-recovery-ventilators-hrvs-ervs-energy-star-technical-specifications)
- [Natural Resources Canada — Keeping The Heat In: Operating your house](https://natural-resources.canada.ca/energy-efficiency/home-energy-efficiency/keeping-heat-section-9-operating-your-house-thermostats-water-heaters-furnaces-other-heatingcooling-systems)
- [U.S. Department of Energy — HVAC Energy Recovery Ventilation](https://bsesc.energy.gov/energy-basics/hvac-energy-recovery-ventilation)
- [U.S. Environmental Protection Agency — Improving Indoor Air Quality](https://www.epa.gov/indoor-air-quality-iaq/improving-indoor-air-quality)
