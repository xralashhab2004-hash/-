import { resolveVisualKey, VISUAL_THEMES } from '@/src/data/visualThemes';
import type { ExerciseType, Expression, Level, VisualSceneKey } from '@/src/types/learning';

export interface CompleteItem {
  kind: 'complete';
  id: string;
  expressionId: string;
  level: Level;
  promptWithBlank: string;
  hintAr: string;
  answer: string;
  options: string[];
  explanationAr: string;
}

export interface ChooseItem {
  kind: 'choose';
  id: string;
  expressionId: string;
  level: Level;
  promptAr: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface BuildItem {
  kind: 'build';
  id: string;
  expressionId: string;
  level: Level;
  arabicPrompt: string;
  targetEnglish: string;
  words: string[];
  explanationAr: string;
}

export interface SituationItem {
  kind: 'situation';
  id: string;
  expressionId: string;
  level: Level;
  situationAr: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface TranslateItem {
  kind: 'translate';
  id: string;
  expressionId: string;
  level: Level;
  arabicPrompt: string;
  modelAnswer: string;
  requiredKeywords: string[];
  explanationAr: string;
}

export interface ListeningItem {
  kind: 'listening';
  id: string;
  expressionId: string;
  level: Level;
  targetEnglish: string;
  arabicHint: string;
  explanationAr: string;
}

export interface ConversationBlankItem {
  kind: 'conversation';
  id: string;
  expressionId: string;
  level: Level;
  contextAr: string;
  speakerA: string;
  lineA: string;
  speakerB: string;
  lineBWithBlank: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface ImageMatchItem {
  kind: 'image-match';
  id: string;
  expressionId: string;
  level: Level;
  visualKey: VisualSceneKey;
  sceneLabelAr: string;
  arabicHint: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export type ExerciseItem =
  | CompleteItem
  | ChooseItem
  | BuildItem
  | SituationItem
  | TranslateItem
  | ListeningItem
  | ConversationBlankItem
  | ImageMatchItem;

export const EXERCISE_TYPES_META: {
  id: ExerciseType;
  titleEn: string;
  titleAr: string;
  descriptionAr: string;
}[] = [
  {
    id: 'complete',
    titleEn: 'Complete the Sentence',
    titleAr: 'أكمل الجملة',
    descriptionAr: 'اختر التعبير الناقص الذي يُكمل المعنى بشكل طبيعي في السياق.',
  },
  {
    id: 'choose',
    titleEn: 'Choose the Expression',
    titleAr: 'اختر التعبير الصحيح',
    descriptionAr: 'طابق المعنى العربي بأدق تعبير إنجليزي شائع بين المتحدثين الأصليين.',
  },
  {
    id: 'build',
    titleEn: 'Sentence Building',
    titleAr: 'كوّن الجملة',
    descriptionAr: 'رتّب الكلمات المتفرقة لبناء جملة طبيعية صحيحة التركيب.',
  },
  {
    id: 'situation',
    titleEn: 'Situational Response',
    titleAr: 'رد مناسب للموقف',
    descriptionAr: 'اختر الرد الأكثر واقعية وطبيعية في موقف حياتي أو مهني حقيقي.',
  },
  {
    id: 'translate',
    titleEn: 'Arabic to English',
    titleAr: 'ترجم إلى الإنجليزية',
    descriptionAr: 'حوّل المعنى العربي إلى جملة إنجليزية طبيعية مع تقييم فوري للكلمات المفتاحية.',
  },
  {
    id: 'listening',
    titleEn: 'Listening Challenge',
    titleAr: 'تحدي الاستماع',
    descriptionAr: 'استمع إلى الجملة بالسرعة الطبيعية أو البطيئة ثم اكتب ما سمعته.',
  },
  {
    id: 'image-match',
    titleEn: 'Visual Expression Match',
    titleAr: 'ربط الصور بالتعبيرات',
    descriptionAr: 'تأمّل المشهد التوضيحي واربطه بالتعبير الإنجليزي الأدق الذي يعكس معناه.',
  },
  {
    id: 'conversation',
    titleEn: 'Conversation Practice',
    titleAr: 'إكمال محادثة قصيرة',
    descriptionAr: 'اختر الرد الطبيعي لإتمام حوار قصير واقعي بين شخصين.',
  },
];

const CURATED_SITUATIONS: SituationItem[] = [
  {
    kind: 'situation',
    id: 'sit-1',
    expressionId: 'dc-01',
    level: 'B1',
    situationAr: 'اتصل بك صديق لأنك وعدت بالاتصال به مساء أمس لكن طرأ أمر عاجل في العمل منعك. ماذا تقول؟',
    options: [
      'I was going to call you, but something came up at work.',
      'I forgot you completely because work exists.',
      'Calling you was not my plan at all yesterday.',
      'I didn’t call because my job is a problem.',
    ],
    correctIndex: 0,
    explanationAr: 'something came up هي الصياغة الطبيعية والمهذبة لذكر عارض مفاجئ.',
  },
  {
    kind: 'situation',
    id: 'sit-2',
    expressionId: 'ad-03',
    level: 'B1+',
    situationAr: 'اقترح زميلك إطلاق المشروع بسرعة، لكنك تحترم رأيه وتعتقد أنكم بحاجة لخطة احتياطية. ما أفضل رد؟',
    options: [
      'That is a bad idea and you never plan ahead.',
      "I see where you're coming from, but I still think we need a backup plan.",
      'I agree completely, even though it will fail.',
      'You must cancel your proposal immediately.',
    ],
    correctIndex: 1,
    explanationAr: "I see where you're coming from تُظهر احتراماً لوجهة نظره قبل عرض تحفظك.",
  },
  {
    kind: 'situation',
    id: 'sit-3',
    expressionId: 'mp-03',
    level: 'B1+',
    situationAr: 'دعاك صديق للعشاء اليوم لكنك منهك تماماً وترغب في تأجيل اللقاء ليوم آخر دون إزعاجه. ماذا تقول؟',
    options: [
      "Can we take a rain check? I'm completely drained after today.",
      'Don’t invite me when I work hard.',
      'I refuse your dinner politely now.',
      'Call it a day forever on our dinner.',
    ],
    correctIndex: 0,
    explanationAr: 'take a rain check تعبّر بلطف عن رغبتك في تأجيل اللقاء مع الحفاظ على الحماس.',
  },
  {
    kind: 'situation',
    id: 'sit-4',
    expressionId: 'sh-01',
    level: 'B1',
    situationAr: 'دخلت متجراً وسألك الموظف فوراً إن كنت تحتاج مساعدة، لكنك تريد النظر فقط حالياً. ماذا تقول؟',
    options: [
      'Leave me alone, I only look with eyes.',
      "I'm just browsing for now, though I'll let you know if I need a hand.",
      'No help, I am not shopping today.',
      'Would you mind refunding my time?',
    ],
    correctIndex: 1,
    explanationAr: "I'm just browsing هي العبارة القياسية واللطيفة في جميع المتاجر.",
  },
  {
    kind: 'situation',
    id: 'sit-5',
    expressionId: 'wp-06',
    level: 'B2',
    situationAr: 'طلب مديرك مهمة إضافية لكن جدولك مزدحم جداً هذا الأسبوع وتحتاج لتأجيلها قليلاً. كيف تصوغ ردك باحترافية؟',
    options: [
      "I've got a lot on my plate this week, so I might need to push this back.",
      'My plate is empty and I don’t want extra work.',
      'You are putting me on the spot with lazy tasks.',
      'Let’s sweep this task under the rug until Monday.',
    ],
    correctIndex: 0,
    explanationAr: 'a lot on my plate + push this back صياغة مهنية واضحة لإدارة التوقعات.',
  },
  {
    kind: 'situation',
    id: 'sit-6',
    expressionId: 'ps-07',
    level: 'B2',
    situationAr: 'بدأ الفريق بإلقاء اللوم فور سماع شائعة غير مؤكدة عن عطل. كيف تهدئ النقاش؟',
    options: [
      "Let's not jump to conclusions before we have all the facts.",
      'Let’s head home before things get worse.',
      'You should definitely blame someone right away.',
      'That’s easier said than done so ignore it.',
    ],
    correctIndex: 0,
    explanationAr: 'jump to conclusions تحذّر بلباقة من التسرع في الأحكام دون دليل.',
  },
  {
    kind: 'situation',
    id: 'sit-7',
    expressionId: 'rs-01',
    level: 'B1',
    situationAr: 'تحتاج مساعدة سريعة من زميلك في حمل صندوق قبل أن يغادر المكتب. كيف تطلب منه بلطف؟',
    options: [
      'Give me hand quickly before you go away.',
      'Would you mind giving me a quick hand with this before you head off?',
      'You have to carry this box for me right now.',
      'I’m torn between asking you and leaving.',
    ],
    correctIndex: 1,
    explanationAr: 'Would you mind + -ing من أكثر أساليب الطلب أدباً وطبيعية.',
  },
  {
    kind: 'situation',
    id: 'sit-8',
    expressionId: 'ad-08',
    level: 'B2',
    situationAr: 'طال النقاش بينك وبين شريكك حول تصميم الموقع دون اتفاق كامل وتريد الوصول لحل وسط عملي. ماذا تقول؟',
    options: [
      "We're clearly not going to see eye to eye on this, so let's meet halfway.",
      'I refuse to factor in your perspective today.',
      'From my point of view, only my opinion counts.',
      'No wonder we disagree every morning.',
    ],
    correctIndex: 0,
    explanationAr: 'see eye to eye + meet halfway تنهي الخلاف بروح ناضجة وعملية.',
  },
];

const CURATED_CONVERSATION_BLANKS: ConversationBlankItem[] = [
  {
    kind: 'conversation',
    id: 'cb-1',
    expressionId: 'dc-02',
    level: 'B1',
    contextAr: 'تذكير برسالة لم تصل بعد',
    speakerA: 'Sami',
    lineA: 'Hey, did you get a chance to send the slides to Mona?',
    speakerB: 'Layla',
    lineBWithBlank: 'Oh no, ___ — let me send them right now.',
    options: [
      'it slipped my mind completely',
      'count me in',
      'it feels like ages',
      'let’s play it by ear',
    ],
    correctIndex: 0,
    explanationAr: 'slipped my mind تعني أن الأمر غاب عن بالي تماماً.',
  },
  {
    kind: 'conversation',
    id: 'cb-2',
    expressionId: 'wp-01',
    level: 'B1',
    contextAr: 'نهاية اجتماع عمل',
    speakerA: 'Noor',
    lineA: 'We still haven’t decided on the final pricing tier.',
    speakerB: 'Ben',
    lineBWithBlank: 'Good point. ___ once everyone has reviewed the draft.',
    options: [
      "Let's circle back to this topic",
      'I’m just browsing for now',
      'Don’t be a stranger',
      'What a relief',
    ],
    correctIndex: 0,
    explanationAr: 'circle back to تعني العودة لمناقشة النقطة لاحقاً.',
  },
  {
    kind: 'conversation',
    id: 'cb-3',
    expressionId: 'ad-01',
    level: 'B1',
    contextAr: 'نقاش حول خطة مشروع',
    speakerA: 'Karim',
    lineA: 'If we launch in July, most customers will be traveling.',
    speakerB: 'Emma',
    lineBWithBlank: "___ — I hadn't looked at it from that angle.",
    options: [
      "You've got a fair point",
      "I'm running a few minutes behind",
      'Make yourself at home',
      'I’m tied up in meetings',
    ],
    correctIndex: 0,
    explanationAr: "You've got a fair point تعترف بوجاهة ملاحظة المتحدث.",
  },
  {
    kind: 'conversation',
    id: 'cb-4',
    expressionId: 'mp-01',
    level: 'B1',
    contextAr: 'ترتيب خطة عشاء مرنة',
    speakerA: 'Lina',
    lineA: 'Do you want to book a restaurant now or wait until we arrive?',
    speakerB: 'Adam',
    lineBWithBlank: "___ and decide where to eat once we're there.",
    options: [
      "Let's play it by ear",
      'We’re back to square one',
      'It’s worth keeping in mind',
      'I’m afraid I disagree',
    ],
    correctIndex: 0,
    explanationAr: 'play it by ear يعني عدم التخطيط الجامد والقرار وقت الوصول.',
  },
  {
    kind: 'conversation',
    id: 'cb-5',
    expressionId: 'ne-01',
    level: 'B1+',
    contextAr: 'ختام يوم عمل طويل',
    speakerA: 'Huda',
    lineA: 'It’s almost seven and we’ve finished the main presentation.',
    speakerB: 'Mark',
    lineBWithBlank: "___ and pick things back up fresh tomorrow morning.",
    options: [
      "Let's call it a day",
      'Take a rain check',
      'Jump to conclusions',
      'Factor it in',
    ],
    correctIndex: 0,
    explanationAr: 'call it a day تعني التوقف عن العمل لهذا اليوم.',
  },
  {
    kind: 'conversation',
    id: 'cb-6',
    expressionId: 'ps-09',
    level: 'B2',
    contextAr: 'توقف مورد عن التسليم',
    speakerA: 'Rami',
    lineA: 'The supplier just canceled our entire order for next month.',
    speakerB: 'Sophia',
    lineBWithBlank: "Well, ___ — let's approach it differently this time.",
    options: [
      "we're back to square one",
      'I’m genuinely happy for you',
      'small talk isn’t my thing',
      'that reminds me of a movie',
    ],
    correctIndex: 0,
    explanationAr: 'back to square one تعني العودة إلى نقطة الصفر بعد فشل خطة.',
  },
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildExerciseSession(
  type: ExerciseType | 'level-check',
  pool: Expression[],
  count = 6
): ExerciseItem[] {
  if (!pool.length) return [];
  const shuffledPool = shuffle(pool);
  const selected = shuffledPool.slice(0, Math.min(count, shuffledPool.length));

  if (type === 'level-check') {
    const items: ExerciseItem[] = [];
    selected.slice(0, 3).forEach((expr) => items.push(makeCompleteItem(expr, pool)));
    selected.slice(3, 5).forEach((expr) => items.push(makeChooseItem(expr, pool)));
    const sit = CURATED_SITUATIONS.filter((s) => pool.some((p) => p.id === s.expressionId));
    if (sit.length) items.push(shuffle(sit)[0]);
    else if (selected[5]) items.push(makeChooseItem(selected[5], pool));
    return items.slice(0, count);
  }

  switch (type) {
    case 'complete':
      return selected.map((expr) => makeCompleteItem(expr, pool));
    case 'choose':
      return selected.map((expr) => makeChooseItem(expr, pool));
    case 'build':
      return selected.map((expr) => makeBuildItem(expr));
    case 'situation': {
      const matching = CURATED_SITUATIONS.filter((s) =>
        pool.some((p) => p.id === s.expressionId)
      );
      const source = matching.length >= 3 ? matching : CURATED_SITUATIONS;
      return shuffle(source).slice(0, Math.min(count, source.length));
    }
    case 'translate':
      return selected.map((expr) => makeTranslateItem(expr));
    case 'listening':
      return selected.map((expr) => makeListeningItem(expr));
    case 'image-match':
      return makeImageMatchSession(pool, count);
    case 'conversation': {
      const matching = CURATED_CONVERSATION_BLANKS.filter((c) =>
        pool.some((p) => p.id === c.expressionId)
      );
      const source = matching.length >= 3 ? matching : CURATED_CONVERSATION_BLANKS;
      return shuffle(source).slice(0, Math.min(count, source.length));
    }
  }
}

function makeImageMatchSession(pool: Expression[], count: number): ImageMatchItem[] {
  // Ensure every question in a visual match session has a DISTINCT scene visualKey
  const shuffled = shuffle(pool);
  const picked: Expression[] = [];
  const usedScenes = new Set<VisualSceneKey>();
  for (const expr of shuffled) {
    const key = resolveVisualKey(expr);
    if (!usedScenes.has(key)) {
      usedScenes.add(key);
      picked.push(expr);
    }
    if (picked.length >= count) break;
  }
  const finalPicked = picked.length >= 3 ? picked : shuffled.slice(0, Math.min(count, shuffled.length));

  return finalPicked.map((expr) => {
    const key = resolveVisualKey(expr);
    const sameScene = new Set<string>([key]);
    const distractors: Expression[] = [];
    for (const candidate of shuffle(pool)) {
      if (candidate.id === expr.id) continue;
      const cKey = resolveVisualKey(candidate);
      if (!sameScene.has(cKey)) {
        sameScene.add(cKey);
        distractors.push(candidate);
      }
      if (distractors.length === 3) break;
    }
    while (distractors.length < 3 && pool.length > distractors.length + 1) {
      const next = shuffle(pool).find((p) => p.id !== expr.id && !distractors.some((d) => d.id === p.id));
      if (!next) break;
      distractors.push(next);
    }
    const options = shuffle([expr.english, ...distractors.map((d) => d.english)]);
    return {
      kind: 'image-match',
      id: `img_${expr.id}`,
      expressionId: expr.id,
      level: expr.level,
      visualKey: key,
      sceneLabelAr: VISUAL_THEMES[key].labelAr,
      arabicHint: expr.arabic,
      options,
      correctIndex: options.indexOf(expr.english),
      explanationAr: expr.explanationAr,
    };
  });
}

function makeCompleteItem(expr: Expression, pool: Expression[]): CompleteItem {
  const keyPhrase = expr.keyPhrases[0]?.phrase ?? expr.english.split(' ').slice(0, 3).join(' ');
  const escaped = keyPhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(escaped, 'i');
  const hasMatch = regex.test(expr.english);
  const promptWithBlank = hasMatch
    ? expr.english.replace(regex, '________')
    : expr.english.replace(/\b\w+\b/, '________');

  const distractors = shuffle(
    pool
      .filter((p) => p.id !== expr.id && p.keyPhrases[0]?.phrase)
      .map((p) => p.keyPhrases[0].phrase)
      .filter((p) => p.toLowerCase() !== keyPhrase.toLowerCase())
  );
  const uniqueDistractors: string[] = [];
  for (const d of distractors) {
    if (!uniqueDistractors.includes(d)) uniqueDistractors.push(d);
    if (uniqueDistractors.length === 3) break;
  }

  return {
    kind: 'complete',
    id: `cmp_${expr.id}`,
    expressionId: expr.id,
    level: expr.level,
    promptWithBlank,
    hintAr: expr.arabic,
    answer: keyPhrase,
    options: shuffle([keyPhrase, ...uniqueDistractors]),
    explanationAr: expr.explanationAr,
  };
}

function makeChooseItem(expr: Expression, pool: Expression[]): ChooseItem {
  const distractors = shuffle(pool.filter((p) => p.id !== expr.id)).slice(0, 3);
  const options = shuffle([expr.english, ...distractors.map((d) => d.english)]);
  return {
    kind: 'choose',
    id: `chs_${expr.id}`,
    expressionId: expr.id,
    level: expr.level,
    promptAr: expr.arabic,
    options,
    correctIndex: options.indexOf(expr.english),
    explanationAr: expr.explanationAr,
  };
}

function makeBuildItem(expr: Expression): BuildItem {
  const cleanTokens = expr.english
    .replace(/—/g, '')
    .split(/\s+/)
    .filter(Boolean);
  return {
    kind: 'build',
    id: `bld_${expr.id}`,
    expressionId: expr.id,
    level: expr.level,
    arabicPrompt: expr.arabic,
    targetEnglish: expr.english,
    words: shuffle(cleanTokens),
    explanationAr: expr.explanationAr,
  };
}

function makeTranslateItem(expr: Expression): TranslateItem {
  const phraseWords = (expr.keyPhrases[0]?.phrase || '')
    .toLowerCase()
    .replace(/[^a-z'\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2);
  const fallbackWords = expr.english
    .toLowerCase()
    .replace(/[^a-z'\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .slice(0, 3);
  return {
    kind: 'translate',
    id: `trn_${expr.id}`,
    expressionId: expr.id,
    level: expr.level,
    arabicPrompt: expr.arabic,
    modelAnswer: expr.english,
    requiredKeywords: phraseWords.length ? phraseWords : fallbackWords,
    explanationAr: expr.explanationAr,
  };
}

function makeListeningItem(expr: Expression): ListeningItem {
  return {
    kind: 'listening',
    id: `lst_${expr.id}`,
    expressionId: expr.id,
    level: expr.level,
    targetEnglish: expr.english,
    arabicHint: expr.arabic,
    explanationAr: expr.explanationAr,
  };
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[—–-]/g, ' ')
    .replace(/[^a-z0-9'\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function scoreTextMatch(userInput: string, target: string): {
  ratio: number;
  passed: boolean;
  missingWords: string[];
} {
  const userWords = new Set(normalizeText(userInput).split(' ').filter(Boolean));
  const targetTokens = normalizeText(target).split(' ').filter(Boolean);
  if (!targetTokens.length) return { ratio: 0, passed: false, missingWords: [] };

  const missingWords: string[] = [];
  let matched = 0;
  for (const w of targetTokens) {
    if (userWords.has(w)) {
      matched++;
    } else {
      missingWords.push(w);
    }
  }
  const ratio = matched / targetTokens.length;
  return { ratio, passed: ratio >= 0.72, missingWords };
}
