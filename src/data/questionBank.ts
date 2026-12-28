import { Question } from '../types/edital';
import { QUESTIONS_P1 } from './questions/p1';
import { QUESTIONS_P2 } from './questions/p2';

// Banco no formato Cebraspe (Certo/Errado). Rode `npm run check` depois de incluir itens.
export const INITIAL_QUESTIONS: readonly Question[] = Object.freeze([
  ...QUESTIONS_P1,
  ...QUESTIONS_P2,
]);
