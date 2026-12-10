---
title: "Tubos enterrados — permutadores de calor terra-ar com limites de projeto"
slug: "pt-earthing-tubes"
conceptId: "zemljani-tuberi"
description: "Os tubos enterrados podem pré-aquecer ou pré-arrefecer o ar de ventilação por troca com o solo, mas terreno, humidade, radão, energia dos ventiladores, drenagem e manutenção determinam se vale a pena escavar."
excerpt: "Guia prático para permutadores terra-ar: como temperam realmente o ar, o que pode falhar debaixo do solo e como rejeitar um mau local antes de escavar."
legacyCategory: "energija"
era: "lab"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1965
yearDisplay: "1965 · investigação Cornell / ASAE documentada sobre permutadores terra-ar; um marco moderno de engenharia, não a invenção do arrefecimento assistido pelo solo"
region: "North America"
country: "United States"
originDisplay: "Estados Unidos · contexto documentado de investigação Cornell e ASAE sobre permutadores terra-ar em 1965"
originBasis: "research-context"
originCountries: ["United States"]
originCanonical: true
tags: ["construção", "energia", "ventilação", "conforto térmico", "troca térmica com o solo", "qualidade do ar interior"]
coverImage: "/images/pt/lab/gradnja-energija/pt-earthing-tubes/cover.webp"
coverImageAlt: "Condutas de ar subterrâneas (tubos enterrados) para controlo passivo do clima"
gallery: []
related: ["diy-hrv", "geotermalna-sonda"]
sources:
  - title: "Natural Resources Canada — Earth to Air Thermal Exchanger (EATEX): Design Principles and Concept Design Tool"
    url: "https://publications.gc.ca/collections/collection_2022/rncan-nrcan/M154-146-2021-eng.pdf"
  - title: "CMHC — Earth Tube Ventilation Systems: Applicability in the Canadian Climate"
    url: "https://assets.cmhc-schl.gc.ca/sf/project/archive/research_5/ca1_mh110_11e17_w.pdf"
  - title: "Cornell University — Agricultural and Biological Engineering Graduate Degrees"
    url: "https://ecommons.cornell.edu/bitstreams/95e2c333-dfc1-4875-9842-aec39e8f1e5e/download"
  - title: "Computers and Electronics in Agriculture — Design-oriented modelling of earth-air heat exchangers for livestock housing"
    url: "https://www.sciencedirect.com/science/article/abs/pii/S0168169918305842"
  - title: "U.S. EPA — How does radon get into your home?"
    url: "https://www.epa.gov/radon/how-does-radon-get-your-home"
  - title: "Building America Solution Center — Passive and Low-Energy Cooling"
    url: "https://basc.pnnl.gov/resource-guides/passive-and-low-energy-cooling"
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-22T00:00:00.000Z"
video:
  youtubeId: "MFKo2RdQLlk"
  title: "Earth Air Tunnel: How It Works"
  description: "Vídeo associado a permutadores de calor terra-ar; imagens, idioma e resultados apresentados não foram verificados de forma independente. Condutas enterradas exigem drenagem e controlo de condensação, radão, bolor, contaminação do solo e caudal de ar. A variação de temperatura, por si só, não comprova ar interior seguro nem poupança energética líquida."
  url: "https://www.youtube.com/watch?v=MFKo2RdQLlk"
featured: false
readTime: 12
---


<aside class="article-warning" role="note"><strong>Um tubo enterrado é um percurso permanente do ar de ventilação através do solo, não um tubo de jardim com um ventilador.</strong> Água, radão, terreno contaminado, insetos, bolor inacessível, falha do ventilador e má drenagem podem transformar uma ideia térmica num problema de qualidade do ar. O método abaixo é uma verificação antes da escavação; vala, segurança da obra, drenagem, atravessamentos e ligação a espaços ocupados exigem projeto local competente.</aside>

Numa tarde quente, o ar um ou dois metros abaixo da superfície pode ser muito menos extremo do que o ar exterior. No inverno, o mesmo solo pode estar mais quente do que uma entrada exterior gelada.

É essa inércia térmica que torna os tubos enterrados atraentes: o ar de ventilação atravessa uma conduta enterrada e o solo suaviza o pico antes de o ar entrar no edifício.

A física é real.

A dificuldade é que **o próprio ar de ventilação viaja debaixo do solo**.

A conduta enterrada torna-se simultaneamente permutador térmico, sistema de drenagem, possível via de gases do solo, habitat microbiano, perda de pressão e problema de manutenção. Depois do aterro, cada erro fica mais difícil de inspecionar e mais caro de corrigir.

A pergunta útil não é “os tubos enterrados funcionam?”

É: **este local, clima, percurso de ar e plano de manutenção justificam enterrar uma parte da ventilação?**

## Siga todo o percurso do ar

No sistema aberto tratado aqui:

**entrada exterior → tubo enterrado → filtro/ventilador ou unidade de ar → bypass/controlo → ventilação do edifício**

O solo em torno da conduta funciona como fonte ou sumidouro térmico. Se o ar exterior estiver mais quente, cede calor ao terreno; se estiver mais frio, recebe calor.

Natural Resources Canada descreve o EATEX sobretudo como **pré-aquecimento e pré-arrefecimento**. Normalmente reduz a diferença de temperatura que o sistema de ventilação ou HVAC terá depois de tratar; não é automaticamente aquecimento ou arrefecimento completo.

Uma temperatura de saída impressionante, sozinha, não mostra a potência térmica útil.

## O solo não tem uma temperatura mágica

A temperatura do terreno varia com profundidade, estação, tipo de solo, humidade, cobertura superficial e clima.

Perto da superfície segue mais as condições diárias e sazonais. Em profundidade, as oscilações diminuem e atrasam. A literatura citada pelo NRCan indica que, para além de aproximadamente dois metros em muitos contextos, a temperatura tende a ser relativamente estável e próxima da média anual do ar.

Isso é um princípio de projeto, não uma profundidade universal.

Argila húmida, areia seca, aterro compactado, solo sombreado ou pavimento ao sol comportam-se de maneira diferente. Água subterrânea e gelo podem tornar uma rota termicamente interessante numa má solução construtiva.

O primeiro dado útil é **informação local de solo e local**, não dimensões copiadas de outro projeto.

## Variação de temperatura não é o mesmo que potência térmica útil

É comum destacar a maior diferença entre entrada e saída.

Isso pode enganar.

Com pouco caudal, o ar fica mais tempo no tubo e aproxima-se mais da temperatura do solo. Com mais caudal, cada parcela muda menos de temperatura, mas move-se muito mais ar.

Para uma estimativa inicial:

**Q_ar ≈ ρ × c_p × V̇ × ΔT**

onde **Q_ar** é a potência térmica aproximada, **ρ** a densidade do ar, **c_p** o calor específico, **V̇** o caudal volumétrico e **ΔT** a diferença entre entrada e saída.

A equação não garante desempenho. Evita apenas comparar sistemas pela temperatura final.

Mover 20 L/s com 10°C de diferença e 80 L/s com 3°C são tarefas diferentes. O caudal real do edifício, a perda de pressão e a potência dos ventiladores determinam o valor prático.

## O caudal cria o principal compromisso

O guia NRCan torna esse compromisso explícito.

Mais velocidade costuma reduzir a alteração de temperatura porque o contacto é mais curto, mas o maior caudal pode aumentar a transferência total de calor. A turbulência também pode melhorar o coeficiente local de troca.

O ventilador tem de fornecer essa velocidade.

Tubos longos, diâmetros pequenos, interiores rugosos, filtros, curvas, tês e coletores aumentam a perda de pressão. Isso significa mais eletricidade, mais ruído e maior dificuldade de equilíbrio com o resto da ventilação.

A troca com o solo pode ser passiva, mas **mover ar em quantidade útil não é gratuito**.

## A água é o problema que não desaparece debaixo do solo

Ao arrefecer ar quente e húmido pode atingir-se o ponto de orvalho e surgir condensação.

O NRCan avisa que superfícies interiores corrugadas podem reter água mesmo com inclinação, criando condições para bactérias ou bolor. Uma superfície lisa e uma inclinação controlada ajudam, mas a água continua a precisar de saída.

Uma estratégia defensável tem quatro propriedades:

- o ponto mais baixo é conhecido;
- não há zonas onde a água possa ficar parada;
- o dreno ou coletor é acessível;
- a drenagem não cria uma nova via para gases do solo ou esgoto.

Se não conseguir desenhar para onde vai o condensado, o projeto não está pronto para escavação.

Também não basta “limpar depois”. A manutenção deve ser pensada antes do aterro.

## O radão altera a especificação da tubagem

A EPA identifica o solo como uma fonte importante de entrada de radão em edifícios. Para EATEX, o NRCan alerta diretamente contra ranhuras ou furos de drenagem em locais com risco de radão, porque permitem a entrada de gás no ar de ventilação.

Juntas e atravessamentos contam pelo mesmo motivo.

Uma tubagem de drenagem concebida para admitir água do terreno é uma má escolha para transportar ar de ventilação em solo com radão.

Antes da otimização térmica:

**Há risco local de radão? O terreno está contaminado? A conduta pode manter-se estanque ao longo da vida útil? Como será verificado o ar interior depois da instalação?**

Sem respostas sólidas, talvez a melhor solução seja não construir a conduta de ar enterrada.

## A entrada exterior importa antes do solo

A entrada é o primeiro componente.

NRCan recomenda uma tomada elevada e protegida da chuva/neve, com grelha, drenagem e filtro acessível. Deve ainda ficar longe de gases de escape, chaminés e outras fontes de contaminação.

O problema aparece quando o lote só oferece espaço junto a garagem, estacionamento, composto, químicos, zona de inundação ou descarga de ar.

Enterrar o resto do sistema não remove o que entrou na primeira boca.

Um projeto pode ser termicamente excelente e inaceitável em qualidade do ar.

## O bypass faz parte do sistema

Haverá horas em que o percurso enterrado não ajuda.

Se o ar exterior já estiver confortável, fazê-lo passar por uma conduta longa pode gastar energia do ventilador sem benefício significativo. Também haverá manutenção.

O bypass permite escolher:

**tubo enterrado quando ajuda → entrada direta quando não ajuda**

A lógica de controlo pode ser simples ou integrada, mas a possibilidade física de contornar ou isolar o trecho enterrado deve existir antes da escavação.

## Tubo enterrado, VRC/HRV e sonda geotérmica são sistemas diferentes

| Sistema | O que passa no solo? | Função principal | Complexidade principal |
| --- | --- | --- | --- |
| Tubo enterrado / EATEX | Ar de ventilação | Pré-aquecer ou pré-arrefecer ar exterior | qualidade do ar subterrâneo, condensação, radão, pressão do ventilador |
| HRV/VRC | Não exige circuito no solo; dois fluxos encontram-se num núcleo | Recuperar calor entre extração e insuflação | equilíbrio, gelo, filtros, potência dos ventiladores |
| Sonda geotérmica / bomba de calor | Água ou anticongelante em circuito fechado | Transportar calor com bomba de calor | perfuração, geologia, hidráulica e refrigeração |

Há ainda o **pré-aquecedor com circuito de salmoura**, no qual circula líquido no solo e o ar troca calor acima do solo. Acrescenta bomba e permutador, mas evita fazer passar o ar fresco pela conduta enterrada.

Pode ser preferível quando higiene, radão ou limpeza são críticos.

## Verifique a viabilidade antes de escavar

O passo prático mais útil não é escolher uma profundidade universal. É descobrir se a ideia sobrevive a uma análise séria antes de enterrar dinheiro.

1. **Defina a função.** Pré-arrefecimento, pré-aquecimento ou ambos e o caudal real de ventilação.
2. **Reúna clima e solo.** Temperatura/humidade sazonais, dados do solo, nível freático, inundação e gelo.
3. **Verifique primeiro a contaminação.** Radão, solo contaminado, garagens, chaminés, estradas, resíduos/pesticidas e posições de entrada.
4. **Desenhe todo o percurso.** Entrada, trecho enterrado, ponto baixo, drenagem, filtro, ventilador, bypass e HRV/AHU a jusante.
5. **Rejeite rotas que não possam drenar e ficar estanques.** Inclinação, pontos baixos, juntas e acesso devem estar resolvidos.
6. **Estime a ordem de grandeza térmica.** Use **Q_ar ≈ ρ × c_p × V̇ × ΔT** com valores realistas; é triagem, não garantia.
7. **Inclua a penalização do ventilador.** Comprimento, filtros, curvas e pequenas secções elevam a perda de pressão.
8. **Compare alternativas.** HRV convencional, circuito de salmoura, sombra/ventilação noturna, bomba de calor ou nenhuma pré-condição.
9. **Inclua bypass e isolamento.** A via enterrada deve poder ser evitada.
10. **Defina o comissionamento antes de construir.** Caudal, temperaturas, humidade, drenagem, filtros, ventilador e, quando necessário, radão/IAQ.

Se o conceito falhar no papel, a escavação não corrigirá a física nem a higiene.

## Copiar dimensões de outro projeto é fraca engenharia

Comprimento, diâmetro e profundidade interagem com solo, caudal e clima.

Mais profundidade pode estabilizar a temperatura, mas custa mais e pode atingir água subterrânea. Mais comprimento acrescenta área e também perda de pressão. Menor diâmetro aumenta resistência. Tubos paralelos alteram distribuição do ar e volume de terreno disponível.

Por isso o guia NRCan de 2021 recorre a ferramenta de conceção em vez de uma geometria única.

Não há aqui uma regra universal de 30 metros, dois metros de profundidade ou um diâmetro ideal.

## O que a experiência canadiana acrescenta

Em 2011, a CMHC analisou mais de 45 publicações e identificou quase 30 instalações residenciais canadianas.

A conclusão foi que os sistemas podem ajudar nas condições certas, mas exigem projeto e operação cuidadosos. Controlo, qualidade do ar e memória térmica do solo importam; maus projetos podem desapontar ou ser abandonados, e corrigir problemas após o aterro é difícil.

Nos casos residenciais canadianos e literatura analisados, a CMHC também encontrou economia raramente favorável e pouco benefício adicional em muitos sistemas colocados em série com HRV.

É um **resultado canadiano de 2011**, não uma proibição universal. Deve, contudo, entrar na decisão antes de uma escavação cara.

## A linha moderna de engenharia é anterior à atual moda sustentável

O uso arquitetónico do solo para arrefecimento é muito mais antigo, mas a investigação moderna do permutador enterrado pode ser datada de forma mais precisa.

A Cornell University regista em 1965 a tese de Thomas Allan Koehler *Summer Performance Capabilities Of An Earth-Air Heat Exchanger*, orientada por N.R. Scott. Literatura técnica posterior cita também o artigo ASAE de Scott, Parsons e Koehler de 1965, *Analysis and Performance of an Earth-Air Heat Exchanger*.

Assim, **1965 nos Estados Unidos** é um marco moderno de investigação bem documentado.

Não é a invenção do uso do solo fresco, de espaços subterrâneos ou de ventilação tradicional; é um ponto de engenharia sustentado por fontes.

## Quando outro sistema é melhor

Escolha outra solução quando o local não permitir uma via de ar enterrada higiénica, drenável e acessível.

Um HRV convencional recupera calor com componentes acima do solo. Um circuito de salmoura usa o terreno sem fazer passar ar fresco pela tubagem enterrada. Uma bomba de calor fornece muito mais capacidade ativa. Sombreamento, ventilação noturna e uma boa envolvente podem reduzir a carga sem escavação.

O tubo enterrado merece existir quando resolve um problema medido de ventilação **melhor do que essas alternativas naquele local**.

O solo é gratuito. A vala, tubagem, eletricidade do ventilador, drenagem, controlos, inspeção e risco não são.

## Fontes

- [Natural Resources Canada — Earth to Air Thermal Exchanger (EATEX): Design Principles and Concept Design Tool](https://publications.gc.ca/collections/collection_2022/rncan-nrcan/M154-146-2021-eng.pdf)
- [CMHC — Earth Tube Ventilation Systems: Applicability in the Canadian Climate](https://assets.cmhc-schl.gc.ca/sf/project/archive/research_5/ca1_mh110_11e17_w.pdf)
- [Cornell University — Agricultural and Biological Engineering Graduate Degrees](https://ecommons.cornell.edu/bitstreams/95e2c333-dfc1-4875-9842-aec39e8f1e5e/download)
- [Computers and Electronics in Agriculture — Design-oriented modelling of earth-air heat exchangers for livestock housing](https://www.sciencedirect.com/science/article/abs/pii/S0168169918305842)
- [U.S. EPA — How does radon get into your home?](https://www.epa.gov/radon/how-does-radon-get-your-home)
- [Building America Solution Center — Passive and Low-Energy Cooling](https://basc.pnnl.gov/resource-guides/passive-and-low-energy-cooling)
