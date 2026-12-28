import { ALL_EDITAL_ITEMS, EDITAL_AXIS_MAP, EDITAL_ITEM_MAP } from '../src/data/edital';
import { DISCURSIVE_CASES } from '../src/data/discursiveCases';
import { INITIAL_QUESTIONS } from '../src/data/questionBank';
import { ALL_STUDY_GUIDES } from '../src/data/studyGuides';

const errors: string[] = [];
const ids = new Set<string>();
const statements = new Set<string>();
const count: Record<string, number> = { P1: 0, P2: 0, certo: 0, errado: 0 };
const covered = new Set<string>();

for (const q of INITIAL_QUESTIONS) {
  if (ids.has(q.id)) errors.push(`${q.id}: id repetido`);
  ids.add(q.id);
  const key = q.statement.trim().toLowerCase();
  if (statements.has(key)) errors.push(`${q.id}: enunciado repetido`);
  statements.add(key);
  const item = EDITAL_ITEM_MAP[q.editalItemId];
  if (!item) {
    errors.push(`${q.id}: item ${q.editalItemId} não existe no edital`);
    continue;
  }
  const block = EDITAL_AXIS_MAP[item.axisId].block;
  if (block === 'P3') errors.push(`${q.id}: o eixo 14 só é cobrado na discursiva`);
  if (q.options.length !== 2 || ![0, 1].includes(q.correctIndex)) errors.push(`${q.id}: não está em Certo/Errado`);
  if (!q.correctAnalysis?.trim()) errors.push(`${q.id}: sem comentário`);
  covered.add(item.id);
  count[block]++;
  count[q.correctIndex === 0 ? 'certo' : 'errado']++;
}
for (const id of Object.keys(ALL_STUDY_GUIDES)) {
  if (!EDITAL_ITEM_MAP[id]) errors.push(`caderno ${id}: item não existe no edital`);
}
for (const c of DISCURSIVE_CASES) {
  for (const id of c.editalItemIds) if (!EDITAL_ITEM_MAP[id]) errors.push(`${c.id}: item ${id} não existe`);
  const sum = c.criterios.items.reduce((a, i) => a + i.maxPoints, 0);
  if (sum !== 30) errors.push(`${c.id}: critérios somam ${sum}, e não 30`);
}
const objective = ALL_EDITAL_ITEMS.filter((i) => EDITAL_AXIS_MAP[i.axisId].block !== 'P3');
const missing = objective.filter((i) => !covered.has(i.id)).map((i) => i.id);

console.log(`Itens: ${INITIAL_QUESTIONS.length} (P1 ${count.P1}/50, P2 ${count.P2}/70 para uma prova completa)`);
console.log(`Gabarito: ${count.certo} certos, ${count.errado} errados`);
console.log(`Cobertura: ${covered.size}/${objective.length} tópicos${missing.length ? ` · faltam ${missing.join(', ')}` : ''}`);
console.log(`Cadernos: ${Object.keys(ALL_STUDY_GUIDES).length}/${objective.length}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('OK');
