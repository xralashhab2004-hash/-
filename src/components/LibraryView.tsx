import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpenText, CheckCircle2, Lock, Plus, Search } from 'lucide-react';
import { ExpressionCard } from '@/src/components/ExpressionCard';
import { EXPRESSION_MAP, STRUCTURE_LABELS_AR, STRUCTURE_TYPES } from '@/src/data/expressions';
import { STORIES } from '@/src/data/stories';
import { UNITS } from '@/src/data/units';
import type { Expression, LearningProgress, Level, StructureType } from '@/src/types/learning';

interface LibraryViewProps {
  expressions: Expression[];
  progress: LearningProgress;
  selectedUnitId: string;
  onChangeUnit: (unitId: string) => void;
  onToggleLearned: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onToggleReview: (id: string) => void;
  onDeleteCustom: (id: string) => void;
  onOpenAddModal: () => void;
  onStartLevelCheck: (level: Level) => void;
  onOpenStory: (storyId: string) => void;
}

type StatusFilter = 'all' | 'unlearned' | 'learned' | 'favorites' | 'review';

export function LibraryView({
  expressions,
  progress,
  selectedUnitId,
  onChangeUnit,
  onToggleLearned,
  onToggleFavorite,
  onToggleReview,
  onDeleteCustom,
  onOpenAddModal,
  onStartLevelCheck,
  onOpenStory,
}: LibraryViewProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | Level>('all');
  const [structureFilter, setStructureFilter] = useState<'all' | StructureType>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<'list' | 'batches'>('list');
  const [visibleCount, setVisibleCount] = useState(12);
  const [visibleBatches, setVisibleBatches] = useState(5);

  const learnedSet = useMemo(() => new Set(progress.learnedIds), [progress.learnedIds]);
  const favoriteSet = useMemo(() => new Set(progress.favoriteIds), [progress.favoriteIds]);
  const reviewSet = useMemo(() => new Set(progress.reviewIds), [progress.reviewIds]);

  const levelCounts = useMemo(
    () => ({
      all: expressions.length,
      A2: expressions.filter((e) => e.level === 'A2').length,
      B1: expressions.filter((e) => e.level === 'B1').length,
      'B1+': expressions.filter((e) => e.level === 'B1+').length,
      B2: expressions.filter((e) => e.level === 'B2').length,
    }),
    [expressions]
  );

  const filteredStories = useMemo(
    () => (levelFilter === 'all' ? STORIES : STORIES.filter((s) => s.level === levelFilter)),
    [levelFilter]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return expressions.filter((expr) => {
      if (selectedUnitId !== 'all' && expr.unitId !== selectedUnitId) return false;
      if (levelFilter !== 'all' && expr.level !== levelFilter) return false;
      if (structureFilter !== 'all' && expr.structureType !== structureFilter) return false;
      if (statusFilter === 'learned' && !learnedSet.has(expr.id)) return false;
      if (statusFilter === 'unlearned' && learnedSet.has(expr.id)) return false;
      if (statusFilter === 'favorites' && !favoriteSet.has(expr.id)) return false;
      if (statusFilter === 'review' && !reviewSet.has(expr.id)) return false;
      if (q) {
        const hay = `${expr.english} ${expr.arabic} ${expr.explanationAr} ${expr.keyPhrases
          .map((k) => `${k.phrase} ${k.meaningAr}`)
          .join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    expressions,
    selectedUnitId,
    levelFilter,
    structureFilter,
    statusFilter,
    query,
    learnedSet,
    favoriteSet,
    reviewSet,
  ]);

  const isSelectedLevelLocked =
    (levelFilter === 'B1' && !progress.levelUnlocked.B1) ||
    (levelFilter === 'B1+' && !progress.levelUnlocked['B1+']) ||
    (levelFilter === 'B2' && !progress.levelUnlocked.B2);

  const activeUnit = UNITS.find((u) => u.id === selectedUnitId);

  return (
    <div dir="rtl" className="space-y-6 animate-view-in">
      {/* Page Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            {activeUnit ? `${activeUnit.number}. ${activeUnit.titleAr}` : 'مكتبة الجمل والتعبيرات'}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {activeUnit ? (
              activeUnit.descriptionAr
            ) : (
              <>
                تصفح {expressions.length} جملة وتعبير طبيعي موزعة على 12 وحدة ومستويات{' '}
                <span dir="ltr" className="inline-block font-en font-medium">A2</span> و
                <span dir="ltr" className="inline-block font-en font-medium">B1</span> و
                <span dir="ltr" className="inline-block font-en font-medium">B1+</span> و
                <span dir="ltr" className="inline-block font-en font-medium">B2</span>.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              عرض القائمة
            </button>
            <button
              type="button"
              onClick={() => setViewMode('batches')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                viewMode === 'batches'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              مسار المجموعات ({STORIES.length} × 10)
            </button>
          </div>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 hover:bg-[#0A5858] dark:hover:bg-[#5EEAD4] whitespace-nowrap shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة تعبير جديد</span>
          </button>
        </div>
      </header>

      {/* Search & Filter Toolbar */}
      <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(12);
              }}
              placeholder="ابحث بالعربية أو الإنجليزية أو بأي تعبير..."
              className="w-full pr-9 pl-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedUnitId}
              onChange={(e) => {
                onChangeUnit(e.target.value);
                setVisibleCount(12);
              }}
              aria-label="تصفية حسب الوحدة"
              className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            >
              <option value="all">جميع الوحدات (12 وحدة)</option>
              {UNITS.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.number}. {unit.titleAr}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={structureFilter}
              onChange={(e) => {
                setStructureFilter(e.target.value as 'all' | StructureType);
                setVisibleCount(12);
              }}
              aria-label="تصفية حسب نوع التركيب"
              className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            >
              <option value="all">كل التراكيب اللغوية</option>
              {STRUCTURE_TYPES.map((st) => (
                <option key={st} value={st}>
                  {STRUCTURE_LABELS_AR[st]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Segmented level & status controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {(['all', 'A2', 'B1', 'B1+', 'B2'] as const).map((lvl) => {
              const locked =
                (lvl === 'B1' && !progress.levelUnlocked.B1) ||
                (lvl === 'B1+' && !progress.levelUnlocked['B1+']) ||
                (lvl === 'B2' && !progress.levelUnlocked.B2);
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setLevelFilter(lvl);
                    setVisibleCount(12);
                    setVisibleBatches(5);
                  }}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                    levelFilter === lvl
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {locked && <Lock className="w-3 h-3" />}
                  <span dir="ltr" className={lvl === 'all' ? 'font-ar' : 'font-en'}>
                    {lvl === 'all' ? `الكل (${levelCounts.all})` : `${lvl} (${levelCounts[lvl]})`}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {(
              [
                ['all', 'الكل'],
                ['unlearned', 'غير متعلَّمة'],
                ['learned', 'متعلَّمة'],
                ['favorites', 'المفضلة'],
                ['review', 'للمراجعة'],
              ] as [StatusFilter, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setStatusFilter(value);
                  setVisibleCount(12);
                }}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  statusFilter === value
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Locked level notice */}
      {isSelectedLevelLocked && (
        <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                مستوى <span dir="ltr" className="inline-block font-en">{levelFilter}</span> لم يُفتح بعد في مسارك المتدرج
              </h2>
              <p className="text-xs text-amber-800/90 dark:text-amber-300/90 mt-1">
                {levelFilter === 'B1'
                  ? 'لفتح مستوى B1، أتقن 12 جملة من مستوى A2 واجتز اختبار A2 بدرجة 70% على الأقل.'
                  : levelFilter === 'B1+'
                    ? 'لفتح مستوى B1+، أتقن 12 جملة من مستوى B1 واجتز اختبار B1 بدرجة 70% على الأقل.'
                    : 'لفتح مستوى B2، أتقن 12 جملة من مستوى B1+ واجتز اختبار B1+ بدرجة 75% على الأقل.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              onStartLevelCheck(
                levelFilter === 'B1' ? 'A2' : levelFilter === 'B1+' ? 'B1' : 'B1+'
              )
            }
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-700 text-white hover:bg-amber-800 whitespace-nowrap shrink-0 transition-colors"
          >
            إجراء الاختبار المطلوب
          </button>
        </div>
      )}

      {/* Result count */}
      {viewMode === 'list' && (
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="font-mono-num">عرض {Math.min(visibleCount, filtered.length)} من {filtered.length} جملة</span>
          {(query || selectedUnitId !== 'all' || levelFilter !== 'all' || structureFilter !== 'all' || statusFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onChangeUnit('all');
                setLevelFilter('all');
                setStructureFilter('all');
                setStatusFilter('all');
              }}
              className="text-[#0D6E6E] dark:text-[#2DD4BF] hover:underline font-medium"
            >
              مسح الفلاتر
            </button>
          )}
        </div>
      )}

      {/* Batched 50 x 10 Story-Checkpoint View */}
      {viewMode === 'batches' ? (
        <div className="space-y-8">
          {filteredStories.slice(0, visibleBatches).map((story) => {
            const batchExprs = story.expressionIds
              .map((id) => EXPRESSION_MAP[id])
              .filter((e): e is Expression => Boolean(e));
            const batchLearned = batchExprs.filter((e) => learnedSet.has(e.id)).length;
            const storyDone = progress.completedStoryIds.includes(story.id);

            return (
              <section key={story.id} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    <span className="font-mono-num text-[#0D6E6E] dark:text-[#2DD4BF]">
                      المجموعة {String(story.number).padStart(2, '0')}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span dir="ltr" className="font-en text-xs text-slate-500 dark:text-slate-400">
                      {story.level}
                    </span>
                  </div>
                  <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                    {batchLearned} / {batchExprs.length} متعلَّمة
                  </span>
                </div>

                <div className="space-y-4">
                  {batchExprs.map((expr) => (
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
                      defaultExpanded={false}
                    />
                  ))}
                </div>

                {/* Story checkpoint right after every 10 expressions */}
                <div className="rounded-xl border border-[#0D6E6E]/35 dark:border-[#2DD4BF]/35 bg-[#0D6E6E]/5 dark:bg-[#2DD4BF]/8 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <BookOpenText className="w-5 h-5 text-[#0D6E6E] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#0D6E6E] dark:text-[#2DD4BF] font-semibold">
                        <span>نقطة قراءة القصة #{story.number}</span>
                        {storyDone && (
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            مكتملة
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                        {story.titleAr}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        اقرأ قصة واقعية توظّف التعبيرات العشرة أعلاه في سياق طبيعي متصل مع اختبار فهم سريع.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenStory(story.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 whitespace-nowrap shrink-0 hover:opacity-90"
                  >
                    <span>افتح القصة</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>
            );
          })}

          {visibleBatches < filteredStories.length && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleBatches((prev) => prev + 5)}
                className="px-6 py-2.5 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                عرض 5 مجموعات أخرى ({filteredStories.length - visibleBatches} متبقية)
              </button>
            </div>
          )}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            لا توجد نتائج مطابقة للبحث الحالي
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            جرّب تغيير الفلاتر أو أضف هذه الجملة بنفسك إلى مكتبتك.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.slice(0, visibleCount).map((expr) => (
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
              onDeleteCustom={expr.isCustom ? onDeleteCustom : undefined}
            />
          ))}
        </div>
      )}

      {viewMode === 'list' && visibleCount < filtered.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 12)}
            className="px-6 py-2.5 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            عرض المزيد ({filtered.length - visibleCount} متبقية)
          </button>
        </div>
      )}
    </div>
  );
}
