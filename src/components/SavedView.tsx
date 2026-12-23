import { useState } from 'react';
import { Bookmark, Eye, RotateCcw, Target, Volume2 } from 'lucide-react';
import { ExpressionCard } from '@/src/components/ExpressionCard';
import { ExpressionIllustration } from '@/src/components/ExpressionIllustration';
import { speakText } from '@/src/services/speech';
import type { Expression, LearningProgress } from '@/src/types/learning';

interface SavedViewProps {
  expressions: Expression[];
  progress: LearningProgress;
  onToggleLearned: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onToggleReview: (id: string) => void;
  onQuizSubset: (exprs: Expression[], labelAr: string) => void;
}

export function SavedView({
  expressions,
  progress,
  onToggleLearned,
  onToggleFavorite,
  onToggleReview,
  onQuizSubset,
}: SavedViewProps) {
  const [tab, setTab] = useState<'favorites' | 'review'>('favorites');
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const learnedSet = new Set(progress.learnedIds);
  const favoriteSet = new Set(progress.favoriteIds);
  const reviewSet = new Set(progress.reviewIds);

  const activeList =
    tab === 'favorites'
      ? expressions.filter((e) => favoriteSet.has(e.id))
      : expressions.filter((e) => reviewSet.has(e.id));

  const safeIndex = activeList.length ? cardIndex % activeList.length : 0;
  const currentCard = activeList[safeIndex];

  return (
    <div dir="rtl" className="space-y-6 animate-view-in">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            المفضلة والمراجعة
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            راجع الجمل التي حفظتها أو التي أخطأت فيها أثناء الاختبارات باستخدام البطاقات أو التمرين السريع.
          </p>
        </div>

        {activeList.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFlashcardMode((v) => !v);
                setRevealed(false);
                setCardIndex(0);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{flashcardMode ? 'عرض القائمة' : 'وضع البطاقات السريعة'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onQuizSubset(
                  activeList,
                  tab === 'favorites' ? 'اختبار المفضلة' : 'اختبار قائمة المراجعة'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 hover:bg-[#0A5858] dark:hover:bg-[#5EEAD4] whitespace-nowrap shrink-0"
            >
              <Target className="w-3.5 h-3.5" />
              <span>اختبر نفسي بها</span>
            </button>
          </div>
        )}
      </header>

      {/* Tabs */}
      <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
        <button
          type="button"
          onClick={() => {
            setTab('favorites');
            setCardIndex(0);
            setRevealed(false);
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            tab === 'favorites'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>المفضلة</span>
          <span className="font-mono-num text-[11px] opacity-75">
            {progress.favoriteIds.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab('review');
            setCardIndex(0);
            setRevealed(false);
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            tab === 'review'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>تحتاج إلى مراجعة</span>
          <span className="font-mono-num text-[11px] opacity-75">
            {progress.reviewIds.length}
          </span>
        </button>
      </div>

      {activeList.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {tab === 'favorites'
              ? 'قائمة المفضلة فارغة حالياً'
              : 'رائع! لا توجد جمل بانتظار المراجعة حالياً'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 max-w-md mx-auto">
            {tab === 'favorites'
              ? 'اضغط على زر "حفظ بالمفضلة" في أي جملة داخل المكتبة لتظهر هنا لسهولة المراجعة.'
              : 'الجمل التي تخطئ فيها أثناء الاختبارات أو تحددها يدوياً للمراجعة ستظهر هنا تلقائياً.'}
          </p>
        </div>
      ) : flashcardMode && currentCard ? (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-5">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
              بطاقة {safeIndex + 1} من {activeList.length} · {currentCard.level}
            </div>

            <div className="max-w-xs mx-auto">
              <ExpressionIllustration expression={currentCard} compact showCaption={revealed} />
            </div>

            <div
              dir="ltr"
              className="font-en text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 leading-snug py-1"
            >
              {currentCard.english}
            </div>

            <div className="flex justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  speakText({
                    text: currentCard.english,
                    audioUrl: currentCard.audioUrl,
                    rate: 1,
                    accent: progress.accent,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>استماع</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  speakText({
                    text: currentCard.english,
                    audioUrl: currentCard.audioUrl,
                    rate: 0.72,
                    accent: progress.accent,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>ببطء</span>
              </button>
            </div>

            {revealed ? (
              <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-2 text-right" dir="rtl">
                <p className="text-base font-medium text-slate-800 dark:text-slate-100">
                  {currentCard.arabic}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {currentCard.explanationAr}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950"
              >
                إظهار الترجمة والشرح
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setCardIndex((i) => (i - 1 + activeList.length) % activeList.length);
                setRevealed(false);
              }}
              className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              السابقة
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIndex((i) => (i + 1) % activeList.length);
                setRevealed(false);
              }}
              className="px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90"
            >
              التالية
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {activeList.map((expr) => (
            <ExpressionCard
              key={expr.id}
              expression={expr}
              accent={progress.accent}
              isLearned={learnedSet.has(expr.id)}
              isFavorite={favoriteSet.has(expr.id)}
              needsReview={reviewSet.has(expr.id)}
              onToggleLearned={onToggleLearned}
              onToggleFavorite={onToggleFavorite}
              onToggleReview={onToggleReview}
            />
          ))}
        </div>
      )}
    </div>
  );
}
