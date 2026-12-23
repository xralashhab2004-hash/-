import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { STRUCTURE_LABELS_AR, STRUCTURE_TYPES } from '@/src/data/expressions';
import { UNITS } from '@/src/data/units';
import { resolveVisualKey } from '@/src/data/visualThemes';
import type { Expression, Level, StructureType } from '@/src/types/learning';

interface AddExpressionModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (expression: Expression) => void;
}

export function AddExpressionModal({ open, onClose, onSave }: AddExpressionModalProps) {
  const [unitId, setUnitId] = useState(UNITS[0].id);
  const [level, setLevel] = useState<Level>('B1');
  const [structureType, setStructureType] = useState<StructureType>('Natural Spoken Expression');
  const [english, setEnglish] = useState('');
  const [arabic, setArabic] = useState('');
  const [explanationAr, setExplanationAr] = useState('');
  const [keyPhraseEn, setKeyPhraseEn] = useState('');
  const [keyPhraseAr, setKeyPhraseAr] = useState('');
  const [extraExampleEn, setExtraExampleEn] = useState('');
  const [extraExampleAr, setExtraExampleAr] = useState('');
  const [secondExampleEn, setSecondExampleEn] = useState('');
  const [secondExampleAr, setSecondExampleAr] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!english.trim() || !arabic.trim() || !explanationAr.trim()) {
      setError('يرجى تعبئة الجملة الإنجليزية والترجمة العربية والشرح على الأقل.');
      return;
    }

    const keyPhrases =
      keyPhraseEn.trim() && keyPhraseAr.trim()
        ? [{ phrase: keyPhraseEn.trim(), meaningAr: keyPhraseAr.trim() }]
        : [];
    const newExpr: Expression = {
      id: `custom-${Date.now()}`,
      unitId,
      level,
      structureType,
      english: english.trim(),
      arabic: arabic.trim(),
      explanationAr: explanationAr.trim(),
      keyPhrases,
      extraExampleEn: extraExampleEn.trim() || english.trim(),
      extraExampleAr: extraExampleAr.trim() || arabic.trim(),
      secondExampleEn: secondExampleEn.trim() || undefined,
      secondExampleAr: secondExampleAr.trim() || undefined,
      visualKey: resolveVisualKey({
        id: 'custom',
        unitId,
        english: english.trim(),
        keyPhrases,
      }),
      isCustom: true,
    };

    onSave(newExpr);
    setEnglish('');
    setArabic('');
    setExplanationAr('');
    setKeyPhraseEn('');
    setKeyPhraseAr('');
    setExtraExampleEn('');
    setExtraExampleAr('');
    setSecondExampleEn('');
    setSecondExampleAr('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-expr-title"
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl">
        <div
          dir="rtl"
          className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800"
        >
          <h2 id="add-expr-title" className="text-base font-semibold text-slate-900 dark:text-slate-100">
            إضافة جملة أو تعبير جديد للمكتبة
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} dir="rtl" className="p-6 space-y-4">
          {error && (
            <div className="px-3.5 py-2.5 rounded-lg text-xs font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                الوحدة
              </label>
              <select
                value={unitId}
                onChange={(e) => setUnitId(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              >
                {UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.number}. {u.titleAr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                المستوى
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as Level)}
                className="w-full px-3 py-2 text-xs font-en rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              >
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B1+">B1+</option>
                <option value="B2">B2</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                نوع التركيب
              </label>
              <select
                value={structureType}
                onChange={(e) => setStructureType(e.target.value as StructureType)}
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              >
                {STRUCTURE_TYPES.map((st) => (
                  <option key={st} value={st}>
                    {STRUCTURE_LABELS_AR[st]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              الجملة الإنجليزية *
            </label>
            <input
              type="text"
              dir="ltr"
              value={english}
              onChange={(e) => setEnglish(e.target.value)}
              placeholder="e.g. I was about to leave when you called."
              className="w-full px-3.5 py-2.5 text-sm font-en rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              الترجمة العربية الدقيقة *
            </label>
            <input
              type="text"
              value={arabic}
              onChange={(e) => setArabic(e.target.value)}
              placeholder="مثال: كنت على وشك المغادرة عندما اتصلت."
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              شرح الاستخدام والسياق *
            </label>
            <textarea
              rows={2}
              value={explanationAr}
              onChange={(e) => setExplanationAr(e.target.value)}
              placeholder="متى نستخدم هذه الجملة وما الفائدة منها؟"
              className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                تعبير مهم (اختياري - EN)
              </label>
              <input
                type="text"
                dir="ltr"
                value={keyPhraseEn}
                onChange={(e) => setKeyPhraseEn(e.target.value)}
                placeholder="was about to"
                className="w-full px-3 py-2 text-sm font-en rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                معنى التعبير (AR)
              </label>
              <input
                type="text"
                value={keyPhraseAr}
                onChange={(e) => setKeyPhraseAr(e.target.value)}
                placeholder="كنت على وشك"
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                مثال إضافي 1 (اختياري - EN)
              </label>
              <input
                type="text"
                dir="ltr"
                value={extraExampleEn}
                onChange={(e) => setExtraExampleEn(e.target.value)}
                placeholder="We were about to start the meeting."
                className="w-full px-3 py-2 text-sm font-en rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                ترجمة المثال 1 (AR)
              </label>
              <input
                type="text"
                value={extraExampleAr}
                onChange={(e) => setExtraExampleAr(e.target.value)}
                placeholder="كنا على وشك بدء الاجتماع."
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                مثال إضافي 2 (اختياري - EN)
              </label>
              <input
                type="text"
                dir="ltr"
                value={secondExampleEn}
                onChange={(e) => setSecondExampleEn(e.target.value)}
                placeholder="She was about to send the message."
                className="w-full px-3 py-2 text-sm font-en rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                ترجمة المثال 2 (AR)
              </label>
              <input
                type="text"
                value={secondExampleAr}
                onChange={(e) => setSecondExampleAr(e.target.value)}
                placeholder="كانت على وشك إرسال الرسالة."
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6E6E] dark:focus:ring-[#2DD4BF]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium rounded-lg bg-[#0D6E6E] dark:bg-[#2DD4BF] text-white dark:text-slate-950 hover:bg-[#0A5858] dark:hover:bg-[#5EEAD4]"
            >
              حفظ في المكتبة
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
