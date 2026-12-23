import assert from 'node:assert/strict';
import test from 'node:test';
import { CONVERSATIONS } from '@/src/data/conversations';
import { EXERCISE_TYPES_META, buildExerciseSession } from '@/src/data/exercises';
import { BUILTIN_EXPRESSIONS, EXPRESSION_MAP, EXPRESSIONS_BY_LEVEL } from '@/src/data/expressions';
import { STORIES } from '@/src/data/stories';
import { VISUAL_THEMES, resolveVisualKey } from '@/src/data/visualThemes';
import {
  appendQuizAttempt,
  bumpDailyActivity,
  computeLevelEligibility,
  getDefaultProgress,
  loadProgress,
} from '@/src/services/storage';

test('expression bank contains exactly 700 unique expressions with exact level split and A2 distribution', () => {
  assert.equal(BUILTIN_EXPRESSIONS.length, 700);
  assert.equal(EXPRESSIONS_BY_LEVEL.A2.length, 200);
  assert.equal(EXPRESSIONS_BY_LEVEL.B1.length, 200);
  assert.equal(EXPRESSIONS_BY_LEVEL['B1+'].length, 150);
  assert.equal(EXPRESSIONS_BY_LEVEL.B2.length, 150);

  const a2ByUnit = EXPRESSIONS_BY_LEVEL.A2.reduce<Record<string, number>>((acc, e) => {
    acc[e.unitId] = (acc[e.unitId] ?? 0) + 1;
    return acc;
  }, {});
  assert.equal(a2ByUnit['daily-conversations'], 40);
  assert.equal(a2ByUnit['social-situations'], 30);
  assert.equal(a2ByUnit['requests-suggestions'], 30);
  assert.equal(a2ByUnit['feelings-reactions'], 30);
  assert.equal(a2ByUnit['shopping-services'], 25);
  assert.equal(a2ByUnit['work-professional'], 25);
  assert.equal((a2ByUnit['making-plans'] ?? 0) + (a2ByUnit['problems-solutions'] ?? 0), 20);

  const ids = new Set<string>();
  const normalizedEn = new Set<string>();

  for (const expr of BUILTIN_EXPRESSIONS) {
    assert.ok(expr.id && !ids.has(expr.id), `Duplicate or empty ID: ${expr.id}`);
    ids.add(expr.id);

    const key = expr.english
      .trim()
      .toLowerCase()
      .replace(/[.,!?;:"'’—-]+/g, '')
      .replace(/\s+/g, ' ');
    assert.ok(!normalizedEn.has(key), `Duplicate English sentence across library: ${expr.id} -> ${expr.english}`);
    normalizedEn.add(key);

    assert.ok(expr.arabic.trim().length > 0, `Missing Arabic on ${expr.id}`);
    assert.ok(expr.explanationAr.trim().length > 0, `Missing explanation on ${expr.id}`);
    assert.ok(expr.keyPhrases.length > 0, `Missing keyPhrases on ${expr.id}`);
    assert.ok(expr.extraExampleEn.trim().length > 0, `Missing extraExampleEn on ${expr.id}`);
    assert.ok(expr.extraExampleAr.trim().length > 0, `Missing extraExampleAr on ${expr.id}`);
    assert.ok(expr.secondExampleEn && expr.secondExampleEn.trim().length > 0, `Missing secondExampleEn on ${expr.id}`);
    assert.ok(expr.secondExampleAr && expr.secondExampleAr.trim().length > 0, `Missing secondExampleAr on ${expr.id}`);
    assert.notEqual(
      expr.extraExampleEn.trim().toLowerCase(),
      expr.secondExampleEn.trim().toLowerCase(),
      `Identical examples on ${expr.id}`
    );

    const scene = resolveVisualKey(expr);
    assert.ok(scene in VISUAL_THEMES, `Invalid visualKey ${scene} on ${expr.id}`);
  }
});

test('70 stories cover every one of the 700 expressions exactly once and include all sentences verbatim', () => {
  assert.equal(STORIES.length, 70);

  const covered = new Set<string>();
  const a2Stories = STORIES.filter((s) => s.level === 'A2');
  const b1Stories = STORIES.filter((s) => s.level === 'B1');
  const bpStories = STORIES.filter((s) => s.level === 'B1+');
  const b2Stories = STORIES.filter((s) => s.level === 'B2');
  assert.equal(a2Stories.length, 20);
  assert.equal(b1Stories.length, 20);
  assert.equal(bpStories.length, 15);
  assert.equal(b2Stories.length, 15);

  // Confirm legacy IDs story-01..story-50 are preserved for prior learners
  const storyIdSet = new Set(STORIES.map((s) => s.id));
  for (let i = 1; i <= 50; i++) {
    assert.ok(storyIdSet.has(`story-${String(i).padStart(2, '0')}`), `Missing legacy story-${String(i).padStart(2, '0')}`);
  }

  for (const story of STORIES) {
    assert.equal(story.expressionIds.length, 10, `Story ${story.number} must have 10 expressions`);
    assert.equal(story.paragraphs.length, 3, `Story ${story.number} must have 3 paragraphs`);
    assert.equal(story.quiz.length, 2, `Story ${story.number} must have 2 quiz questions`);

    const fullEnglish = story.paragraphs.map((p) => p.english).join(' ');
    for (const id of story.expressionIds) {
      assert.ok(!covered.has(id), `Expression ${id} assigned to multiple stories`);
      covered.add(id);

      const expr = EXPRESSION_MAP[id];
      assert.ok(expr, `Unknown expression ID ${id} in story ${story.number}`);
      assert.equal(expr.level, story.level, `Level mismatch for ${id} in story ${story.number}`);
      assert.ok(
        fullEnglish.includes(expr.english),
        `Story ${story.number} is missing verbatim sentence for ${id}: ${expr.english}`
      );
    }

    for (const q of story.quiz) {
      assert.ok(q.options.length >= 2, `Quiz ${q.id} needs options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length, `Quiz ${q.id} invalid correctIndex`);
    }
  }

  assert.equal(covered.size, 700);
});

test('10 conversations (including 2 A2) and all 8 exercise types generate valid sessions on full and A2 pools', () => {
  assert.equal(CONVERSATIONS.length, 10);
  assert.equal(CONVERSATIONS.filter((c) => c.level === 'A2').length, 2);
  assert.equal(EXERCISE_TYPES_META.length, 8);
  assert.ok(EXERCISE_TYPES_META.some((t) => t.id === 'image-match'));

  for (const pool of [BUILTIN_EXPRESSIONS, EXPRESSIONS_BY_LEVEL.A2]) {
    for (const meta of EXERCISE_TYPES_META) {
      const session = buildExerciseSession(meta.id, pool, 6);
      assert.equal(session.length, 6, `Exercise type ${meta.id} should return 6 items`);
      if (meta.id === 'image-match') {
        for (const item of session) {
          assert.equal(item.kind, 'image-match');
          assert.ok(item.visualKey in VISUAL_THEMES);
          assert.equal(item.options.length, 4);
          assert.ok(item.correctIndex >= 0 && item.correctIndex < 4);
        }
      }
    }
  }
});

test('storage helpers enforce A2 -> B1 -> B1+ -> B2 progression and preserve legacy learner progress', () => {
  const base = getDefaultProgress();
  assert.equal(base.levelUnlocked.A2, true);
  assert.equal(base.levelUnlocked.B1, false);
  assert.equal(base.levelUnlocked['B1+'], false);
  assert.equal(base.levelUnlocked.B2, false);

  const bumped = bumpDailyActivity(base.dailyLog, 'stories', 2);
  const todayEntry = Object.values(bumped)[0];
  assert.equal(todayEntry.stories, 2);

  // Step 1: Unlock B1 via A2
  const a2First12 = EXPRESSIONS_BY_LEVEL.A2.slice(0, 12).map((e) => e.id);
  const afterA2 = appendQuizAttempt(
    { ...base, learnedIds: a2First12 },
    {
      type: 'level-check',
      labelAr: 'A2 Check',
      level: 'A2',
      score: 5,
      total: 6,
      percentage: 83,
      passed: true,
    },
    BUILTIN_EXPRESSIONS
  );
  assert.equal(afterA2.levelUnlocked.B1, true);
  assert.equal(afterA2.levelUnlocked['B1+'], false);

  // Step 2: Unlock B1+ via B1
  const b1First12 = EXPRESSIONS_BY_LEVEL.B1.slice(0, 12).map((e) => e.id);
  const afterB1 = appendQuizAttempt(
    { ...afterA2, learnedIds: [...a2First12, ...b1First12] },
    {
      type: 'level-check',
      labelAr: 'B1 Check',
      level: 'B1',
      score: 5,
      total: 6,
      percentage: 83,
      passed: true,
    },
    BUILTIN_EXPRESSIONS
  );
  const eligibility = computeLevelEligibility(afterB1, BUILTIN_EXPRESSIONS);
  assert.equal(eligibility.a2Total, 200);
  assert.equal(eligibility.b1Total, 200);
  assert.equal(eligibility.b1PlusTotal, 150);
  assert.equal(eligibility.b1Eligible, true);
  assert.equal(eligibility.b1PlusEligible, true);
  assert.equal(afterB1.levelUnlocked['B1+'], true);

  // Step 3: Legacy localStorage migration keeps B1 unlocked when old progress exists
  const prevWindow = (globalThis as { window?: unknown }).window;
  (globalThis as { window?: unknown }).window = {
    localStorage: {
      getItem: () =>
        JSON.stringify({
          learnedIds: ['b1-01'],
          favoriteIds: ['b1-02'],
          completedStoryIds: ['story-01'],
          quizHistory: [],
          levelUnlocked: { B1: true, 'B1+': false, B2: false },
        }),
    },
  };
  try {
    const migrated = loadProgress();
    assert.equal(migrated.levelUnlocked.A2, true);
    assert.equal(migrated.levelUnlocked.B1, true);
    assert.deepEqual(migrated.learnedIds, ['b1-01']);
    assert.deepEqual(migrated.favoriteIds, ['b1-02']);
    assert.deepEqual(migrated.completedStoryIds, ['story-01']);
  } finally {
    (globalThis as { window?: unknown }).window = prevWindow;
  }
});
