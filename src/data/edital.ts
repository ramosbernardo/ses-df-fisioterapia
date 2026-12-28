import { EditalAxis, EditalDocument, EditalItem, ExamBlock } from '../types/edital';

// Conteúdo programático do Edital nº 1 – SES/DF, de 15/12/2026 (Cebraspe), Cargo 17: Fisioterapeuta.
// ATENÇÃO: os textos abaixo são uma SÍNTESE dos tópicos, não a transcrição literal.
// Antes de estudar por aqui, confira com o PDF oficial (veja docs/PROMPT_AI_STUDIO.md, passo 1).
// Eixos 1 a 6 = P1 (50 itens) · Eixos 7 a 13 = P2 (70 itens) · Eixo 14 = só discursiva (P3).

type RawItem = readonly [text: string, keywords: readonly string[]];

function makeAxis(
  number: number,
  block: ExamBlock,
  title: string,
  rawItems: readonly RawItem[]
): EditalAxis {
  const axisId = String(number);
  const sectionId = `${axisId}.0`;
  const items: readonly EditalItem[] = rawItems.map(([text, keywords], index) =>
    Object.freeze({
      id: `${axisId}.${index + 1}`,
      axisId,
      sectionId,
      code: String(index + 1),
      title: text,
      literalText: text,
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
    ['Compreensão e interpretação de textos e gêneros textuais', ['interpretação', 'gêneros', 'inferência']],
    ['Ortografia oficial', ['ortografia', 'acentuação']],
    ['Coesão textual e emprego de tempos e modos verbais', ['conectores', 'referenciação', 'verbos']],
    ['Morfossintaxe, pontuação, concordância, regência, crase e colocação pronominal', ['crase', 'vírgula', 'concordância', 'regência', 'próclise']],
    ['Reescrita de frases e parágrafos', ['reescrita', 'equivalência', 'substituição']],
  ]),
  makeAxis(2, 'P1', 'Lei Orgânica do Distrito Federal', [
    ['Fundamentos da organização dos poderes e da administração do DF', ['LODF', 'fundamentos', 'autonomia']],
    ['Organização do Distrito Federal', ['Regiões Administrativas', 'competências']],
    ['Organização dos poderes', ['Câmara Legislativa', 'Governador', 'Executivo']],
    ['Tributação e orçamento', ['tributos', 'orçamento', 'PPA', 'LDO', 'LOA']],
    ['Ordem econômica', ['ordem econômica', 'livre iniciativa']],
  ]),
  makeAxis(3, 'P1', 'Conhecimentos do DF e Política para Mulheres', [
    ['Realidade do Distrito Federal e da RIDE', ['RIDE', 'Entorno', 'LC 94/1998']],
    ['Políticas distritais para mulheres e rede de enfrentamento à violência', ['II PDPM', 'Decreto 42.590/2021', 'PDCV-Mulher', 'Decreto 48.878/2026']],
    ['Lei Maria da Penha (Lei nº 11.340/2006)', ['Lei 11.340/2006', 'medida protetiva', 'formas de violência']],
  ]),
  makeAxis(4, 'P1', 'Noções de Primeiros Socorros', [
    ['Cuidados iniciais, engasgo, sangramentos, fraturas, queimaduras, desmaio, convulsões, intoxicações, suporte básico de vida e parada cardiorrespiratória', ['SBV', 'PCR', 'engasgo', 'hemorragia', 'convulsão']],
  ]),
  makeAxis(5, 'P1', 'Conhecimentos comuns de Saúde Pública – SUS', [
    ['História, princípios e diretrizes do SUS; Leis nº 8.080/1990 e nº 8.142/1990; Decreto nº 7.508/2011; Redes de Atenção à Saúde', ['Lei 8.080/1990', 'Lei 8.142/1990', 'Decreto 7.508/2011', 'Portaria de Consolidação 3/2017']],
    ['Constituição Federal: arts. 37, 194 e 195 e 196 a 200', ['CF/1988', 'art. 196', 'seguridade social']],
    ['Legislação distrital de saúde e da carreira', ['LODF', 'Lei 87/1989', 'Lei 3.320/2004', 'Lei 6.903/2021', 'Lei 7.216/2023', 'LC 840/2011']],
    ['Atenção Básica e Atenção Primária à Saúde', ['PNAB', 'Portaria 2.436/2017', 'eMulti', 'Portaria 635/2023', 'Portaria 825/2016', 'Portaria 3.005/2024']],
    ['Políticas nacionais de saúde', ['PNPS', 'PNH', 'PNPIC', 'PNEPS', 'Portaria 2.446/2014', 'Portaria 971/2006', 'Portaria 1.823/2012', 'Portaria 1.130/2015', 'Resolução CNS 588/2018']],
    ['Vigilância em saúde e sistemas de informação', ['Lei 6.259/1975', 'Lei 9.782/1999', 'notificação compulsória', 'Portaria de Consolidação 4/2017', 'Portaria 1.434/2020']],
    ['Planejamento e financiamento do SUS', ['LC 141/2012', 'EC 29/2000', 'Lei 8.142/1990', 'conselhos', 'fundos']],
  ]),
  makeAxis(6, 'P1', 'Saúde Pública, Ética, Segurança do Paciente e Proteção de Dados', [
    ['Ética no serviço público', ['Decreto 1.171/1994', 'LC 840/2011']],
    ['Segurança do paciente e biossegurança', ['Portaria 529/2013', 'RDC 36/2013', 'Portaria 2.095/2013', 'RDC 63/2011', 'NR-32']],
    ['Lei Geral de Proteção de Dados aplicada à saúde', ['LGPD', 'Lei 13.709/2018', 'Lei 13.853/2019', 'dados sensíveis']],
  ]),
  makeAxis(7, 'P2', 'Legislação profissional, ética e bioética', [
    ['Legislação profissional: regulamentação, COFFITO/CREFITO, jornada, registro, atribuições privativas, responsabilidade técnica e atuação no SUS', ['Decreto-Lei 938/1969', 'Lei 6.316/1975', 'Lei 8.856/1994', 'COFFITO']],
    ['Código de Ética e Deontologia: bioética, sigilo, autonomia e relações com paciente, família e equipe', ['Resolução COFFITO 424/2013', 'bioética', 'sigilo']],
    ['Normas complementares: habilitação, diagnóstico fisioterapêutico, prontuário, RNPF, CBDF, RQE, títulos e especialidades', ['RNPF', 'CBDF', 'RQE', 'especialidades']],
    ['Documentação técnica: pareceres, relatórios, laudos, registro em prontuário, dados estatísticos e assessoramento', ['laudo', 'parecer', 'prontuário']],
  ]),
  makeAxis(8, 'P2', 'Fundamentos, avaliação e diagnóstico fisioterapêutico', [
    ['Fundamentos da Fisioterapia: história e evolução, áreas de atuação, anatomia e fisiologia aplicadas', ['história', 'anatomia', 'fisiologia']],
    ['Avaliação fisioterapêutica: anamnese, exame físico, função muscular, força, amplitude, tônus, marcha, dor e escalas', ['goniometria', 'MRC', 'Ashworth', 'EVA']],
    ['Diagnóstico e prognóstico cinético-funcional: raciocínio clínico, CIF, CBDF e avaliação da incapacidade', ['CIF', 'CBDF', 'prognóstico']],
  ]),
  makeAxis(9, 'P2', 'Cinesiologia, biomecânica e recursos terapêuticos', [
    ['Cinesiologia e biomecânica: movimento humano, anatomia funcional, cadeias cinéticas e análise da marcha', ['marcha', 'cadeia cinética', 'alavancas']],
    ['Cinesioterapia e exercício terapêutico: fisiologia do exercício, mobilização, alongamento, fortalecimento e treino funcional', ['alongamento', 'fortalecimento', 'contração excêntrica']],
    ['Recursos terapêuticos: hidroterapia, massoterapia, mecanoterapia, crioterapia, termoterapia, eletroterapia, fototerapia e ultrassom', ['TENS', 'ultrassom', 'laser', 'crioterapia']],
    ['Órteses, próteses e tecnologia assistiva: prescrição, adaptação, adequação postural, meios auxiliares e acessibilidade', ['órtese', 'prótese', 'bengala', 'cadeira de rodas']],
  ]),
  makeAxis(10, 'P2', 'Fisioterapia nas áreas clínicas', [
    ['Musculoesquelética, traumato-ortopédica e reumatológica: traumas, coluna, doenças degenerativas e inflamatórias, pós-operatório, dor crônica, amputações e hanseníase', ['ortopedia', 'reumatologia', 'dor crônica', 'amputação', 'hanseníase']],
    ['Neurofuncional: AVC, traumatismo cranioencefálico, lesão medular, doenças neuromusculares, paralisia cerebral e TEA', ['AVC', 'TCE', 'lesão medular', 'paralisia cerebral', 'TEA']],
    ['Cardiorrespiratória: avaliação, higiene brônquica, reabilitação pulmonar e cardiovascular e pós-operatório cardiotorácico', ['DPOC', 'higiene brônquica', 'reabilitação cardíaca']],
    ['Pediatria e neonatologia: desenvolvimento neuropsicomotor, prematuridade, bronquiolite, oxigenoterapia e ventilação', ['DNPM', 'prematuridade', 'bronquiolite']],
    ['Geriatria e gerontologia: envelhecimento, avaliação multidimensional, fragilidade, sarcopenia, quedas e autonomia', ['fragilidade', 'sarcopenia', 'quedas', 'TUG']],
    ['Saúde da mulher e saúde pélvica: assoalho pélvico, incontinências, prolapso, dor pélvica, gestação e puerpério', ['assoalho pélvico', 'incontinência', 'puerpério']],
    ['Oncologia e cuidados paliativos: reabilitação, fadiga, linfedema e controle de sintomas', ['linfedema', 'fadiga oncológica', 'Resolução COFFITO 660/2026', 'Resolução COFFITO 662/2026']],
    ['Pacientes queimados: repercussões respiratórias e musculoesqueléticas, posicionamento, contraturas, cicatrizes e mobilização precoce', ['queimados', 'contratura', 'cicatriz']],
  ]),
  makeAxis(11, 'P2', 'Fisioterapia hospitalar, urgência e terapia intensiva', [
    ['Atuação em internação, pronto atendimento e cuidados intermediários: paciente crítico, insuficiência respiratória aguda, mobilização precoce, alta hospitalar e protocolos da SES-DF', ['UTI', 'mobilização precoce', 'IRpA']],
    ['Suporte ventilatório e oxigenoterapia: baixo e alto fluxo, ventilação não invasiva e invasiva, modos, parâmetros, assincronias, proteção pulmonar, desmame e extubação', ['VNI', 'VMI', 'PEEP', 'desmame', 'assincronia']],
    ['Urgências, emergências e primeiros socorros: suporte básico de vida, parada cardiorrespiratória e prevenção de lesões e acidentes', ['SBV', 'PCR', 'RCP']],
    ['Exames complementares: gasometria, espirometria, provas de função pulmonar, radiografia e exames laboratoriais', ['gasometria', 'espirometria', 'radiografia']],
  ]),
  makeAxis(12, 'P2', 'Atenção primária, saúde coletiva e saúde do trabalhador', [
    ['Fisioterapia na APS e na saúde coletiva: promoção, prevenção, educação em saúde, condições crônicas, eSF, eMulti, PNPIC, PNPS e PNEPS', ['eMulti', 'eSF', 'promoção da saúde']],
    ['Atenção especializada e domiciliar: reabilitação ambulatorial, Melhor em Casa, orientação de cuidadores, continuidade do cuidado, referência e contrarreferência', ['Melhor em Casa', 'atenção domiciliar', 'cuidadores']],
    ['Saúde do trabalhador: ergonomia, LER/DORT, ginástica laboral, reabilitação profissional e Política Nacional de Saúde do Trabalhador', ['ergonomia', 'DORT', 'NR-17']],
  ]),
  makeAxis(13, 'P2', 'Funcionalidade, gestão, segurança e proteção de dados', [
    ['Funcionalidade e tecnologia assistiva: CIF, resultados funcionais, reabilitação da pessoa com deficiência, órteses, próteses e acessibilidade', ['CIF', 'pessoa com deficiência']],
    ['SUS e Redes de Atenção: regionalização, RAS, linhas de cuidado, regulação do acesso e Rede de Cuidados à Pessoa com Deficiência', ['RAS', 'linhas de cuidado', 'regulação']],
    ['Humanização e cuidado centrado na pessoa: PNH, acolhimento, comunicação, autonomia e participação da família', ['PNH', 'acolhimento']],
    ['Gestão, qualidade e indicadores: organização de serviços, dimensionamento e indicadores de estrutura, processo e resultado', ['Donabedian', 'indicadores', 'dimensionamento']],
    ['Prática baseada em evidências: pergunta clínica, busca bibliográfica, análise crítica, níveis de evidência e decisão clínica', ['PICO', 'revisão sistemática', 'níveis de evidência']],
    ['Segurança do paciente, controle de infecções, biossegurança, LGPD, sigilo profissional e ética no serviço público', ['Portaria 529/2013', 'RDC 36/2013', 'NR-32', 'LGPD']],
  ]),
  makeAxis(14, 'P3', 'Atualidades (somente para a prova discursiva)', [
    ['Temas atuais de segurança, transportes, política, economia, sociedade, educação, saúde, cultura, tecnologia, energia, relações internacionais, desenvolvimento sustentável e ecologia', ['atualidades', 'redação', 'discursiva']],
  ]),
];

export const OFFICIAL_EDITAL: EditalDocument = Object.freeze({
  heading: 'SES-DF · ESPECIALISTA EM SAÚDE · FISIOTERAPEUTA',
  version: 'Edital nº 1 – SES/DF, de 15/12/2026 (Cebraspe) · síntese dos tópicos',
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
        item.literalText,
        axis?.literalTitle ?? '',
        ...item.keywords,
      ].join(' ')
    );
    return haystack.includes(normalized);
  });
}
