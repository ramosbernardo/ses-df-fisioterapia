import { EditalAxis, EditalDocument, EditalItem, ExamBlock } from '../types/edital';

// Conteúdo programático do Edital nº 1 – SES/DF, de 15/12/2026 (Cebraspe), Cargo 17: Fisioterapeuta.
// Cada item tem um nome curto (usado em menus e listas) e o texto literal dos itens 17.2.2 e 17.2.3 do edital.
// O edital não numera os eixos: a numeração de 1 a 14 é do app.
// Eixos 1 a 6 = P1 (50 itens) · Eixos 7 a 13 = P2 (70 itens) · Eixo 14 = só discursiva (P3).

type RawItem = readonly [title: string, literalText: string, keywords: readonly string[]];

function makeAxis(
  number: number,
  block: ExamBlock,
  title: string,
  rawItems: readonly RawItem[]
): EditalAxis {
  const axisId = String(number);
  const sectionId = `${axisId}.0`;
  const items: readonly EditalItem[] = rawItems.map(([itemTitle, literalText, keywords], index) =>
    Object.freeze({
      id: `${axisId}.${index + 1}`,
      axisId,
      sectionId,
      code: String(index + 1),
      title: itemTitle,
      literalText,
      keywords: Object.freeze([...keywords]),
    })
  );
  return Object.freeze({
    id: axisId,
    number,
    block,
    title,
    literalTitle: `${number}. ${title}`,
    sections: Object.freeze([
      Object.freeze({
        id: sectionId,
        axisId,
        code: '0',
        title:
          block === 'P1'
            ? 'Conhecimentos gerais (P1)'
            : block === 'P2'
              ? 'Conhecimentos específicos (P2)'
              : 'Somente prova discursiva (P3)',
        literalText: title,
        items: Object.freeze(items),
      }),
    ]),
  });
}

const RAW_AXES: readonly EditalAxis[] = [
  makeAxis(1, 'P1', 'Língua Portuguesa', [
    [
      'Compreensão e interpretação de textos e gêneros textuais',
      'Compreensão e interpretação de textos de gêneros variados; reconhecimento de tipos e gêneros textuais.',
      ['interpretação', 'gêneros', 'inferência'],
    ],
    [
      'Ortografia oficial',
      'Domínio da ortografia oficial.',
      ['ortografia', 'acentuação'],
    ],
    [
      'Coesão textual e emprego de tempos e modos verbais',
      'Domínio dos mecanismos de coesão textual: emprego de elementos de referenciação, substituição e repetição, de conectores e de outros elementos de sequenciação textual; emprego de tempos e modos verbais.',
      ['conectores', 'referenciação', 'verbos'],
    ],
    [
      'Morfossintaxe, pontuação, concordância, regência, crase e colocação pronominal',
      'Domínio da estrutura morfossintática do período: emprego das classes de palavras; relações de coordenação e de subordinação entre orações e entre termos da oração; emprego dos sinais de pontuação; concordância verbal e nominal; regência verbal e nominal; emprego do sinal indicativo de crase; colocação dos pronomes átonos.',
      ['crase', 'vírgula', 'concordância', 'regência', 'próclise'],
    ],
    [
      'Reescrita de frases e parágrafos',
      'Reescrita de frases e parágrafos do texto: significação das palavras; substituição de palavras ou de trechos de texto; reorganização da estrutura de orações e de períodos do texto; reescrita de textos de diferentes gêneros e níveis de formalidade.',
      ['reescrita', 'equivalência', 'substituição'],
    ],
  ]),
  makeAxis(2, 'P1', 'Lei Orgânica do Distrito Federal', [
    [
      'Fundamentos da organização dos poderes e da administração do DF',
      'Fundamentos da organização dos poderes e do Distrito Federal (Poder Legislativo, Poder Executivo e administração pública).',
      ['LODF', 'fundamentos', 'autonomia'],
    ],
    [
      'Organização do Distrito Federal',
      'Organização do Distrito Federal.',
      ['Regiões Administrativas', 'competências'],
    ],
    [
      'Organização dos poderes',
      'Organização dos poderes.',
      ['Câmara Legislativa', 'Governador', 'Executivo'],
    ],
    [
      'Tributação e orçamento',
      'Tributação e orçamento do Distrito Federal.',
      ['tributos', 'orçamento', 'PPA', 'LDO', 'LOA'],
    ],
    [
      'Ordem econômica',
      'Ordem econômica do Distrito Federal.',
      ['ordem econômica', 'livre iniciativa'],
    ],
  ]),
  makeAxis(3, 'P1', 'Conhecimentos do Distrito Federal e Política para Mulheres', [
    [
      'Realidade do Distrito Federal e da RIDE',
      'Domínio de tópicos atuais e relevantes acerca da realidade étnica, social, histórica, geográfica, cultural, política e econômica do Distrito Federal e da Região Integrada de Desenvolvimento do Distrito Federal e Entorno (RIDE).',
      ['RIDE', 'Entorno', 'LC 94/1998'],
    ],
    [
      'Políticas distritais para mulheres e rede de enfrentamento à violência',
      'Políticas distritais para mulheres: II Plano Distrital de Políticas para as Mulheres (II PDPM – Decreto nº 42.590/2021, vigência 2021–2030); Plano Distrital de Combate à Violência e de Proteção à Mulher (PDCV-Mulher – Decreto nº 48.878/2026, vigência 2025–2034); rede de enfrentamento à violência contra a mulher e equipamentos de proteção e acolhimento.',
      ['II PDPM', 'Decreto 42.590/2021', 'PDCV-Mulher', 'Decreto 48.878/2026'],
    ],
    [
      'Lei Maria da Penha (Lei nº 11.340/2006)',
      'Lei Federal nº 11.340/2006 – Lei Maria Penha.',
      ['Lei 11.340/2006', 'medida protetiva', 'formas de violência'],
    ],
  ]),
  makeAxis(4, 'P1', 'Noções de Primeiros Socorros', [
    [
      'Cuidados iniciais, engasgo, sangramentos, fraturas, queimaduras, desmaio, convulsões, intoxicações, suporte básico de vida e parada cardiorrespiratória',
      'Cuidados iniciais com a vítima; identificação de situações de emergência e acionamento do socorro especializado; cuidados básicos em casos de engasgo; sangramentos, fraturas, queimaduras, desmaio, convulsões e intoxicações; suporte básico de vida e parada cardiorrespiratória.',
      ['SBV', 'PCR', 'engasgo', 'hemorragia', 'convulsão'],
    ],
  ]),
  makeAxis(5, 'P1', 'Conhecimentos comuns de Saúde Pública — Sistema Único de Saúde (SUS)', [
    [
      'História, princípios e diretrizes do SUS; Leis nº 8.080/1990 e nº 8.142/1990; Decreto nº 7.508/2011; Redes de Atenção à Saúde',
      'Evolução histórica da organização do sistema de saúde no Brasil e a construção do Sistema Único de Saúde (SUS): princípios (universalidade, integralidade e equidade), diretrizes (descentralização, regionalização, hierarquização e participação social) e organização; Lei nº 8.080/1990 e suas alterações (Lei Orgânica da Saúde); Lei nº 8.142/1990 e suas alterações (participação da comunidade e transferências intergovernamentais); Decreto nº 7.508/2011 e suas alterações (regiões de saúde, planejamento da saúde e contratos organizativos da ação pública); Redes de Atenção à Saúde (RAS) e redes temáticas (Portaria de Consolidação GM/MS nº 3/2017 e atualizações).',
      ['Lei 8.080/1990', 'Lei 8.142/1990', 'Decreto 7.508/2011', 'Portaria de Consolidação 3/2017'],
    ],
    [
      'Constituição Federal: arts. 37, 194 e 195 e 196 a 200',
      'Constituição Federal de 1988: arts. 196 a 200 (Saúde); art. 37 (princípios da Administração Pública); arts. 194 e 195 (seguridade social e financiamento).',
      ['CF/1988', 'art. 196', 'seguridade social'],
    ],
    [
      'Legislação distrital de saúde e da carreira',
      'Legislação distrital: Lei Orgânica do Distrito Federal (disposições sobre saúde); Lei nº 87/1989, reestruturada pela Lei nº 3.320/2004 e renomeada pela Lei nº 6.903/2021 (Carreira Especialista em Saúde Pública do Distrito Federal), com as especialidades acrescentadas pela Lei nº 7.216/2023; Lei Complementar nº 840/2011 (Regime Jurídico dos Servidores do DF) e suas alterações, no que couber.',
      ['LODF', 'Lei 87/1989', 'Lei 3.320/2004', 'Lei 6.903/2021', 'Lei 7.216/2023', 'LC 840/2011'],
    ],
    [
      'Atenção Básica e Atenção Primária à Saúde',
      'Política Nacional de Atenção Básica (PNAB): Anexo XXII da Portaria de Consolidação GM/MS nº 2/2017 (originada na Portaria GM/MS nº 2.436/2017) e suas atualizações; financiamento da Atenção Primária à Saúde e suas atualizações; atributos da APS (acesso de primeiro contato, longitudinalidade, integralidade e coordenação do cuidado) e população adscrita; equipes de Saúde da Família (eSF), equipes de Atenção Básica (eAB) e equipes multiprofissionais (eMulti – Portaria GM/MS nº 635/2023 e atualizações); atenção domiciliar (Programa Melhor em Casa – Portaria GM/MS nº 825/2016, consolidada na Portaria de Consolidação GM/MS nº 5/2017 e atualizada pela Portaria GM/MS nº 3.005/2024).',
      ['PNAB', 'Portaria 2.436/2017', 'eMulti', 'Portaria 635/2023', 'Portaria 825/2016', 'Portaria 3.005/2024'],
    ],
    [
      'Políticas nacionais de saúde',
      'Políticas nacionais de saúde: Política Nacional de Promoção da Saúde (PNPS – Anexo I da Portaria de Consolidação GM/MS nº 2/2017, origem Portaria GM/MS nº 2.446/2014); Política Nacional de Humanização (PNH – Portaria de Consolidação GM/MS nº 2/2017, origem Portaria GM/MS nº 2.261/2005); Rede de Atenção à Saúde das Pessoas com Doenças Crônicas (Anexo IV da Portaria de Consolidação GM/MS nº 3/2017); Política Nacional de Vigilância em Saúde (Resolução CNS nº 588/2018); Política Nacional de Práticas Integrativas e Complementares (Portaria GM/MS nº 971/2006 e atualizações); Política Nacional de Educação Permanente em Saúde (Portaria GM/MS nº 198/2004 e atualizações); Política Nacional de Saúde do Trabalhador e da Trabalhadora (Portaria GM/MS nº 1.823/2012 e atualizações); Política Nacional de Atenção Integral à Saúde das Mulheres (PNAISM) e Política Nacional de Atenção Integral à Saúde da Criança (PNAISC – Portaria GM/MS nº 1.130/2015).',
      ['PNPS', 'PNH', 'PNPIC', 'PNEPS', 'Portaria 2.446/2014', 'Portaria 971/2006', 'Portaria 1.823/2012', 'Portaria 1.130/2015', 'Resolução CNS 588/2018'],
    ],
    [
      'Vigilância em saúde e sistemas de informação',
      'Vigilância em saúde e sistemas de informação: vigilância epidemiológica (Lei nº 6.259/1975), vigilância sanitária (Lei nº 9.782/1999) e vigilância ambiental; Lista Nacional de Notificação Compulsória de doenças, agravos e eventos de saúde pública (Anexo 1 do Anexo V da Portaria de Consolidação GM/MS nº 4/2017 e suas atualizações, inclusive as Portarias GM/MS nº 10.175/2026 e nº 11.211/2026); registro no e-SINAN; sistemas de informação em saúde (SINAN, SIM, SINASC, CNES, SIA/SUS, SIH/SUS, SISAB/e-SUS APS, SISVAN e SISREG); Rede Nacional de Dados em Saúde (RNDS – Portaria nº 1.434/2020).',
      ['Lei 6.259/1975', 'Lei 9.782/1999', 'notificação compulsória', 'Portaria de Consolidação 4/2017', 'Portaria 1.434/2020'],
    ],
    [
      'Planejamento e financiamento do SUS',
      'Instrumentos de planejamento e financiamento do SUS: Plano de Saúde, Programação Anual de Saúde e Relatório Anual de Gestão (conforme Lei nº 8.142/1990 e Lei Complementar nº 141/2012 e seus regulamentos); Emenda Constitucional nº 29/2000; SIOPS (Sistema de Informações sobre Orçamentos Públicos em Saúde); aplicação mínima em ações e serviços públicos de saúde; Plano Distrital de Saúde 2024–2027.',
      ['LC 141/2012', 'EC 29/2000', 'Lei 8.142/1990', 'conselhos', 'fundos'],
    ],
  ]),
  makeAxis(6, 'P1', 'Saúde Pública, Ética, Segurança do Paciente e Proteção de Dados', [
    [
      'Ética no serviço público',
      'Ética e conduta no serviço público: princípios da Administração Pública (legalidade, impessoalidade, moralidade, publicidade e eficiência); Decreto nº 1.171/1994 (Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal, aplicável como referência); normas de conduta do serviço público do Distrito Federal; Lei Complementar nº 840/2011 (Regime Jurídico dos Servidores do DF), no que couber.',
      ['Decreto 1.171/1994', 'LC 840/2011'],
    ],
    [
      'Segurança do paciente e biossegurança',
      'Segurança do paciente e biossegurança: Portaria GM/MS nº 529/2013 (Programa Nacional de Segurança do Paciente) e RDC Anvisa nº 36/2013 e suas alterações; Portaria GM/MS nº 2.095/2013 (Protocolos Básicos de Segurança do Paciente); RDC Anvisa nº 63/2011 (boas práticas de funcionamento de serviços de saúde); notificação de eventos adversos; cultura de segurança; NR-32 (segurança e saúde no trabalho em serviços de saúde); precauções padrão e específicas; higienização das mãos.',
      ['Portaria 529/2013', 'RDC 36/2013', 'Portaria 2.095/2013', 'RDC 63/2011', 'NR-32'],
    ],
    [
      'Lei Geral de Proteção de Dados aplicada à saúde',
      'Lei nº 13.709/2018 e suas alterações (Lei Geral de Proteção de Dados Pessoais – LGPD), com as alterações da Lei nº 13.853/2019, e sua aplicação no setor saúde: dados sensíveis de saúde, bases legais para o tratamento, direitos dos titulares, ANPD e segurança da informação.',
      ['LGPD', 'Lei 13.709/2018', 'Lei 13.853/2019', 'dados sensíveis'],
    ],
  ]),
  makeAxis(7, 'P2', 'Legislação profissional, ética e bioética', [
    [
      'Legislação profissional: regulamentação, COFFITO/CREFITO, jornada, registro, atribuições privativas, responsabilidade técnica e atuação no SUS',
      'Legislação profissional: Decreto-Lei nº 938/1969 (regulamentação das profissões de fisioterapeuta e terapeuta ocupacional); Lei nº 6.316/1975 (criação do COFFITO/CREFITO) e suas atualizações; Lei nº 8.856/1994 (jornada máxima de trabalho dos profissionais fisioterapeuta e terapeuta ocupacional); Conselho Federal e Conselhos Regionais de Fisioterapia e Terapia Ocupacional (COFFITO/CREFITO); registro profissional e atribuições privativas; responsabilidade técnica e atuação do fisioterapeuta no SUS.',
      ['Decreto-Lei 938/1969', 'Lei 6.316/1975', 'Lei 8.856/1994', 'COFFITO'],
    ],
    [
      'Código de Ética e Deontologia: bioética, sigilo, autonomia e relações com paciente, família e equipe',
      'Código de Ética e Deontologia da Fisioterapia (Resolução COFFITO nº 424/2013 e atualizações, inclusive a Resolução COFFITO nº 532/2021); ética e bioética aplicadas à assistência à saúde; sigilo profissional; autonomia profissional; relações com paciente, família e equipe multiprofissional.',
      ['Resolução COFFITO 424/2013', 'bioética', 'sigilo'],
    ],
    [
      'Normas complementares: habilitação, diagnóstico fisioterapêutico, prontuário, RNPF, CBDF, RQE, títulos e especialidades',
      'Normas complementares do exercício profissional: Resolução COFFITO nº 8/1978 e nº 80/1987 (habilitação ao exercício e competência para elaborar o diagnóstico fisioterapêutico); Resolução COFFITO nº 414/2012 (obrigatoriedade do registro em prontuário, guarda mínima de cinco anos a contar do último registro e descarte); Resolução COFFITO nº 428/2013 (Referencial Nacional de Procedimentos Fisioterapêuticos – RNPF); Resolução COFFITO nº 610/2025 (Classificação Brasileira de Diagnósticos Fisioterapêuticos – CBDF); Resolução COFFITO nº 627/2025, alterada pela Resolução COFFITO nº 636/2025 (Registro de Qualificação de Especialista – RQE); Resolução COFFITO nº 630/2025 (concessão de Títulos de Especialista Profissional em Fisioterapia); especialidades profissionais reconhecidas pelo COFFITO.',
      ['RNPF', 'CBDF', 'RQE', 'especialidades'],
    ],
    [
      'Documentação técnica: pareceres, relatórios, laudos, registro em prontuário, dados estatísticos e assessoramento',
      'Documentação técnica: elaboração de pareceres, relatórios e laudos fisioterapêuticos; registro em prontuário; fornecimento de dados estatísticos das atividades; assessoramento técnico em assuntos específicos de Fisioterapia.',
      ['laudo', 'parecer', 'prontuário'],
    ],
  ]),
  makeAxis(8, 'P2', 'Fundamentos, avaliação e diagnóstico fisioterapêutico', [
    [
      'Fundamentos da Fisioterapia: história e evolução, áreas de atuação, anatomia e fisiologia aplicadas',
      'Fundamentos da Fisioterapia: história, conceitos e evolução da profissão; áreas de atuação; anatomia e fisiologia aplicadas.',
      ['história', 'anatomia', 'fisiologia'],
    ],
    [
      'Avaliação fisioterapêutica: anamnese, exame físico, função muscular, força, amplitude, tônus, marcha, dor e escalas',
      'Avaliação fisioterapêutica: anamnese, exame físico e avaliação funcional; provas de função muscular; avaliação da força muscular, amplitude de movimento, tônus, sensibilidade, coordenação, equilíbrio, postura, marcha, dor e capacidade funcional; testes, escalas e instrumentos de avaliação funcional.',
      ['goniometria', 'MRC', 'Ashworth', 'EVA'],
    ],
    [
      'Diagnóstico e prognóstico cinético-funcional: raciocínio clínico, CIF, CBDF e avaliação da incapacidade',
      'Diagnóstico e prognóstico cinético-funcional: raciocínio clínico e planejamento da assistência fisioterapêutica; Classificação Internacional de Funcionalidade, Incapacidade e Saúde (CIF); Classificação Brasileira de Diagnósticos Fisioterapêuticos (CBDF – Resolução COFFITO nº 610/2025 e atualizações); avaliação da funcionalidade e da incapacidade.',
      ['CIF', 'CBDF', 'prognóstico'],
    ],
  ]),
  makeAxis(9, 'P2', 'Cinesiologia, biomecânica e recursos terapêuticos', [
    [
      'Cinesiologia e biomecânica: movimento humano, anatomia funcional, cadeias cinéticas e análise da marcha',
      'Cinesiologia e biomecânica: fundamentos do movimento humano; anatomia funcional aplicada; biomecânica das articulações, músculos e cadeias cinéticas; análise da marcha.',
      ['marcha', 'cadeia cinética', 'alavancas'],
    ],
    [
      'Cinesioterapia e exercício terapêutico: fisiologia do exercício, mobilização, alongamento, fortalecimento e treino funcional',
      'Cinesioterapia e exercício terapêutico: fisiologia do exercício (respostas agudas e adaptações crônicas); mobilização articular; alongamento e fortalecimento muscular; treinamento de equilíbrio, coordenação e propriocepção; treinamento funcional; reeducação e condicionamento funcional; prescrição de exercícios terapêuticos.',
      ['alongamento', 'fortalecimento', 'contração excêntrica'],
    ],
    [
      'Recursos terapêuticos: hidroterapia, massoterapia, mecanoterapia, crioterapia, termoterapia, eletroterapia, fototerapia e ultrassom',
      'Recursos terapêuticos e eletrotermofototerapia: hidroterapia e fisioterapia aquática; massoterapia; mecanoterapia; crioterapia; termoterapia superficial e profunda; eletroterapia; fototerapia e fotobiomodulação; ultrassom terapêutico; indicações, contraindicações, precauções e segurança na utilização dos recursos.',
      ['TENS', 'ultrassom', 'laser', 'crioterapia'],
    ],
    [
      'Órteses, próteses e tecnologia assistiva: prescrição, adaptação, adequação postural, meios auxiliares e acessibilidade',
      'Órteses, próteses e tecnologia assistiva: prescrição, confecção, adaptação e treinamento de órteses e próteses; adequação postural; meios auxiliares de locomoção; acessibilidade.',
      ['órtese', 'prótese', 'bengala', 'cadeira de rodas'],
    ],
  ]),
  makeAxis(10, 'P2', 'Fisioterapia nas áreas clínicas', [
    [
      'Musculoesquelética, traumato-ortopédica e reumatológica: traumas, coluna, doenças degenerativas e inflamatórias, pós-operatório, dor crônica, amputações e hanseníase',
      'Fisioterapia musculoesquelética, traumato-ortopédica e reumatológica: lesões traumáticas; fraturas, luxações e lesões musculares, ligamentares e tendíneas; alterações da coluna vertebral; doenças degenerativas e inflamatórias; condições pré e pós-operatórias; artroplastias; dor musculoesquelética e dor crônica; reabilitação funcional; amputações e reabilitação da pessoa amputada; atuação fisioterapêutica na hanseníase.',
      ['ortopedia', 'reumatologia', 'dor crônica', 'amputação', 'hanseníase'],
    ],
    [
      'Neurofuncional: AVC, traumatismo cranioencefálico, lesão medular, doenças neuromusculares, paralisia cerebral e TEA',
      'Fisioterapia neurofuncional: acidente vascular cerebral; traumatismo cranioencefálico; lesão medular; doenças neuromusculares e neurodegenerativas; paralisia cerebral e alterações do desenvolvimento neuropsicomotor; controle motor, tônus, equilíbrio, coordenação e marcha; funcionalidade e independência funcional; fisioterapia aplicada ao Transtorno do Espectro Autista e demais transtornos do neurodesenvolvimento.',
      ['AVC', 'TCE', 'lesão medular', 'paralisia cerebral', 'TEA'],
    ],
    [
      'Cardiorrespiratória: avaliação, higiene brônquica, reabilitação pulmonar e cardiovascular e pós-operatório cardiotorácico',
      'Fisioterapia cardiorrespiratória: avaliação cardiovascular e respiratória; fisiopatologia das principais doenças cardiovasculares e respiratórias; técnicas de higiene brônquica e expansão pulmonar; treinamento muscular respiratório; exercício e condicionamento cardiorrespiratório; reabilitação pulmonar e cardiovascular; fisioterapia no pré e pós-operatório cardiotorácico e abdominal; monitorização cardiorrespiratória.',
      ['DPOC', 'higiene brônquica', 'reabilitação cardíaca'],
    ],
    [
      'Pediatria e neonatologia: desenvolvimento neuropsicomotor, prematuridade, bronquiolite, oxigenoterapia e ventilação',
      'Fisioterapia em pediatria e neonatologia: desenvolvimento neuropsicomotor; avaliação e intervenção no recém-nascido, lactente, criança e adolescente; prematuridade; doenças respiratórias pediátricas e neonatais (bronquiolite); doenças neuromusculares e alterações neurológicas e musculoesqueléticas na infância; fisioterapia respiratória pediátrica e neonatal; oxigenoterapia, cânula nasal de alto fluxo, ventilação não invasiva e invasiva; assistência fisioterapêutica em unidades neonatais e pediátricas.',
      ['DNPM', 'prematuridade', 'bronquiolite'],
    ],
    [
      'Geriatria e gerontologia: envelhecimento, avaliação multidimensional, fragilidade, sarcopenia, quedas e autonomia',
      'Fisioterapia em geriatria e gerontologia: fisiologia do envelhecimento; avaliação multidimensional e funcional da pessoa idosa; fragilidade e sarcopenia; alterações de equilíbrio e marcha; risco e prevenção de quedas; exercício terapêutico na pessoa idosa; prevenção de incapacidades; promoção e manutenção da autonomia, independência e funcionalidade.',
      ['fragilidade', 'sarcopenia', 'quedas', 'TUG'],
    ],
    [
      'Saúde da mulher e saúde pélvica: assoalho pélvico, incontinências, prolapso, dor pélvica, gestação e puerpério',
      'Fisioterapia na saúde da mulher e saúde pélvica: anatomia e fisiologia do assoalho pélvico; avaliação funcional do assoalho pélvico; incontinência urinária e fecal; prolapso de órgãos pélvicos; disfunções miccionais e evacuatórias; dor pélvica; disfunções sexuais relacionadas à função do assoalho pélvico; gestação, parto e puerpério; recursos e técnicas fisioterapêuticas aplicadas à saúde pélvica.',
      ['assoalho pélvico', 'incontinência', 'puerpério'],
    ],
    [
      'Oncologia e cuidados paliativos: reabilitação, fadiga, linfedema e controle de sintomas',
      'Fisioterapia em oncologia e cuidados paliativos: avaliação e reabilitação funcional da pessoa com câncer; repercussões funcionais do câncer e de seus tratamentos; fadiga relacionada ao câncer; linfedema; exercício terapêutico em oncologia; fisioterapia nas alterações vasculares e linfáticas; princípios dos cuidados paliativos e reabilitação paliativa; controle de sintomas; promoção do conforto, funcionalidade e qualidade de vida (Resoluções COFFITO nº 660/2026 e nº 662/2026).',
      ['linfedema', 'fadiga oncológica', 'Resolução COFFITO 660/2026', 'Resolução COFFITO 662/2026'],
    ],
    [
      'Pacientes queimados: repercussões respiratórias e musculoesqueléticas, posicionamento, contraturas, cicatrizes e mobilização precoce',
      'Fisioterapia em pacientes queimados: repercussões respiratórias e musculoesqueléticas; posicionamento terapêutico; prevenção e tratamento de contraturas e deformidades; manutenção e recuperação da amplitude de movimento; mobilização precoce; exercício terapêutico; manejo de cicatrizes e retrações; prevenção de complicações decorrentes da imobilidade; reabilitação funcional e reintegração às atividades de vida diária.',
      ['queimados', 'contratura', 'cicatriz'],
    ],
  ]),
  makeAxis(11, 'P2', 'Fisioterapia hospitalar, urgência e terapia intensiva', [
    [
      'Atuação em internação, pronto atendimento e cuidados intermediários: paciente crítico, insuficiência respiratória aguda, mobilização precoce, alta hospitalar e protocolos da SES-DF',
      'Fisioterapia hospitalar: atuação nas unidades de internação, pronto atendimento, emergência e unidades de cuidados intermediários; avaliação e assistência fisioterapêutica ao paciente crítico adulto, pediátrico e neonatal; insuficiência respiratória aguda; monitorização do paciente crítico; prevenção das complicações relacionadas à hospitalização e à imobilidade; mobilização precoce e reabilitação hospitalar; posicionamento terapêutico; fraqueza adquirida na UTI; planejamento da alta hospitalar; protocolos da SES-DF de conduta fisioterapêutica em enfermarias e unidades de urgência e emergência.',
      ['UTI', 'mobilização precoce', 'IRpA'],
    ],
    [
      'Suporte ventilatório e oxigenoterapia: baixo e alto fluxo, ventilação não invasiva e invasiva, modos, parâmetros, assincronias, proteção pulmonar, desmame e extubação',
      'Suporte ventilatório e oxigenoterapia: oxigenoterapia; sistemas de baixo e alto fluxo; cânula nasal de alto fluxo; ventilação não invasiva; ventilação mecânica invasiva; modos e parâmetros ventilatórios; monitorização da ventilação mecânica; mecânica respiratória; interação paciente-ventilador e assincronias; estratégias de proteção pulmonar; desmame da ventilação mecânica, teste de respiração espontânea e extubação; prevenção de complicações relacionadas ao suporte ventilatório.',
      ['VNI', 'VMI', 'PEEP', 'desmame', 'assincronia'],
    ],
    [
      'Urgências, emergências e primeiros socorros: suporte básico de vida, parada cardiorrespiratória e prevenção de lesões e acidentes',
      'Urgências, emergências e primeiros socorros: reconhecimento das principais situações de urgência e emergência relacionadas à atuação fisioterapêutica; suporte básico de vida; parada cardiorrespiratória; primeiros socorros; prevenção de lesões e acidentes.',
      ['SBV', 'PCR', 'RCP'],
    ],
    [
      'Exames complementares: gasometria, espirometria, provas de função pulmonar, radiografia e exames laboratoriais',
      'Exames complementares aplicados à fisioterapia: gasometria arterial; espirometria e provas de função pulmonar; radiografia; exames laboratoriais relevantes para a prática fisioterapêutica; interpretação de exames complementares no contexto da avaliação e intervenção fisioterapêutica.',
      ['gasometria', 'espirometria', 'radiografia'],
    ],
  ]),
  makeAxis(12, 'P2', 'Atenção primária, saúde coletiva e saúde do trabalhador', [
    [
      'Fisioterapia na APS e na saúde coletiva: promoção, prevenção, educação em saúde, condições crônicas, eSF, eMulti, PNPIC, PNPS e PNEPS',
      'Fisioterapia na Atenção Primária e Saúde Coletiva: atuação nos diferentes níveis de atenção à saúde; promoção da saúde e prevenção de agravos e incapacidades; educação em saúde e mobilização social; atenção às condições crônicas; atuação nas Equipes de Saúde da Família e nas equipes multiprofissionais (eMulti – Portaria GM/MS nº 635/2023 e atualizações); práticas integrativas e complementares (PNPIC – Portaria GM/MS nº 971/2006 e atualizações); Política Nacional de Promoção da Saúde (PRC GM/MS nº 2/2017) e Política Nacional de Educação Permanente em Saúde (Portaria GM/MS nº 198/2004 e atualizações).',
      ['eMulti', 'eSF', 'promoção da saúde'],
    ],
    [
      'Atenção especializada e domiciliar: reabilitação ambulatorial, Melhor em Casa, orientação de cuidadores, continuidade do cuidado, referência e contrarreferência',
      'Atenção especializada e atenção domiciliar: reabilitação ambulatorial; atenção ambulatorial especializada; atenção domiciliar (Programa Melhor em Casa – Portaria GM/MS nº 825/2016, consolidada na Portaria de Consolidação GM/MS nº 5/2017 e atualizada pela Portaria GM/MS nº 3.005/2024); avaliação e assistência fisioterapêutica no domicílio; orientação e treinamento de pacientes, familiares e cuidadores; continuidade e transição do cuidado; referência e contrarreferência.',
      ['Melhor em Casa', 'atenção domiciliar', 'cuidadores'],
    ],
    [
      'Saúde do trabalhador: ergonomia, LER/DORT, ginástica laboral, reabilitação profissional e Política Nacional de Saúde do Trabalhador',
      'Fisioterapia do trabalho e saúde do trabalhador: ergonomia e análise ergonômica do trabalho; doenças e agravos relacionados ao trabalho; distúrbios osteomusculares relacionados ao trabalho (DORT/LER); ginástica laboral; práticas preventivas no ambiente de trabalho; reabilitação profissional; Política Nacional de Saúde do Trabalhador e da Trabalhadora (Portaria GM/MS nº 1.823/2012 e atualizações).',
      ['ergonomia', 'DORT', 'saúde do trabalhador'],
    ],
  ]),
  makeAxis(13, 'P2', 'Funcionalidade, gestão, segurança e proteção de dados', [
    [
      'Funcionalidade e tecnologia assistiva: CIF, resultados funcionais, reabilitação da pessoa com deficiência, órteses, próteses e acessibilidade',
      'Funcionalidade, reabilitação e tecnologias assistivas: funcionalidade, incapacidade e participação social; Classificação Internacional de Funcionalidade, Incapacidade e Saúde (CIF); avaliação de resultados funcionais; reabilitação da pessoa com deficiência; tecnologia assistiva; órteses, próteses e meios auxiliares de locomoção; acessibilidade; promoção da autonomia e independência funcional.',
      ['CIF', 'pessoa com deficiência'],
    ],
    [
      'SUS e Redes de Atenção: regionalização, RAS, linhas de cuidado, regulação do acesso e Rede de Cuidados à Pessoa com Deficiência',
      'Sistema Único de Saúde e Redes de Atenção à Saúde: princípios e diretrizes do SUS (Lei nº 8.080/1990 e Lei nº 8.142/1990 e suas alterações); organização e funcionamento; Redes de Atenção à Saúde (PRC GM/MS nº 3/2017); regionalização; integralidade e continuidade do cuidado; linhas de cuidado; regulação do acesso; Rede de Cuidados à Pessoa com Deficiência; promoção, prevenção, tratamento, reabilitação e cuidados paliativos; trabalho multiprofissional e interdisciplinar.',
      ['RAS', 'linhas de cuidado', 'regulação'],
    ],
    [
      'Humanização e cuidado centrado na pessoa: PNH, acolhimento, comunicação, autonomia e participação da família',
      'Humanização e cuidado centrado na pessoa: Política Nacional de Humanização; acolhimento; comunicação em saúde; autonomia do usuário; participação do paciente e da família no cuidado; cuidado centrado na pessoa e na família; comunicação interprofissional.',
      ['PNH', 'acolhimento'],
    ],
    [
      'Gestão, qualidade e indicadores: organização de serviços, dimensionamento e indicadores de estrutura, processo e resultado',
      'Gestão, qualidade e indicadores em Fisioterapia: organização e gerenciamento dos serviços; planejamento da assistência; dimensionamento e organização do trabalho; indicadores de estrutura, processo e resultado; indicadores assistenciais, de qualidade, segurança e funcionalidade; monitoramento e avaliação de resultados; gestão da qualidade; educação permanente em saúde.',
      ['Donabedian', 'indicadores', 'dimensionamento'],
    ],
    [
      'Prática baseada em evidências: pergunta clínica, busca bibliográfica, análise crítica, níveis de evidência e decisão clínica',
      'Prática Baseada em Evidências em Fisioterapia: fundamentos; formulação de perguntas clínicas; busca bibliográfica; leitura e análise crítica; tipos de estudos; níveis e qualidade da evidência; validade e aplicabilidade; integração entre evidência científica, experiência profissional, contexto e preferências da pessoa atendida; tomada de decisão clínica.',
      ['PICO', 'revisão sistemática', 'níveis de evidência'],
    ],
    [
      'Segurança do paciente, controle de infecções, biossegurança, LGPD, sigilo profissional e ética no serviço público',
      'Segurança do paciente, controle de infecções e biossegurança: Portaria GM/MS nº 529/2013 (Programa Nacional de Segurança do Paciente) e RDC Anvisa nº 36/2013 e suas alterações; identificação e prevenção de eventos adversos; prevenção de quedas e de lesões por pressão; higienização das mãos; precauções padrão e específicas; prevenção e controle das infecções relacionadas à assistência à saúde; segurança na utilização de equipamentos, dispositivos e tecnologias em Fisioterapia; biossegurança e NR-32. Lei nº 13.709/2018 (LGPD) e sigilo profissional em fisioterapia; proteção de dados de pacientes; ética no serviço público.',
      ['Portaria 529/2013', 'RDC 36/2013', 'NR-32', 'LGPD'],
    ],
  ]),
  makeAxis(14, 'P3', 'Atualidades (somente para a prova discursiva)', [
    [
      'Temas atuais de segurança, transportes, política, economia, sociedade, educação, saúde, cultura, tecnologia, energia, relações internacionais, desenvolvimento sustentável e ecologia',
      'Tópicos relevantes e atuais de diversas áreas, tais como segurança, transportes, política, economia, sociedade, educação, saúde, cultura, tecnologia, energia, relações internacionais, desenvolvimento sustentável e ecologia.',
      ['atualidades', 'redação', 'discursiva'],
    ],
  ]),
];

export const OFFICIAL_EDITAL: EditalDocument = Object.freeze({
  heading: 'SES-DF · ESPECIALISTA EM SAÚDE · FISIOTERAPEUTA',
  version: 'Edital nº 1 – SES/DF, de 15/12/2026 (Cebraspe)',
  axes: Object.freeze(RAW_AXES),
});
export const ALL_EDITAL_ITEMS: readonly EditalItem[] = Object.freeze(
  OFFICIAL_EDITAL.axes.flatMap((axis) =>
    axis.sections.flatMap((section) => section.items)
  )
);

export const EDITAL_ITEM_MAP: Readonly<Record<string, EditalItem>> = Object.freeze(
  Object.fromEntries(ALL_EDITAL_ITEMS.map((item) => [item.id, item]))
);

export const EDITAL_AXIS_MAP: Readonly<Record<string, EditalAxis>> = Object.freeze(
  Object.fromEntries(OFFICIAL_EDITAL.axes.map((axis) => [axis.id, axis]))
);

export function getEditalItemById(itemId: string): EditalItem | undefined {
  return EDITAL_ITEM_MAP[itemId];
}

export function getEditalAxisById(axisId: string): EditalAxis | undefined {
  return EDITAL_AXIS_MAP[axisId];
}

export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function searchEditalItems(query: string): readonly EditalItem[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return ALL_EDITAL_ITEMS;

  return ALL_EDITAL_ITEMS.filter((item) => {
    const axis = EDITAL_AXIS_MAP[item.axisId];
    const haystack = normalizeSearchText(
      [
        item.id,
        item.title,
        item.literalText,
        axis?.literalTitle ?? '',
        ...item.keywords,
      ].join(' ')
    );
    return haystack.includes(normalized);
  });
}
