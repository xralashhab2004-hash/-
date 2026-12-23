import type { Expression, KeyPhrase, Level, StructureType, VisualSceneKey } from '@/src/types/learning';

export type ExpressionTuple = [
  id: string,
  unitId: string,
  structureType: StructureType,
  english: string,
  arabic: string,
  explanationAr: string,
  keyPhrases: Array<[string, string]>,
  extraExampleEn: string,
  extraExampleAr: string,
  secondExampleEn: string,
  secondExampleAr: string,
  visualKey: VisualSceneKey,
];

const UNIT_SHORT: Record<string, string> = {
  dc: 'daily-conversations',
  eo: 'expressing-opinions',
  ad: 'agreeing-disagreeing',
  wp: 'work-professional',
  ss: 'social-situations',
  ps: 'problems-solutions',
  fr: 'feelings-reactions',
  mp: 'making-plans',
  sh: 'shopping-services',
  ed: 'explaining-describing',
  rs: 'requests-suggestions',
  ne: 'natural-expressions',
};

export function buildExpressions(level: Level, rows: ExpressionTuple[]): Expression[] {
  return rows.map(
    ([
      id,
      unitCode,
      structureType,
      english,
      arabic,
      explanationAr,
      phrases,
      extraExampleEn,
      extraExampleAr,
      secondExampleEn,
      secondExampleAr,
      visualKey,
    ]) => {
      const keyPhrases: KeyPhrase[] = phrases.map(([phrase, meaningAr]) => ({
        phrase,
        meaningAr,
      }));
      return {
        id,
        unitId: UNIT_SHORT[unitCode] ?? unitCode,
        level,
        structureType,
        english,
        arabic,
        explanationAr,
        keyPhrases,
        extraExampleEn,
        extraExampleAr,
        secondExampleEn,
        secondExampleAr,
        visualKey,
      };
    }
  );
}
