---
slug: "pt-forno-solar"
conceptId: "sunceva-pec"
title: "Forno solar de caixa: física do invólucro térmico, materiais e construção"
description: "Como projetar, construir e testar um forno solar de caixa eficiente (hot box): termodinâmica da armadilha de calor, temperatura de estagnação, isolamento atóxico e ensaio ASAE S580.1."
excerpt: "Um forno solar de caixa retém calor solar por efeito de estufa e isolamento térmico. Saiba por que o esferovite contamina os alimentos, como o vidro duplo reduz perdas e como medir a potência real."
coverImage: "/images/pt/lore/gradnja-energija/pt-forno-solar/cover.webp"
coverImageAlt: "Forno solar de caixa isolado com cobertura envidraçada e refletor ajustável sob sol direto"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
year: 1767
yearDisplay: "1767 · contexto suíço documentado de caixa solar térmica"
region: "Europe"
country: "Switzerland"
originDisplay: "Suíça · experiências documentadas de de Saussure com uma caixa solar térmica; não é uma alegação de origem única para todos os fogões solares"
originBasis: "documented-context"
originCountries: ["Switzerland"]
originCanonical: true
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-11-04T00:00:00.000Z"
featured: false
readTime: 11
tags: ["construção", "energia", "métodos tradicionais", "cozinha solar", "forno solar", "história", "segurança alimentar"]
gallery: []
related: ["solarni-sporet-za-kuvanje"]
howToHeading: "Construção passo a passo, verificação dos materiais e ensaio indicativo com água"
video:
  youtubeId: "hOOs0TB6F3Y"
  title: "Forno solar — demonstração em vídeo"
  description: "Vídeo associado a um forno solar de caixa; equipamento, preparação, temperaturas e resultados não foram verificados de forma independente. Vidro, recipientes e vapor podem causar queimaduras, enquanto vento e nuvens alteram o aquecimento. A segurança alimentar exige termómetro e temperaturas internas adequadas a cada alimento; o vídeo não as comprova."
  url: "https://www.youtube.com/watch?v=hOOs0TB6F3Y"
sources:
  - title: "U.S. Department of Energy / EERE — The History of Solar"
    url: "https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf"
  - title: "Solar Cookers International — Solar Cookers: How to Make, Use and Enjoy"
    url: "https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf"
  - title: "University of Central Florida, Florida Solar Energy Center — Solar Cookers"
    url: "https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/"
  - title: "Solar Energy — Evaluation of Performance of Household Solar Cookers"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/"
  - title: "USDA FSIS — Safe Minimum Internal Temperature Chart"
    url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart"
  - title: "ASAE S580.1 — Testing and Reporting Solar Cooker Performance"
    url: "https://www.solarcookers.org/files/7814/2422/1265/ASAE-standard-s-5801-aug13.pdf"
  - title: "Solar Cookers International — Approved construction materials and insulation"
    url: "https://www.solarcookers.org/files/7914/5687/8521/How_to_make_use_understand_English_Update.pdf"
---

<aside class="article-warning" role="note">
**Avisos críticos de segurança: pirólise de materiais sintéticos, queimaduras térmicas e choque térmico do vidro:**
1. **Isolamentos e colas sensíveis ao calor:** Evite EPS/XPS, espumas PU não avaliadas e colas comuns de construção nas superfícies internas quentes. Alguns materiais amolecem ou libertam vapores quando aquecidos, dependendo da composição e da temperatura. Escolha materiais adequados à temperatura de serviço e mantenha o isolamento separado dos alimentos.
2. **Revestimentos e segurança alimentar:** Não use tintas comuns em spray nem revestimentos de construção sem aprovação no interior quente. Prefira chapa metálica adequada, sem tinta, e recipientes escuros próprios para calor. A designação tinta para churrasco ou um aquecimento a vazio a 200 °C não garantem adequação junto dos alimentos nem eliminação de resíduos; siga as instruções do fabricante.
3. **Choque térmico e estilhaçamento do vidro:** Nunca salpique água fria sobre o vidro aquecido nem utilize vidro de janela fino com tensões residuais. Instale vidro temperado solar com baixo teor de ferro de 3,2 mm a 4,0 mm. Use sempre luvas térmicas de forno: o recipiente, a grelha e a face interior do vidro ultrapassam com frequência os 140 °C.
</aside>

Este artigo concentra-se no forno solar de caixa isolada. Para comparar modelos de painel e parabólicos e escolher recipientes, consulte [Forno solar para cozinhar](/pt/lore/construcao-energia/pt-forno-solar-para-cozinhar/).

Um forno solar de caixa (historicamente denominado *hot box*) é uma armadilha térmica passiva de alta eficiência. Ao contrário dos concentradores parabólicos que exigem seguimento solar constante e criam riscos graves de lesões oculares por reflexão concentrada, o forno de caixa funciona de modo muito semelhante a um forno de cozinha tradicional. Acumula a radiação solar direta e difusa, eleva progressivamente a temperatura interior e permite cozer pão, estufar carnes e cozinhar leguminosas sem perigo de queimar os alimentos.

Um forno solar de caixa pode atingir 120–160 °C em condições favoráveis, mas este intervalo não é garantido nem representa um requisito universal para cozinhar em segurança. A segurança depende da temperatura no centro de cada alimento, dos tempos de exposição e do desempenho real do forno.

## Física da retenção de calor: Temperatura de estagnação

Quando um forno de caixa fechado e vazio é colocado sob luz solar direta, estabelece-se no seu interior um regime térmico de equilíbrio estacionário. A temperatura da câmara sobe até que a potência solar absorvida compense com exatidão as perdas térmicas globais através do invólucro para a atmosfera.

Esta temperatura máxima de equilíbrio é designada **temperatura de estagnação ($T_{\text{stag}}$)**:

$$T_{\text{stag}} = T_{\text{amb}} + \frac{I \cdot C_{\text{opt}} \cdot \eta_0}{U_L}$$

em que:
- $I$ representa a irradiação solar direta no plano de abertura ($\text{W/m}^2$, habitualmente $750\text{--}900\text{ W/m}^2$),
- $C_{\text{opt}}$ é o fator de concentração ótica efetivo ($C_{\text{opt}} = \frac{A_{\text{abertura}} + A_{\text{refl}} \cdot \rho \cdot \cos\theta}{A_{\text{absorvedor}}} \approx 1{,}5\text{--}2{,}2$),
- $\eta_0$ é o rendimento ótico do conjunto (${\eta_0} = \tau_{\text{vidro}} \cdot \alpha_{\text{absorvedor}} \approx 0{,}80 \cdot 0{,}92 \approx 0{,}74$),
- $U_L$ é o coeficiente global de perdas térmicas do invólucro ($\text{W/(m}^2\cdot\text{K)}$),
- $T_{\text{amb}}$ é a temperatura do ar ambiente ($^\circ\text{C}$).

A diretriz de engenharia é indiscutível: para atingir temperaturas de cozedura eficazes ($T_{\text{stag}} > 140\,^\circ\text{C}$), a prioridade fundamental não consiste em acrescentar refletores descomunais, mas sim em **reduzir drasticamente o coeficiente de perda global ($U_L$)**.

```
              FLUXOS TÉRMICOS NUM FORNO SOLAR DE CAIXA

                 Radiação solar de onda curta (λ = 0,3–2,5 µm)
                      \                 |                 /
                       \   Refletor     |                /
                        \  (ρ ≈ 0,85)   |               /
                         \              |              /
      +-------------------v-------------v-------------v-------------------+
      | Vidro duplo (Retém radiação infravermelha longa, λ = 8–15 µm)     |
      | [Caixa de ar de 12–15 mm: Trava a convecção, reduz perdas]        |
      +-------------------------------------------------------------------+
      |                                                                   |
      |   Câmara interior / Ar aquecido                                   |
      |   +-----------------------------------------------------------+   |
      |   | Panela de aço esmaltado preto mate (α ≥ 0,92)             |   |
      |   | Aquecimento sensível do alimento: Q = M·Cp·ΔT             |   |
      |   +-----------------------------------------------------------+   |
      |   ================ BASE METÁLICA PRETO MATE ================= |
      +-------------------------------------------------------------------+
      | ISOLAMENTO ESPESSO: Lã de rocha / Cortiça natural (50–75 mm)      |
      | Baixa condutividade k ≤ 0,04 W/(m·K) -> Minimiza perdas na base   |
      +-------------------------------------------------------------------+
```

### Análise das vias de perda do invólucro ($U_L$)

As perdas térmicas dividem-se em três vias fundamentais:

$$U_L = \frac{U_{\mathrm{top}}A_{\mathrm{top}} + U_{\mathrm{bottom}}A_{\mathrm{bottom}} + U_{\mathrm{edges}}A_{\mathrm{edges}}}{A_{\mathrm{ref}}}$$

Os coeficientes parciais de perdas devem ser ponderados pelas áreas e referidos a uma superfície comum (aqui $A_{\mathrm{ref}}$, área absorvedora). Trata-se de uma aproximação estacionária simplificada.

1. **Perdas pelo vidro:** Radiação e convecção podem contribuir bastante, mas a fração depende das áreas, vidro, isolamento, juntas e vento; 60–70 % não é universal.
   - **Vidro simples:** Apresenta um coeficiente de perda muito elevado ($U \approx 5{,}5\text{ W/(m}^2\cdot\text{K)}$). Sob brisa fraca ou tempo ameno, raramente consegue ultrapassar 100 °C.
   - **Vidro duplo com caixa de ar adequada:** Pode reduzir perdas através da tampa. O resultado e a temperatura final dependem do vidro, espaçamento, vedantes, sol e vento; atingir 140–160 °C não é garantido.
2. **Perdas por condução na base e nas paredes laterais ($U_{\text{base}} + U_{\text{laterais}}$):** São governadas pela espessura e condutividade térmica do isolamento:

   $$U = \frac{k}{d_{\text{isolamento}}}$$

   Para uma camada isolante de 60 mm com $k \approx 0{,}038\text{ W/(m}\cdot\text{K)}$, o modelo simplificado de uma camada dá $U_{\mathrm{camada}} \approx 0{,}63\text{ W/(m}^2\cdot\text{K)}$. Não é o coeficiente global medido do forno: pontes térmicas, juntas, radiação, resistências superficiais e fugas de ar também contam.

## Ótica do envidraçamento e a armadilha de radiação infravermelha

O vidro atua como uma válvula ótica seletiva:
- **Radiação solar incidente de onda curta ($\lambda = 0{,}3\text{--}2{,}5\ \mu\text{m}$):** O vidro temperado solar de baixo teor em ferro transmite mais de 88 % da energia solar incidente para o interior da câmara.
- **Conversão térmica no absorvedor:** A luz solar atinge a chapa de fundo e a panela escura, cuja absortância térmica é de $\alpha \ge 0{,}92$.
- **Radiação infravermelha térmica de onda longa ($\lambda \approx 8\text{--}15\ \mu\text{m}$):** O vidro silicatado comum deixa passar pouca radiação direta nesta faixa. Absorve uma parte considerável e depois emite calor **para o interior e para o exterior**, não devolvendo automaticamente 95% à câmara. O vidro também reduz as trocas de ar, sem eliminar perdas térmicas.
- **Coberturas plásticas:** Película PE comum não substitui automaticamente vidro adequado a altas temperaturas. A transmissão IR e estabilidade variam com material e espessura; não existe perda fixa comprovada de 70 %. Use materiais aptos.

## Engenharia de materiais: Segurança sanitária e resistência térmica

A escolha criteriosa dos componentes garante salubridade e longevidade operacional:

1. **Caixa exterior:** Contraplacado marítimo de 10–12 mm, painéis OSB hidrófugos ou chapa metálica quinada para assegurar integridade estrutural perante a intempérie.
2. **Caixa interior:** Chapa de alumínio puro de 0,8 mm ou aço galvanizado para distribuir homogeneamente o calor na base.
3. **Isolamento térmico:**
   - **Autorizados:** Mantas de lã de rocha mineral sem aglutinantes fenólicos ($>50\text{ kg/m}^3$), aglomerado de cortiça expandida pura, perlita expandida ou cartão canelado grosso multicamada limpo.
   - **Terminantemente proibidos:** Poliestireno expandido (esferovite / isopor), poliestireno extrudido (XPS), espumas expansivas de poliuretano e isolamentos elastoméricos de tubagem.
4. **Vedantes da tampa:** Devem reter o ar quente sem ressecar nem aderir ao vidro. Empregue **vedantes tubulares de silicone alimentar** testados até 250 °C ou feltro espesso de lã de ovelha natural. As fitas de borracha ou esponja de poliuretano para janelas derretem e libertam odores acima de 80 °C.
5. **Refletor auxiliar:** Tampa basculante de contraplacado forrada com chapa de alumínio anodizado espelhado (tipo Alanod Miro com refletividade $>85\%$) ou folha grossa de alumínio perfeitamente esticada sem vincos.

## Construção passo a passo, verificação dos materiais e ensaio indicativo com água

1. **Dimensionamento segundo a panela:** Meça o tacho de cozedura (uma caçarola oval de aço esmaltado preto mate de 3 a 4 litros com tampa pesada é o padrão ideal). Dimensione a câmara interior deixando apenas 5 a 10 cm de folga perimétrica. Um volume excessivo dilata as superfícies de dissipação e retarda o aquecimento.
2. **Montagem das duas caixas:** Fabrique o caixote interior e exterior assegurando uma cavidade uniforme de 50 a 75 mm de isolamento no fundo e em todos os quatro lados.
3. **Aplicação do isolamento:** Preencha o vão firmemente com lã de rocha ou placas de cortiça. Elimine todas as pontes térmicas: a caixa interior de metal não deve contactar diretamente com a madeira exterior (utilize espaçadores de madeira nobre ou silicone).
4. **Instalação do absorvedor e vedante:** Utilize um revestimento metálico interior adequado sem tinta e recipientes escuros resistentes ao calor como absorvedores; não aplique tintas comuns para fogões ou sprays no compartimento quente. Monte uma junta compatível com a temperatura de trabalho segundo o fabricante.
5. **Fabrico do caixilho de vidro duplo:** Construa um caixilho de madeira que receba duas placas de vidro temperado com baixo teor em ferro de 3,2 mm, afastadas por um perfil separador de 12–15 mm. Sele todo o perímetro com mástique de silicone neutro para altas temperaturas.
6. **Instalação do refletor regulável:** Fixe a tampa refletora com uma dobradiça contínua de piano na face traseira. Coloque braços de suporte ranhurados com porcas de orelhas para travar a inclinação entre 60° e 110° em relação ao vidro.
7. **Verificação dos materiais e odores:** Teste o forno vazio ao ar livre e sob vigilância, observando a temperatura e cheiros invulgares. Não tente tornar tintas ou colas impróprias seguras com uma suposta queima preliminar. Se houver odor químico, suspenda a utilização e substitua os materiais suspeitos.
8. **Verificação da temperatura:** Registe regularmente a temperatura da câmara vazia com termómetro adequado, juntamente com hora, sol e condições meteorológicas. Não há obrigação universal de ultrapassar 120 °C em 45 minutos ou estabilizar em 140–155 °C.
9. **Exemplo de aquecimento de água (não constitui o ensaio completo ASAE S580.1):** Meça, por exemplo, quanto tempo 2,0 kg de água demoram a passar de 20 °C a 80 °C ($\Delta T = 60\,^\circ\text{C}$). O ensaio ASAE exige intervalos de medição, valores de irradiância e outras condições controladas.

   $$\dot{Q} = \frac{2{,}0\text{ kg} \cdot 4186\text{ J/(kg}\cdot\text{K)} \cdot 60\text{ K}}{\Delta t\text{ (segundos)}}$$

   Se essa subida demorar efetivamente 90 a 120 minutos, o cálculo fornece cerca de 70–93 W de **potência térmica média não normalizada** transferida para a água. Não representa potência ASAE padronizada nem rendimento garantido.
10. **Cozedura com monitorização de temperatura interna:** Mantenha o vidro fechado; aponte a caixa para o sol a cada 60 a 90 minutos. Ao preparar carnes, confirme a temperatura no centro térmico com um termómetro digital ($>74\ ^\circ\text{C}$ para aves, $>71\ ^\circ\text{C}$ para carnes picadas).

## Diagnóstico de problemas operacionais

| Sintoma | Causa principal | Resolução técnica |
| --- | --- | --- |
| **O forno não atinge 100 °C em dia de céu limpo** | Perdas elevadas pelo topo com vidro simples, vedante danificado ou isolamento húmido. | Converter para vidro duplo com espaçamento de 12–15 mm; substituir o vedante de silicone; deixar secar o isolamento por completo. |
| **Condensação abundante na face interna do vidro** | Tampa da panela com folga; o vapor em fuga condensa no vidro frio e reflete a radiação solar. | Utilizar panela de bordo retificado com tampa estanque pesada; secar o vidro com um pano seco antes de reiniciar. |
| **A comida tem cheiro químico ou a plástico** | Isolamentos, colas ou tintas podem ser inadequados para calor. | Suspender a utilização, rejeitar os alimentos afetados e substituir materiais suspeitos. Não tentar torná-los seguros por nova queima a seco. |
| **O refletor abana ou perde o ângulo com o vento** | Parafusos de dobradiça frouxos ou fixação deficiente do braço de ajuste. | Instalar braços metálicos com ranhura de aperto firme com porca de orelhas ou cavilhas de bloqueio. |
| **O vidro quebra subitamente sem choque mecânico** | Choque térmico por contacto com água fria ou fissuração por tensões num vidro comum não temperado. | Substituir por vidro solar temperado com baixo teor em ferro de 3,2 mm assente sobre leito elástico de silicone. |

## Evolução histórica: Do cajão quente de de Saussure (1767) aos fornos solares modernos

A fundamentação científica do forno solar de caixa surgiu em **1767 em Genebra, na Suíça**.

O físico e naturalista genebrino **Horace-Bénédict de Saussure**, professor na Academia de Genebra, construiu a primeira caixa térmica documentada (*hot box*) para averiguar o poder térmico da radiação solar em diferentes altitudes dos Alpes. O aparelho era composto por cinco caixas encaixadas de madeira de pinho, isoladas com cortiça moída e cobertas superiormente por três camadas de placas de vidro. De Saussure mediu na sua câmara temperaturas até **110 °C**, constatando que a energia armazenada era suficiente para ferver água e cozinhar fruta e carne.

As experiências de de Saussure inspiraram no século XIX o astrónomo britânico Sir John Herschel, que recorreu a uma caixa térmica semelhante na sua expedição ao Cabo da Boa Esperança na década de 1830 para cozer carne e ovos ao sol da África do Sul.

No final do século XX, entidades como a *Solar Cookers International* e pioneiras como Barbara Kerr e Sherry Cole sistematizaram modelos de baixo custo em cartão canelado e folha de alumínio. Converteram a experiência laboratorial de 1767 numa tecnologia humanitária de alcance global, travando a desflorestação e assegurando cozedura limpa em regiões com abundante radiação solar.

## Fontes

- [U.S. Department of Energy / EERE — *The History of Solar*](https://www1.eere.energy.gov/solar/pdfs/solar_timeline.pdf)
- [Solar Cookers International — *Solar Cookers: How to Make, Use and Enjoy*](https://www.solarcookers.org/application/files/4715/5778/9440/SCI_How_to_Make_Use_and_Enjoy.pdf)
- [University of Central Florida, Florida Solar Energy Center — *Solar Cookers*](https://energyresearch.ucf.edu/education/k-12/resources/solar-cookers/)
- [*Solar Energy* — Evaluation of Performance of Household Solar Cookers](https://pmc.ncbi.nlm.nih.gov/articles/PMC7529108/)
- [USDA FSIS — Safe Minimum Internal Temperature Chart](https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart)
- [ASAE S580.1 — Testing and Reporting Solar Cooker Performance](https://www.solarcookers.org/files/7814/2422/1265/ASAE-standard-s-5801-aug13.pdf)
- [Solar Cookers International — Construction materials and insulation guidance](https://www.solarcookers.org/files/7914/5687/8521/How_to_make_use_understand_English_Update.pdf)
