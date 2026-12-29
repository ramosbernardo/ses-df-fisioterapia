import { DiscursiveCase, DiscursiveCriterion } from '../types/edital';

// Prova discursiva (P3): texto de até 30 linhas, tema comum a todas as especialidades, 30 pontos (item 10 do edital).
// Nota = NC − 6 × NE ÷ TL (NC: conteúdo; NE: erros de língua; TL: linhas escritas).
// O edital inclui "a apresentação e a estrutura textuais" na NC, sem dizer quanto valem. O valor de 1,50 e os
// conceitos de cada aspecto seguem a prova discursiva do Cebraspe para a SESAU/AL, aplicada em 1º/11/2026.
function criterios(labels: readonly [string, string, string]) {
  return Object.freeze({
    conteudoMax: 30 as const,
    items: Object.freeze<DiscursiveCriterion[]>([
      Object.freeze({
        id: 'estrutura',
        label: 'Apresentação e estrutura textual',
        maxPoints: 1.5,
        description:
          'Letra legível, respeito às margens, parágrafos marcados e ideias organizadas em introdução, desenvolvimento e conclusão. O edital não informa o peso; 1,5 ponto é o que o Cebraspe usou na SESAU/AL em 2026.',
      }),
      ...labels.map(
        (label, i): DiscursiveCriterion =>
          Object.freeze({
            id: `c${i + 1}`,
            label,
            maxPoints: 9.5,
            description:
              'Zero: não abordou. Até um terço: superficial ou genérico. Até dois terços: pouco articulado ou incompleto. Nota máxima: preciso, completo e ligado ao tema.',
          })
      ),
    ]),
  });
}

function comando(tema: string) {
  return `Considerando que o texto apresentado tem caráter unicamente motivador, redija um texto dissertativo, em até 30 linhas, acerca do tema “${tema}”, abordando os aspectos a seguir:`;
}

const ESTRUTURA = Object.freeze([
  'Introdução (3 a 4 linhas): apresente o tema e a ideia central.',
  'Desenvolvimento (um parágrafo por aspecto, cerca de 7 linhas cada), na ordem em que os aspectos foram pedidos.',
  'Conclusão curta (2 a 3 linhas), retomando a ideia central. O que passar da linha 30 não é corrigido.',
]);

export const DISCURSIVE_CASES: readonly DiscursiveCase[] = Object.freeze([
  {
    id: 'ses-disc-01',
    title: 'Envelhecimento da população e organização do SUS',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '5.4', '5.5']),
    scenario:
      'Segundo o Censo 2022, o Brasil tinha 22,2 milhões de pessoas com 65 anos ou mais, 10,9% da população, número 57,4% maior que o de 2010. Esse envelhecimento muda o perfil de adoecimento e aumenta a procura por cuidado contínuo, o que exige novas formas de organizar os serviços públicos de saúde.',
    commandText: comando('Envelhecimento da população e organização do SUS'),
    maxLines: 30 as const,
    subtasks: Object.freeze([
      {
        letter: 'A' as const,
        prompt: 'Explique como o envelhecimento altera as necessidades de saúde da população.',
        expectedAnswer:
          'Aumentam as condições crônicas, a multimorbidade e a perda funcional. A demanda deixa de ser só por episódios agudos e passa a exigir acompanhamento contínuo.',
        keyPoints: Object.freeze(['Condições crônicas e multimorbidade', 'Perda funcional e dependência', 'Cuidado contínuo']),
      },
      {
        letter: 'B' as const,
        prompt: 'Discuta o papel da atenção primária nesse cenário.',
        expectedAnswer:
          'A atenção primária coordena o cuidado, acompanha a pessoa ao longo do tempo, previne agravos e quedas, visita domicílios e articula a rede.',
        keyPoints: Object.freeze(['Coordenação do cuidado', 'Prevenção e promoção', 'Atendimento domiciliar e articulação da rede']),
      },
      {
        letter: 'C' as const,
        prompt: 'Apresente duas medidas para preservar a autonomia da pessoa idosa.',
        expectedAnswer:
          'São exemplos: grupos de exercício e prevenção de quedas, apoio a cuidadores, adaptação de ambientes e acesso à reabilitação e à tecnologia assistiva.',
        keyPoints: Object.freeze(['Duas medidas distintas', 'Relação clara de cada medida com a autonomia']),
      },
    ]),
    criterios: criterios([
      'A — Mudança nas necessidades de saúde',
      'B — Papel da atenção primária',
      'C — Duas medidas de autonomia',
    ]),
    estruturaSugerida: ESTRUTURA,
    errosComuns: Object.freeze([
      'Tratar velhice como sinônimo de doença.',
      'Citar medidas sem explicar como elas preservam a autonomia.',
    ]),
    fontes: Object.freeze([
      {
        label: 'IBGE, Censo 2022: número de pessoas com 65 anos ou mais cresceu 57,4% em 12 anos (Agência Gov, 27/10/2023)',
        url: 'https://agenciagov.ebc.com.br/noticias/202310/censo-2022-numero-de-idosos-na-populacao-do-pais-cresceu-57-4-em-12-anos',
      },
    ]),
  },
  {
    id: 'ses-disc-02',
    title: 'Saúde digital e proteção de dados',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '6.3', '5.6']),
    scenario:
      'Prontuários eletrônicos, teleatendimento e inteligência artificial ampliam a capacidade dos serviços de saúde, mas aumentam o volume de dados sensíveis em circulação.',
    commandText: comando('Saúde digital e proteção de dados'),
    maxLines: 30 as const,
    subtasks: Object.freeze([
      {
        letter: 'A' as const,
        prompt: 'Apresente dois benefícios da saúde digital para os usuários do SUS.',
        expectedAnswer:
          'São exemplos: acesso a profissionais a distância, histórico compartilhado entre serviços, menos exames repetidos e apoio à vigilância e ao planejamento.',
        keyPoints: Object.freeze(['Dois benefícios distintos', 'Relação com o usuário do SUS']),
      },
      {
        letter: 'B' as const,
        prompt: 'Discuta os riscos do tratamento inadequado de dados de saúde.',
        expectedAnswer:
          'Dados de saúde são sensíveis. Vazamentos e acessos indevidos podem gerar discriminação, fraude, constrangimento e perda de confiança nos serviços.',
        keyPoints: Object.freeze(['Dado de saúde como dado sensível', 'Consequências para o titular', 'Perda de confiança']),
      },
      {
        letter: 'C' as const,
        prompt: 'Indique medidas que o poder público e os profissionais devem adotar.',
        expectedAnswer:
          'O poder público deve investir em segurança, controle de acesso, capacitação e inclusão digital. Os profissionais devem acessar só o necessário, proteger senhas e manter sigilo.',
        keyPoints: Object.freeze(['Medida do poder público', 'Medida dos profissionais']),
      },
    ]),
    criterios: criterios([
      'A — Dois benefícios',
      'B — Riscos do tratamento inadequado',
      'C — Medidas do poder público e dos profissionais',
    ]),
    estruturaSugerida: ESTRUTURA,
    errosComuns: Object.freeze([
      'Ignorar a exclusão digital de parte da população.',
      'Falar só de tecnologia e esquecer a conduta do servidor.',
    ]),
    fontes: Object.freeze([
      {
        label: 'Lei nº 13.709/2018 (LGPD), art. 5º, II: dado referente à saúde é dado pessoal sensível',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
      },
    ]),
  },
  {
    id: 'ses-disc-03',
    title: 'Eventos climáticos extremos e preparação dos serviços de saúde',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '5.1', '5.6']),
    scenario:
      'O verão de 2026-2027 começou sob a influência de um El Niño forte, com previsão de calor excessivo no centro-norte do país e de chuvas intensas no centro-sul. Em junho de 2026, o Ministério da Saúde lançou um plano de R$ 9,8 bilhões, com metas até 2035, para preparar o SUS para eventos climáticos extremos. A Organização Mundial da Saúde estima cerca de 250 mil mortes adicionais por ano no mundo, na década de 2030, em razão da mudança do clima.',
    commandText: comando('Eventos climáticos extremos e preparação dos serviços de saúde'),
    maxLines: 30 as const,
    subtasks: Object.freeze([
      {
        letter: 'A' as const,
        prompt: 'Explique como os eventos climáticos extremos afetam a saúde da população.',
        expectedAnswer:
          'O calor extremo causa desidratação e exaustão e agrava doenças cardiovasculares, respiratórias e renais. Enchentes provocam mortes, traumas e doenças transmitidas pela água, como a leptospirose. Calor e chuva favorecem o mosquito da dengue. Seca e fumaça pioram a alimentação, a oferta de água e a respiração. Há ainda sofrimento mental e interrupção de tratamentos.',
        keyPoints: Object.freeze(['Efeito direto: calor, traumas ou afogamentos', 'Efeito indireto: doenças infecciosas, falta de água ou de alimentos', 'Sofrimento mental ou interrupção do cuidado']),
      },
      {
        letter: 'B' as const,
        prompt: 'Discuta por que esses efeitos atingem de forma desigual os grupos sociais.',
        expectedAnswer:
          'O risco depende da exposição e dos recursos para se proteger. Sofrem mais os idosos, as crianças, os doentes crônicos, quem trabalha ao ar livre e quem vive em encostas, áreas alagáveis ou moradias quentes e sem saneamento. Povos indígenas e comunidades ribeirinhas podem ficar isolados. Por isso, a equidade exige priorizar quem está mais vulnerável.',
        keyPoints: Object.freeze(['Pelo menos dois grupos vulneráveis', 'Causa da desigualdade: moradia, renda, trabalho ou acesso', 'Ligação com a equidade']),
      },
      {
        letter: 'C' as const,
        prompt: 'Apresente duas medidas para preparar o SUS para esses eventos.',
        expectedAnswer:
          'São exemplos: vigilância ligada à previsão do tempo, com alertas antecipados; planos de contingência com equipes, estoques e transferência de pacientes definidos; unidades com energia e água de reserva; busca ativa de idosos e doentes crônicos pela atenção primária; pontos de hidratação e de resfriamento; e capacitação dos profissionais.',
        keyPoints: Object.freeze(['Duas medidas distintas', 'Quem executa e como funciona', 'Resultado esperado para a população']),
      },
    ]),
    criterios: criterios([
      'A — Efeitos na saúde',
      'B — Desigualdade dos efeitos',
      'C — Duas medidas de preparação',
    ]),
    estruturaSugerida: ESTRUTURA,
    errosComuns: Object.freeze([
      'Falar só de meio ambiente e esquecer a saúde.',
      'Propor apenas a redução de emissões, quando o comando pede a preparação do SUS.',
    ]),
    fontes: Object.freeze([
      {
        label: 'Ministério da Saúde lança plano para enfrentar El Niño e mudanças climáticas (Folha de Pernambuco, 30/06/2026)',
        url: 'https://www.folhape.com.br/noticias/saude-lanca-plano-para-enfrentar-el-nino-e-mudancas-climaticas/497430/',
      },
      {
        label: 'Verão sob efeito do El Niño terá calor excessivo e chuvas extremas (Agência Brasil, em O Povo, 21/12/2026)',
        url: 'https://www.opovo.com.br/noticias/brasil/2026/12/21/amp/verao-sob-efeito-do-el-nino-tera-calor-excessivo-e-chuvas-extremas.html',
      },
      {
        label: 'OMS: mudança do clima e saúde (em espanhol)',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/climate-change-and-health',
      },
      {
        label: 'Preparação do SUS para os impactos do El Niño (Agência Gov, setembro de 2026)',
        url: 'https://agenciagov.ebc.com.br/noticias/202609/ministerio-da-saude-amplia-dialogo-com-movimentos-sociais-na-preparacao-do-sus-para-impactos-do-el-nino',
      },
    ]),
  },
  {
    id: 'ses-disc-04',
    title: 'Vacinação e responsabilidade coletiva',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '5.4', '5.6']),
    scenario:
      'Segundo a OMS e o UNICEF, o número de crianças brasileiras que não receberam nenhuma dose da vacina contra difteria, tétano e coqueluche caiu de 360 mil, em 2023, para 50 mil, em 2025. Em novembro de 2026, o país mantinha a eliminação do sarampo, enquanto a Região das Américas somava 58,2 mil casos e 82 mortes no ano. O avanço convive com a hesitação vacinal, isto é, o atraso ou a recusa em se vacinar mesmo quando a vacina está disponível.',
    commandText: comando('Vacinação e responsabilidade coletiva'),
    maxLines: 30 as const,
    subtasks: Object.freeze([
      {
        letter: 'A' as const,
        prompt: 'Explique por que a vacinação é uma proteção coletiva, e não apenas individual.',
        expectedAnswer:
          'Quando a maioria se vacina, o agente infeccioso circula menos. Isso protege também quem não pode ser vacinado ou responde mal à vacina, como bebês muito novos e pessoas com baixa imunidade. A cobertura alta evita surtos, internações e a volta de doenças eliminadas, como o sarampo.',
        keyPoints: Object.freeze(['Menor circulação do agente infeccioso', 'Proteção de quem não pode se vacinar', 'Prevenção de surtos e da volta de doenças']),
      },
      {
        letter: 'B' as const,
        prompt: 'Discuta dois fatores que levam à hesitação ou ao atraso vacinal.',
        expectedAnswer:
          'São exemplos: a desinformação sobre segurança e eficácia; a baixa percepção de risco, já que muitas doenças deixaram de ser vistas; a desconfiança nas instituições; e as barreiras de acesso, como distância, horário da unidade, falta de doses e perda da caderneta.',
        keyPoints: Object.freeze(['Dois fatores distintos', 'Explicação de como cada um reduz a vacinação']),
      },
      {
        letter: 'C' as const,
        prompt: 'Apresente ações dos serviços de saúde para ampliar a cobertura vacinal.',
        expectedAnswer:
          'Os serviços podem fazer busca ativa de faltosos, vacinar em escolas, abrir em horário estendido, usar cada consulta para conferir a caderneta e acompanhar a cobertura do território. Os profissionais devem ouvir as dúvidas sem julgar, informar em linguagem simples e contar com o apoio de lideranças locais.',
        keyPoints: Object.freeze(['Ação para facilitar o acesso', 'Ação de comunicação e escuta', 'Papel da equipe no território']),
      },
    ]),
    criterios: criterios([
      'A — Proteção coletiva',
      'B — Dois fatores de hesitação',
      'C — Ações dos serviços de saúde',
    ]),
    estruturaSugerida: ESTRUTURA,
    errosComuns: Object.freeze([
      'Culpar só as famílias e ignorar as barreiras de acesso.',
      'Tratar toda dúvida sobre vacina como má-fé.',
    ]),
    fontes: Object.freeze([
      {
        label: 'OMS e UNICEF: estimativas de vacinação de 2025 (OPAS, 15/07/2026)',
        url: 'https://www.paho.org/pt/noticias/15-7-2026-estimativas-da-oms-e-do-unicef-mostram-que-vacinacao-rotina-se-recuperou-nas',
      },
      {
        label: 'Brasil mantém a eliminação do sarampo (Agência Gov, novembro de 2026)',
        url: 'https://agenciagov.ebc.com.br/noticias/202611/brasil-mantem-eliminacao-do-sarampo-apos-avanco-da-doenca-em-paises-das-americas',
      },
      {
        label: 'OMS e UNICEF destacam avanço do Brasil em vacinação (Agência Gov, julho de 2026)',
        url: 'https://agenciagov.ebc.com.br/noticias/202607/oms-e-unicef-destacam-avanco-do-brasil-em-vacinacao',
      },
      {
        label: 'Fiocruz: estratégias para o enfrentamento à hesitação vacinal no Brasil (2025)',
        url: 'https://www.matogrossodosul.fiocruz.br/sites/default/files/2025-03/S%C3%8DNTESE%20DE%20EVID%C3%8ANCIAS%20ESTRAT%C3%89GIAS%20PARA%20O%20ENFRENTAMENTO%20%C3%80%20HESITA%C3%87%C3%83O%20VACINAL%20NO%20BRASIL_0.pdf',
      },
    ]),
  },
  {
    id: 'ses-disc-05',
    title: 'Violência contra a mulher como desafio da segurança e da saúde pública',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '3.2', '3.3', '5.6']),
    scenario:
      'O Brasil registrou 1.571 feminicídios em 2025, 4% a mais que em 2024, embora o total de mortes violentas intencionais tenha caído de 44.127 para 40.775. Mais da metade das vítimas (62,5%) foi morta em casa, e as mulheres negras eram 65,1% do total, segundo o Anuário Brasileiro de Segurança Pública de 2026.',
    commandText: comando('Violência contra a mulher como desafio da segurança e da saúde pública'),
    maxLines: 30 as const,
    subtasks: Object.freeze([
      {
        letter: 'A' as const,
        prompt: 'Discuta por que a violência contra a mulher persiste mesmo com a queda de outros crimes violentos.',
        expectedAnswer:
          'O feminicídio tem origem na desigualdade de gênero, no controle e no sentimento de posse, e ocorre sobretudo em casa, praticado por parceiros ou ex-parceiros. Por isso, o policiamento das ruas não basta. Dependência financeira, medo, isolamento, racismo e falhas na rede de proteção dificultam a denúncia e o rompimento do ciclo de violência.',
        keyPoints: Object.freeze(['Desigualdade de gênero e controle', 'Violência dentro de casa, por pessoa próxima', 'Obstáculos à denúncia ou falhas da rede']),
      },
      {
        letter: 'B' as const,
        prompt: 'Explique os impactos dessa violência na saúde das mulheres e nos serviços públicos.',
        expectedAnswer:
          'Além de lesões, sequelas e mortes, a violência causa dor crônica, ansiedade, depressão e risco de suicídio, e afeta os filhos que convivem com ela. Nos serviços, aumenta a procura por urgência, saúde mental e reabilitação, e mobiliza também a assistência social, a polícia e a Justiça.',
        keyPoints: Object.freeze(['Impacto físico', 'Impacto mental ou familiar', 'Impacto nos serviços públicos']),
      },
      {
        letter: 'C' as const,
        prompt: 'Apresente medidas de prevenção e de proteção, com o papel dos profissionais de saúde.',
        expectedAnswer:
          'O poder público deve educar para a igualdade, garantir medidas protetivas fiscalizadas, abrigo e autonomia financeira. O profissional de saúde deve reconhecer sinais, acolher em local reservado e sem julgar, registrar no prontuário, notificar o caso, avaliar o risco e orientar sobre a rede de proteção.',
        keyPoints: Object.freeze(['Medida de prevenção', 'Medida de proteção', 'Acolhimento, registro, notificação e encaminhamento']),
      },
    ]),
    criterios: criterios([
      'A — Persistência da violência',
      'B — Impactos na saúde e nos serviços',
      'C — Prevenção, proteção e papel da saúde',
    ]),
    estruturaSugerida: ESTRUTURA,
    errosComuns: Object.freeze([
      'Culpar a vítima por não denunciar.',
      'Reduzir a violência à agressão física. A Lei Maria da Penha também trata da psicológica, da sexual, da patrimonial e da moral.',
    ]),
    fontes: Object.freeze([
      {
        label: 'Anuário Brasileiro de Segurança Pública 2026: mortes violentas e feminicídios (Agência Brasil, julho de 2026)',
        url: 'https://agenciabrasil.ebc.com.br/direitos-humanos/noticia/2026-07/mortes-violentas-caem-82-no-pais-em-2025-feminicidios-aumentam-4',
      },
      {
        label: 'Anuário 2026: local do crime e perfil das vítimas (CartaCapital, julho de 2026)',
        url: 'https://www.cartacapital.com.br/sociedade/para-cada-feminicidio-consumado-em-2025-houve-quase-tres-tentativas-mostra-anuario/',
      },
    ]),
  },
  {
    id: 'ses-disc-06',
    title: 'Proteção de crianças e adolescentes no ambiente digital',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '5.5', '6.3']),
    scenario:
      'Em 2025, 92% dos brasileiros de 9 a 17 anos usavam a internet, cerca de 24 milhões de pessoas, e 28% dos entrevistados disseram ter acessado a rede pela primeira vez até os 6 anos de idade. Em março de 2026, entrou em vigor a Lei nº 15.211/2025, o ECA Digital, que criou deveres para as plataformas, como a verificação de idade em conteúdos impróprios e a vinculação das contas de menores de 16 anos a um responsável.',
    commandText: comando('Proteção de crianças e adolescentes no ambiente digital'),
    maxLines: 30 as const,
    subtasks: Object.freeze([
      {
        letter: 'A' as const,
        prompt: 'Apresente benefícios e riscos do uso da internet por crianças e adolescentes.',
        expectedAnswer:
          'A internet amplia o acesso à educação, à cultura, à informação e à convivência. O uso sem proteção, porém, expõe a assédio, exploração sexual, cyberbullying, conteúdo violento, publicidade abusiva e coleta de dados. O excesso pode prejudicar o sono, a atividade física, a atenção e a saúde mental.',
        keyPoints: Object.freeze(['Pelo menos um benefício', 'Pelo menos dois riscos', 'Relação com o desenvolvimento ou a saúde']),
      },
      {
        letter: 'B' as const,
        prompt: 'Discuta a responsabilidade das plataformas digitais e do poder público nessa proteção.',
        expectedAnswer:
          'As plataformas lucram com o tempo de uso e desenham os serviços, por isso devem prevenir riscos: verificar a idade, oferecer controle parental, remover conteúdo de abuso e não direcionar publicidade a partir do perfil da criança. Ao poder público cabe regular, fiscalizar, punir abusos e educar para o uso crítico, com respeito à privacidade e à liberdade de expressão.',
        keyPoints: Object.freeze(['Dever das plataformas', 'Dever do poder público', 'Equilíbrio com privacidade e liberdade de expressão']),
      },
      {
        letter: 'C' as const,
        prompt: 'Explique como a família, a escola e os serviços de saúde podem atuar em conjunto.',
        expectedAnswer:
          'A família acompanha, combina limites e dá exemplo. A escola ensina a checar informações e a conviver com respeito na rede. Os serviços de saúde orientam sobre sono, movimento e tempo de tela, identificam sinais de sofrimento e acionam a rede de proteção quando há violência. A proibição isolada não basta: o diálogo faz a criança pedir ajuda.',
        keyPoints: Object.freeze(['Papel da família', 'Papel da escola', 'Papel dos serviços de saúde']),
      },
    ]),
    criterios: criterios([
      'A — Benefícios e riscos',
      'B — Plataformas e poder público',
      'C — Família, escola e saúde',
    ]),
    estruturaSugerida: ESTRUTURA,
    errosComuns: Object.freeze([
      'Defender só a proibição, sem tratar de educação e de diálogo.',
      'Deixar toda a responsabilidade com a família.',
    ]),
    fontes: Object.freeze([
      {
        label: 'Pesquisa TIC Kids Online Brasil 2025, resumo executivo (Cetic.br)',
        url: 'https://www.cetic.br/media/docs/publicacoes/2/pt-br/20260317181001/tic_kids_online_2025_resumo_executivo.pdf.pdf',
      },
      {
        label: 'ECA Digital entra em vigor (Agência Senado, 17/03/2026)',
        url: 'https://www12.senado.leg.br/noticias/materias/2026/03/17/eca-digital-para-protecao-on-line-de-criancas-e-adolescentes-entra-em-vigor',
      },
      {
        label: 'ECA Digital: regras de proteção no ambiente on-line (Agência Gov, agosto de 2026)',
        url: 'https://agenciagov.ebc.com.br/noticias/202608/eca-digital-conheca-as-regras-de-protecao-de-criancas-e-adolescentes-no-ambiente-online',
      },
    ]),
  },
  {
    id: 'ses-disc-07',
    title: 'Mortes de motociclistas: mobilidade, trabalho e saúde pública',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '5.1', '5.5']),
    scenario:
      'Em 2024, o Brasil registrou 37.150 mortes no trânsito, e 41,6% delas envolveram motocicletas. As mortes com motos passaram de 11.182, em 2019, para 15.459, em 2024. O Atlas da Violência 2026 relaciona esse aumento à expansão do trabalho por aplicativos.',
    commandText: comando('Mortes de motociclistas: mobilidade, trabalho e saúde pública'),
    maxLines: 30 as const,
    subtasks: Object.freeze([
      {
        letter: 'A' as const,
        prompt: 'Discuta dois fatores que explicam o aumento das mortes de motociclistas.',
        expectedAnswer:
          'São exemplos: a expansão das entregas e do transporte por aplicativo, com jornadas longas e pressão por rapidez; o transporte coletivo insuficiente, que leva à compra da moto; vias mal conservadas ou mal sinalizadas; velocidade excessiva; pouca fiscalização; e a menor proteção física de quem anda de moto.',
        keyPoints: Object.freeze(['Dois fatores distintos', 'Relação de cada fator com o risco de morte']),
      },
      {
        letter: 'B' as const,
        prompt: 'Explique as consequências desses acidentes para o SUS e para a sociedade.',
        expectedAnswer:
          'Os acidentes ocupam o atendimento móvel, as urgências, os centros cirúrgicos e os leitos de UTI, e podem adiar cirurgias programadas. Muitos sobreviventes têm fraturas, amputações ou lesões na medula e no cérebro, e precisam de longa reabilitação. A família perde renda, e a sociedade arca com afastamentos e benefícios.',
        keyPoints: Object.freeze(['Pressão sobre urgência, leitos e cirurgias', 'Sequelas e reabilitação', 'Custo social: renda, família ou previdência']),
      },
      {
        letter: 'C' as const,
        prompt: 'Apresente duas medidas para reduzir essas mortes.',
        expectedAnswer:
          'São exemplos: reduzir a velocidade e fiscalizar; melhorar vias e sinalização; ampliar o transporte coletivo; regular o trabalho por aplicativo, com remuneração que não premie a pressa, descanso e equipamento de proteção; educar para o trânsito; e usar os dados da saúde para corrigir os pontos mais perigosos.',
        keyPoints: Object.freeze(['Duas medidas distintas', 'Quem executa', 'Como a medida reduz as mortes']),
      },
    ]),
    criterios: criterios([
      'A — Dois fatores do aumento',
      'B — Consequências para o SUS e a sociedade',
      'C — Duas medidas de redução',
    ]),
    estruturaSugerida: ESTRUTURA,
    errosComuns: Object.freeze([
      'Atribuir tudo à imprudência e ignorar as condições de trabalho e das vias.',
      'Transformar o texto em relato clínico. O tema é comum a todas as especialidades.',
    ]),
    fontes: Object.freeze([
      {
        label: 'Atlas da Violência 2026: mortes envolvendo motos (TNH1, 2026)',
        url: 'https://www.tnh1.com.br/noticia/nid/mortes-envolvendo-moto-aumentam-com-expansao-da-economia-de-aplicativo/',
      },
      {
        label: 'Ipea: motos estão envolvidas em 41,6% das mortes no trânsito (Diário do Transporte, 26/05/2026)',
        url: 'https://diariodotransporte.com.br/2026/05/26/motos-estao-envolvidas-em-416-de-todas-as-mortes-no-transito-no-brasil-diz-ipea-e-mp-de-afrouxamento-por-lula-pode-agravar-situacao/',
      },
    ]),
  },
]);
