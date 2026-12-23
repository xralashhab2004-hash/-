import { EXPRESSIONS_A2_A } from '@/src/data/expressionsA2A';
import { EXPRESSIONS_A2_B } from '@/src/data/expressionsA2B';
import { EXPRESSIONS_A2_C } from '@/src/data/expressionsA2C';
import { EXPRESSIONS_A2_D } from '@/src/data/expressionsA2D';
import { EXPRESSIONS_B1_A } from '@/src/data/expressionsB1A';
import { EXPRESSIONS_B1_B } from '@/src/data/expressionsB1B';
import { EXPRESSIONS_B1_C } from '@/src/data/expressionsB1C';
import { EXPRESSIONS_B1_PLUS_A } from '@/src/data/expressionsB1PlusA';
import { EXPRESSIONS_B1_PLUS_B } from '@/src/data/expressionsB1PlusB';
import { EXPRESSIONS_B2_A } from '@/src/data/expressionsB2A';
import { EXPRESSIONS_B2_B } from '@/src/data/expressionsB2B';
import { EXPRESSIONS_PART_1 } from '@/src/data/expressionsPart1';
import { EXPRESSIONS_PART_2 } from '@/src/data/expressionsPart2';
import { EXPRESSIONS_PART_3 } from '@/src/data/expressionsPart3';
import { EXISTING_SECOND_EXAMPLES } from '@/src/data/secondExamplesExisting';
import type { Expression, Level, StructureType } from '@/src/types/learning';

const ENRICHED_EXISTING: Expression[] = [
  ...EXPRESSIONS_PART_1,
  ...EXPRESSIONS_PART_2,
  ...EXPRESSIONS_PART_3,
].map((expr) => {
  const supplement = EXISTING_SECOND_EXAMPLES[expr.id];
  if (!supplement) return expr;
  return {
    ...expr,
    secondExampleEn: supplement.en,
    secondExampleAr: supplement.ar,
    visualKey: supplement.visualKey,
  };
});

const EXISTING_B1 = ENRICHED_EXISTING.filter((e) => e.level === 'B1');
const EXISTING_B1_PLUS = ENRICHED_EXISTING.filter((e) => e.level === 'B1+');
const EXISTING_B2 = ENRICHED_EXISTING.filter((e) => e.level === 'B2');

/**
 * Ordered 700-expression curriculum:
 * - A2:  200 expressions (Indices 0–199,   Stories 1–20)
 * - B1:  200 expressions (Indices 200–399, Stories 21–40)
 * - B1+: 150 expressions (Indices 400–549, Stories 41–55)
 * - B2:  150 expressions (Indices 550–699, Stories 56–70)
 *
 * Adding future batches only requires appending new modular files here.
 */
export const BUILTIN_EXPRESSIONS: Expression[] = [
  ...EXPRESSIONS_A2_A,
  ...EXPRESSIONS_A2_B,
  ...EXPRESSIONS_A2_C,
  ...EXPRESSIONS_A2_D,
  ...EXISTING_B1,
  ...EXPRESSIONS_B1_A,
  ...EXPRESSIONS_B1_B,
  ...EXPRESSIONS_B1_C,
  ...EXISTING_B1_PLUS,
  ...EXPRESSIONS_B1_PLUS_A,
  ...EXPRESSIONS_B1_PLUS_B,
  ...EXISTING_B2,
  ...EXPRESSIONS_B2_A,
  ...EXPRESSIONS_B2_B,
];

export const EXPRESSION_MAP: Record<string, Expression> = Object.fromEntries(
  BUILTIN_EXPRESSIONS.map((e) => [e.id, e])
);

export const EXPRESSIONS_BY_LEVEL: Record<Level, Expression[]> = {
  A2: BUILTIN_EXPRESSIONS.filter((e) => e.level === 'A2'),
  B1: BUILTIN_EXPRESSIONS.filter((e) => e.level === 'B1'),
  'B1+': BUILTIN_EXPRESSIONS.filter((e) => e.level === 'B1+'),
  B2: BUILTIN_EXPRESSIONS.filter((e) => e.level === 'B2'),
};

export function getExpressionBatch(batchNumber: number): Expression[] {
  const start = (batchNumber - 1) * 10;
  return BUILTIN_EXPRESSIONS.slice(start, start + 10);
}

export const STRUCTURE_TYPES: StructureType[] = [
  'Complex Sentence',
  'Compound Sentence',
  'Conditional Sentence',
  'Phrasal Verb in Context',
  'Common Collocation',
  'Natural Spoken Expression',
];

export const STRUCTURE_LABELS_AR: Record<StructureType, string> = {
  'Complex Sentence': 'جملة مركبة',
  'Compound Sentence': 'جملة معطوفة',
  'Conditional Sentence': 'جملة شرطية',
  'Phrasal Verb in Context': 'فعل مركب في السياق',
  'Common Collocation': 'متلازمة لفظية شائعة',
  'Natural Spoken Expression': 'تعبير محكي طبيعي',
};
