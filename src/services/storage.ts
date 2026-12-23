import type { DailyActivity, Expression, LearningProgress, Level, QuizAttempt } from '@/src/types/learning';

const STORAGE_KEY = 'daily_english_expressions_v1';

export const LEVEL_REQUIREMENTS: Record<
  'B1' | 'B1+' | 'B2',
  { prevLevel: Level; minLearned: number; minQuizScore: number }
> = {
  B1: { prevLevel: 'A2', minLearned: 12, minQuizScore: 70 },
  'B1+': { prevLevel: 'B1', minLearned: 12, minQuizScore: 70 },
  B2: { prevLevel: 'B1+', minLearned: 12, minQuizScore: 75 },
};

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultProgress(): LearningProgress {
  return {
    learnedIds: [],
    favoriteIds: [],
    reviewIds: [],
    completedConversationIds: [],
    completedStoryIds: [],
    conversationQuizBest: {},
    storyQuizBest: {},
    quizHistory: [],
    dailyLog: {},
    levelUnlocked: {
      A2: true,
      B1: false,
      'B1+': false,
      B2: false,
    },
    customExpressions: [],
    accent: 'en-US',
    theme: 'light',
  };
}

export function loadProgress(): LearningProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    const defaults = getDefaultProgress();
    const learnedIds = Array.isArray(parsed.learnedIds) ? parsed.learnedIds : [];
    const quizHistory = Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [];
    const completedStoryIds = Array.isArray(parsed.completedStoryIds)
      ? parsed.completedStoryIds
      : [];
    const hasLegacyProgress =
      learnedIds.length > 0 || quizHistory.length > 0 || completedStoryIds.length > 0;
    const hadMissingA2Key = parsed.levelUnlocked?.A2 === undefined;
    const b1Unlocked = Boolean(
      parsed.levelUnlocked?.B1 ||
        parsed.levelUnlocked?.['B1+'] ||
        parsed.levelUnlocked?.B2 ||
        (hadMissingA2Key && hasLegacyProgress)
    );

    return {
      ...defaults,
      ...parsed,
      levelUnlocked: {
        A2: true,
        B1: b1Unlocked,
        'B1+': Boolean(parsed.levelUnlocked?.['B1+']),
        B2: Boolean(parsed.levelUnlocked?.B2),
      },
      customExpressions: Array.isArray(parsed.customExpressions) ? parsed.customExpressions : [],
      quizHistory,
      learnedIds,
      favoriteIds: Array.isArray(parsed.favoriteIds) ? parsed.favoriteIds : [],
      reviewIds: Array.isArray(parsed.reviewIds) ? parsed.reviewIds : [],
      completedConversationIds: Array.isArray(parsed.completedConversationIds)
        ? parsed.completedConversationIds
        : [],
      completedStoryIds,
      conversationQuizBest:
        parsed.conversationQuizBest && typeof parsed.conversationQuizBest === 'object'
          ? parsed.conversationQuizBest
          : {},
      storyQuizBest:
        parsed.storyQuizBest && typeof parsed.storyQuizBest === 'object'
          ? parsed.storyQuizBest
          : {},
      dailyLog:
        parsed.dailyLog && typeof parsed.dailyLog === 'object' ? parsed.dailyLog : {},
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: LearningProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function bumpDailyActivity(
  dailyLog: Record<string, DailyActivity>,
  field: 'learned' | 'quizzes' | 'conversations' | 'stories',
  delta = 1
): Record<string, DailyActivity> {
  const key = getTodayKey();
  const current = dailyLog[key] ?? { date: key, learned: 0, quizzes: 0, conversations: 0, stories: 0 };
  return {
    ...dailyLog,
    [key]: {
      ...current,
      [field]: Math.max(0, (current[field] ?? 0) + delta),
    },
  };
}

export function computeLevelEligibility(
  progress: LearningProgress,
  allExpressions: Expression[]
): {
  a2Learned: number;
  a2Total: number;
  a2BestQuiz: number;
  b1Eligible: boolean;
  b1Learned: number;
  b1Total: number;
  b1BestQuiz: number;
  b1PlusEligible: boolean;
  b1PlusLearned: number;
  b1PlusTotal: number;
  b1PlusBestQuiz: number;
  b2Eligible: boolean;
} {
  const learnedSet = new Set(progress.learnedIds);
  const a2List = allExpressions.filter((e) => e.level === 'A2');
  const b1List = allExpressions.filter((e) => e.level === 'B1');
  const b1PlusList = allExpressions.filter((e) => e.level === 'B1+');

  const a2Learned = a2List.filter((e) => learnedSet.has(e.id)).length;
  const b1Learned = b1List.filter((e) => learnedSet.has(e.id)).length;
  const b1PlusLearned = b1PlusList.filter((e) => learnedSet.has(e.id)).length;

  const bestForLevel = (lvl: Level): number => {
    const scores = progress.quizHistory
      .filter((q) => q.level === lvl)
      .map((q) => q.percentage);
    return scores.length ? Math.max(...scores) : 0;
  };

  const a2BestQuiz = bestForLevel('A2');
  const b1BestQuiz = bestForLevel('B1');
  const b1PlusBestQuiz = bestForLevel('B1+');

  const b1Eligible =
    a2Learned >= LEVEL_REQUIREMENTS.B1.minLearned &&
    a2BestQuiz >= LEVEL_REQUIREMENTS.B1.minQuizScore;

  const b1PlusEligible =
    progress.levelUnlocked.B1 &&
    b1Learned >= LEVEL_REQUIREMENTS['B1+'].minLearned &&
    b1BestQuiz >= LEVEL_REQUIREMENTS['B1+'].minQuizScore;

  const b2Eligible =
    progress.levelUnlocked['B1+'] &&
    b1PlusLearned >= LEVEL_REQUIREMENTS.B2.minLearned &&
    b1PlusBestQuiz >= LEVEL_REQUIREMENTS.B2.minQuizScore;

  return {
    a2Learned,
    a2Total: a2List.length,
    a2BestQuiz,
    b1Eligible,
    b1Learned,
    b1Total: b1List.length,
    b1BestQuiz,
    b1PlusEligible,
    b1PlusLearned,
    b1PlusTotal: b1PlusList.length,
    b1PlusBestQuiz,
    b2Eligible,
  };
}

export function calculateStreakDays(dailyLog: Record<string, DailyActivity>): number {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 60; i++) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    const entry = dailyLog[key];
    const hasActivity = entry && entry.learned + entry.quizzes + entry.conversations + (entry.stories ?? 0) > 0;
    if (hasActivity) {
      streak++;
    } else if (i > 0) {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function getLast14DaysActivity(dailyLog: Record<string, DailyActivity>): DailyActivity[] {
  const days: DailyActivity[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() - 13);
  for (let i = 0; i < 14; i++) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    days.push(dailyLog[key] ?? { date: key, learned: 0, quizzes: 0, conversations: 0, stories: 0 });
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function appendQuizAttempt(
  progress: LearningProgress,
  attempt: Omit<QuizAttempt, 'id' | 'date'>,
  allExpressions: Expression[]
): LearningProgress {
  const record: QuizAttempt = {
    ...attempt,
    id: `quiz_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    date: new Date().toISOString(),
  };

  const nextHistory = [record, ...progress.quizHistory].slice(0, 60);
  const nextDaily = bumpDailyActivity(progress.dailyLog, 'quizzes', 1);

  const nextProgress: LearningProgress = {
    ...progress,
    quizHistory: nextHistory,
    dailyLog: nextDaily,
  };

  const eligibility = computeLevelEligibility(nextProgress, allExpressions);
  nextProgress.levelUnlocked = {
    A2: true,
    B1: progress.levelUnlocked.B1 || eligibility.b1Eligible,
    'B1+': progress.levelUnlocked['B1+'] || eligibility.b1PlusEligible,
    B2: progress.levelUnlocked.B2 || eligibility.b2Eligible,
  };

  return nextProgress;
}

export function resetAllProgress(): LearningProgress {
  const fresh = getDefaultProgress();
  saveProgress(fresh);
  return fresh;
}
