import { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import { ExpressionIllustration } from '@/src/components/ExpressionIllustration';
import { STRUCTURE_LABELS_AR } from '@/src/data/expressions';
import { UNIT_MAP } from '@/src/data/units';
import { speakText, stopAllSpeech } from '@/src/services/speech';
import type { Expression } from '@/src/types/learning';

interface ExpressionCardProps {
  expression: Expression;
  accent: 'en-US' | 'en-GB';
  isLearned: boolean;
  isFavorite: boolean;
  needsReview: boolean;
  onToggleLearned: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onToggleReview: (id: string) => void;
  onDeleteCustom?: (id: string) => void;
  defaultExpanded?: boolean;
}

export function ExpressionCard({
  expression,
  accent,
  isLearned,
  isFavorite,
  needsReview,
  onToggleLearned,
  onToggleFavorite,
  onToggleReview,
  onDeleteCustom,
  defaultExpanded = true,
}: ExpressionCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [playingSlot, setPlayingSlot] = useState<'main-normal' | 'main-slow' | 'example1' | 'example2' | null>(null);

  const unit = UNIT_MAP[expression.unitId];

  const handlePlay = (
    slot: 'main-normal' | 'main-slow' | 'example1' | 'example2',
    text: string,
    rate: number,
    audioUrl?: string
  ) => {
    if (playingSlot === slot) {
      stopAllSpeech();
      setPlayingSlot(null);
      return;
    }
    setPlayingSlot(slot);
    speakText({
      text,
      audioUrl,
      rate,
      accent,
      onEnd: () => setPlayingSlot(null),
      onError: () => setPlayingSlot(null),
    });
  };

  return (
    <article className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 transition-colors duration-150">
      {/* Unboxed quiet metadata row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-mono-num font-medium text-[#0D6E6E] dark:text-[#2DD4BF]">
            {expression.level}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-ar">{unit?.titleAr ?? 'وحدة عامة'}</span>
          <span aria-hidden="true">·</span>
          <span className="font-ar">{STRUCTURE_LABELS_AR[expression.structureType]}</span>
          {expression.isCustom && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-amber-700 dark:text-amber-400 font-medium">مضاف شخصياً</span>
            </>
          )}
        </div>

        {/* Status text cue (color + icon + label, never hue-only) */}
        <div className="flex items-center gap-3 text-xs">
          {isLearned && (
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              تم تعلّمها
            </span>
          )}
          {needsReview && !isLearned && (
            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-medium">
              <RotateCcw className="w-3.5 h-3.5" />
              للمراجعة
            </span>
          )}
        </div>
      </div>

      {/* Main 2-column visual + text header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div className="md:col-span-8 min-w-0">
          {/* Main English sentence */}
          <h3
            dir="ltr"
            className="font-en text-lg sm:text-[21px] font-semibold leading-snug tracking-tight text-slate-900 dark:text-slate-100 mb-3 text-left"
          >
            {expression.english}
          </h3>

          {/* Audio controls */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <button
              type="button"
              onClick={() =>
                handlePlay('main-normal', expression.english, 1, expression.audioUrl)
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                playingSlot === 'main-normal'
                  ? 'bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-700'
              }`}
            >
              {playingSlot === 'main-normal' ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{playingSlot === 'main-normal' ? 'إيقاف' : 'استماع طبيعي'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                handlePlay('main-slow', expression.english, 0.72, expression.audioUrl)
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                playingSlot === 'main-slow'
                  ? 'bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-700'
              }`}
            >
              {playingSlot === 'main-slow' ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{playingSlot === 'main-slow' ? 'إيقاف' : 'ببطء (0.7x)'}</span>
            </button>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 transition-colors mr-auto"
            >
              <span>{expanded ? 'إخفاء الشرح' : 'عرض الشرح والأمثلة'}</span>
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Arabic translation */}
          <div
            dir="rtl"
            className="text-[15px] sm:text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed"
          >
            {expression.arabic}
          </div>
        </div>

        <div className="md:col-span-4 w-full">
          <ExpressionIllustration
            expression={expression}
            compact
            showCaption
            label={expression.visualHintAr}
          />
        </div>
      </div>

      {/* Expandable explanation, key expressions, and extra example */}
      {expanded && (
        <div className="pt-4 space-y-4">
          <div dir="rtl">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              معنى الجملة وطريقة الاستخدام
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {expression.explanationAr}
            </p>
          </div>

          {expression.keyPhrases.length > 0 && (
            <div dir="rtl">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                التعبيرات المهمة داخل الجملة
              </div>
              <ul className="space-y-1.5">
                {expression.keyPhrases.map((kp, idx) => (
                  <li
                    key={`${kp.phrase}-${idx}`}
                    className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm"
                  >
                    <span
                      dir="ltr"
                      className="font-en font-semibold text-[#0D6E6E] dark:text-[#2DD4BF]"
                    >
                      {kp.phrase}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500">=</span>
                    <span className="text-slate-700 dark:text-slate-300">{kp.meaningAr}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Two additional examples in different contexts */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="rounded-lg bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 p-3.5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  مثال إضافي 1
                </span>
                <button
                  type="button"
                  onClick={() => handlePlay('example1', expression.extraExampleEn, 1)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0D6E6E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0"
                >
                  {playingSlot === 'example1' ? (
                    <>
                      <Square className="w-3 h-3 fill-current" />
                      <span>إيقاف</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>استماع</span>
                    </>
                  )}
                </button>
              </div>
              <p
                dir="ltr"
                className="font-en text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed text-left"
              >
                {expression.extraExampleEn}
              </p>
              <p
                dir="rtl"
                className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed"
              >
                {expression.extraExampleAr}
              </p>
            </div>

            {expression.secondExampleEn && (
              <div className="rounded-lg bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 p-3.5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    مثال إضافي 2
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handlePlay('example2', expression.secondExampleEn ?? '', 1)
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0D6E6E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0"
                  >
                    {playingSlot === 'example2' ? (
                      <>
                        <Square className="w-3 h-3 fill-current" />
                        <span>إيقاف</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>استماع</span>
                      </>
                    )}
                  </button>
                </div>
                <p
                  dir="ltr"
                  className="font-en text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed text-left"
                >
                  {expression.secondExampleEn}
                </p>
                <p
                  dir="rtl"
                  className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed"
                >
                  {expression.secondExampleAr}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Card actions footer */}
      <div
        dir="rtl"
        className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={() => onToggleLearned(expression.id)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            isLearned
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 hover:bg-[#0A5858] dark:hover:bg-[#5EEAD4]'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isLearned ? 'تم التعلّم' : 'تحديد كمُتعلَّمة'}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(expression.id)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
            isFavorite
              ? 'border-[#0D6E6E] dark:border-[#2DD4BF] text-[#0D6E6E] dark:text-[#2DD4BF] bg-[#0D6E6E]/8 dark:bg-[#2DD4BF]/10'
              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
          <span>{isFavorite ? 'في المفضلة' : 'حفظ بالمفضلة'}</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleReview(expression.id)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
            needsReview
              ? 'border-amber-500/70 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10'
              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{needsReview ? 'ضمن المراجعة' : 'إضافة للمراجعة'}</span>
        </button>

        {expression.isCustom && onDeleteCustom && (
          <button
            type="button"
            onClick={() => onDeleteCustom(expression.id)}
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 mr-auto whitespace-nowrap shrink-0 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>حذف</span>
          </button>
        )}
      </div>
    </article>
  );
}
