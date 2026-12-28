import { DiscursiveCase, DiscursiveCriterion } from '../types/edital';

// Prova discursiva (P3): texto de até 30 linhas, tema comum a todas as especialidades, 30 pontos.
// Nota = NC − 6 × NE ÷ TL (NC: conteúdo; NE: erros de língua; TL: linhas escritas).
function criterios(labels: readonly [string, string, string]) {
  return Object.freeze({
    conteudoMax: 30 as const,
    items: Object.freeze(
      labels.map(
        (label, i): DiscursiveCriterion =>
          Object.freeze({
            id: `c${i + 1}`,
            label,
            maxPoints: 10,
            description: 'Avalie se o aspecto foi respondido por completo, com exemplo ou justificativa.',
          })
      )
    ),
  });
}

const ESTRUTURA = Object.freeze([
  'Introdução (4 a 5 linhas): apresente o tema e a ideia central.',
  'Desenvolvimento (um parágrafo por aspecto, 7 a 8 linhas cada).',
  'Conclusão curta (2 a 3 linhas), retomando a ideia central.',
]);

export const DISCURSIVE_CASES: readonly DiscursiveCase[] = Object.freeze([
  {
    id: 'ses-disc-01',
    title: 'Envelhecimento da população e organização do SUS',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '5.4', '5.5']),
    scenario:
      'O envelhecimento da população brasileira muda o perfil de adoecimento e aumenta a procura por cuidado contínuo, o que exige novas formas de organizar os serviços públicos de saúde.',
    commandText: 'Redija um texto dissertativo, em até 30 linhas, atendendo aos aspectos a seguir:',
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
  },
  {
    id: 'ses-disc-02',
    title: 'Saúde digital e proteção de dados',
    axisNumber: 14,
    editalItemIds: Object.freeze(['14.1', '6.3', '5.6']),
    scenario:
      'Prontuários eletrônicos, teleatendimento e inteligência artificial ampliam a capacidade dos serviços de saúde, mas aumentam o volume de dados sensíveis em circulação.',
    commandText: 'Redija um texto dissertativo, em até 30 linhas, atendendo aos aspectos a seguir:',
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
  },
]);
