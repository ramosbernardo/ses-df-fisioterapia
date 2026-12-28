import { Question, QuestionPattern } from '../../types/edital';

export const OPTIONS_CE = Object.freeze(['Certo', 'Errado'] as const);

/** Cria um item no formato Cebraspe. gabarito: 'C' = Certo, 'E' = Errado. */
export function ce(
  id: string,
  editalItemId: string,
  questionPattern: QuestionPattern,
  gabarito: 'C' | 'E',
  statement: string,
  comentario: string,
  difficulty: Question['difficulty'] = 'Intermediaria'
): Question {
  return Object.freeze({
    id,
    editalItemId,
    format: 'certo_errado' as const,
    questionPattern,
    difficulty,
    boardStyle: 'Item inédito · estilo Cebraspe',
    statement,
    options: OPTIONS_CE,
    correctIndex: gabarito === 'C' ? 0 : 1,
    explanation: comentario,
    correctAnalysis: comentario,
  });
}
