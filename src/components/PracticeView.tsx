import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Headphones,
  Image as ImageIcon,
  MessageSquare,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ExpressionIllustration } from '@/src/components/ExpressionIllustration';
import {
  EXERCISE_TYPES_META,
  buildExerciseSession,
  normalizeText,
  scoreTextMatch,
  type ExerciseItem,
} from '@/src/data/exercises';
import { UNITS } from '@/src/data/units';
import { speakText, stopAllSpeech } from '@/src/services/speech';
import type { ExerciseType, Expression, LearningProgress, Level } from '@/src/types/learning';

export interface ActivePracticeConfig {
  type: ExerciseType | 'level-check';
  labelAr: string;
  level?: Level;
  unitId?: string;
  customPool?: Expression[];
}

interface PracticeViewProps {
  expressions: Expression[];
  progress: LearningProgress;
  externalConfig: ActivePracticeConfig | null;
  onClearExternalConfig: () => void;
  onCompleteQuiz: (result: {
    type: ExerciseType | 'level-check';
    labelAr: string;
    level?: Level;
    unitId?: string;
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
    missedExpressionIds: string[];
  }) => void;
}

export function PracticeView({
  expressions,
  progress,
  externalConfig,
  onClearExternalConfig,
  onCompleteQuiz,
}: PracticeViewProps) {
  const [selectedUnit, setSelectedUnit] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<'all' | Level>('all');

  const [sessionConfig, setSessionConfig] = useState<ActivePracticeConfig | null>(null);
  const [items, setItems] = useState<ExerciseItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  // Per-question interactive state
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [builtWords, setBuiltWords] = useState<{ word: string; idx: number }[]>([]);
  const [textInput, setTextInput] = useState('');
  const [matchDetail, setMatchDetail] = useState<{ ratio: number; missingWords: string[] } | null>(
    null
  );
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showImageHint, setShowImageHint] = useState(false);

  const startSession = (config: ActivePracticeConfig) => {
    stopAllSpeech();
    let pool = config.customPool ?? expressions;
    if (!config.customPool) {
      if (config.unitId && config.unitId !== 'all') {
        pool = pool.filter((e) => e.unitId === config.unitId);
      }
      if (config.level) {
        pool = pool.filter((e) => e.level === config.level);
      }
    }
    if (pool.length < 4) {
      pool = expressions;
    }

    const generated = buildExerciseSession(config.type, pool, 6);
    setSessionConfig(config);
    setItems(generated);
    setCurrentIdx(0);
    setScore(0);
    setMissedIds([]);
    setFinished(false);
    resetQuestionState();
  };

  useEffect(() => {
    if (externalConfig) {
      startSession(externalConfig);
      onClearExternalConfig();
    }
  }, [externalConfig]);

  const resetQuestionState = () => {
    stopAllSpeech();
    setIsPlayingAudio(false);
    setAnswered(false);
    setIsCorrect(false);
    setSelectedOption(null);
    setBuiltWords([]);
    setTextInput('');
    setMatchDetail(null);
    setShowImageHint(false);
  };

  const currentItem = items[currentIdx];

  const playAudio = (text: string, rate = 1) => {
    if (isPlayingAudio) {
      stopAllSpeech();
      setIsPlayingAudio(false);
      return;
    }
    setIsPlayingAudio(true);
    speakText({
      text,
      rate,
      accent: progress.accent,
      onEnd: () => setIsPlayingAudio(false),
      onError: () => setIsPlayingAudio(false),
    });
  };

  const recordOutcome = (correct: boolean, expressionId: string) => {
    setAnswered(true);
    setIsCorrect(correct);
    if (correct) {
      setScore((s) => s + 1);
    } else {
      setMissedIds((prev) => (prev.includes(expressionId) ? prev : [...prev, expressionId]));
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= items.length) {
      stopAllSpeech();
      const total = items.length;
      const percentage = total ? Math.round((score / total) * 100) : 0;
      const passedThreshold = sessionConfig?.level === 'B1+' ? 75 : 70;
      const passed = percentage >= passedThreshold;
      setFinished(true);
      if (sessionConfig) {
        onCompleteQuiz({
          type: sessionConfig.type,
          labelAr: sessionConfig.labelAr,
          level: sessionConfig.level,
          unitId: sessionConfig.unitId,
          score,
          total,
          percentage,
          passed,
          missedExpressionIds: missedIds,
        });
      }
      return;
    }
    setCurrentIdx((i) => i + 1);
    resetQuestionState();
  };

  // --- Launcher view ---
  if (!sessionConfig || !items.length) {
    return (
      <div dir="rtl" className="space-y-6 animate-view-in">
        <header className="pb-5 border-b border-slate-200 dark:border-slate-800">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            التدريب التفاعلي
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            اختر نطاق الجمل ثم ابدأ أي نوع من أنواع التمارين الثمانية بما فيها لعبة ربط الصور بالتعبيرات.
          </p>
        </header>

        {/* Scope selectors */}
        <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              نطاق الوحدة
            </label>
            <select
              value={selectedUnit}
              onChange={(e) => setSelectedUnit(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            >
              <option value="all">جميع الوحدات (تدريب شامل)</option>
              {UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.number}. {u.titleAr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              نطاق المستوى
            </label>
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              {(['all', 'A2', 'B1', 'B1+', 'B2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`flex-1 py-2 px-3 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedLevel === lvl
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <span dir="ltr" className={lvl === 'all' ? 'font-ar' : 'font-en'}>
                    {lvl === 'all' ? 'الكل' : lvl}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 8 Exercise Types Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXERCISE_TYPES_META.map((meta, index) => (
            <button
              key={meta.id}
              type="button"
              onClick={() =>
                startSession({
                  type: meta.id,
                  labelAr: `${meta.titleAr}${selectedLevel !== 'all' ? ` (${selectedLevel})` : ''}`,
                  unitId: selectedUnit,
                  level: selectedLevel === 'all' ? undefined : selectedLevel,
                })
              }
              className="text-right bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-[#0D6E6E]/60 dark:hover:border-[#2DD4BF]/50 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono-num text-xs text-slate-400 dark:text-slate-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    dir="ltr"
                    className="font-en text-[11px] text-[#0D6E6E] dark:text-[#2DD4BF] font-medium"
                  >
                    {meta.titleEn}
                  </span>
                </div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#0D6E6E] dark:group-hover:text-[#2DD4BF] transition-colors">
                  {meta.titleAr}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  {meta.descriptionAr}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#0D6E6E] dark:group-hover:text-[#2DD4BF]">
                <span>ابدأ التمرين</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </section>

        {/* Level Check Card */}
        <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              اختبارات فتح المستويات المتقدمة
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              اختبار شامل لقياس إتقانك للمستوى الحالي وفتح المستوى التالي تلقائياً عند استيفاء الشروط.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                startSession({
                  type: 'level-check',
                  labelAr: 'اختبار إتقان مستوى A2',
                  level: 'A2',
                })
              }
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 hover:opacity-90 whitespace-nowrap"
            >
              اختبار مستوى <span dir="ltr" className="inline-block font-en">A2</span>
            </button>
            <button
              type="button"
              onClick={() =>
                startSession({
                  type: 'level-check',
                  labelAr: 'اختبار إتقان مستوى B1',
                  level: 'B1',
                })
              }
              className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              اختبار مستوى <span dir="ltr" className="inline-block font-en">B1</span>
            </button>
            <button
              type="button"
              onClick={() =>
                startSession({
                  type: 'level-check',
                  labelAr: 'اختبار إتقان مستوى B1+',
                  level: 'B1+',
                })
              }
              className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              اختبار مستوى <span dir="ltr" className="inline-block font-en">B1+</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  // --- Completion view ---
  if (finished) {
    const total = items.length;
    const pct = total ? Math.round((score / total) * 100) : 0;
    const passed = pct >= (sessionConfig.level === 'B1+' ? 75 : 70);

    return (
      <div dir="rtl" className="max-w-xl mx-auto py-8 animate-view-in">
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-5">
          <div
            className={`inline-flex items-center gap-2 text-sm font-semibold ${
              passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {passed ? <CheckCircle2 className="w-5 h-5" /> : <RotateCcw className="w-5 h-5" />}
            <span>{passed ? 'أداء ممتاز — تم اجتياز التمرين!' : 'جيد — تحتاج مراجعة بسيطة'}</span>
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {sessionConfig.labelAr}
          </h2>

          <div className="font-mono-num text-5xl font-bold text-slate-900 dark:text-slate-100 py-2">
            {pct}%
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-mono-num">
            الإجابات الصحيحة: {score} من {total}
          </p>

          {missedIds.length > 0 && (
            <p className="text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-lg px-4 py-2.5">
              تمت إضافة {missedIds.length} جملة إلى قائمة المراجعة تلقائياً لتتمكن من إتقانها لاحقاً.
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              type="button"
              onClick={() => startSession(sessionConfig)}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 hover:opacity-90"
            >
              إعادة المحاولة بأسئلة جديدة
            </button>
            <button
              type="button"
              onClick={() => {
                setSessionConfig(null);
                setItems([]);
              }}
              className="px-5 py-2.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              العودة لأنواع التدريب
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Active question view ---
  return (
    <div dir="rtl" className="max-w-3xl mx-auto space-y-6 animate-view-in">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            stopAllSpeech();
            setSessionConfig(null);
            setItems([]);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة للتمارين</span>
        </button>

        <div className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
          السؤال {currentIdx + 1} من {items.length} · النتيجة {score}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#0D6E6E] dark:bg-[#2DD4BF] transition-all duration-300"
          style={{ width: `${((currentIdx + (answered ? 1 : 0)) / items.length) * 100}%` }}
        />
      </div>

      <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-[#0D6E6E] dark:text-[#2DD4BF]">
            {sessionConfig.labelAr}
          </span>
          <span dir="ltr" className="font-mono-num">
            {currentItem.level}
          </span>
        </div>

        {/* 1. Complete the Sentence */}
        {currentItem.kind === 'complete' && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              أكمل الجملة بالعبارة الطبيعية المناسبة
            </h2>
            <p
              dir="ltr"
              className="font-en text-xl font-semibold text-slate-900 dark:text-slate-100 leading-relaxed bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
            >
              {currentItem.promptWithBlank}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              المعنى المقصود: {currentItem.hintAr}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentItem.options.map((opt, idx) => {
                const isAnswer = opt === currentItem.answer;
                let style =
                  'border-slate-200 dark:border-slate-700 hover:border-[#0D6E6E] dark:hover:border-[#2DD4BF] text-slate-800 dark:text-slate-200';
                if (answered) {
                  if (isAnswer) {
                    style =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                  } else if (selectedOption === idx) {
                    style =
                      'border-red-500 bg-red-50 dark:bg-red-500/15 text-red-900 dark:text-red-200';
                  } else {
                    style = 'border-slate-200 dark:border-slate-800 opacity-50 text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setSelectedOption(idx);
                      recordOutcome(isAnswer, currentItem.expressionId);
                    }}
                    dir="ltr"
                    className={`font-en text-sm font-medium text-left px-4 py-3.5 rounded-xl border transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Choose the Correct Expression */}
        {currentItem.kind === 'choose' && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              اختر التعبير الإنجليزي الأدق الذي يعبّر عن المعنى التالي:
            </h2>
            <p className="text-lg font-medium text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5 leading-relaxed">
              {currentItem.promptAr}
            </p>
            <div className="space-y-2.5">
              {currentItem.options.map((opt, idx) => {
                const isAnswer = idx === currentItem.correctIndex;
                let style =
                  'border-slate-200 dark:border-slate-700 hover:border-[#0D6E6E] dark:hover:border-[#2DD4BF] text-slate-800 dark:text-slate-200';
                if (answered) {
                  if (isAnswer) {
                    style =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                  } else if (selectedOption === idx) {
                    style =
                      'border-red-500 bg-red-50 dark:bg-red-500/15 text-red-900 dark:text-red-200';
                  } else {
                    style = 'border-slate-200 dark:border-slate-800 opacity-50 text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setSelectedOption(idx);
                      recordOutcome(isAnswer, currentItem.expressionId);
                    }}
                    dir="ltr"
                    className={`w-full font-en text-sm font-medium text-left px-4 py-3.5 rounded-xl border transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. Sentence Building */}
        {currentItem.kind === 'build' && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              كوّن الجملة الإنجليزية الصحيحة من الكلمات التالية
            </h2>
            <p className="text-base font-medium text-slate-800 dark:text-slate-200">
              {currentItem.arabicPrompt}
            </p>

            {/* Assembled line */}
            <div
              dir="ltr"
              className="min-h-[68px] p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap gap-2 items-center"
            >
              {builtWords.length === 0 ? (
                <span className="text-xs text-slate-400 font-ar" dir="rtl">
                  اضغط على الكلمات بالأسفل لترتيب الجملة...
                </span>
              ) : (
                builtWords.map((item) => (
                  <button
                    key={`sel-${item.idx}`}
                    type="button"
                    disabled={answered}
                    onClick={() =>
                      setBuiltWords((prev) => prev.filter((w) => w.idx !== item.idx))
                    }
                    className="px-3 py-1.5 rounded-lg bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 font-en text-sm font-medium"
                  >
                    {item.word}
                  </button>
                ))
              )}
            </div>

            {/* Word bank */}
            <div dir="ltr" className="flex flex-wrap gap-2">
              {currentItem.words.map((word, idx) => {
                const used = builtWords.some((w) => w.idx === idx);
                return (
                  <button
                    key={`bank-${idx}-${word}`}
                    type="button"
                    disabled={answered || used}
                    onClick={() => setBuiltWords((prev) => [...prev, { word, idx }])}
                    className={`px-3 py-2 rounded-lg border font-en text-sm font-medium transition-colors ${
                      used
                        ? 'opacity-30 border-slate-200 dark:border-slate-800 cursor-default'
                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-[#0D6E6E] dark:hover:border-[#2DD4BF]'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {!answered && (
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  disabled={builtWords.length === 0}
                  onClick={() => {
                    const userSentence = builtWords.map((b) => b.word).join(' ');
                    const ok =
                      normalizeText(userSentence) === normalizeText(currentItem.targetEnglish);
                    recordOutcome(ok, currentItem.expressionId);
                  }}
                  className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 disabled:opacity-40"
                >
                  تحقق من الترتيب
                </button>
                <button
                  type="button"
                  onClick={() => setBuiltWords([])}
                  className="px-4 py-2.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  مسح
                </button>
              </div>
            )}

            {answered && !isCorrect && (
              <div className="text-xs text-slate-600 dark:text-slate-300">
                الإجابة النموذجية:{' '}
                <span dir="ltr" className="font-en font-semibold text-slate-900 dark:text-white inline-block">
                  {currentItem.targetEnglish}
                </span>
              </div>
            )}
          </div>
        )}

        {/* 4. Situational Response */}
        {currentItem.kind === 'situation' && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              اختر الرد الطبيعي المناسب لهذا الموقف
            </h2>
            <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              {currentItem.situationAr}
            </p>
            <div className="space-y-2.5">
              {currentItem.options.map((opt, idx) => {
                const isAnswer = idx === currentItem.correctIndex;
                let style =
                  'border-slate-200 dark:border-slate-700 hover:border-[#0D6E6E] dark:hover:border-[#2DD4BF] text-slate-800 dark:text-slate-200';
                if (answered) {
                  if (isAnswer) {
                    style =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                  } else if (selectedOption === idx) {
                    style =
                      'border-red-500 bg-red-50 dark:bg-red-500/15 text-red-900 dark:text-red-200';
                  } else {
                    style = 'border-slate-200 dark:border-slate-800 opacity-50 text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setSelectedOption(idx);
                      recordOutcome(isAnswer, currentItem.expressionId);
                    }}
                    dir="ltr"
                    className={`w-full font-en text-sm font-medium text-left px-4 py-3.5 rounded-xl border transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. Arabic to English */}
        {currentItem.kind === 'translate' && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ترجم الجملة التالية إلى الإنجليزية بأسلوب طبيعي
            </h2>
            <p className="text-lg font-medium text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              {currentItem.arabicPrompt}
            </p>
            <textarea
              dir="ltr"
              rows={3}
              disabled={answered}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Write your natural English sentence here..."
              className="w-full px-4 py-3 rounded-xl font-en text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            />
            {!answered && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={!textInput.trim()}
                  onClick={() => {
                    const result = scoreTextMatch(textInput, currentItem.modelAnswer);
                    setMatchDetail({
                      ratio: Math.round(result.ratio * 100),
                      missingWords: result.missingWords,
                    });
                    recordOutcome(result.passed, currentItem.expressionId);
                  }}
                  className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 disabled:opacity-40"
                >
                  تقييم الإجابة
                </button>
                <span className="text-xs text-slate-400">
                  كلمات مفتاحية مساعدة:{' '}
                  <span dir="ltr" className="font-en text-slate-600 dark:text-slate-300">
                    {currentItem.requiredKeywords.slice(0, 3).join(', ')}
                  </span>
                </span>
              </div>
            )}
            {answered && (
              <div className="space-y-2 text-xs">
                <div className="text-slate-600 dark:text-slate-300">
                  نسبة التطابق مع الصياغة النموذجية:{' '}
                  <span className="font-mono-num font-semibold">{matchDetail?.ratio ?? 0}%</span>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <div className="text-slate-500 dark:text-slate-400 mb-1">الإجابة النموذجية:</div>
                  <div dir="ltr" className="font-en text-sm font-semibold text-slate-900 dark:text-white">
                    {currentItem.modelAnswer}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 6. Listening Challenge */}
        {currentItem.kind === 'listening' && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Headphones className="w-4 h-4 text-[#0D6E6E] dark:text-[#2DD4BF]" />
              <span>استمع جيداً ثم اكتب الجملة كما سمعتها</span>
            </h2>

            <div className="flex flex-wrap items-center gap-2 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <button
                type="button"
                onClick={() => playAudio(currentItem.targetEnglish, 1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950"
              >
                {isPlayingAudio ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
                <span>{isPlayingAudio ? 'إيقاف' : 'تشغيل بالسرعة الطبيعية'}</span>
              </button>
              <button
                type="button"
                onClick={() => playAudio(currentItem.targetEnglish, 0.72)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              >
                <Volume2 className="w-4 h-4" />
                <span>تشغيل ببطء (0.7x)</span>
              </button>
            </div>

            <textarea
              dir="ltr"
              rows={2}
              disabled={answered}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Type exactly what you heard..."
              className="w-full px-4 py-3 rounded-xl font-en text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            />

            {!answered && (
              <button
                type="button"
                disabled={!textInput.trim()}
                onClick={() => {
                  const result = scoreTextMatch(textInput, currentItem.targetEnglish);
                  setMatchDetail({
                    ratio: Math.round(result.ratio * 100),
                    missingWords: result.missingWords,
                  });
                  recordOutcome(result.passed, currentItem.expressionId);
                }}
                className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 disabled:opacity-40"
              >
                تحقق مما كتبت
              </button>
            )}

            {answered && (
              <div className="space-y-2 text-xs">
                <div className="text-slate-600 dark:text-slate-300">
                  نسبة الدقة: <span className="font-mono-num font-semibold">{matchDetail?.ratio ?? 0}%</span>
                </div>
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                  <div dir="ltr" className="font-en text-sm font-semibold text-slate-900 dark:text-white">
                    {currentItem.targetEnglish}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">{currentItem.arabicHint}</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 7. Conversation Practice */}
        {currentItem.kind === 'conversation' && (
          <div className="space-y-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#0D6E6E] dark:text-[#2DD4BF]" />
              <span>أكمل المحادثة القصيرة — {currentItem.contextAr}</span>
            </h2>

            <div className="space-y-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5" dir="ltr">
              <div>
                <div className="text-xs font-en font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                  {currentItem.speakerA}
                </div>
                <p className="font-en text-sm text-slate-900 dark:text-slate-100">
                  {currentItem.lineA}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700">
                <div className="text-xs font-en font-semibold text-[#0D6E6E] dark:text-[#2DD4BF] mb-0.5">
                  {currentItem.speakerB}
                </div>
                <p className="font-en text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {currentItem.lineBWithBlank}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentItem.options.map((opt, idx) => {
                const isAnswer = idx === currentItem.correctIndex;
                let style =
                  'border-slate-200 dark:border-slate-700 hover:border-[#0D6E6E] dark:hover:border-[#2DD4BF] text-slate-800 dark:text-slate-200';
                if (answered) {
                  if (isAnswer) {
                    style =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                  } else if (selectedOption === idx) {
                    style =
                      'border-red-500 bg-red-50 dark:bg-red-500/15 text-red-900 dark:text-red-200';
                  } else {
                    style = 'border-slate-200 dark:border-slate-800 opacity-50 text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setSelectedOption(idx);
                      recordOutcome(isAnswer, currentItem.expressionId);
                    }}
                    dir="ltr"
                    className={`font-en text-sm font-medium text-left px-4 py-3.5 rounded-xl border transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 8. Image-to-Expression Matching Game */}
        {currentItem.kind === 'image-match' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#0D6E6E] dark:text-[#2DD4BF]" />
                <span>اختر التعبير الإنجليزي الأنسب للصورة التوضيحية</span>
              </h2>
              <button
                type="button"
                onClick={() => setShowImageHint((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0D6E6E] dark:text-[#2DD4BF] hover:underline"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{showImageHint ? 'إخفاء التلميح' : 'تلميح عربي'}</span>
              </button>
            </div>

            <div className="max-w-md mx-auto">
              <ExpressionIllustration
                visualKey={currentItem.visualKey}
                showCaption={false}
              />
            </div>

            {showImageHint && (
              <p className="text-center text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2">
                سياق الصورة: {currentItem.sceneLabelAr} — {currentItem.arabicHint}
              </p>
            )}

            <div className="space-y-2.5">
              {currentItem.options.map((opt, idx) => {
                const isAnswer = idx === currentItem.correctIndex;
                let style =
                  'border-slate-200 dark:border-slate-700 hover:border-[#0D6E6E] dark:hover:border-[#2DD4BF] text-slate-800 dark:text-slate-200';
                if (answered) {
                  if (isAnswer) {
                    style =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                  } else if (selectedOption === idx) {
                    style =
                      'border-red-500 bg-red-50 dark:bg-red-500/15 text-red-900 dark:text-red-200';
                  } else {
                    style = 'border-slate-200 dark:border-slate-800 opacity-50 text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => {
                      setSelectedOption(idx);
                      recordOutcome(isAnswer, currentItem.expressionId);
                    }}
                    dir="ltr"
                    className={`w-full font-en text-sm font-medium text-left px-4 py-3.5 rounded-xl border transition-colors ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="flex justify-start">
                <button
                  type="button"
                  onClick={() => playAudio(currentItem.options[currentItem.correctIndex], 1)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>استمع للتعبير الصحيح</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Instant feedback banner with centralized audio playback for every exercise */}
        {answered && (() => {
          const targetAudioText =
            currentItem.kind === 'listening' || currentItem.kind === 'build'
              ? currentItem.targetEnglish
              : currentItem.kind === 'translate'
                ? currentItem.modelAnswer
                : currentItem.kind === 'image-match'
                  ? currentItem.options[currentItem.correctIndex]
                  : expressions.find((e) => e.id === currentItem.expressionId)?.english ?? '';

          return (
            <div
              className={`p-4 rounded-xl border space-y-2.5 ${
                isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                  : 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30 text-red-900 dark:text-red-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>إجابة صحيحة!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span>ليست الإجابة الأدق — ستُضاف لقائمة المراجعة.</span>
                    </>
                  )}
                </div>
                {targetAudioText && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => playAudio(targetAudioText, 1)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/80 dark:bg-slate-900/60 border border-current/20 hover:bg-white dark:hover:bg-slate-900 transition-colors"
                    >
                      {isPlayingAudio ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>استماع للتعبير</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => playAudio(targetAudioText, 0.72)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/60 dark:bg-slate-900/40 border border-current/15 hover:bg-white dark:hover:bg-slate-900 transition-colors"
                    >
                      <span>ببطء</span>
                    </button>
                  </div>
                )}
              </div>
              <p className="text-xs leading-relaxed opacity-90">{currentItem.explanationAr}</p>
            </div>
          );
        })()}

        {/* Next Button */}
        {answered && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90"
            >
              <span>{currentIdx + 1 >= items.length ? 'عرض النتيجة النهائية' : 'السؤال التالي'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
