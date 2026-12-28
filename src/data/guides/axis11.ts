import { StudyGuide } from '../../types/edital';

// Caderno-modelo: use esta estrutura para os demais itens.
export const GUIDES_AXIS_11: Record<string, StudyGuide> = {
  '11.2': {
    itemId: '11.2',
    highYieldSummary: [
      'Objetivo do suporte ventilatório: melhorar a troca gasosa e reduzir o trabalho respiratório enquanto a causa da insuficiência é tratada.',
      'Oxigenoterapia: sistemas de **baixo fluxo** (cateter nasal, máscara simples) entregam FiO2 variável, conforme o padrão respiratório. A máscara de Venturi entrega FiO2 controlada. O **cateter nasal de alto fluxo** oferece gás aquecido e umidificado e gera leve pressão positiva.',
      'VNI: tem indicação consolidada na exacerbação da DPOC com acidose respiratória e no edema agudo de pulmão cardiogênico. Exige paciente capaz de proteger a via aérea e reavaliação precoce.',
      'Modos básicos da VMI: no **volume controlado**, o volume é fixo e a pressão varia. Na **pressão controlada**, a pressão é fixa e o volume varia. Na **pressão de suporte**, o paciente dispara todos os ciclos e a ciclagem ocorre por fluxo.',
      'Ventilação protetora na SDRA: volume corrente em torno de `6 mL/kg` de peso predito, pressão de platô de até `30 cmH2O` e pressão de distensão (platô − PEEP) de até `15 cmH2O`.',
      'Desmame: com a causa controlada e o paciente estável, faz-se o teste de respiração espontânea por 30 a 120 minutos, em tubo T ou com pressão de suporte baixa.',
    ],
    technicalReference: [
      'Pressão de distensão (driving pressure) = pressão de platô − PEEP',
      'Índice de respiração rápida e superficial = FR ÷ VC (em litros) | valor abaixo de 105 favorece o sucesso do desmame',
      'Peso predito: homem = 50 + 0,91 × (altura em cm − 152,4) | mulher = 45,5 + 0,91 × (altura em cm − 152,4)',
    ],
    examTraps: [
      'O volume corrente protetor usa o peso predito, não o peso real.',
      'Pressão de pico alta com platô normal sugere aumento de resistência (secreção, broncoespasmo), não queda de complacência.',
      'Desmame (retirar o ventilador) e extubação (retirar o tubo) são decisões diferentes.',
    ],
    keyTerms: [
      'PEEP: pressão positiva mantida ao final da expiração',
      'Autodisparo: ciclo iniciado sem esforço do paciente',
      'Duplo disparo: dois ciclos seguidos em um mesmo esforço inspiratório',
    ],
  },
};
