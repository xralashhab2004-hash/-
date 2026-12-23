import type { Conversation } from '@/src/types/learning';

export const CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-catchup',
    titleEn: 'Catching Up After a Busy Week',
    titleAr: 'لقاء بعد أسبوع مزدحم',
    unitId: 'daily-conversations',
    level: 'B1',
    situationAr: 'يلتقي صديقان في مقهى بعد أن لم يتمكنا من التواصل طوال الأسبوع بسبب ضغط العمل.',
    participants: ['Hannah', 'Omar'],
    lines: [
      {
        id: 'c1-l1',
        speaker: 'Hannah',
        speakerRole: 'Product Designer',
        english: 'Hey Omar! It feels like ages since we last caught up properly.',
        arabic: 'أهلاً عمر! أشعر وكأن دهراً مر منذ أن جلسنا وتبادلنا الأخبار كما ينبغي.',
        highlights: [
          {
            phrase: 'feels like ages',
            meaningAr: 'يبدو كوقت طويل جداً',
            explanationAr: 'تُقال بلطف لإظهار الشوق للحديث بعد انقطاع فترة.',
          },
          {
            phrase: 'caught up',
            meaningAr: 'تبادلنا الأخبار',
            explanationAr: 'الفعل المركب catch up يعني تحديث كل طرف بأخبار الآخر.',
          },
        ],
      },
      {
        id: 'c1-l2',
        speaker: 'Omar',
        speakerRole: 'Operations Lead',
        english: "I know! I was going to call you on Tuesday, but something came up at work.",
        arabic: 'أعلم ذلك! كنت أنوي الاتصال بك يوم الثلاثاء، لكن طرأ أمر ما في العمل.',
        highlights: [
          {
            phrase: 'something came up',
            meaningAr: 'طرأ أمر مفاجئ',
            explanationAr: 'عبارة مهذبة ومختصرة لتبرير تغيّر الخطة دون الدخول في تفاصيل مزعجة.',
          },
        ],
      },
      {
        id: 'c1-l3',
        speaker: 'Hannah',
        speakerRole: 'Product Designer',
        english: "No need to apologize — I've been meaning to text you all week too, and it just slipped my mind.",
        arabic: 'لا داعي للاعتذار — أنا أيضاً كنت أنوي مراسلتك طوال الأسبوع، وقد غاب الأمر عن بالي.',
        highlights: [
          {
            phrase: 'been meaning to',
            meaningAr: 'كنت أنوي منذ فترة',
            explanationAr: 'تعبر عن نية مستمرة لم تجد فرصة لتنفيذها بعد.',
          },
          {
            phrase: 'slipped my mind',
            meaningAr: 'نسيت تماماً',
            explanationAr: 'طريقة طبيعية ولطيفة للاعتراف بالنسيان غير المقصود.',
          },
        ],
      },
      {
        id: 'c1-l4',
        speaker: 'Omar',
        speakerRole: 'Operations Lead',
        english: "I'm still getting used to the new morning schedule, so I feel a bit drained by evening.",
        arabic: 'ما زلت أتأقلم مع جدول الصباح الجديد، لذا أشعر ببعض الإرهاق بحلول المساء.',
        highlights: [
          {
            phrase: 'getting used to',
            meaningAr: 'أتأقلم مع',
            explanationAr: 'يأتي بعدها اسم أو فعل ينتهي بـ -ing للتعبير عن عملية التكيف الجارية.',
          },
          {
            phrase: 'drained',
            meaningAr: 'مستنزف الطاقة / منهك',
            explanationAr: 'أدق تعبيراً من tired لوصف الإنهاك بعد يوم طويل.',
          },
        ],
      },
      {
        id: 'c1-l5',
        speaker: 'Hannah',
        speakerRole: 'Product Designer',
        english: "No wonder you're exhausted. How about we take a quick break from work talk and grab a bite?",
        arabic: 'لا عجب أنك منهك. ما رأيك أن نأخذ استراحة سريعة من حديث العمل ونتناول شيئاً خفيفاً؟',
        highlights: [
          {
            phrase: 'No wonder',
            meaningAr: 'لا عجب',
            explanationAr: 'رد تعاطفي يؤكد أن النتيجة منطقية تماماً.',
          },
          {
            phrase: 'grab a bite',
            meaningAr: 'نتناول وجبة خفيفة',
            explanationAr: 'عبارة يومية ودودة وغير رسمية لاقتراح الطعام.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c1-q1',
        questionAr: 'ماذا يقصد عمر بقوله "something came up at work"؟',
        options: [
          'أنه حصل على ترقية مفاجئة',
          'أن أمراً غير متوقع طرأ في العمل ومنعه',
          'أنه نسي هاتفه في المكتب',
          'أنه لم يعد يحب الحديث يوم الثلاثاء',
        ],
        correctIndex: 1,
        explanationAr: 'تُستخدم عبارة something came up عند حدوث أمر مفاجئ منعك من تنفيذ ما كنت تنويه.',
      },
      {
        id: 'c1-q2',
        questionAr: 'أي عبارة استخدمتها هنا لتقول إنها نسيت الأمر تماماً دون قصد؟',
        options: ['It came up', 'It slipped my mind', 'It ran behind', 'It wrapped up'],
        correctIndex: 1,
        explanationAr: 'It slipped my mind تعني أن الأمر غاب عن بالي أو نسيته سهواً.',
      },
      {
        id: 'c1-q3',
        questionAr: 'اختر التركيب الصحيح لإكمال الجملة: "I’m still getting used to ___ early."',
        options: ['wake up', 'woke up', 'waking up', 'to wake up'],
        correctIndex: 2,
        explanationAr: 'بعد get used to نستخدم صيغة -ing أو اسماً.',
      },
    ],
  },
  {
    id: 'conv-deadline',
    titleEn: 'Negotiating a Tight Deadline',
    titleAr: 'التفاوض على موعد تسليم ضيق',
    unitId: 'work-professional',
    level: 'B1+',
    situationAr: 'يناقش زميلان كيفية التعامل مع عرض عميل مهم حين يصبح الوقت المتاح ضيقاً جداً.',
    participants: ['Tariq', 'Claire'],
    lines: [
      {
        id: 'c2-l1',
        speaker: 'Claire',
        speakerRole: 'Project Manager',
        english: "Just to make sure we're on the same page, the client expects the draft by Thursday afternoon.",
        arabic: 'فقط لنتأكد أننا على نفس الفهم، يتوقع العميل المسودة بحلول عصر الخميس.',
        highlights: [
          {
            phrase: 'on the same page',
            meaningAr: 'على نفس الفهم والاتفاق',
            explanationAr: 'تُستخدم لضبط التوقعات ومنع أي سوء فهم في الفريق.',
          },
        ],
      },
      {
        id: 'c2-l2',
        speaker: 'Tariq',
        speakerRole: 'Senior Analyst',
        english: "To be perfectly honest, I've got a lot on my plate this week, so rushing it worries me.",
        arabic: 'لأكون صادقاً تماماً، لدي الكثير من المهام هذا الأسبوع، لذا فإن الاستعجال يقلقني.',
        highlights: [
          {
            phrase: 'a lot on my plate',
            meaningAr: 'الكثير من المسؤوليات والمهام',
            explanationAr: 'تعبير مهذب ومألوف جداً لشرح ضغط العمل دون التذمر.',
          },
        ],
      },
      {
        id: 'c2-l3',
        speaker: 'Claire',
        speakerRole: 'Project Manager',
        english: "That's a valid concern. Even though the deadline is tight, we shouldn't compromise on accuracy.",
        arabic: 'هذا تخوف وجيه. ورغم أن الموعد النهائي ضيق، لا ينبغي أن نتساهل في الدقة.',
        highlights: [
          {
            phrase: 'valid concern',
            meaningAr: 'تخوف وجيه ومنطقي',
            explanationAr: 'يُظهر احترامك لملاحظة الزميل قبل اقتراح حل.',
          },
          {
            phrase: 'compromise on',
            meaningAr: 'يتنازل عن / يتساهل في',
            explanationAr: 'شائعة جداً عند التحدث عن الجودة أو المعايير.',
          },
        ],
      },
      {
        id: 'c2-l4',
        speaker: 'Tariq',
        speakerRole: 'Senior Analyst',
        english: "It might be worth splitting the report in two and sending the core numbers first.",
        arabic: 'قد يكون من المجدي تقسيم التقرير إلى جزأين وإرسال الأرقام الأساسية أولاً.',
        highlights: [
          {
            phrase: 'It might be worth',
            meaningAr: 'قد يكون من المجدي / يستحق التجربة',
            explanationAr: 'صياغة لطيفة ومقنعة لطرح اقتراح عملي.',
          },
        ],
      },
      {
        id: 'c2-l5',
        speaker: 'Claire',
        speakerRole: 'Project Manager',
        english: "You've got a fair point. Let's pencil in a check-in tomorrow and keep me posted on your progress.",
        arabic: 'لديك نقطة منطقية. لنحدد مراجعة سريعة مبدئياً غداً وأبقِني على اطلاع بتقدمك.',
        highlights: [
          {
            phrase: 'pencil in',
            meaningAr: 'نحدده مبدئياً',
            explanationAr: 'تُستخدم لحجز موعد غير نهائي قابل للتعديل.',
          },
          {
            phrase: 'keep me posted',
            meaningAr: 'أبقِني على اطلاع بالمستجدات',
            explanationAr: 'ترادف keep me in the loop في المحادثات العملية.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c2-q1',
        questionAr: 'ما معنى قول طارق: "I’ve got a lot on my plate this week"؟',
        options: [
          'أنه يتناول الكثير من الطعام في المكتب',
          'أن لديه العديد من المهام والمسؤوليات هذا الأسبوع',
          'أنه أنهى جميع أعماله مبكراً',
          'أنه سيأخذ إجازة قصيرة',
        ],
        correctIndex: 1,
        explanationAr: 'العبارة تعني وجود عبء كبير من المهام في الوقت الحالي.',
      },
      {
        id: 'c2-q2',
        questionAr: 'كيف وصفت كلير تخوّف طارق بشأن جودة العمل؟',
        options: ['A fair guess', 'A valid concern', 'A quick deal', 'A hidden fee'],
        correctIndex: 1,
        explanationAr: 'A valid concern تعني قلقاً أو تحفظاً منطقياً يستحق الأخذ به.',
      },
      {
        id: 'c2-q3',
        questionAr: 'أي عبارة تعني "نحدد موعداً مبدئياً قابلاً للتعديل"؟',
        options: ['Call it a day', 'Pencil in', 'Catch up', 'Head out'],
        correctIndex: 1,
        explanationAr: 'pencil in تأتي من الكتابة بقلم الرصاص لإمكانية التعديل لاحقاً.',
      },
    ],
  },
  {
    id: 'conv-opinion-remote',
    titleEn: 'Remote vs. Office Work',
    titleAr: 'العمل عن بُعد مقابل المكتب',
    unitId: 'agreeing-disagreeing',
    level: 'B2',
    situationAr: 'يتبادل زميلان وجهات نظرهما حول العودة إلى المكتب ليومين في الأسبوع.',
    participants: ['Daniel', 'Nadia'],
    lines: [
      {
        id: 'c3-l1',
        speaker: 'Daniel',
        speakerRole: 'Engineering Manager',
        english: "If you ask me, having two office days makes it much easier for ideas to click naturally.",
        arabic: 'إن سألتني، فإن وجود يومين في المكتب يسهّل كثيراً أن تنسجم الأفكار وتتضح بشكل طبيعي.',
        highlights: [
          {
            phrase: 'If you ask me',
            meaningAr: 'إن سألتني / في رأيي',
            explanationAr: 'مقدمة طبيعية لتقديم رأي شخصي مباشر.',
          },
          {
            phrase: 'click',
            meaningAr: 'تتضح وتنسجم بسرعة',
            explanationAr: 'فعل حي يُستخدم عندما تترابط الأفكار أو يفهم شخص شيئاً فجأة.',
          },
        ],
      },
      {
        id: 'c3-l2',
        speaker: 'Nadia',
        speakerRole: 'UX Researcher',
        english: "I see where you're coming from, but I have mixed feelings about losing deep focus time.",
        arabic: 'أفهم وجهة نظرك، لكن لدي مشاعر متضاربة بشأن فقدان وقت التركيز العميق.',
        highlights: [
          {
            phrase: "I see where you're coming from",
            meaningAr: 'أفهم منطلقك ووجهة نظرك',
            explanationAr: 'تُظهر التقدير للرأي الآخر قبل طرح التحفظ.',
          },
          {
            phrase: 'mixed feelings',
            meaningAr: 'مشاعر متضاربة',
            explanationAr: 'تشير إلى رؤية الإيجابيات والسلبيات معاً.',
          },
        ],
      },
      {
        id: 'c3-l3',
        speaker: 'Daniel',
        speakerRole: 'Engineering Manager',
        english: "While I agree in principle that quiet mornings matter, isolation has hidden trade-offs too.",
        arabic: 'بينما أتفق من حيث المبدأ على أهمية الصباحات الهادئة، فإن العزلة لها تضحيات خفية أيضاً.',
        highlights: [
          {
            phrase: 'in principle',
            meaningAr: 'من حيث المبدأ',
            explanationAr: 'تعبير متقدم للاتفاق النظري مع وجود تحفظ عملي.',
          },
          {
            phrase: 'hidden trade-offs',
            meaningAr: 'مقايضات أو خسائر غير ظاهرة',
            explanationAr: 'يصف الجوانب السلبية المصاحبة لأي خيار جيد.',
          },
        ],
      },
      {
        id: 'c3-l4',
        speaker: 'Nadia',
        speakerRole: 'UX Researcher',
        english: "Fair enough. At the end of the day, there's no one-size-fits-all answer for every role.",
        arabic: 'معقول تماماً. في نهاية المطاف، لا يوجد حل واحد يناسب جميع الأدوار.',
        highlights: [
          {
            phrase: 'At the end of the day',
            meaningAr: 'في نهاية المطاف / خلاصة القول',
            explanationAr: 'عبارة تلخيصية ممتازة لإنهاء نقاش.',
          },
          {
            phrase: 'one-size-fits-all',
            meaningAr: 'حل واحد يصلح للجميع',
            explanationAr: 'صفة شائعة لوصف القوالب الثابتة غير المرنة.',
          },
        ],
      },
      {
        id: 'c3-l5',
        speaker: 'Daniel',
        speakerRole: 'Engineering Manager',
        english: "We don't have to see eye to eye on everything — how about we try it for a month and factor in everyone's feedback?",
        arabic: 'ليس علينا أن نتفق تماماً في كل شيء — ما رأيك أن نجربها لشهر ونأخذ آراء الجميع في الحسبان؟',
        highlights: [
          {
            phrase: 'see eye to eye',
            meaningAr: 'يتفق تماماً في الرأي',
            explanationAr: 'تُستخدم عادة في النفي للتأكيد أن الاختلاف طبيعي.',
          },
          {
            phrase: 'factor in',
            meaningAr: 'نأخذ في الحسبان',
            explanationAr: 'فعل مركب عملي يعني إدراج عامل معين عند التقييم أو القرار.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c3-q1',
        questionAr: 'ما معنى "hidden trade-offs" في سياق كلام دانيال؟',
        options: [
          'المكافآت المالية المخفية',
          'السلبيات أو التنازلات غير الملحوظة مقابل ميزة معينة',
          'الاتفاقيات السرية بين الموظفين',
          'ساعات العمل الإضافية المدفوعة',
        ],
        correctIndex: 1,
        explanationAr: 'trade-off يعني التضحية بشيء للحصول على شيء آخر.',
      },
      {
        id: 'c3-q2',
        questionAr: 'أي تعبير يعني "لا يوجد حل واحد يناسب الجميع"؟',
        options: [
          'no one-size-fits-all answer',
          'not going to see eye to eye',
          'in principle',
          'up in the air',
        ],
        correctIndex: 0,
        explanationAr: 'one-size-fits-all تعني حرفياً "مقاس واحد يناسب الجميع".',
      },
      {
        id: 'c3-q3',
        questionAr: 'ماذا تعني عبارة "factor in everyone’s feedback"؟',
        options: [
          'تجاهل الملاحظات الجانبية',
          'أخذ آراء وملاحظات الجميع في الحسبان',
          'تأجيل الملاحظات إلى السنة القادمة',
          'نشر الآراء للعلن',
        ],
        correctIndex: 1,
        explanationAr: 'factor in تعني تضمين أمر ما ضمن حساباتنا وقرارنا.',
      },
    ],
  },
  {
    id: 'conv-shopping-return',
    titleEn: 'Exchanging a Damaged Order',
    titleAr: 'استبدال طلب وصل تالفاً',
    unitId: 'shopping-services',
    level: 'B1+',
    situationAr: 'يتواصل عميل مع ممثلة خدمة العملاء في متجر لاستبدال سماعة وصلت بخلل بسيط.',
    participants: ['Samir', 'Rachel'],
    lines: [
      {
        id: 'c4-l1',
        speaker: 'Samir',
        speakerRole: 'Customer',
        english: "Hi there — I'm afraid the headphones I ordered arrived damaged, and I'd appreciate a replacement.",
        arabic: 'مرحباً — للأسف وصلت السماعات التي طلبتها تالفة، وسأقدّر إرسال بديل.',
        highlights: [
          {
            phrase: "I'm afraid",
            meaningAr: 'للأسف / أخشى أن',
            explanationAr: 'تمهيد مهذب عند نقل خبر غير سار أو شكوى.',
          },
          {
            phrase: 'replacement',
            meaningAr: 'بديل',
            explanationAr: 'الاسم الأكثر طبيعية لطلب منتج آخر عوضاً عن التالف.',
          },
        ],
      },
      {
        id: 'c4-l2',
        speaker: 'Rachel',
        speakerRole: 'Support Specialist',
        english: "I'm really sorry about that. Bear with me while I check whether that model is still in stock.",
        arabic: 'أنا آسفة حقاً بشأن ذلك. اصبر عليّ لحظة بينما أتحقق إن كان ذلك الطراز ما زال متوفراً.',
        highlights: [
          {
            phrase: 'Bear with me',
            meaningAr: 'اصبر عليّ لحظة',
            explanationAr: 'عبارة شائعة جداً في خدمة العملاء أثناء البحث عن بيانات.',
          },
          {
            phrase: 'in stock',
            meaningAr: 'متوفر في المخزون',
            explanationAr: 'المصطلح القياسي لتوفر السلع.',
          },
        ],
      },
      {
        id: 'c4-l3',
        speaker: 'Samir',
        speakerRole: 'Customer',
        english: 'Sure, take your time. Is the warranty also included on the replacement unit?',
        arabic: 'بالتأكيد، خذي وقتك. هل يشمل الضمان الجهاز البديل أيضاً؟',
        highlights: [
          {
            phrase: 'warranty',
            meaningAr: 'الضمان',
            explanationAr: 'كلمة مهمة عند شراء الأجهزة والخدمات.',
          },
        ],
      },
      {
        id: 'c4-l4',
        speaker: 'Rachel',
        speakerRole: 'Support Specialist',
        english: "Yes, a full two-year warranty applies, and we won't charge any extra fees for shipping.",
        arabic: 'نعم، يسري ضمان كامل لمدة عامين، ولن نفرض أي رسوم إضافية على الشحن.',
        highlights: [
          {
            phrase: 'extra fees',
            meaningAr: 'رسوم إضافية',
            explanationAr: 'تُستخدم مع رسوم الشحن أو الخدمة أو التأخير.',
          },
        ],
      },
      {
        id: 'c4-l5',
        speaker: 'Samir',
        speakerRole: 'Customer',
        english: 'What a relief! I really appreciate you handling this so smoothly.',
        arabic: 'يا للارتياح! أقدّر حقاً تعاملك مع الأمر بهذه السلاسة.',
        highlights: [
          {
            phrase: 'What a relief',
            meaningAr: 'يا للارتياح',
            explanationAr: 'رد فعل عفوي عند حل مشكلة كانت تقلقك.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c4-q1',
        questionAr: 'ماذا تعني عبارة "in stock" التي استخدمتها راتشيل؟',
        options: [
          'السعر في تخفيض',
          'المنتج متوفر حالياً في المخزون',
          'المنتج غير قابل للاستبدال',
          'الطلب تم شحنه بالفعل',
        ],
        correctIndex: 1,
        explanationAr: 'in stock تعني أن المنتج متوفر ويمكن إرساله فوراً.',
      },
      {
        id: 'c4-q2',
        questionAr: 'كيف عبّر سمير عن شكره في نهاية المكالمة؟',
        options: [
          'I’m just browsing for now',
          'I really appreciate you handling this so smoothly',
          'Let’s play it by ear',
          'It’s up in the air',
        ],
        correctIndex: 1,
        explanationAr: 'really appreciate you + verb-ing من أرقى صيغ الامتنان في الإنجليزية.',
      },
    ],
  },
  {
    id: 'conv-making-plans',
    titleEn: 'Rescheduling Weekend Plans',
    titleAr: 'تعديل خطط عطلة نهاية الأسبوع',
    unitId: 'making-plans',
    level: 'B1',
    situationAr: 'صديقان ينسّقان خطة يوم السبت لكن أحدهما مضطر لتأجيلها إلى وقت أكثر مرونة.',
    participants: ['Maya', 'Liam'],
    lines: [
      {
        id: 'c5-l1',
        speaker: 'Liam',
        speakerRole: 'Friend',
        english: 'Are we still on for the hike tomorrow? Unless something pops up, I should be ready by eight.',
        arabic: 'هل ما زلنا على اتفاقنا بشأن المشي في الطبيعة غداً؟ ما لم يطرأ شيء، يفترض أن أكون جاهزاً الساعة الثامنة.',
        highlights: [
          {
            phrase: 'still on for',
            meaningAr: 'ما زلنا متفقين على الموعد',
            explanationAr: 'سؤال يومي شائع جداً لتأكيد خطة سابقة.',
          },
          {
            phrase: 'pops up',
            meaningAr: 'يظهر أو يطرأ فجأة',
            explanationAr: 'فعل مركب قريب من comes up لكنه أكثر خفة وعفوية.',
          },
        ],
      },
      {
        id: 'c5-l2',
        speaker: 'Maya',
        speakerRole: 'Friend',
        english: "Can we take a rain check on the early start? I've been on my feet all week.",
        arabic: 'هل يمكننا تأجيل الانطلاقة المبكرة؟ لقد كنت واقفة ومتحركة طوال الأسبوع.',
        highlights: [
          {
            phrase: 'take a rain check',
            meaningAr: 'تأجيل الدعوة أو الخطة لمرة أخرى',
            explanationAr: 'تعبير مهذب يدل أنك ترغب في اللقاء لاحقاً لا رفضه.',
          },
        ],
      },
      {
        id: 'c5-l3',
        speaker: 'Liam',
        speakerRole: 'Friend',
        english: "Of course! Whatever works best for you is fine by me. Want to grab coffee in the afternoon instead?",
        arabic: 'بالطبع! كل ما يناسبك يناسبني أيضاً. هل ترغبين بتناول القهوة عصراً بدلاً من ذلك؟',
        highlights: [
          {
            phrase: 'Whatever works best for you',
            meaningAr: 'أياً كان الأنسب لك',
            explanationAr: 'عبارة تظهر المرونة وتسهل التخطيط.',
          },
        ],
      },
      {
        id: 'c5-l4',
        speaker: 'Maya',
        speakerRole: 'Friend',
        english: "Count me in for coffee around four! We can play it by ear after that.",
        arabic: 'احسبني معك للقهوة حوالي الرابعة! ويمكننا أن نقرر حسب الوضع بعد ذلك.',
        highlights: [
          {
            phrase: 'Count me in',
            meaningAr: 'احسبني معكم / أنا موافقة',
            explanationAr: 'رد حماسي وطبيعي على أي اقتراح.',
          },
          {
            phrase: 'play it by ear',
            meaningAr: 'نقرر حسب مجريات الموقف',
            explanationAr: 'يُستخدم عند عدم وضع خطة جامدة.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c5-q1',
        questionAr: 'ما المعنى الأقرب لـ "take a rain check"؟',
        options: [
          'التحقق من حالة الطقس',
          'إلغاء الصداقة نهائياً',
          'تأجيل الموعد إلى وقت آخر',
          'الموافقة على الموعد فوراً',
        ],
        correctIndex: 2,
        explanationAr: 'take a rain check تعني الاعتذار الآن مع إبقاء الرغبة في اللقاء لاحقاً.',
      },
      {
        id: 'c5-q2',
        questionAr: 'ماذا تقصد مايا بقولها "We can play it by ear after that"؟',
        options: [
          'أننا سنذهب للاستماع إلى الموسيقى',
          'أننا سنقرر الخطوة التالية حسب الوضع في حينه',
          'أننا سنلغي اللقاء عند الرابعة',
          'أننا سنحجز مطعماً مسبقاً',
        ],
        correctIndex: 1,
        explanationAr: 'play it by ear تعني التصرف بمرونة وتقرير الخطة لاحقاً دون حجز مسبق.',
      },
    ],
  },
  {
    id: 'conv-solving-issue',
    titleEn: 'Finding a Practical Workaround',
    titleAr: 'إيجاد حل عملي لمشكلة مفاجئة',
    unitId: 'problems-solutions',
    level: 'B2',
    situationAr: 'يتوقف نظام الحجوزات قبيل إطلاق حملة مهمة، فيبحث عضوان في الفريق عن حل هادئ وفعال.',
    participants: ['Zaid', 'Laura'],
    lines: [
      {
        id: 'c6-l1',
        speaker: 'Laura',
        speakerRole: 'Tech Lead',
        english: "Let's not jump to conclusions yet — we need to figure out whether it's a server issue or a recent update.",
        arabic: 'دعنا لا نتسرع في الاستنتاج بعد — نحتاج أن نكتشف إن كانت مشكلة خادم أم تحديثاً أخيراً.',
        highlights: [
          {
            phrase: 'jump to conclusions',
            meaningAr: 'يتسرع في الحكم أو الاستنتاج',
            explanationAr: 'تحذير مهذب للحفاظ على التفكير المنهجي.',
          },
          {
            phrase: 'figure out',
            meaningAr: 'نكتشف / نجد حلاً',
            explanationAr: 'من أكثر الأفعال المركبة استخداماً في الحياة والعمل.',
          },
        ],
      },
      {
        id: 'c6-l2',
        speaker: 'Zaid',
        speakerRole: 'Operations',
        english: "Agreed. Had we tested the update on a smaller group first, it wouldn't have snowballed like this.",
        arabic: 'أتفق. لو كنا اختبرنا التحديث على مجموعة أصغر أولاً، لما تفاقم الأمر بهذا الشكل.',
        highlights: [
          {
            phrase: 'Had we tested',
            meaningAr: 'لو كنا اختبرنا',
            explanationAr: 'تركيب شرطي متقدم (Inversion) شائع في التحليل اللاحق.',
          },
          {
            phrase: 'snowballed',
            meaningAr: 'تضخم وتفاقم بسرعة',
            explanationAr: 'استعارة حية من كرة الثلج التي تكبر أثناء تدحرجها.',
          },
        ],
      },
      {
        id: 'c6-l3',
        speaker: 'Laura',
        speakerRole: 'Tech Lead',
        english: "In the meantime, the quickest workaround is to route new bookings through the backup form.",
        arabic: 'في هذه الأثناء، أسرع حل مؤقت هو تحويل الحجوزات الجديدة عبر النموذج الاحتياطي.',
        highlights: [
          {
            phrase: 'workaround',
            meaningAr: 'حل مؤقت أو التفافي',
            explanationAr: 'يتجاوز العطل مؤقتاً حتى يجهز الحل الجذري.',
          },
        ],
      },
      {
        id: 'c6-l4',
        speaker: 'Zaid',
        speakerRole: 'Operations',
        english: "Smart call. Once we solve this for good, let's walk the support team through the new checklist.",
        arabic: 'قرار ذكي. وبمجرد أن نحل هذا نهائياً، لنشرح لفريق الدعم قائمة التحقق الجديدة خطوة بخطوة.',
        highlights: [
          {
            phrase: 'for good',
            meaningAr: 'بشكل نهائي ودائم',
            explanationAr: 'تضيف معنى الديمومة والثبات.',
          },
          {
            phrase: 'walk ... through',
            meaningAr: 'يشرح بالتفصيل وخطوة بخطوة',
            explanationAr: 'أكثر طبيعية من explain in detail.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c6-q1',
        questionAr: 'ما الفرق بين "workaround" و"solving the problem for good"؟',
        options: [
          'كلاهما يعني تجاهل المشكلة',
          'workaround حل مؤقت عملي، بينما for good حل دائم ونهائي',
          'for good تُستخدم فقط في الشراء والبيع',
          'workaround تعني إعادة البداية من الصفر',
        ],
        correctIndex: 1,
        explanationAr: 'workaround يتجاوز العطل مؤقتاً، أما for good فيعني الحل الدائم.',
      },
      {
        id: 'c6-q2',
        questionAr: 'ماذا يعني الفعل "snowballed" في سياق المحادثة؟',
        options: [
          'انخفضت درجة الحرارة',
          'تفاقمت المشكلة وتضخمت بسرعة',
          'اختفى الخطأ تماماً',
          'توقف الفريق عن العمل',
        ],
        correctIndex: 1,
        explanationAr: 'snowball يعني أن مشكلة صغيرة تنمو وتتعقد بسرعة ككرة الثلج.',
      },
    ],
  },
  {
    id: 'conv-new-neighbors',
    titleEn: 'Welcoming a Neighbor Next Door',
    titleAr: 'الترحيب بجار جديد في الحي',
    unitId: 'social-situations',
    level: 'B1',
    situationAr: 'جار جديد يطرق الباب للتعارف بعد انتقاله للمبنى في نهاية الأسبوع.',
    participants: ['Mona', 'Daniel'],
    lines: [
      {
        id: 'c7-l1',
        speaker: 'Mona',
        speakerRole: 'Neighbor',
        english: "Make yourself at home — I'll put the kettle on in a second.",
        arabic: 'اعتبر البيت بيتك — سأضع الإبريق على النار في ثانية.',
        highlights: [
          {
            phrase: 'Make yourself at home',
            meaningAr: 'اعتبر البيت بيتك',
            explanationAr: 'عبارة ترحيب دافئة جداً تجعل الضيف يرتاح فوراً.',
          },
        ],
      },
      {
        id: 'c7-l2',
        speaker: 'Daniel',
        speakerRole: 'New Resident',
        english: "Thanks for having us over! We're still settling in, though everyone has been so warm.",
        arabic: 'شكراً لاستضافتنا! ما زلنا نستقر، لكن الجميع كان ودوداً للغاية.',
        highlights: [
          {
            phrase: 'settling in',
            meaningAr: 'التأقلم والاستقرار',
            explanationAr: 'تُستخدم عند الانتقال لمنزل جديد أو وظيفة جديدة.',
          },
        ],
      },
      {
        id: 'c7-l3',
        speaker: 'Mona',
        speakerRole: 'Neighbor',
        english: "I'm terrible with names, so remind me again which floor you're on — and don't be a stranger!",
        arabic: 'أنا سيئة في تذكر الأسماء، فذكّرني في أي طابق تسكن — ولا تغب عن الزيارة!',
        highlights: [
          {
            phrase: "don't be a stranger",
            meaningAr: 'لا تنقطع / تواصل دائماً',
            explanationAr: 'دعوة لطيفة للاستمرار في اللقاءات الودية.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c7-q1',
        questionAr: 'ماذا تقصد منى بقولها "don\'t be a stranger"؟',
        options: ['ابتعد عن المبنى', 'لا تنقطع وتواصل معنا دائماً', 'لا أعرف اسمك', 'أغلق الباب'],
        correctIndex: 1,
        explanationAr: 'تعبير اجتماعي دافئ يشجع الشخص على الزيارة والتواصل باستمرار.',
      },
      {
        id: 'c7-q2',
        questionAr: 'ما معنى "settling in" في حديث دانيال؟',
        options: ['الرحيل سريعاً', 'التأقلم والاستقرار في المكان الجديد', 'دفع الفواتير', 'إعادة الطلاء'],
        correctIndex: 1,
        explanationAr: 'settling in تصف فترة التكيف والاستقرار بعد الانتقال.',
      },
    ],
  },
  {
    id: 'conv-mixed-feelings',
    titleEn: 'Talking Through a Big Change',
    titleAr: 'الحديث بصراحة حول قرار كبير',
    unitId: 'feelings-reactions',
    level: 'B1+',
    situationAr: 'صديقتان تناقشان مشاعر التردد والحماس قبل قبول وظيفة في مدينة أخرى.',
    participants: ['Rana', 'Claire'],
    lines: [
      {
        id: 'c8-l1',
        speaker: 'Rana',
        speakerRole: 'Architect',
        english: "Honestly, I have mixed emotions about leaving — I'm genuinely happy about the offer, yet starting fresh feels scary.",
        arabic: 'بصراحة، لدي مشاعر متضاربة بشأن المغادرة — أنا سعيدة حقاً بالعرض، لكن البدء من جديد يبدو مخيفاً.',
        highlights: [
          {
            phrase: 'mixed emotions',
            meaningAr: 'مشاعر متضاربة',
            explanationAr: 'تعبير دقيق لوجود حماس وتردد في الوقت نفسه.',
          },
        ],
      },
      {
        id: 'c8-l2',
        speaker: 'Claire',
        speakerRole: 'Close Friend',
        english: "Take a step back and remember how hard you worked. It's completely natural to feel out of your comfort zone.",
        arabic: 'تراجعي خطوة للوراء وتذكري كم اجتهدتِ. من الطبيعي تماماً أن تشعري أنك خارج منطقة راحتك.',
        highlights: [
          {
            phrase: 'out of your comfort zone',
            meaningAr: 'خارج منطقة راحتك',
            explanationAr: 'تصف التجارب الجديدة التي تتحدى عاداتك المألوفة.',
          },
        ],
      },
      {
        id: 'c8-l3',
        speaker: 'Rana',
        speakerRole: 'Architect',
        english: "That really lifted my spirits — thank you for lending a listening ear tonight.",
        arabic: 'هذا رفع معنوياتي حقاً — شكراً لمنحي أذناً صاغية الليلة.',
        highlights: [
          {
            phrase: 'lifted my spirits',
            meaningAr: 'رفع معنوياتي',
            explanationAr: 'تُقال عند تحسّن المزاج بعد حديث مطمئن.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c8-q1',
        questionAr: 'ما المعنى الأدق لعبارة "lifted my spirits"؟',
        options: ['أشعرتني بالتعب', 'رفعت معنوياتي وحسّنت مزاجي', 'ذكّرتني بالموعد', 'أخافتني من السفر'],
        correctIndex: 1,
        explanationAr: 'lift someone’s spirits تعني إدخال البهجة والأمل للنفس.',
      },
      {
        id: 'c8-q2',
        questionAr: 'أي عبارة استُخدمت لوصف الشعور بتحدي العادات المألوفة؟',
        options: ['mixed emotions', 'out of your comfort zone', 'listening ear', 'starting fresh'],
        correctIndex: 1,
        explanationAr: 'out of your comfort zone تشير لتجربة جديدة تدفعك للنمو.',
      },
    ],
  },
  {
    id: 'conv-a2-cafe-order',
    titleEn: 'Ordering Breakfast at a Café',
    titleAr: 'طلب الفطور في المقهى',
    unitId: 'shopping-services',
    level: 'A2',
    situationAr: 'يدخل زائر إلى مقهى صباحي لطلب قهوة وشطيرة والسؤال عن السعر وطريقة الدفع.',
    participants: ['Lina', 'Sam'],
    lines: [
      {
        id: 'ca1-l1',
        speaker: 'Sam',
        speakerRole: 'Barista',
        english: 'Good morning! What can I get for you today?',
        arabic: 'صباح الخير! ماذا يمكنني أن أقدم لك اليوم؟',
        highlights: [
          {
            phrase: 'What can I get for you',
            meaningAr: 'ماذا أستطيع أن أطلب/أحضر لك؟',
            explanationAr: 'أكثر سؤال طبيعي ومهذب من النادل أو الموظف في المقاهي.',
          },
        ],
      },
      {
        id: 'ca1-l2',
        speaker: 'Lina',
        speakerRole: 'Customer',
        english: 'Hi! Can I have a medium coffee to go without sugar, please?',
        arabic: 'مرحباً! هل يمكنني الحصول على قهوة متوسطة سفري بدون سكر من فضلك؟',
        highlights: [
          {
            phrase: 'to go',
            meaningAr: 'سفري / للأخذ للخارج',
            explanationAr: 'عبارة يومية شائعة عند طلب الطعام أو الشراب لأخذه معك.',
          },
        ],
      },
      {
        id: 'ca1-l3',
        speaker: 'Sam',
        speakerRole: 'Barista',
        english: 'Of course. Would you like anything to eat with that?',
        arabic: 'بالتأكيد. هل ترغبين في أي شيء لتتناوليه معها؟',
        highlights: [
          {
            phrase: 'Would you like',
            meaningAr: 'هل ترغب في',
            explanationAr: 'صياغة مهذبة جداً للعرض والطلب في المواقف اليومية.',
          },
        ],
      },
      {
        id: 'ca1-l4',
        speaker: 'Lina',
        speakerRole: 'Customer',
        english: 'Yes, one cheese sandwich please. Can I pay with a credit card?',
        arabic: 'نعم، شطيرة جبن واحدة من فضلك. هل يمكنني الدفع ببطاقة ائتمان؟',
        highlights: [
          {
            phrase: 'credit card',
            meaningAr: 'بطاقة ائتمان',
            explanationAr: 'تُستخدم للسؤال عن طريقة الدفع المفضلة في المتاجر.',
          },
        ],
      },
      {
        id: 'ca1-l5',
        speaker: 'Sam',
        speakerRole: 'Barista',
        english: 'Yes, no problem at all. Here is your receipt — have a great morning!',
        arabic: 'نعم، لا مشكلة إطلاقاً. تفضلي الإيصال — أتمنى لك صباحاً جميلاً!',
        highlights: [
          {
            phrase: 'receipt',
            meaningAr: 'إيصال الدفع',
            explanationAr: 'الورقة التي توضح قيمة ما دفعته وتحفظ حقك عند الحاجة.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'ca1-q1',
        questionAr: 'ماذا تعني عبارة "coffee to go"؟',
        options: ['قهوة ساخنة جداً', 'قهوة سفري للأخذ للخارج', 'قهوة بدون حليب', 'قهوة كبيرة الحجم'],
        correctIndex: 1,
        explanationAr: 'to go تعني أنك ستأخذ الطلب معك خارج المقهى.',
      },
      {
        id: 'ca1-q2',
        questionAr: 'ما هي الكلمة التي تعني "إيصال الدفع"؟',
        options: ['menu', 'budget', 'receipt', 'discount'],
        correctIndex: 2,
        explanationAr: 'receipt هو الإيصال أو الفاتورة التي تحصل عليها بعد الدفع.',
      },
    ],
  },
  {
    id: 'conv-a2-weekend-plan',
    titleEn: 'Planning a Simple Weekend Trip',
    titleAr: 'التخطيط لرحلة بسيطة في العطلة',
    unitId: 'making-plans',
    level: 'A2',
    situationAr: 'صديقان يتفقان على موعد الذهاب إلى الحديقة أو المدينة المجاورة يوم السبت.',
    participants: ['Omar', 'Maya'],
    lines: [
      {
        id: 'ca2-l1',
        speaker: 'Omar',
        speakerRole: 'Friend',
        english: 'Are you free this Saturday morning to visit the lake?',
        arabic: 'هل أنتِ متفرغة صباح هذا السبت لزيارة البحيرة؟',
        highlights: [
          {
            phrase: 'Are you free',
            meaningAr: 'هل أنت متفرغ؟',
            explanationAr: 'طريقة مباشرة ومهذبة للسؤال عن وقت الفراغ قبل اقتراح خطة.',
          },
        ],
      },
      {
        id: 'ca2-l2',
        speaker: 'Maya',
        speakerRole: 'Friend',
        english: 'Yes, that sounds great! What time should we meet at the station?',
        arabic: 'نعم، يبدو ذلك رائعاً! في أي وقت يجب أن نلتقي في المحطة؟',
        highlights: [
          {
            phrase: 'that sounds great',
            meaningAr: 'يبدو ذلك رائعاً',
            explanationAr: 'رد حماسي ولطيف للموافقة على اقتراح.',
          },
        ],
      },
      {
        id: 'ca2-l3',
        speaker: 'Omar',
        speakerRole: 'Friend',
        english: 'Let us meet at nine o’clock, and please bring a light jacket just in case it gets cold.',
        arabic: 'لنلتقِ الساعة التاسعة، ويرجى إحضار سترة خفيفة تحسباً لأن يبرد الطقس.',
        highlights: [
          {
            phrase: 'just in case',
            meaningAr: 'تحسباً / احتياطاً',
            explanationAr: 'تُستخدم عند أخذ خطوة احتياطية قبل حدوث أمر محتمل.',
          },
        ],
      },
      {
        id: 'ca2-l4',
        speaker: 'Maya',
        speakerRole: 'Friend',
        english: 'Good idea! I will buy the train tickets online tonight and text you.',
        arabic: 'فكرة جيدة! سأشتري تذاكر القطار عبر الإنترنت الليلة وأراسلك.',
        highlights: [
          {
            phrase: 'text you',
            meaningAr: 'سأرسل لك رسالة نصية',
            explanationAr: 'الفعل text شائع جداً في الإنجليزية اليومية بمعنى يراسل.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'ca2-q1',
        questionAr: 'ماذا تعني عبارة "just in case it gets cold"؟',
        options: ['لأن الجو حار دائماً', 'تحسباً لأن يصبح الطقس بارداً', 'بعد أن ينتهي الشتاء', 'لأن القطار تأخر'],
        correctIndex: 1,
        explanationAr: 'just in case تعني الاحتياط لأمر قد يحدث لاحقاً.',
      },
      {
        id: 'ca2-q2',
        questionAr: 'أي جملة استُخدمت للسؤال عن التفرغ؟',
        options: ['Are you free this Saturday morning?', 'Good idea!', 'What can I get?', 'I will text you.'],
        correctIndex: 0,
        explanationAr: 'Are you free تُستخدم للسؤال بلباقة إن كان لدى الشخص وقت متاح.',
      },
    ],
  },
];
