import { useMemo, useState, type ReactNode } from 'react';
import {
  BookOpenText,
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  Square,
  Target,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { ExpressionIllustration } from '@/src/components/ExpressionIllustration';
import { EXPRESSION_MAP } from '@/src/data/expressions';
import { STORIES } from '@/src/data/stories';
import { UNIT_MAP } from '@/src/data/units';
import { speakText, stopAllSpeech } from '@/src/services/speech';
import type { Expression, LearningProgress, Level, Story } from '@/src/types/learning';

interface StoriesViewProps {
  progress: LearningProgress;
  selectedStoryId?: string | null;
  onSelectStoryId?: (id: string) => void;
  onCompleteStoryQuiz: (result: {
    storyId: string;
    titleAr: string;
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
  }) => void;
  onPracticeStoryExpressions: (expressions: Expression[], labelAr: string) => void;
  onToggleLearned: (id: string) => void;
}

export function StoriesView({
  progress,
  selectedStoryId,
  onSelectStoryId,
  onCompleteStoryQuiz,
  onPracticeStoryExpressions,
  onToggleLearned,
}: StoriesViewProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | Level>('all');
  const [internalStoryId, setInternalStoryId] = useState<string>(STORIES[0].id);
  const [showArabic, setShowArabic] = useState(true);
  const [readingAll, setReadingAll] = useState(false);
  const [activeParaIndex, setActiveParaIndex] = useState<number | null>(null);
  const [focusedExpr, setFocusedExpr] = useState<Expression | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const activeId = selectedStoryId ?? internalStoryId;
  const setActiveId = (id: string) => {
    stopAllSpeech();
    setReadingAll(false);
    setActiveParaIndex(null);
    setFocusedExpr(null);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setInternalStoryId(id);
    onSelectStoryId?.(id);
  };

  const filteredStories = useMemo(
    () => (levelFilter === 'all' ? STORIES : STORIES.filter((s) => s.level === levelFilter)),
    [levelFilter]
  );

  const story: Story =
    STORIES.find((s) => s.id === activeId) ?? filteredStories[0] ?? STORIES[0];

  const storyExpressions = useMemo(
    () =>
      story.expressionIds
        .map((id) => EXPRESSION_MAP[id])
        .filter((e): e is Expression => Boolean(e)),
    [story]
  );

  const learnedSet = useMemo(() => new Set(progress.learnedIds), [progress.learnedIds]);
  const completedCount = progress.completedStoryIds.length;

  const handleReadFullStory = () => {
    if (readingAll) {
      stopAllSpeech();
      setReadingAll(false);
      setActiveParaIndex(null);
      return;
    }
    setReadingAll(true);
    setActiveParaIndex(0);

    const readParagraph = (idx: number) => {
      if (idx >= story.paragraphs.length) {
        setReadingAll(false);
        setActiveParaIndex(null);
        return;
      }
      setActiveParaIndex(idx);
      speakText({
        text: story.paragraphs[idx].english,
        rate: 0.96,
        accent: progress.accent,
        onEnd: () => readParagraph(idx + 1),
        onError: () => {
          setReadingAll(false);
          setActiveParaIndex(null);
        },
      });
    };

    readParagraph(0);
  };

  const handleReadParagraph = (idx: number, text: string) => {
    if (activeParaIndex === idx && !readingAll) {
      stopAllSpeech();
      setActiveParaIndex(null);
      return;
    }
    setReadingAll(false);
    setActiveParaIndex(idx);
    speakText({
      text,
      rate: 0.96,
      accent: progress.accent,
      onEnd: () => setActiveParaIndex(null),
      onError: () => setActiveParaIndex(null),
    });
  };

  const renderHighlightedParagraph = (english: string): ReactNode[] => {
    // Match exact verbatim expressions contained in this paragraph, longest first
    const ordered = [...storyExpressions].sort((a, b) => b.english.length - a.english.length);
    const segments: ReactNode[] = [];
    let cursor = 0;

    while (cursor < english.length) {
      let bestIdx = -1;
      let bestExpr: Expression | null = null;

      for (const expr of ordered) {
        const found = english.indexOf(expr.english, cursor);
        if (found !== -1 && (bestIdx === -1 || found < bestIdx)) {
          bestIdx = found;
          bestExpr = expr;
        }
      }

      if (bestIdx === -1 || !bestExpr) {
        segments.push(<span key={`t-${cursor}`}>{english.slice(cursor)}</span>);
        break;
      }

      if (bestIdx > cursor) {
        segments.push(<span key={`t-${cursor}`}>{english.slice(cursor, bestIdx)}</span>);
      }

      const exprMatch = bestExpr;
      const isFocused = focusedExpr?.id === exprMatch.id;
      segments.push(
        <button
          key={`e-${bestIdx}-${exprMatch.id}`}
          type="button"
          onClick={() => setFocusedExpr(exprMatch)}
          className={`inline text-left font-semibold rounded px-1 py-0.5 transition-colors underline decoration-2 underline-offset-4 ${
            isFocused
              ? 'bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 decoration-transparent'
              : 'bg-[#0D6E6E]/10 dark:bg-[#2DD4BF]/15 text-[#0D6E6E] dark:text-[#2DD4BF] decoration-[#0D6E6E]/50 dark:decoration-[#2DD4BF]/50 hover:bg-[#0D6E6E]/20 dark:hover:bg-[#2DD4BF]/25'
          }`}
        >
          {exprMatch.english}
        </button>
      );

      cursor = bestIdx + exprMatch.english.length;
    }

    return segments;
  };

  const allAnswered = story.quiz.every((q) => quizAnswers[q.id] !== undefined);
  const submittedScore = story.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

  const handleSubmitQuiz = () => {
    if (!allAnswered) return;
    setQuizSubmitted(true);
    const total = story.quiz.length;
    const pct = total ? Math.round((submittedScore / total) * 100) : 0;
    onCompleteStoryQuiz({
      storyId: story.id,
      titleAr: `قصة ${story.number}: ${story.titleAr}`,
      score: submittedScore,
      total,
      percentage: pct,
      passed: pct >= 50,
    });
  };

  return (
    <div dir="rtl" className="space-y-6 animate-view-in">
      {/* Editorial Header Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[176px] flex items-end">
        <img
          src="/src/assets/images/scene_stories_reading_1797994519053.jpg"
          alt="مساحة قراءة دافئة لقصص اللغة الإنجليزية اليومية"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-900/20"
        />
        <div className="relative z-10 w-full p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-en text-slate-300 mb-1.5" dir="ltr">
              Interactive Story Reader · {STORIES.length} Stories · 10 Expressions Each
            </div>
            <h1 className="text-2xl font-bold text-white">القصص التفاعلية</h1>
            <p className="text-sm text-slate-200/90 mt-1 max-w-2xl">
              بعد كل 10 تعبيرات من المكتبة تجد قصة قصيرة واقعية تجمعها في سياق طبيعي متصل. اضغط على أي جملة مُظللة لشرحها الفوري وسماع نطقها.
            </p>
          </div>
          <div className="text-xs text-slate-100 bg-white/15 backdrop-blur-xs border border-white/20 rounded-lg px-3.5 py-2 shrink-0 whitespace-nowrap font-mono-num">
            <span dir="ltr" className="inline-block">{completedCount} / {STORIES.length}</span> قصة مكتملة
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Story Selector Rail */}
        <aside className="lg:col-span-4 space-y-3">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {(['all', 'A2', 'B1', 'B1+', 'B2'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                  levelFilter === lvl
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <span dir="ltr" className={lvl === 'all' ? 'font-ar' : 'font-en'}>
                  {lvl === 'all' ? `الكل (${STORIES.length})` : lvl}
                </span>
              </button>
            ))}
          </div>

          <div className="max-h-[540px] overflow-y-auto space-y-2 pl-1">
            {filteredStories.map((s) => {
              const isSelected = s.id === story.id;
              const best = progress.storyQuizBest[s.id];
              const isDone = progress.completedStoryIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  className={`w-full text-right p-3.5 rounded-xl border transition-colors ${
                    isSelected
                      ? 'bg-white dark:bg-[#111827] border-[#0D6E6E] dark:border-[#2DD4BF]'
                      : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1">
                    <span className="font-mono-num text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#0D6E6E] dark:text-[#2DD4BF]">
                        #{String(s.number).padStart(2, '0')}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span dir="ltr" className="font-en">{s.level}</span>
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 font-mono-num text-emerald-700 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {best !== undefined ? `${best}%` : 'مكتملة'}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {s.titleAr}
                  </div>
                  <div dir="ltr" className="font-en text-[11px] text-slate-500 dark:text-slate-400 text-right mt-0.5 truncate">
                    {s.titleEn}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Reading Canvas */}
        <section className="lg:col-span-8 space-y-6">
          <article className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Story Heading */}
            <header className="pb-5 border-b border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-num font-semibold text-[#0D6E6E] dark:text-[#2DD4BF]">
                    القصة {story.number} من {STORIES.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr" className="font-en font-medium">{story.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.settingAr}</span>
                </div>

                {progress.completedStoryIds.includes(story.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    مكتملة
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {story.titleAr}
                </h2>
                <div dir="ltr" className="font-en text-sm text-slate-500 dark:text-slate-400 text-right mt-0.5">
                  {story.titleEn}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleReadFullStory}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    readingAll
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 hover:opacity-90'
                  }`}
                >
                  {readingAll ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>إيقاف القراءة</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>استمع للقصة كاملة</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowArabic((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {showArabic ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showArabic ? 'إخفاء الترجمة' : 'إظهار الترجمة'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onPracticeStoryExpressions(
                      storyExpressions,
                      `تدريب قصة ${story.number}: ${story.titleAr}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-[#0D6E6E]/50 dark:border-[#2DD4BF]/50 text-[#0D6E6E] dark:text-[#2DD4BF] hover:bg-[#0D6E6E]/8 dark:hover:bg-[#2DD4BF]/10 whitespace-nowrap mr-auto"
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>تدرّب على التعبيرات العشرة</span>
                </button>
              </div>
            </header>

            {/* Story Narrative Paragraphs */}
            <div className="space-y-6">
              {story.paragraphs.map((para, idx) => {
                const isReading = activeParaIndex === idx;
                return (
                  <div
                    key={`${story.id}-p-${idx}`}
                    className={`rounded-xl p-5 border transition-colors ${
                      isReading
                        ? 'bg-[#0D6E6E]/5 dark:bg-[#2DD4BF]/8 border-[#0D6E6E]/40 dark:border-[#2DD4BF]/40'
                        : 'bg-slate-50/70 dark:bg-slate-800/35 border-slate-200/80 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono-num text-[11px] text-slate-400 dark:text-slate-500">
                        الفقرة {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleReadParagraph(idx, para.english)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#0D6E6E] dark:text-[#2DD4BF] hover:underline"
                      >
                        {isReading ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>إيقاف</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>استماع للفقرة</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p
                      dir="ltr"
                      className="font-en text-[15px] sm:text-base leading-8 text-slate-900 dark:text-slate-100 text-left"
                    >
                      {renderHighlightedParagraph(para.english)}
                    </p>
                    {showArabic && (
                      <p className="mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-700/70 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {para.arabic}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Focused Inline Expression Inspector */}
            {focusedExpr && (
              <div className="rounded-xl border border-[#0D6E6E]/40 dark:border-[#2DD4BF]/40 bg-[#0D6E6E]/5 dark:bg-[#2DD4BF]/8 p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs font-semibold text-[#0D6E6E] dark:text-[#2DD4BF]">
                    شرح التعبير المختار داخل القصة
                  </div>
                  <button
                    type="button"
                    onClick={() => setFocusedExpr(null)}
                    className="p-1 rounded-md text-slate-500 hover:bg-slate-200/60 dark:hover:bg-slate-700"
                    aria-label="إغلاق شرح التعبير"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-4">
                    <ExpressionIllustration expression={focusedExpr} compact showCaption />
                  </div>
                  <div className="sm:col-span-8 space-y-2">
                    <div dir="ltr" className="font-en text-base font-bold text-slate-900 dark:text-slate-100 text-left">
                      {focusedExpr.english}
                    </div>
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {focusedExpr.arabic}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {focusedExpr.explanationAr}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          speakText({ text: focusedExpr.english, rate: 1, accent: progress.accent })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>استماع</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleLearned(focusedExpr.id)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium ${
                          learnedSet.has(focusedExpr.id)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{learnedSet.has(focusedExpr.id) ? 'تم تعلّمها' : 'تحديد كمُتعلَّمة'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 10 Expressions Covered in This Story */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <BookOpenText className="w-4 h-4 text-[#0D6E6E] dark:text-[#2DD4BF]" />
                  <span>التعبيرات العشرة المستخدمة في هذه القصة</span>
                </h3>
                <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  {storyExpressions.filter((e) => learnedSet.has(e.id)).length} / {storyExpressions.length} متعلَّمة
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {storyExpressions.map((expr, idx) => {
                  const isLearned = learnedSet.has(expr.id);
                  return (
                    <button
                      key={expr.id}
                      type="button"
                      onClick={() => setFocusedExpr(expr)}
                      className={`text-right p-3 rounded-xl border transition-colors ${
                        focusedExpr?.id === expr.id
                          ? 'border-[#0D6E6E] dark:border-[#2DD4BF] bg-[#0D6E6E]/5 dark:bg-[#2DD4BF]/10'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                        <span className="font-mono-num">
                          {String(idx + 1).padStart(2, '0')} · {UNIT_MAP[expr.unitId]?.titleAr ?? expr.level}
                        </span>
                        {isLearned && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                      </div>
                      <div dir="ltr" className="font-en text-xs font-semibold text-slate-900 dark:text-slate-100 text-left line-clamp-2">
                        {expr.english}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                        {expr.arabic}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </article>

          {/* Story Comprehension Quiz */}
          <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  اختبار فهم سريع للقصة
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  أجب عن السؤالين لإتمام القصة وتسجيلها في تقدمك.
                </p>
              </div>
              {quizSubmitted && (
                <span className="font-mono-num text-sm font-bold text-[#0D6E6E] dark:text-[#2DD4BF]">
                  {submittedScore} / {story.quiz.length}
                </span>
              )}
            </div>

            <div className="space-y-5">
              {story.quiz.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                return (
                  <div key={q.id} className="space-y-2.5">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {qIdx + 1}. {q.questionAr}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const isEnglishOpt = /^[A-Za-z0-9"'—]/.test(opt.trim());
                        const isPicked = chosen === oIdx;
                        const isRight = oIdx === q.correctIndex;
                        let style =
                          'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#0D6E6E] dark:hover:border-[#2DD4BF]';
                        if (quizSubmitted) {
                          if (isRight) {
                            style = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                          } else if (isPicked) {
                            style = 'border-red-500 bg-red-50 dark:bg-red-500/15 text-red-900 dark:text-red-200';
                          } else {
                            style = 'border-slate-200 dark:border-slate-800 opacity-50';
                          }
                        } else if (isPicked) {
                          style = 'border-[#0D6E6E] dark:border-[#2DD4BF] bg-[#0D6E6E]/8 dark:bg-[#2DD4BF]/12 text-slate-900 dark:text-white';
                        }
                        return (
                          <button
                            key={`${q.id}-${oIdx}`}
                            type="button"
                            disabled={quizSubmitted}
                            dir={isEnglishOpt ? 'ltr' : 'rtl'}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`${isEnglishOpt ? 'text-left font-en' : 'text-right'} px-4 py-3 rounded-xl border text-xs font-medium leading-relaxed transition-colors ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 rounded-lg px-3.5 py-2.5">
                        {chosen === q.correctIndex ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500 dark:text-red-400 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanationAr}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted ? (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 disabled:opacity-40"
                >
                  تحقق من الإجابات وإتمام القصة
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  تم تسجيل إتمام القصة وحفظ نتيجتك بنجاح.
                </span>
                {story.number < STORIES.length && (
                  <button
                    type="button"
                    onClick={() => setActiveId(STORIES[story.number].id)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90"
                  >
                    الانتقال للقصة {story.number + 1}
                  </button>
                )}
              </div>
            )}
          </section>
        </section>
      </div>
    </div>
  );
}
