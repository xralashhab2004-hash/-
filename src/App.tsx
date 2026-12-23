import { useEffect, useMemo, useState } from 'react';
import { AddExpressionModal } from '@/src/components/AddExpressionModal';
import { ConversationsView } from '@/src/components/ConversationsView';
import { DashboardView } from '@/src/components/DashboardView';
import { LibraryView } from '@/src/components/LibraryView';
import {
  PracticeView,
  type ActivePracticeConfig,
} from '@/src/components/PracticeView';
import { SavedView } from '@/src/components/SavedView';
import { Sidebar } from '@/src/components/Sidebar';
import { StoriesView } from '@/src/components/StoriesView';
import { BUILTIN_EXPRESSIONS } from '@/src/data/expressions';
import { STORIES } from '@/src/data/stories';
import {
  appendQuizAttempt,
  bumpDailyActivity,
  computeLevelEligibility,
  loadProgress,
  resetAllProgress,
  saveProgress,
} from '@/src/services/storage';
import type {
  AppView,
  ExerciseType,
  Expression,
  LearningProgress,
  Level,
} from '@/src/types/learning';

export default function App() {
  const [progress, setProgress] = useState<LearningProgress>(() => loadProgress());
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('all');
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(STORIES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [pendingPractice, setPendingPractice] = useState<ActivePracticeConfig | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const allExpressions = useMemo(
    () => [...progress.customExpressions, ...BUILTIN_EXPRESSIONS],
    [progress.customExpressions]
  );

  // Sync Tailwind v4 class-based dark mode with <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  // Persist every change to LocalStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Auto-dismiss subtle inline notification toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showNotice = (msg: string) => setToastMessage(msg);

  const handleToggleLearned = (id: string) => {
    setProgress((prev) => {
      const exists = prev.learnedIds.includes(id);
      const nextLearned = exists
        ? prev.learnedIds.filter((x) => x !== id)
        : [...prev.learnedIds, id];
      const nextReview = exists
        ? prev.reviewIds
        : prev.reviewIds.filter((x) => x !== id);
      const nextDaily = exists
        ? prev.dailyLog
        : bumpDailyActivity(prev.dailyLog, 'learned', 1);

      const updated: LearningProgress = {
        ...prev,
        learnedIds: nextLearned,
        reviewIds: nextReview,
        dailyLog: nextDaily,
      };
      const eligibility = computeLevelEligibility(updated, allExpressions);
      if (!prev.levelUnlocked.B1 && eligibility.b1Eligible) {
        updated.levelUnlocked = { ...updated.levelUnlocked, B1: true };
        showNotice('تهانينا! تم فتح مستوى B1 تلقائياً.');
      } else if (!prev.levelUnlocked['B1+'] && eligibility.b1PlusEligible) {
        updated.levelUnlocked = { ...updated.levelUnlocked, 'B1+': true };
        showNotice('تهانينا! تم فتح مستوى B1+ تلقائياً.');
      } else if (!prev.levelUnlocked.B2 && eligibility.b2Eligible) {
        updated.levelUnlocked = { ...updated.levelUnlocked, B2: true };
        showNotice('تهانينا! تم فتح مستوى B2 تلقائياً.');
      }
      return updated;
    });
  };

  const handleToggleFavorite = (id: string) => {
    setProgress((prev) => {
      const exists = prev.favoriteIds.includes(id);
      return {
        ...prev,
        favoriteIds: exists
          ? prev.favoriteIds.filter((x) => x !== id)
          : [...prev.favoriteIds, id],
      };
    });
  };

  const handleToggleReview = (id: string) => {
    setProgress((prev) => {
      const exists = prev.reviewIds.includes(id);
      return {
        ...prev,
        reviewIds: exists
          ? prev.reviewIds.filter((x) => x !== id)
          : [...prev.reviewIds, id],
      };
    });
  };

  const handleAddCustomExpression = (expr: Expression) => {
    setProgress((prev) => ({
      ...prev,
      customExpressions: [expr, ...prev.customExpressions],
    }));
    showNotice('تمت إضافة التعبير الجديد إلى مكتبتك وحفظه محلياً.');
  };

  const handleDeleteCustomExpression = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      customExpressions: prev.customExpressions.filter((e) => e.id !== id),
      learnedIds: prev.learnedIds.filter((x) => x !== id),
      favoriteIds: prev.favoriteIds.filter((x) => x !== id),
      reviewIds: prev.reviewIds.filter((x) => x !== id),
    }));
    showNotice('تم حذف التعبير المضاف.');
  };

  const handleCompleteQuiz = (result: {
    type: ExerciseType | 'level-check';
    labelAr: string;
    level?: Level;
    unitId?: string;
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
    missedExpressionIds: string[];
  }) => {
    setProgress((prev) => {
      const wasUnlockedB1 = prev.levelUnlocked.B1;
      const wasUnlockedB1Plus = prev.levelUnlocked['B1+'];
      const wasUnlockedB2 = prev.levelUnlocked.B2;
      const nextReviewSet = new Set([...prev.reviewIds, ...result.missedExpressionIds]);

      const next = appendQuizAttempt(
        {
          ...prev,
          reviewIds: Array.from(nextReviewSet),
        },
        {
          type: result.type,
          labelAr: result.labelAr,
          level: result.level,
          unitId: result.unitId,
          score: result.score,
          total: result.total,
          percentage: result.percentage,
          passed: result.passed,
        },
        allExpressions
      );

      if (!wasUnlockedB1 && next.levelUnlocked.B1) {
        showNotice('رائع! استوفيت الشروط وتم فتح مستوى B1 بنجاح.');
      } else if (!wasUnlockedB1Plus && next.levelUnlocked['B1+']) {
        showNotice('رائع! استوفيت الشروط وتم فتح مستوى B1+ بنجاح.');
      } else if (!wasUnlockedB2 && next.levelUnlocked.B2) {
        showNotice('رائع! استوفيت الشروط وتم فتح مستوى B2 بنجاح.');
      }
      return next;
    });
  };

  const handleCompleteConversationQuiz = (result: {
    conversationId: string;
    titleAr: string;
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
  }) => {
    setProgress((prev) => {
      const prevBest = prev.conversationQuizBest[result.conversationId] ?? 0;
      const nextCompleted = prev.completedConversationIds.includes(result.conversationId)
        ? prev.completedConversationIds
        : [...prev.completedConversationIds, result.conversationId];

      const withConv = {
        ...prev,
        completedConversationIds: nextCompleted,
        conversationQuizBest: {
          ...prev.conversationQuizBest,
          [result.conversationId]: Math.max(prevBest, result.percentage),
        },
        dailyLog: bumpDailyActivity(prev.dailyLog, 'conversations', 1),
      };

      return appendQuizAttempt(
        withConv,
        {
          type: 'conversation-quiz',
          labelAr: result.titleAr,
          score: result.score,
          total: result.total,
          percentage: result.percentage,
          passed: result.passed,
        },
        allExpressions
      );
    });
    showNotice('تم حفظ نتيجة اختبار المحادثة في سجلك.');
  };

  const handleCompleteStoryQuiz = (result: {
    storyId: string;
    titleAr: string;
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
  }) => {
    setProgress((prev) => {
      const prevBest = prev.storyQuizBest[result.storyId] ?? 0;
      const nextCompleted = prev.completedStoryIds.includes(result.storyId)
        ? prev.completedStoryIds
        : [...prev.completedStoryIds, result.storyId];

      const withStory = {
        ...prev,
        completedStoryIds: nextCompleted,
        storyQuizBest: {
          ...prev.storyQuizBest,
          [result.storyId]: Math.max(prevBest, result.percentage),
        },
        dailyLog: bumpDailyActivity(prev.dailyLog, 'stories', 1),
      };

      return appendQuizAttempt(
        withStory,
        {
          type: 'story-quiz',
          labelAr: result.titleAr,
          score: result.score,
          total: result.total,
          percentage: result.percentage,
          passed: result.passed,
        },
        allExpressions
      );
    });
    showNotice('تم تسجيل إتمام القصة وحفظ نتيجتك في السجل.');
  };

  const handleOpenStory = (storyId: string) => {
    setSelectedStoryId(storyId);
    setActiveView('stories');
  };

  const handleStartLevelCheck = (level: Level) => {
    setPendingPractice({
      type: 'level-check',
      labelAr: `اختبار إتقان مستوى ${level}`,
      level,
    });
    setActiveView('practice');
  };

  const handleQuizSubset = (exprs: Expression[], labelAr: string) => {
    setPendingPractice({
      type: 'complete',
      labelAr,
      customPool: exprs,
    });
    setActiveView('practice');
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] dark:bg-[#0B1120] text-[#111827] dark:text-[#F1F5F9] transition-colors duration-150">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        theme={progress.theme}
        onToggleTheme={() =>
          setProgress((prev) => ({
            ...prev,
            theme: prev.theme === 'light' ? 'dark' : 'light',
          }))
        }
        accent={progress.accent}
        onChangeAccent={(accent) => setProgress((prev) => ({ ...prev, accent }))}
        learnedCount={progress.learnedIds.length}
        totalCount={allExpressions.length}
        completedStoriesCount={progress.completedStoryIds.length}
        totalStoriesCount={STORIES.length}
        favoriteCount={progress.favoriteIds.length}
        reviewCount={progress.reviewIds.length}
        mobileOpen={mobileMenuOpen}
        onSetMobileOpen={setMobileMenuOpen}
      />

      {/* Wide Main Learning Workspace */}
      <main className="lg:pl-72 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
          {toastMessage && (
            <div
              dir="rtl"
              role="status"
              className="mb-5 px-4 py-3 rounded-xl text-xs font-medium bg-[#0D6E6E]/10 dark:bg-[#2DD4BF]/15 border border-[#0D6E6E]/30 dark:border-[#2DD4BF]/30 text-[#0D6E6E] dark:text-[#2DD4BF]"
            >
              {toastMessage}
            </div>
          )}

          {activeView === 'dashboard' && (
            <DashboardView
              progress={progress}
              allExpressions={allExpressions}
              onNavigate={setActiveView}
              onOpenUnit={(unitId) => {
                setSelectedUnitId(unitId);
                setActiveView('library');
              }}
              onStartLevelCheck={handleStartLevelCheck}
              onResetProgress={() => setResetConfirmOpen(true)}
            />
          )}

          {activeView === 'library' && (
            <LibraryView
              expressions={allExpressions}
              progress={progress}
              selectedUnitId={selectedUnitId}
              onChangeUnit={setSelectedUnitId}
              onToggleLearned={handleToggleLearned}
              onToggleFavorite={handleToggleFavorite}
              onToggleReview={handleToggleReview}
              onDeleteCustom={handleDeleteCustomExpression}
              onOpenAddModal={() => setAddModalOpen(true)}
              onStartLevelCheck={handleStartLevelCheck}
              onOpenStory={handleOpenStory}
            />
          )}

          {activeView === 'stories' && (
            <StoriesView
              progress={progress}
              selectedStoryId={selectedStoryId}
              onSelectStoryId={setSelectedStoryId}
              onCompleteStoryQuiz={handleCompleteStoryQuiz}
              onPracticeStoryExpressions={handleQuizSubset}
              onToggleLearned={handleToggleLearned}
            />
          )}

          {activeView === 'practice' && (
            <PracticeView
              expressions={allExpressions}
              progress={progress}
              externalConfig={pendingPractice}
              onClearExternalConfig={() => setPendingPractice(null)}
              onCompleteQuiz={handleCompleteQuiz}
            />
          )}

          {activeView === 'conversations' && (
            <ConversationsView
              progress={progress}
              onCompleteConversationQuiz={handleCompleteConversationQuiz}
            />
          )}

          {activeView === 'saved' && (
            <SavedView
              expressions={allExpressions}
              progress={progress}
              onToggleLearned={handleToggleLearned}
              onToggleFavorite={handleToggleFavorite}
              onToggleReview={handleToggleReview}
              onQuizSubset={handleQuizSubset}
            />
          )}
        </div>
      </main>

      <AddExpressionModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSave={handleAddCustomExpression}
      />

      {/* In-app reset confirmation modal (never window.confirm) */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div
            dir="rtl"
            className="w-full max-w-sm bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-xl"
          >
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              تأكيد إعادة تعيين التقدم
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              سيؤدي هذا إلى مسح سجل الجمل المتعلّمة والمفضلة ونتائج الاختبارات المحفوظة محلياً. هل أنت متأكد؟
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => {
                  const fresh = resetAllProgress();
                  setProgress({ ...fresh, theme: progress.theme });
                  setResetConfirmOpen(false);
                  showNotice('تمت إعادة تعيين التقدم بنجاح.');
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700"
              >
                نعم، أعد التعيين
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
