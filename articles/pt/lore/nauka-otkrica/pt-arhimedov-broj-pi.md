---
title: "Arquimedes e pi — como 96 lados prenderam um círculo entre dois números"
slug: "pt-arhimedov-broj-pi"
conceptId: "arhimedov-broj-pi"
description: "Arquimedes não afirmou que pi era igual a 22/7. Em Medição do Círculo, colocou a razão entre circunferência e diâmetro entre 223/71 e 22/7 usando polígonos inscritos e circunscritos com até 96 lados."
excerpt: "Um círculo não tem cantos, por isso Arquimedes cercou-o com figuras que tinham. Ao duplicar polígonos regulares de 6 até 96 lados, transformou uma circunferência curva em dois limites numéricos rigorosos."
legacyCategory: "nauka-otkrica"
era: "lore"
topic: "nauka-otkrica"
subcategory: "nauka"
year: -250
yearDisplay: "c. 250 a.C. — data aproximada convencional para a Medição do Círculo de Arquimedes; a data exata de composição é incerta"
region: "Europe"
country: "Italy"
originBasis: "documented-context"
originCountries: ["Italy"]
originDisplay: "Siracusa, Sicília, atual Itália — contexto da vida e do trabalho matemático de Arquimedes; aproximações da razão do círculo existiam muito antes dele, portanto esta não é a origem de pi."
originCanonical: false
tags: ["ciência", "matemática", "geometria", "história", "medição", "pi"]
coverImage: "/images/pt/lore/nauka-otkrica/pt-arhimedov-broj-pi/cover.webp"
coverImageAlt: "Polígonos geométricos que se aproximam da circunferência de um círculo"
gallery: []
related: ["arhimedov-poluzni-zakon", "arhimedov-zavrtanj", "arhimedova-kandza"]
sources:
  - title: "Mathematical Association of America — Archimedes, as Translated by John Wallis"
    url: "https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis"
  - title: "MacTutor — Archimedes and pi"
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/"
  - title: "MacTutor — A history of Pi"
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/"
  - title: "MacTutor — Archimedes biography"
    url: "https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/"
  - title: "University of Miami — Archimedes and Pi"
    url: "https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf"
  - title: "MAA Convergence — Gaussian Guesswork"
    url: "https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf"
  - title: "SCIAMVS — Measurement of the Circle in Arabic"
    url: "https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf"
language: "pt"
dateCreated: "2026-06-20T23:46:32.273Z"
dateUpdated: "2026-09-20T00:00:00.000Z"
video:
  youtubeId: "DLZMZ-CT7YU"
  title: "Como calcular pi: o método de Arquimedes"
  description: "O vídeo educativo referido pela OEIS sob o nome mathematicsonline explica como aproximar pi com polígonos inscritos e circunscritos numa circunferência: os respetivos perímetros dão limites inferior e superior. Ilustra o princípio associado a Arquimedes, mas não comprova cada passo do seu cálculo histórico."
  url: "https://www.youtube.com/watch?v=DLZMZ-CT7YU"
featured: false
readTime: 12
---

Arquimedes não escreveu 3,14159265. Não tinha notação decimal, trigonometria moderna nem o símbolo π. Fez algo mais interessante. Pegou num círculo — uma figura cujo limite curvo é difícil de medir diretamente — e colocou um polígono regular dentro e outro fora. O perímetro interior tinha de ser demasiado curto. O exterior, demasiado longo. Se ambos fossem calculáveis, a verdadeira circunferência não poderia estar em mais nenhum lugar.

Quando chegou a polígonos com **96 lados**, o intervalo era suficientemente estreito para o famoso resultado preservado em *Medição do Círculo*:

[
223/71 < π < 22/7
]

ou, na forma de números mistos,

[
3 + 10/71 < π < 3 + 1/7.
]

A palavra importante é **entre**. Arquimedes não disse que π era igual a 22/7.

## Pi já era antigo antes de Arquimedes

As pessoas trabalhavam com círculos muitos séculos antes de Arquimedes viver em Siracusa no século III a.C. A matemática egípcia e mesopotâmica preserva aproximações práticas muito mais antigas das relações do círculo. A história de π do MacTutor menciona, por exemplo, valores equivalentes a cerca de 3,16 no Egito e 25/8, ou 3,125, em tradições mesopotâmicas. Portanto, a realização de *Medição do Círculo* não foi descobrir que os círculos têm uma razão característica, nem inventar π como conceito. O que mudou foi o tipo de afirmação.

Em vez de dizer que um número conveniente era uma boa aproximação, Arquimedes construiu um **limite inferior demonstrável e um limite superior demonstrável**. Não precisava de conhecer o valor exato para saber onde ele não podia estar. Essa mudança — de uma estimativa útil para um intervalo controlado — parece surpreendentemente moderna.

## O círculo ficou preso entre dois perímetros

Imagine um hexágono regular inscrito num círculo. Os seus seis vértices tocam a circunferência, mas os lados retos cortam os arcos. O perímetro tem, por isso, de ser menor que a circunferência.

Agora desenhe outro hexágono regular em torno do mesmo círculo, com cada lado tangente a ele. Esse perímetro exterior tem de ser maior.

A lógica é imediata:

**perímetro do polígono interior < circunferência < perímetro do polígono exterior**

Se o círculo tiver diâmetro (d), dividir toda a desigualdade por (d) fornece limites inferior e superior para a razão entre circunferência e diâmetro — aquilo a que hoje chamamos π. Com apenas seis lados, a armadilha é larga. Em notação moderna, o hexágono regular inscrito dá um limite inferior de 3, enquanto o circunscrito dá um limite superior de cerca de 3,4641. Mas Arquimedes não parou aí.

Foi bissectando os ângulos relevantes e, na prática, duplicando o número de lados:

**6 → 12 → 24 → 48 → 96**

À medida que os lados ficavam mais curtos, ambos os perímetros abraçavam o círculo cada vez mais de perto. O interior subia em direção à circunferência; o exterior descia em direção a ela.

## Noventa e seis lados tornaram o intervalo surpreendentemente estreito

Com trigonometria moderna — que Arquimedes não possuía — o efeito é fácil de ver:

| Lados | Limite inscrito | Limite circunscrito |
|---:|---:|---:|
| 6 | 3,000000 | 3,464102 |
| 12 | 3,105829 | 3,215390 |
| 24 | 3,132629 | 3,159660 |
| 48 | 3,139350 | 3,146086 |
| 96 | 3,141032 | 3,142715 |

O verdadeiro π é aproximadamente 3,141593. Esta tabela é uma reconstrução moderna, não a notação de Arquimedes, mas torna a geometria muito clara. Cada duplicação aperta mais o número desconhecido. O cálculo grego preservado não apresenta estes valores decimais. Arquimedes trabalhava com razões, construções geométricas e estimativas racionais. Os seus limites finais, (223/71) e (22/7), são ligeiramente mais largos do que os perímetros ideais dos polígonos de 96 lados calculados hoje, porque o cálculo antigo também tinha de controlar aproximações de raízes quadradas sem as nossas ferramentas numéricas.

Isso não é uma fraqueza do método. Faz parte do feito.

## A parte mais difícil não era desenhar os polígonos

Uma figura com polígonos cada vez mais densos pode fazer o método parecer quase trivial: acrescentar lados até a forma se parecer com um círculo. Mas parecer-se não é demonstrar, e desenhar 96 lados não era o principal problema matemático. Arquimedes precisava de calcular como os comprimentos mudavam quando o número de lados era duplicado. Essas relações produziam repetidamente raízes quadradas. Por isso precisava de estimativas superiores e inferiores fiáveis para quantidades irracionais, além da geometria que ligava um polígono ao seguinte.

O cálculo preservado começa de forma célebre com limites para (√3), incluindo a desigualdade

[
265/153 < √3 < 1351/780.
]

Os dois limites podem ser verificados elevando inteiros ao quadrado: `265² = 70225 < 70227 = 3 × 153²`, enquanto `1351² = 1825201 > 1825200 = 3 × 780²`. Assim, a primeira fração é estritamente inferior a √3 e a segunda superior, sem conhecer a expansão decimal da raiz.

Depois, ao longo de uma cadeia de cálculos, tinha de conservar corretamente a direção de cada desigualdade. Se uma estimativa superior se tornasse acidentalmente demasiado baixa, ou uma inferior demasiado alta, o argumento deixaria de ser seguro: o limite superior tinha de permanecer acima da verdadeira quantidade e o inferior abaixo dela.

É por isso que *Medição do Círculo* não é apenas um exercício de aproximação. É um exercício de **controlo do erro**.

## Por que 22/7 não é “o valor de π de Arquimedes”

A fração (22/7) está tão ligada a Arquimedes que muitas vezes é apresentada como se ele tivesse afirmado

[
π = 22/7.
]

Isso inverte o significado do seu resultado.

Arquimedes demonstrou que

[
π < 22/7.
]

A fração é um **limite superior**, não uma igualdade. Do mesmo modo, (223/71) é um limite inferior.

Em decimais:

- (223/71 ≈ 3,140845)
- (π ≈ 3,141593)
- (22/7 ≈ 3,142857)

O intervalo inteiro tem apenas cerca de **0,002012** de largura, aproximadamente 0,064% de π. Para um cálculo feito com geometria grega, razões e raízes quadradas controladas à mão, é uma armadilha extraordinariamente estreita.

A largura do intervalo também pode ser confirmada **exatamente, sem decimais**: `22/7 − 223/71 = (1562 − 1561)/497 = 1/497`. O número 0,002012 é apenas a representação decimal arredondada dessa diferença racional exata.

O método de Arquimedes é, portanto, muito mais sofisticado do que memorizar 22/7. O ponto não é uma fração conveniente, mas saber **de que lado da verdade cada fração se encontra**.

## “Método da exaustão” é uma abreviatura útil — mas não a história toda

O cálculo de π é frequentemente descrito simplesmente como “método da exaustão”. A expressão é comum, mas pode esconder uma distinção importante. A *Medição do Círculo* que sobrevive contém apenas três proposições. Na primeira, Arquimedes demonstra um resultado sobre a **área** do círculo por meio de um argumento indireto de limites tradicionalmente chamado método da exaustão. A terceira contém a famosa **delimitação numérica da razão entre circunferência e diâmetro** com polígonos inscritos e circunscritos de até 96 lados. Ambas pertencem à tradição grega mais ampla de controlar magnitudes curvas com figuras poligonais, mas não são exatamente o mesmo procedimento.

Historiadores da matemática também observam que “método da exaustão” é uma designação posterior e pode ser enganadora se sugerir que Arquimedes retirava literalmente partes até nada restar. A demonstração antiga da área é um argumento geométrico indireto; o cálculo de π é uma sequência explícita de limites numéricos. Por isso, para o caso específico do 96-gono, é mais preciso falar em aproximação ou delimitação poligonal de Arquimedes.

## Uma reconstrução moderna mostra a ideia sem fingir ser matemática antiga

A lógica pode ser reproduzida com compasso, régua e calculadora, desde que se mantenham separados o cálculo moderno e a escrita antiga.

Desenhe um círculo com raio de 10 cm. Um hexágono regular inscrito tem seis lados de 10 cm, logo o seu perímetro é 60 cm. A circunferência tem de ser maior que 60 cm. Como o diâmetro é 20 cm,

[
π > 60/20 = 3.
]

Um cálculo trigonométrico moderno para o hexágono circunscrito dá um perímetro de cerca de 69,282 cm, portanto

[
π < 69,282/20 ≈ 3,4641.
]

Esse primeiro intervalo é fraco, mas é garantido. Repetindo a construção com 12, 24, 48 e 96 lados, a diferença encolhe rapidamente.

A demonstração não pretende reproduzir linha por linha o cálculo original de Arquimedes. Mostra a estrutura da ideia: **substituir uma medição curva difícil por duas medições retilíneas mais fáceis que se aproximam por lados opostos**.

## O texto sobrevivente é mais curto e mais estranho do que a lenda

*Medição do Círculo*, tal como sobrevive, é uma obra muito breve com apenas três proposições. A Mathematical Association of America, ao discutir a edição de John Wallis do século XVII, identifica exatamente esses três resultados preservados: uma relação entre a área do círculo e um triângulo retângulo, uma razão de áreas e os limites inferior e superior da razão entre circunferência e diâmetro.

Mas a história textual complica a imagem. Os estudiosos observaram que o texto grego preservado pode não representar a obra original completa. Autores posteriores citam resultados arquimedianos relacionados com a medição do círculo que não aparecem nas três proposições preservadas, e o texto passou durante séculos por cópias, comentários e traduções. Por isso são necessárias duas formas de cautela.

Podemos atribuir com confiança os famosos limites à tradição textual arquimediana. Devemos ser mais cuidadosos com uma data exata de composição, com a suposição de que a ordem preservada é original ou com a ideia de que cada passo intermédio chegou exatamente como Arquimedes o escreveu primeiro. Assim, **c. 250 a.C.** funciona melhor como marcador histórico aproximado do que como o ano em que “π foi descoberto”.

## Por que este cálculo ainda importa

O legado mais óbvio é numérico: Arquimedes produziu excelentes limites para π. O legado mais profundo é metodológico. Transformou um objeto difícil de medir diretamente num problema de quantidades que podiam ser calculadas e comparadas. Forçou a resposta desconhecida a permanecer entre duas respostas conhecidas. Controlou a direção de cada aproximação. E terminou com uma afirmação que dizia exatamente o que o cálculo justificava — nada mais.

Esse padrão vai muito além da geometria do círculo. Análise numérica, métodos intervalares, estimativas de erro e aproximação rigorosa dependem da mesma disciplina intelectual: um resultado aproximado torna-se muito mais poderoso quando se pode dizer **quanto pode estar errado e de que lado do valor verdadeiro se encontra**. Arquimedes não deu ao mundo o último algarismo decimal de π.

Deu-lhe algo mais duradouro: uma maneira de se aproximar de um número sem fingir que uma aproximação é exata.

## Fontes

- [Mathematical Association of America — Archimedes, as Translated by John Wallis](https://old.maa.org/press/periodicals/convergence/mathematical-treasure-archimedes-as-translated-by-john-wallis)
- [MacTutor — Archimedes and π](https://mathshistory.st-andrews.ac.uk/HistTopics/Archimedes_num_an/)
- [MacTutor — A history of Pi](https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/)
- [MacTutor — Archimedes biography](https://mathshistory.st-andrews.ac.uk/Biographies/Archimedes/)
- [University of Miami — Archimedes and Pi](https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf)
- [MAA Convergence — Gaussian Guesswork](https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_Gaussian_Guesswork_Polar_Coordinates_2021_11_07.pdf)
- [SCIAMVS — Measurement of the Circle in Arabic](https://open.metu.edu.tr/bitstream/handle/11511/112208/index.pdf)
