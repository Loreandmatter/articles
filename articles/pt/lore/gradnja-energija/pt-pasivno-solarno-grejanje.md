---
slug: "pt-pasivno-solarno-grejanje"
conceptId: "pasivno-solarno-grejanje"
title: "Aquecimento solar passivo: evidências, física da construção e limites práticos"
description: "Guia completo de aquecimento solar passivo: arquitetura grega de Olinto, física da massa térmica, atraso térmico, muro Trombe e controlo do sobreaquecimento estival."
excerpt: "O aquecimento solar passivo aproveita a geometria do edifício, envidraçados seletivos e massa térmica para captar calor invernal sem bombas mecânicas. Saiba por que mais vidro gera frequentemente maiores perdas."
coverImage: "/images/pt/lore/gradnja-energija/pt-pasivno-solarno-grejanje/cover.webp"
coverImageAlt: "Ilustração de projeto solar passivo"
legacyCategory: "energija"
era: "lore"
topic: "gradnja-energija"
subcategory: "grejanje-energija"
yearDisplay: "c. 430 a. C. · conjunto de evidências gregas do século V a. C. para habitações orientadas para o sol em Olinto e literatura coeva; não é data de invenção"
year: -430
region: "Europe"
country: "Greece"
originCountries: ["Greece"]
originBasis: "research-context"
originDisplay: "Grécia · c. 430 a. C. conjunto de evidências para arquitetura deliberadamente orientada ao sol · contexto direto mais antigo sustentável nas fontes; sem reivindicação de origem exclusiva"
originCanonical: true
language: "pt"
dateCreated: "2026-06-05T18:56:57.141Z"
dateUpdated: "2026-09-26T00:00:00.000Z"
featured: false
readTime: 12
tags: ["construção", "energia", "aquecimento solar passivo", "conforto térmico", "projeto de edifícios", "história", "evidências"]
gallery: []
related: []
video:
  youtubeId: "RxMDJINgbHc"
  title: "Aquecimento solar passivo — demonstração em vídeo"
  description: "O vídeo ilustra o aquecimento solar passivo; as filmagens, geometria do edifício, balanços térmicos e temperaturas não foram verificados de forma independente. O desempenho depende do clima, orientação, envidraçados, sombreamento, isolamento e inércia. Alterações estruturais exigem projeto de engenharia."
  url: "https://www.youtube.com/watch?v=RxMDJINgbHc"
sources:
  - title: "Fitzjohn & Wilson — Climate-responsive earthen architecture at Classical Olynthos"
    url: "https://www.tandfonline.com/doi/full/10.1080/00438243.2026.2680492"
  - title: "Perseus Digital Library — Prometheus Bound, lines 436–453"
    url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0010%3Acard%3D436"
  - title: "Perseus Digital Library — Xenophon, Memorabilia 3.8"
    url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D3%3Achapter%3D8"
  - title: "WBDG — Passive Solar Heating"
    url: "https://www.wbdg.org/resources/passive-solar-heating"
  - title: "U.S. DOE — Consumer Guide to Passive Solar Home Design"
    url: "https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf"
  - title: "NREL — Passive Solar Design Strategies: Guidelines for Home Builders"
    url: "https://www.nrel.gov/docs/legosti/old/17365.pdf"
  - title: "NREL — President Carter's Vision Helped Launch SERI and NREL"
    url: "https://www.nrel.gov/news/program/2024/president-carter-vision-helped-launch-seri-and-nrel.html"
---

<aside class="article-warning" role="note">
**Aviso de física da construção e sobreaquecimento:** O aquecimento solar passivo é uma estratégia integrada de conceção da envolvente do edifício e não uma garantia de «aquecimento gratuito». Instalar envidraçados desproporcionados sem a correspondente massa térmica nem sombreamento estival calculado causa pesadas perdas térmicas noturnas no inverno e sobreaquecimento insuportável no verão. A abertura de vãos ou adição de paredes pesadas altera as cargas estruturais e a higrotermia, exigindo projeto técnico de engenharia.
</aside>

O aquecimento solar passivo é a disciplina arquitetónica e científica que utiliza o próprio edifício como coletor solar, acumulador de calor e sistema de emissão radiante. Ao contrário dos sistemas solares térmicos ativos, um edifício estritamente passivo prescinde de bombas, ventiladores mecânicos, tubagens ou controladores eletrónicos para transferir o calor: funciona exclusivamente sob os princípios imutáveis da termodinâmica — radiação, condução, convecção natural e capacidade térmica volumétrica dos materiais de construção.

Contudo, o projeto passivo é frequentemente deturpado por simplificações erradas. O equívoco mais vulgar defende que «quanto maior a área envidraçada a sul, mais quente será a casa». Na física da construção, o vidro é o elo termicamente mais débil da envolvente. Sem uma massa térmica calculada para absorver o excedente solar diurno e sem um isolamento noturno eficaz, janelas excessivas transformam um compartimento numa estufa ao meio-dia e num frigorífico a meio da noite.

Uma arquitetura solar passiva de alto rendimento articula de forma inseparável cinco funções: **coletor (vão envidraçado), absorvedor, massa térmica, distribuição e controlo (sombreamento)**.

```
   VERÃO: Sol alto (bloqueado pela pala de beirado)           INVERNO: Sol baixo (penetra fundo nas divisões)
               \                                                        \
                \ [Pala de beirado / Avançado]                           \ [Raios solares de inverno]
                 \                                                        \
      ════════════╗                                            ════════════╗
                  ║                                                        ║
                  ║ [O vidro reflete                                       ║ [O vidro transmite
                  ║  os raios rasantes de verão]                           ║  os raios de incidência normal]
                  ║                                                        ║         │
                  ║                                                        ║         ▼
                  ║                                                        ║   [Massa térmica:
                  ║                                                        ║    laje e paredes]
                  ║                                                        ║   (Armazenamento de calor e
                  ║                                                        ║    irradiação noturna)
```

## Geometria solar: por que o vidro vertical é uma válvula natural

O funcionamento passivo assenta na mecânica celeste. No hemisfério norte, a altura do sol ao meio-dia solar ($\alpha$) varia drasticamente com as estações:
- Ao meio-dia no **solstício de inverno** (21 de dezembro), o sol desloca-se baixo no horizonte (entre $15^\circ$ e $25^\circ$ de altitude nas latitudes temperadas).
- Ao meio-dia no **solstício de verão** (21 de junho), o sol ascende até um ângulo íngreme (entre $60^\circ$ e $75^\circ$).

A diferença sazonal da altura solar favorece janelas voltadas a sul, mas o vidro **não funciona como válvula sazonal perfeita**. Clima, orientação, propriedades e sombreamento determinam o efeito.
1. O sol baixo de inverno pode penetrar profundamente nas divisões. O ângulo e o ganho dependem de latitude, hora, azimute da fachada e vidro, não de um valor universal.
2. O sol alto de verão é muitas vezes mais fácil de sombrear na fachada sul, mas não é verdade que a maior parte da radiação seja sempre refletida. Radiação difusa e sol da manhã e tarde também contam.
3. Num caso ideal com o sol frente à fachada, pode estimar-se a pala por $P=(H+G)/\tan\alpha$, sendo $H$ a altura da janela e $G$ o intervalo até à pala. Na prática é necessário considerar **ângulo de perfil solar**, azimute e simulações; a fórmula não garante sombra total no verão.

## Raízes clássicas: Olinto e a casa socrática (c. 430 a. C.)

A consideração da geometria solar na construção não é uma novidade contemporânea. Registos arqueológicos e literários da Grécia clássica do século V a. C. confirmam a aplicação deliberada de princípios solares à escala urbana.

Na cidade planeada de **Olinto, na Calcídica (norte da Grécia)**, reconstruída por volta de **432 a. C.** na colina norte, os urbanistas adotaram uma malha hipodâmica ortogonal rigorosa:
- Olinto possuía malha urbana planeada e tipos recorrentes de casas, mas **nem todas tinham igual orientação ou comportamento térmico**. Reconstruções de janelas e pisos superiores são incertas.
- A casa olynthiana típica (a casa de *pastas*) possuía um pátio interior (*aulē*) no extremo sul para acolher o sol de inverno.
- A norte do pátio estendia-se um alpendre coberto suportado por colunas (*pastas*), atrás do qual se abriam as salas principais da casa (*oikos*). No verão, o alpendre lançava uma sombra densa sobre os acessos, protegendo as paredes de adobe do sobreaquecimento; no inverno, os raios oblíquos entravam livremente sob as colunas para aquecer a casa.
- As paredes e aberturas variavam entre as casas de Olinto: **não está demonstrado que todos os muros norte fossem sem janelas**.

Xenofonte, em *Memoráveis* (3.8), comenta o sol de inverno nos alpendres a sul e a sombra de verão. Trata-se de **testemunho literário**, não medição de todas as habitações de Olinto.
O texto mostra conhecimento da exposição solar, mas não estabelece uma norma técnica moderna nem uma eficácia igual entre casas.

A tragédia *Prometeu Agrilhoado*, atribuída a Ésquilo, evoca saberes de construção; **não demonstra tecnicamente** orientação ou poupança de energia de casas concretas.

## As quatro estratégias principais de aquecimento solar passivo

As normas atuais do National Renewable Energy Laboratory (NREL) e do Whole Building Design Guide (WBDG) agrupam os sistemas passivos em quatro tipologias fundamentais:

```
[1. Ganho direto]          [2. Ganho indireto: Muro Trombe]   [3. Ganho isolado: Estufa adossada]
   Janela ──► Laje/Parede     Vidro ──► Muro ──► Divisão         Estufa ──► Muro ──► Divisão
  (Calor diurno,             (Atraso variável no muro,            (Zona tampão,
   encandeamento e perdas)    calor radiante uniforme)           uso polivalente)
```

### 1. Ganho solar moderado (*Sun-Tempering*)
A solução mais económica: um acréscimo moderado de envidraçados a sul (até 7–10% da área útil do pavimento) com redução dos vãos a norte, este e oeste. Utiliza a inércia térmica comum do edifício (rebocos e betonilhas convencionais) sem exigir reforços de fundação.

### 2. Ganho direto (*Direct Gain*)
A radiação solar atravessa diretamente os envidraçados a sul e banha a massa térmica exposta — como um pavimento de betão revestido a cerâmica escura ou paredes divisórias pesadas de tijolo maciço ou pedra.
- **Vantagens:** Aquecimento imediato do ar diurno e alto rendimento energético.
- **Inconvenientes:** Encandeamento visual (*glare*), descoloração de móveis por radiação UV e risco de sobreaquecimento durante o dia se a área de vidro for excessiva face à massa disponível.

### 3. Ganho indireto: O muro Trombe
Um muro Trombe utiliza alvenaria maciça atrás de vidro exterior. Félix Trombe e Jacques Michel desenvolveram modelos modernos no século XX, após antecedentes como a patente de Edward Morse de 1881. Espessura e caixa de ar dependem do projeto.
- Uma superfície escura pode aumentar a absorção, mas **mais de 90%** não é valor universal; acabamento, vidro e incidência modificam o resultado.
- **Atraso térmico:** O calor difunde-se no muro, não viaja a uma velocidade constante de 2–3 cm/h. O atraso depende de **difusividade, espessura, material e ciclo diário**. É possível haver várias horas de atraso, sem garantir 6–8 h para 30 cm.
- **Aberturas, quando existem:** Muros Trombe ventilados podem circular ar durante o dia; à noite exigem fecho ou prevenção de fluxo inverso. **Existem também versões sem ventilação.**

### 4. Ganho isolado (Estufa ou marquise envidraçada)
Uma marquise ou estufa encostada à fachada sul. O calor acumula-se nesse volume e passa para o interior da habitação através da parede divisória maciça ou por portas de comunicação. Atua como colchão térmico amortecedor das perdas exteriores.

## Física da massa térmica: profundidade útil e capacidade de acumulação

A massa térmica não se resume a qualquer peso estático: o seu efeito está condicionado pela difusividade térmica dos materiais:

- **Capacidade térmica volumétrica:** $C_v=\rho c_p$ em J/(m³K). Valores para água, betão, tijolo e terra variam com densidade, humidade e composição.
- **Profundidade de resposta diária:** A difusão térmica apresenta escala $\delta=\sqrt{2a/\omega}$ num ciclo sinusoidal. **10–15 cm** pode servir de referência, mas não é limite rígido universal onde o resto deixa de armazenar calor.
- **Revestimentos:** Alcatifas e bases isolantes reduzem as trocas com pavimentos maciços, mas não anulam toda a acumulação. É preciso equilibrar superfície, isolamento e conforto.

## Desempenho dos envidraçados: ganhos solares vs. perdas noturnas

O balanço térmico de uma janela rege-se pela equação:
$$\dot Q_{\text{janela}}\approx A[\mathrm{SHGC}\,I_{\text{plano}}-U(T_i-T_e)]\quad[\mathrm{W}]$$

- **SHGC ou fator g:** Fração da energia solar que entra pelo vidro (0–1). O valor adequado depende de clima, orientação, sombra e necessidade de arrefecimento; não é sempre preferível um valor alto.
- **Coeficiente U:** A transmissão térmica da **janela completa** é dada em W/(m²K). Diferencie $U_g$ do vidro de $U_w$ da janela e consulte os dados certificados do produto.
- **Âmbito da equação:** O modelo estima o **fluxo de calor instantâneo**, não a energia anual. Sombras, caixilhos, infiltração de ar, ganhos internos e horários precisam de análise.

## Diagnóstico de problemas em edifícios solares passivos

| Sintoma detetado | Causa física provável | Medida técnica de correção |
| --- | --- | --- |
| **Divisão sufocante ao meio-dia e gelada a meio da noite** | Excesso de vidro sem massa térmica exposta correspondente | Reduzir vãos ou aplicar pavimento cerâmico escuro sobre laje de betão |
| **A casa perde mais calor no inverno do que aquele que capta** | Janelas com valor U elevado e infiltrações de ar nas juntas | Substituir por caixilharias Low-E com árgon e vedar juntas |
| **Sobreaquecimento estival** | Causas possíveis: sombra exterior insuficiente, vidros a poente, ventilação e cargas internas | Dimensionar proteção pelo perfil solar e avaliar estores exteriores e ventilação |
| **O sol bate no chão, mas a divisão arrefece à noite** | Laje isolada termicamente por tapetes ou sem isolamento inferior | Retirar tapetes da área solar; isolar termicamente a laje na periferia |

## História contemporânea: das crises do petróleo ao SERI e NREL (1977–1991)

Embora a arquitetura vernacular tenha aplicado estas noções empiricamente ao longo de séculos, a sua sistematização matemática e termodinâmica desenvolveu-se após as crises energéticas dos anos 1970:
- O Solar Energy Research Institute (**SERI**) dos Estados Unidos foi criado em **1977** sob a administração de Jimmy Carter.
- O **SERI**, fundado em 1977, contribuiu para investigação e métodos solares, mas não criou todos os primeiros cálculos de carga térmica da construção.
- Em **1991**, o centro foi elevado a laboratório nacional e rebatizado como **NREL (National Renewable Energy Laboratory)**.

O padrão *Passivhaus* teve evolução e critérios próprios. Os ganhos passivos podem ajudar, mas **não constituem a sua única base**.

## Conclusão

O aquecimento solar passivo não é um artifício decorativo nem uma justificação para criar paredes envidraçadas desmesuradas. É a relação disciplinada entre a geometria da construção, a física dos materiais e a mecânica do Sol:
- captar sol baixo de inverno em superfícies térmicas adequadas, cuja profundidade ativa varia conforme material e ciclo;
- libertar o calor acumulado à noite com atraso térmico por radiação suave;
- limitar ganhos estivais com sombra calculada para o local, incluindo medidas para janelas a nascente e poente;

Em conjunto com isolamento e estanquidade, estes princípios podem reduzir consumo, mas não garantem autorregulação nem poupança fixa sem cálculo do edifício.

## Fontes

- [Fitzjohn & Wilson — Climate-responsive earthen architecture at Classical Olynthos](https://www.tandfonline.com/doi/full/10.1080/00438243.2026.2680492)
- [Perseus Digital Library — Prometheus Bound, lines 436–453](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0010%3Acard%3D436)
- [Perseus Digital Library — Xenophon, Memorabilia 3.8](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0208%3Abook%3D3%3Achapter%3D8)
- [WBDG — Passive Solar Heating](https://www.wbdg.org/resources/passive-solar-heating)
- [U.S. DOE — Consumer Guide to Passive Solar Home Design](https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf)
- [NREL — Passive Solar Design Strategies: Guidelines for Home Builders](https://www.nrel.gov/docs/legosti/old/17365.pdf)
- [NREL — President Carter's Vision Helped Launch SERI and NREL](https://www.nrel.gov/news/program/2024/president-carter-vision-helped-launch-seri-and-nrel.html)
