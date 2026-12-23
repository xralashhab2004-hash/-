import { useState, type ReactNode } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { CONVERSATIONS } from '@/src/data/conversations';
import { UNIT_MAP } from '@/src/data/units';
import { UNIT_PHOTO_MAP } from '@/src/data/visualThemes';
import {
  speakConversationSequence,
  speakText,
  stopAllSpeech,
} from '@/src/services/speech';
import type {
  Conversation,
  DialogueExpressionNote,
  LearningProgress,
} from '@/src/types/learning';

interface ConversationsViewProps {
  progress: LearningProgress;
  onCompleteConversationQuiz: (result: {
    conversationId: string;
    titleAr: string;
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
  }) => void;
}

export function ConversationsView({
  progress,
  onCompleteConversationQuiz,
}: ConversationsViewProps) {
  const [selectedId, setSelectedId] = useState<string>(CONVERSATIONS[0].id);
  const [showTranslations, setShowTranslations] = useState(true);
  const [activeLineId, setActiveLineId] = useState<string | null>(null);
  const [playingAll, setPlayingAll] = useState(false);
  const [selectedNote, setSelectedNote] = useState<{
    lineId: string;
    note: DialogueExpressionNote;
  } | null>(null);

  // Post-dialogue quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const conv: Conversation =
    CONVERSATIONS.find((c) => c.id === selectedId) ?? CONVERSATIONS[0];
  const unit = UNIT_MAP[conv.unitId];

  const selectConversation = (id: string) => {
    stopAllSpeech();
    setPlayingAll(false);
    setActiveLineId(null);
    setSelectedId(id);
    setSelectedNote(null);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handlePlayAll = async () => {
    if (playingAll) {
      stopAllSpeech();
      setPlayingAll(false);
      setActiveLineId(null);
      return;
    }
    setPlayingAll(true);
    await speakConversationSequence(
      conv.lines.map((l) => ({ id: l.id, english: l.english, audioUrl: l.audioUrl })),
      {
        accent: progress.accent,
        rate: 1,
        onLineChange: (id) => setActiveLineId(id),
        onComplete: () => {
          setPlayingAll(false);
          setActiveLineId(null);
        },
      }
    );
  };

  const handlePlayLine = (lineId: string, text: string, rate: number, audioUrl?: string) => {
    if (activeLineId === lineId && !playingAll) {
      stopAllSpeech();
      setActiveLineId(null);
      return;
    }
    setPlayingAll(false);
    setActiveLineId(lineId);
    speakText({
      text,
      audioUrl,
      rate,
      accent: progress.accent,
      onEnd: () => setActiveLineId(null),
      onError: () => setActiveLineId(null),
    });
  };

  const renderHighlightedEnglish = (line: Conversation['lines'][number]): ReactNode => {
    if (!line.highlights?.length) return line.english;

    const segments: ReactNode[] = [];
    let remaining = line.english;
    let keyCounter = 0;

    while (remaining.length > 0) {
      let earliestIndex = -1;
      let matchedNote: DialogueExpressionNote | null = null;
      let matchedRaw = '';

      for (const h of line.highlights) {
        const cleanPhrase = h.phrase.replace('...', '').trim();
        const idx = remaining.toLowerCase().indexOf(cleanPhrase.toLowerCase());
        if (idx !== -1 && (earliestIndex === -1 || idx < earliestIndex)) {
          earliestIndex = idx;
          matchedNote = h;
          matchedRaw = remaining.slice(idx, idx + cleanPhrase.length);
        }
      }

      if (earliestIndex === -1 || !matchedNote) {
        segments.push(remaining);
        break;
      }

      if (earliestIndex > 0) {
        segments.push(remaining.slice(0, earliestIndex));
      }

      const capturedNote = matchedNote;
      const isSelected =
        selectedNote?.lineId === line.id &&
        selectedNote?.note.phrase === capturedNote.phrase;

      segments.push(
        <button
          key={`hl-${line.id}-${keyCounter++}`}
          type="button"
          onClick={() =>
            setSelectedNote(isSelected ? null : { lineId: line.id, note: capturedNote })
          }
          className={`inline font-semibold underline decoration-dotted underline-offset-4 transition-colors rounded px-0.5 ${
            isSelected
              ? 'bg-[#0D6E6E]/15 dark:bg-[#2DD4BF]/20 text-[#0D6E6E] dark:text-[#2DD4BF]'
              : 'text-[#0D6E6E] dark:text-[#2DD4BF] hover:bg-[#0D6E6E]/10 dark:hover:bg-[#2DD4BF]/12'
          }`}
          title="اضغط لعرض شرح التعبير"
        >
          {matchedRaw}
        </button>
      );

      remaining = remaining.slice(earliestIndex + matchedRaw.length);
    }

    return segments;
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    for (const q of conv.quiz) {
      if (quizAnswers[q.id] === q.correctIndex) correctCount++;
    }
    const total = conv.quiz.length;
    const percentage = total ? Math.round((correctCount / total) * 100) : 0;
    setQuizSubmitted(true);
    onCompleteConversationQuiz({
      conversationId: conv.id,
      titleAr: `اختبار محادثة: ${conv.titleAr}`,
      score: correctCount,
      total,
      percentage,
      passed: percentage >= 70,
    });
  };

  const allAnswered = conv.quiz.every((q) => quizAnswers[q.id] !== undefined);
  const submittedScore = conv.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

  return (
    <div dir="rtl" className="space-y-6 animate-view-in">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[168px] flex items-end">
        <img
          src={UNIT_PHOTO_MAP[conv.unitId] ?? '/src/assets/images/dialogue_cafe_scene_1797993037960.jpg'}
          alt={conv.titleAr}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-900/20"
        />
        <div className="relative z-10 p-6 sm:p-7">
          <h1 className="text-2xl font-bold text-white">المحادثات الواقعية</h1>
          <p className="text-sm text-slate-200/90 mt-1 max-w-2xl">
            حوارات طبيعية بمستوى <span dir="ltr" className="inline-block font-en font-medium">A2–B2</span> بين شخصين. استمع لكل متحدث أو شغّل الحوار كاملاً، واضغط على أي تعبير مُظلل لإظهار شرحه الفوري.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Conversation list */}
        <aside className="lg:col-span-4 space-y-2.5">
          {CONVERSATIONS.map((c) => {
            const isSelected = c.id === conv.id;
            const best = progress.conversationQuizBest[c.id];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectConversation(c.id)}
                className={`w-full text-right p-4 rounded-xl border transition-colors ${
                  isSelected
                    ? 'bg-white dark:bg-[#111827] border-[#0D6E6E] dark:border-[#2DD4BF]'
                    : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <span dir="ltr" className="font-mono-num font-medium text-[#0D6E6E] dark:text-[#2DD4BF]">
                    {c.level}
                  </span>
                  {best !== undefined && (
                    <span className="inline-flex items-center gap-1 font-mono-num text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {best}%
                    </span>
                  )}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {c.titleAr}
                </div>
                <div dir="ltr" className="font-en text-xs text-slate-500 dark:text-slate-400 text-right mt-0.5 truncate">
                  {c.titleEn}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Dialogue Reader */}
        <section className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <span dir="ltr" className="font-mono-num font-medium text-[#0D6E6E] dark:text-[#2DD4BF]">
                    {conv.level}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{unit?.titleAr}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span dir="ltr" className="font-en">
                    {conv.participants[0]} & {conv.participants[1]}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {conv.titleAr}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {conv.situationAr}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePlayAll}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 whitespace-nowrap"
                >
                  {playingAll ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>إيقاف الحوار</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>تشغيل المحادثة كاملة</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowTranslations((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {showTranslations ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>إخفاء الترجمة</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>إظهار الترجمة</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400">
              اضغط على أي عبارة مُلوَّنة ومُنقطة داخل الحوار لإظهار معناها وشرحها في الأسفل.
            </div>

            {/* Dialogue turns */}
            <div className="space-y-4">
              {conv.lines.map((line) => {
                const isFirstSpeaker = line.speaker === conv.participants[0];
                const isSpeaking = activeLineId === line.id;
                const noteForLine =
                  selectedNote?.lineId === line.id ? selectedNote.note : null;

                return (
                  <div
                    key={line.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      isSpeaking
                        ? 'border-[#0D6E6E] dark:border-[#2DD4BF] bg-[#0D6E6E]/5 dark:bg-[#2DD4BF]/8'
                        : isFirstSpeaker
                          ? 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/35'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div dir="ltr" className="font-en text-xs">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {line.speaker}
                        </span>
                        <span className="text-slate-400 dark:text-slate-500 mx-1.5">·</span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {line.speakerRole}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handlePlayLine(line.id, line.english, 1, line.audioUrl)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                          {isSpeaking && !playingAll ? (
                            <Square className="w-2.5 h-2.5 fill-current" />
                          ) : (
                            <Volume2 className="w-3 h-3" />
                          )}
                          <span>استماع</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handlePlayLine(line.id, line.english, 0.72, line.audioUrl)
                          }
                          className="px-2 py-1 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                          ببطء
                        </button>
                      </div>
                    </div>

                    <p
                      dir="ltr"
                      className="font-en text-[15px] text-slate-900 dark:text-slate-100 leading-relaxed"
                    >
                      {renderHighlightedEnglish(line)}
                    </p>

                    {showTranslations && (
                      <p
                        dir="rtl"
                        className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 mt-2 leading-relaxed pt-2 border-t border-slate-200/70 dark:border-slate-800"
                      >
                        {line.arabic}
                      </p>
                    )}

                    {noteForLine && (
                      <div
                        dir="rtl"
                        className="mt-3 p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-[#0D6E6E]/40 dark:border-[#2DD4BF]/40 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            dir="ltr"
                            className="font-en font-semibold text-[#0D6E6E] dark:text-[#2DD4BF]"
                          >
                            {noteForLine.phrase}
                          </span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {noteForLine.meaningAr}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {noteForLine.explanationAr}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Post-Dialogue Quiz */}
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                اختبار سريع على تعبيرات المحادثة
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                تحقق من فهمك للتعبيرات الطبيعية التي وردت في هذا الحوار.
              </p>
            </div>

            <div className="space-y-5">
              {conv.quiz.map((q, qIdx) => {
                const picked = quizAnswers[q.id];
                const correct = picked === q.correctIndex;
                return (
                  <div key={q.id} className="space-y-2.5 pb-4 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0">
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      <span className="font-mono-num text-slate-400 ml-1.5">{qIdx + 1}.</span>
                      {q.questionAr}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = picked === optIdx;
                        const isRight = optIdx === q.correctIndex;
                        let style =
                          'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#0D6E6E] dark:hover:border-[#2DD4BF]';
                        if (quizSubmitted) {
                          if (isRight) {
                            style =
                              'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                          } else if (isPicked && !isRight) {
                            style =
                              'border-red-500 bg-red-50 dark:bg-red-500/15 text-red-900 dark:text-red-200';
                          } else {
                            style = 'border-slate-200 dark:border-slate-800 opacity-50';
                          }
                        } else if (isPicked) {
                          style =
                            'border-[#0D6E6E] dark:border-[#2DD4BF] bg-[#0D6E6E]/8 dark:bg-[#2DD4BF]/12 text-[#0D6E6E] dark:text-[#2DD4BF] font-medium';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`text-right px-3.5 py-2.5 rounded-lg border text-xs leading-relaxed transition-colors ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div
                        className={`text-xs flex items-start gap-1.5 pt-1 ${
                          correct
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {correct ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanationAr}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted ? (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmitQuiz}
                className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 disabled:opacity-40"
              >
                تصحيح الاختبار وحفظ النتيجة
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 font-mono-num">
                  النتيجة: {submittedScore} / {conv.quiz.length} (
                  {Math.round((submittedScore / conv.quiz.length) * 100)}%)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  إعادة الاختبار
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
