import { ArrowLeft, BookOpenText, CheckCircle2, Lock, MessageSquareText, RotateCcw, Unlock } from 'lucide-react';
import { CONVERSATIONS } from '@/src/data/conversations';
import { STORIES } from '@/src/data/stories';
import { UNITS } from '@/src/data/units';
import { UNIT_PHOTO_MAP } from '@/src/data/visualThemes';
import {
  LEVEL_REQUIREMENTS,
  calculateStreakDays,
  computeLevelEligibility,
  getLast14DaysActivity,
} from '@/src/services/storage';
import type { AppView, Expression, LearningProgress, Level } from '@/src/types/learning';

interface DashboardViewProps {
  progress: LearningProgress;
  allExpressions: Expression[];
  onNavigate: (view: AppView) => void;
  onOpenUnit: (unitId: string) => void;
  onStartLevelCheck: (level: Level) => void;
  onResetProgress: () => void;
}

export function DashboardView({
  progress,
  allExpressions,
  onNavigate,
  onOpenUnit,
  onStartLevelCheck,
  onResetProgress,
}: DashboardViewProps) {
  const learnedSet = new Set(progress.learnedIds);
  const totalExpressions = allExpressions.length;
  const learnedCount = progress.learnedIds.length;
  const masteryPct = totalExpressions ? Math.round((learnedCount / totalExpressions) * 100) : 0;
  const streak = calculateStreakDays(progress.dailyLog);
  const activity14 = getLast14DaysActivity(progress.dailyLog);
  const maxActivity = Math.max(
    4,
    ...activity14.map((d) => d.learned + d.quizzes + d.conversations + (d.stories ?? 0))
  );
  const eligibility = computeLevelEligibility(progress, allExpressions);

  const avgQuiz = progress.quizHistory.length
    ? Math.round(
        progress.quizHistory.reduce((acc, q) => acc + q.percentage, 0) /
          progress.quizHistory.length
      )
    : 0;

  return (
    <div dir="rtl" className="space-y-8 animate-view-in">
      {/* Editorial Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[220px] flex items-end">
        <img
          src="/src/assets/images/hero_daily_study_1797993038436.jpg"
          alt="مكتب دراسة حديث وهادئ لإتقان اللغة الإنجليزية اليومية"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-900/20"
        />
        <div className="relative z-10 w-full p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="text-xs font-en text-slate-300 mb-2" dir="ltr">
              Daily English Expressions · A2 to B2 Real-Life Library
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight text-balance">
              تعلّم الإنجليزية كما يتحدثها أصحابها في الحياة والعمل اليومي
            </h1>
            <p className="text-sm text-slate-200/90 mt-2 leading-relaxed">
              مكتبة معتمدة تضم {totalExpressions} تعبيراً طبيعياً، مع {STORIES.length} قصة تفاعلية بعد كل 10 تعبيرات، و{CONVERSATIONS.length} محادثات واقعية، و8 أنماط تدريب.
            </p>
            <div
              dir="ltr"
              className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-en font-medium text-teal-200/95 justify-end"
            >
              <span>A2: 200</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>B1: 200</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>B1+: 150</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>B2: 150</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-white text-slate-900 hover:bg-slate-100 whitespace-nowrap shrink-0 transition-colors"
          >
            <span>ابدأ التعلّم الآن</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Primary KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">الجمل التي تعلّمتها</div>
          <div dir="ltr" className="flex items-baseline justify-end gap-1.5">
            <span className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">
              {learnedCount}
            </span>
            <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
              / {totalExpressions}
            </span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono-num">
            {masteryPct}% إتقان كلي
          </div>
        </div>

        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">المحفوظة بالمفضلة</div>
          <div className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">
            {progress.favoriteIds.length}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('saved')}
            className="text-xs text-[#0D6E6E] dark:text-[#2DD4BF] hover:underline mt-1"
          >
            استعراض المفضلة
          </button>
        </div>

        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">متوسط الاختبارات</div>
          <div className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">
            {progress.quizHistory.length ? `${avgQuiz}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono-num">
            {progress.quizHistory.length} اختبار مكتمل
          </div>
        </div>

        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">سلسلة التعلّم اليومية</div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">
              {streak}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {streak === 1 ? 'يوم' : 'أيام'}
            </span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono-num">
            {progress.reviewIds.length} جملة تحتاج مراجعة
          </div>
        </div>
      </section>

      {/* Editorial Featured Learning Strip: Stories + Conversations */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('stories')}
          className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[156px] text-right flex items-end p-5"
        >
          <img
            src="/src/assets/images/scene_stories_reading_1797994519053.jpg"
            alt="القصص التفاعلية"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-[1.03] transition-transform duration-300"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent" />
          <div className="relative z-10 w-full flex items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs text-teal-300 font-medium mb-1">
                <BookOpenText className="w-3.5 h-3.5" />
                <span>قصة بعد كل 10 تعبيرات</span>
              </div>
              <h2 className="text-base font-bold text-white">القصص التفاعلية ({STORIES.length} قصة)</h2>
              <p className="text-xs text-slate-200/85 mt-0.5 font-mono-num">
                أتممت {progress.completedStoryIds.length} من {STORIES.length} قصة
              </p>
            </div>
            <ArrowLeft className="w-4 h-4 text-white shrink-0" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('conversations')}
          className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[156px] text-right flex items-end p-5"
        >
          <img
            src="/src/assets/images/scene_social_friends_1797994518948.jpg"
            alt="المحادثات الواقعية"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-[1.03] transition-transform duration-300"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent" />
          <div className="relative z-10 w-full flex items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs text-teal-300 font-medium mb-1">
                <MessageSquareText className="w-3.5 h-3.5" />
                <span>استماع وحوار وتدريب</span>
              </div>
              <h2 className="text-base font-bold text-white">المحادثات الواقعية ({CONVERSATIONS.length} محادثات)</h2>
              <p className="text-xs text-slate-200/85 mt-0.5 font-mono-num">
                أتممت {progress.completedConversationIds.length} من {CONVERSATIONS.length} محادثات
              </p>
            </div>
            <ArrowLeft className="w-4 h-4 text-white shrink-0" />
          </div>
        </button>
      </section>

      {/* Progressive Level Unlocking System (A2 -> B1 -> B1+ -> B2) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              مسار التعلم المتدرج
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              يبدأ المسار من <span dir="ltr" className="inline-block font-en font-medium">A2</span> ويُفتح كل مستوى تلقائياً بعد إتقان العدد المطلوب من الجمل واجتياز اختبار المستوى.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* A2 */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span dir="ltr" className="font-en text-lg font-bold text-slate-900 dark:text-slate-100">
                  A2
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <Unlock className="w-3.5 h-3.5" />
                  مفتوح
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                أساسيات المحادثة اليومية والتواصل الاجتماعي والتسوق والطلبات البسيطة.
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">الجمل المتعلّمة</span>
                  <span dir="ltr" className="font-mono-num text-slate-800 dark:text-slate-200">
                    {eligibility.a2Learned} / {eligibility.a2Total}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-[#0D6E6E] dark:bg-[#2DD4BF]"
                    style={{
                      width: `${
                        eligibility.a2Total
                          ? Math.round((eligibility.a2Learned / eligibility.a2Total) * 100)
                          : 0
                      }%`,
                    }}
                  />
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-500 dark:text-slate-400">أعلى نتيجة اختبار</span>
                  <span className="font-mono-num text-slate-800 dark:text-slate-200">
                    {eligibility.a2BestQuiz}%
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onStartLevelCheck('A2')}
              className="w-full py-2 px-3 rounded-lg text-xs font-medium border border-[#0D6E6E] dark:border-[#2DD4BF] text-[#0D6E6E] dark:text-[#2DD4BF] hover:bg-[#0D6E6E]/8 dark:hover:bg-[#2DD4BF]/10 transition-colors"
            >
              إجراء اختبار مستوى <span dir="ltr" className="inline-block font-en">A2</span>
            </button>
          </div>

          {/* B1 */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span dir="ltr" className="font-en text-lg font-bold text-slate-900 dark:text-slate-100">
                  B1
                </span>
                {progress.levelUnlocked.B1 ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <Unlock className="w-3.5 h-3.5" />
                    مفتوح
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                    مغلق
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                جمل متوسطة وتعبيرات يومية أساسية للتواصل بثقة وسلاسة.
              </p>
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span>متطلب الجمل من <span dir="ltr" className="inline-block font-en">A2</span></span>
                  <span dir="ltr" className="font-mono-num">
                    {Math.min(eligibility.a2Learned, LEVEL_REQUIREMENTS.B1.minLearned)} /{' '}
                    {LEVEL_REQUIREMENTS.B1.minLearned}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>اختبار <span dir="ltr" className="inline-block font-en">A2</span> بدرجة</span>
                  <span dir="ltr" className="font-mono-num">
                    {eligibility.a2BestQuiz}% / {LEVEL_REQUIREMENTS.B1.minQuizScore}%
                  </span>
                </div>
                {progress.levelUnlocked.B1 && (
                  <div className="flex items-center justify-between pt-1 text-slate-700 dark:text-slate-300">
                    <span>إتقان <span dir="ltr" className="inline-block font-en">B1</span></span>
                    <span dir="ltr" className="font-mono-num">
                      {eligibility.b1Learned} / {eligibility.b1Total}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onStartLevelCheck(progress.levelUnlocked.B1 ? 'B1' : 'A2')}
              className={`w-full py-2 px-3 rounded-lg text-xs font-medium transition-colors ${
                progress.levelUnlocked.B1
                  ? 'border border-[#0D6E6E] dark:border-[#2DD4BF] text-[#0D6E6E] dark:text-[#2DD4BF] hover:bg-[#0D6E6E]/8 dark:hover:bg-[#2DD4BF]/10'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {progress.levelUnlocked.B1 ? (
                <>إجراء اختبار مستوى <span dir="ltr" className="inline-block font-en">B1</span></>
              ) : (
                <>اختبار <span dir="ltr" className="inline-block font-en">A2</span> لفتح المستوى</>
              )}
            </button>
          </div>

          {/* B1+ */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span dir="ltr" className="font-en text-lg font-bold text-slate-900 dark:text-slate-100">
                  B1+
                </span>
                {progress.levelUnlocked['B1+'] ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <Unlock className="w-3.5 h-3.5" />
                    مفتوح
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                    مغلق
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                جمل أطول وتراكيب متنوعة تناسب العمل والنقاشات اليومية المتقدمة.
              </p>
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span>متطلب الجمل من <span dir="ltr" className="inline-block font-en">B1</span></span>
                  <span dir="ltr" className="font-mono-num">
                    {Math.min(eligibility.b1Learned, LEVEL_REQUIREMENTS['B1+'].minLearned)} /{' '}
                    {LEVEL_REQUIREMENTS['B1+'].minLearned}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>اختبار <span dir="ltr" className="inline-block font-en">B1</span> بدرجة</span>
                  <span dir="ltr" className="font-mono-num">
                    {eligibility.b1BestQuiz}% / {LEVEL_REQUIREMENTS['B1+'].minQuizScore}%
                  </span>
                </div>
                {progress.levelUnlocked['B1+'] && (
                  <div className="flex items-center justify-between pt-1 text-slate-700 dark:text-slate-300">
                    <span>إتقان <span dir="ltr" className="inline-block font-en">B1+</span></span>
                    <span dir="ltr" className="font-mono-num">
                      {eligibility.b1PlusLearned} / {eligibility.b1PlusTotal}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onStartLevelCheck(progress.levelUnlocked['B1+'] ? 'B1+' : 'B1')}
              disabled={!progress.levelUnlocked.B1}
              className={`w-full py-2 px-3 rounded-lg text-xs font-medium transition-colors ${
                !progress.levelUnlocked.B1
                  ? 'bg-slate-100 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                  : progress.levelUnlocked['B1+']
                    ? 'border border-[#0D6E6E] dark:border-[#2DD4BF] text-[#0D6E6E] dark:text-[#2DD4BF] hover:bg-[#0D6E6E]/8 dark:hover:bg-[#2DD4BF]/10'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {!progress.levelUnlocked.B1 ? (
                <>أكمل <span dir="ltr" className="inline-block font-en">A2</span> أولاً لفتح <span dir="ltr" className="inline-block font-en">B1</span></>
              ) : progress.levelUnlocked['B1+'] ? (
                <>إجراء اختبار مستوى <span dir="ltr" className="inline-block font-en">B1+</span></>
              ) : (
                <>اختبار <span dir="ltr" className="inline-block font-en">B1</span> لفتح المستوى</>
              )}
            </button>
          </div>

          {/* B2 */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span dir="ltr" className="font-en text-lg font-bold text-slate-900 dark:text-slate-100">
                  B2
                </span>
                {progress.levelUnlocked.B2 ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <Unlock className="w-3.5 h-3.5" />
                    مفتوح
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                    مغلق
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                تعبيرات طبيعية وجمل مركبة وشرطية دقيقة بمستوى متحدث واثق.
              </p>
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center justify-between">
                  <span>متطلب الجمل من <span dir="ltr" className="inline-block font-en">B1+</span></span>
                  <span dir="ltr" className="font-mono-num">
                    {Math.min(eligibility.b1PlusLearned, LEVEL_REQUIREMENTS.B2.minLearned)} /{' '}
                    {LEVEL_REQUIREMENTS.B2.minLearned}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>اختبار <span dir="ltr" className="inline-block font-en">B1+</span> بدرجة</span>
                  <span dir="ltr" className="font-mono-num">
                    {eligibility.b1PlusBestQuiz}% / {LEVEL_REQUIREMENTS.B2.minQuizScore}%
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onStartLevelCheck(progress.levelUnlocked.B2 ? 'B2' : 'B1+')}
              disabled={!progress.levelUnlocked['B1+']}
              className={`w-full py-2 px-3 rounded-lg text-xs font-medium transition-colors ${
                !progress.levelUnlocked['B1+']
                  ? 'bg-slate-100 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                  : progress.levelUnlocked.B2
                    ? 'border border-[#0D6E6E] dark:border-[#2DD4BF] text-[#0D6E6E] dark:text-[#2DD4BF] hover:bg-[#0D6E6E]/8 dark:hover:bg-[#2DD4BF]/10'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {progress.levelUnlocked.B2 ? (
                <>إجراء اختبار مستوى <span dir="ltr" className="inline-block font-en">B2</span></>
              ) : (
                <>أكمل <span dir="ltr" className="inline-block font-en">B1+</span> أولاً لفتح <span dir="ltr" className="inline-block font-en">B2</span></>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Daily Activity Chart + Recent Quiz Results */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                سجل التعلم اليومي (آخر 14 يوماً)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                مجموع الجمل المتعلّمة والاختبارات والمحادثات المنجزة كل يوم
              </p>
            </div>
          </div>

          <div className="w-full overflow-x-auto pb-1">
            <div
              dir="ltr"
              className="min-w-[440px] flex-1 min-h-[160px] flex items-end justify-between gap-1.5 sm:gap-2 pt-4 border-b border-slate-200 dark:border-slate-800 pb-2"
            >
            {activity14.map((day) => {
              const total = day.learned + day.quizzes + day.conversations + (day.stories ?? 0);
              const pct = total ? Math.max(10, Math.round((total / maxActivity) * 100)) : 4;
              const shortLabel = day.date.slice(5).replace('-', '/');
              return (
                <div
                  key={day.date}
                  className="flex-1 flex flex-col items-center gap-2 group"
                  title={`${day.date}: ${day.learned} جمل · ${day.stories ?? 0} قصص · ${day.quizzes} اختبارات · ${day.conversations} محادثات`}
                >
                  <div className="w-full h-32 flex items-end justify-center">
                    <div
                      className={`w-full max-w-[26px] rounded-t transition-all duration-200 ${
                        total > 0
                          ? 'bg-[#0D6E6E] dark:bg-[#2DD4BF]'
                          : 'bg-slate-200/80 dark:bg-slate-800'
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="font-mono-num text-[10px] text-slate-400 dark:text-slate-500">
                    {shortLabel}
                  </span>
                </div>
              );
            })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              أحدث نتائج الاختبارات
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="text-xs font-medium text-[#0D6E6E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
            >
              تدريب جديد
            </button>
          </div>

          {progress.quizHistory.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-slate-500 dark:text-slate-400">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                لم تُجرِ أي اختبار بعد
              </p>
              <p className="text-xs mt-1 max-w-xs">
                ابدأ تمريناً سريعاً لقياس إتقانك وإضافة النتائج إلى سجلك الشخصي.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="mt-4 px-4 py-2 rounded-lg text-xs font-medium bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950"
              >
                فتح التدريب التفاعلي
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {progress.quizHistory.slice(0, 5).map((attempt) => (
                <li key={attempt.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                      {attempt.labelAr}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono-num">
                      {attempt.score}/{attempt.total} · {attempt.date.slice(0, 10)}
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-mono-num text-xs font-semibold shrink-0 ${
                      attempt.passed
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {attempt.passed ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <RotateCcw className="w-3.5 h-3.5" />
                    )}
                    {attempt.percentage}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 12 Units Mastery Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            نسبة إتقان الوحدات التعليمية (12 وحدة)
          </h2>
          <button
            type="button"
            onClick={onResetProgress}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            إعادة تعيين التقدم
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {UNITS.map((unit) => {
            const unitExprs = allExpressions.filter((e) => e.unitId === unit.id);
            const unitLearned = unitExprs.filter((e) => learnedSet.has(e.id)).length;
            const pct = unitExprs.length
              ? Math.round((unitLearned / unitExprs.length) * 100)
              : 0;

            const unitPhoto = UNIT_PHOTO_MAP[unit.id];
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onOpenUnit(unit.id)}
                className="text-right overflow-hidden bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-[#0D6E6E]/60 dark:hover:border-[#2DD4BF]/50 rounded-xl transition-colors group"
              >
                {unitPhoto && (
                  <div className="h-24 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <img
                      src={unitPhoto}
                      alt={unit.titleAr}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <span className="font-mono-num text-xs text-slate-400 dark:text-slate-500">
                      {String(unit.number).padStart(2, '0')}
                    </span>
                    <span dir="ltr" className="font-mono-num text-xs font-medium text-slate-600 dark:text-slate-300">
                      {unitLearned}/{unitExprs.length} ({pct}%)
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#0D6E6E] dark:group-hover:text-[#2DD4BF] transition-colors">
                    {unit.titleAr}
                  </div>
                  <div dir="ltr" className="text-xs font-en text-slate-500 dark:text-slate-400 text-right mt-0.5 truncate">
                    {unit.titleEn}
                  </div>
                  <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0D6E6E] dark:bg-[#2DD4BF] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
