export type StudyStatus = 'nao_iniciado' | 'em_estudo' | 'revisar' | 'dominado';

export type QuestionFormat = 'certo_errado';

// P1 = conhecimentos gerais · P2 = conhecimentos específicos · P3 = só discursiva
export type ExamBlock = 'P1' | 'P2' | 'P3';

export type QuestionPattern =
  | 'conceito'
  | 'lei_seca'
  | 'caso_clinico'
  | 'restritivo'
  | 'interpretacao';

export interface EditalItem {
  readonly id: string;
  readonly axisId: string;
  readonly sectionId: string;
  readonly code: string;
  readonly title: string;
  readonly literalText: string;
  readonly keywords: readonly string[];
}

export interface EditalSection {
  readonly id: string;
  readonly axisId: string;
  readonly code: string;
  readonly title: string;
  readonly literalText: string;
  readonly items: readonly EditalItem[];
}

export interface EditalAxis {
  readonly id: string;
  readonly number: number;
  readonly block: ExamBlock;
  readonly title: string;
  readonly literalTitle: string;
  readonly sections: readonly EditalSection[];
}

export interface EditalDocument {
  readonly heading: string;
  readonly version: string;
  readonly axes: readonly EditalAxis[];
}

export interface StudyGuide {
  readonly itemId: string;
  readonly highYieldSummary: readonly string[];
  readonly technicalReference?: readonly string[];
  readonly examTraps: readonly string[];
  readonly keyTerms: readonly string[];
  readonly cheatSheet?: readonly { readonly topic: string; readonly facts: string }[];
}

export interface Flashcard {
  readonly id: string;
  readonly itemId: string;
  readonly front: string;
  readonly back: string;
}

export interface SRSProgress {
  readonly cardId: string;
  readonly intervalDays: number;
  readonly easeFactor: number;
  readonly repetitions: number;
  readonly nextReviewAt: number;
  readonly lastReviewedAt: number;
}

export interface Question {
  readonly id: string;
  readonly editalItemId: string;
  readonly extraEditalItemIds?: readonly string[];
  readonly format: QuestionFormat;
  readonly questionPattern?: QuestionPattern;
  readonly difficulty: 'Basica' | 'Intermediaria' | 'Avancada';
  readonly boardStyle: string;
  readonly statement: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanation: string;
  readonly correctAnalysis?: string;
  readonly isCustom?: boolean;
}

export interface DiscursiveSubtask {
  readonly letter: 'A' | 'B' | 'C';
  readonly prompt: string;
  readonly expectedAnswer: string;
  readonly keyPoints: readonly string[];
}

export interface DiscursiveCriterion {
  readonly id: string;
  readonly label: string;
  readonly maxPoints: number;
  readonly description: string;
}

export interface DiscursiveCriteriaConfig {
  readonly conteudoMax: 30;
  readonly items: readonly DiscursiveCriterion[];
}

export interface DiscursiveSource {
  readonly label: string;
  readonly url: string;
}

export interface DiscursiveCase {
  readonly id: string;
  readonly title: string;
  readonly axisNumber: number;
  readonly editalItemIds: readonly string[];
  readonly scenario: string;
  readonly commandText: string;
  readonly maxLines: 30;
  readonly subtasks: readonly DiscursiveSubtask[];
  readonly criterios: DiscursiveCriteriaConfig;
  readonly estruturaSugerida: readonly string[];
  readonly errosComuns: readonly string[];
  readonly fontes: readonly DiscursiveSource[];
}

export interface DiscursiveAttemptRecord {
  readonly id: string;
  readonly caseId: string;
  readonly createdAt: number;
  readonly draft: string;
  readonly lineCount: number;
  readonly criterionScores: Record<string, number>;
  readonly conteudoScore: number;
  readonly languageErrors: number;
  readonly totalScore: number;
}

export interface QuizAnswerRecord {
  readonly questionId: string;
  readonly editalItemId: string;
  readonly selectedIndex: number | null;
  readonly isCorrect: boolean;
}

export interface QuizSessionRecord {
  readonly id: string;
  readonly createdAt: number;
  readonly durationSeconds: number;
  readonly scopeLabel: string;
  readonly modeLabel?: string;
  readonly totalQuestions: number;
  readonly correctCount: number;
  readonly answers: readonly QuizAnswerRecord[];
}

export interface UserStudyStore {
  readonly schemaVersion: number;
  readonly theme: 'dark' | 'light';
  readonly itemStatuses: Record<string, StudyStatus>;
  readonly itemNotes: Record<string, string>;
  readonly srsProgress: Record<string, SRSProgress>;
  readonly quizHistory: readonly QuizSessionRecord[];
  readonly customQuestions: readonly Question[];
  readonly discursiveDrafts: Record<string, string>;
  readonly discursiveAttempts: readonly DiscursiveAttemptRecord[];
}
