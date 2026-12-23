import { EXPRESSIONS_PART_1 } from '@/src/data/expressionsPart1';
import { EXPRESSIONS_PART_2 } from '@/src/data/expressionsPart2';
import { EXPRESSIONS_PART_3 } from '@/src/data/expressionsPart3';
import type { Expression, StructureType } from '@/src/types/learning';

export const BUILTIN_EXPRESSIONS: Expression[] = [
  ...EXPRESSIONS_PART_1,
  ...EXPRESSIONS_PART_2,
  ...EXPRESSIONS_PART_3,
];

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
