import type { Unit } from '@/src/types/learning';

export const UNITS: Unit[] = [
  {
    id: 'daily-conversations',
    number: 1,
    titleEn: 'Daily Conversations',
    titleAr: 'المحادثات اليومية',
    descriptionAr: 'جمل طبيعية لتبادل الحديث اليومي وتحديث الآخرين والاعتذار وإدارة المحادثة بسلاسة.',
    iconName: 'MessageCircle',
  },
  {
    id: 'expressing-opinions',
    number: 2,
    titleEn: 'Expressing Opinions',
    titleAr: 'التعبير عن الآراء',
    descriptionAr: 'تراكيب متوازنة لتقديم وجهة نظرك وتوضيح سببها بدلاً من الاكتفاء بعبارة I think.',
    iconName: 'MessageSquareQuote',
  },
  {
    id: 'agreeing-disagreeing',
    number: 3,
    titleEn: 'Agreeing & Disagreeing',
    titleAr: 'الموافقة والاختلاف',
    descriptionAr: 'أساليب لبقة وواثقة لإظهار الاتفاق الكامل أو الجزئي أو الاعتراض باحترافية.',
    iconName: 'Scale',
  },
  {
    id: 'work-professional',
    number: 4,
    titleEn: 'Work & Professional Life',
    titleAr: 'العمل والحياة المهنية',
    descriptionAr: 'تعبيرات الاجتماعات والمواعيد النهائية ومتابعة المهام والتنسيق مع الزملاء.',
    iconName: 'Briefcase',
  },
  {
    id: 'social-situations',
    number: 5,
    titleEn: 'Social Situations',
    titleAr: 'المواقف الاجتماعية',
    descriptionAr: 'لغة المناسبات والدعوات والمجاملات الودية والتعامل المريح مع الأصدقاء والمعارف.',
    iconName: 'Users',
  },
  {
    id: 'problems-solutions',
    number: 6,
    titleEn: 'Problems & Solutions',
    titleAr: 'المشكلات والحلول',
    descriptionAr: 'تحديد أسباب الخلل واقتراح بدائل عملية والتوصل إلى حلول وسط واضحة.',
    iconName: 'Wrench',
  },
  {
    id: 'feelings-reactions',
    number: 7,
    titleEn: 'Feelings & Reactions',
    titleAr: 'المشاعر وردود الأفعال',
    descriptionAr: 'التعبير الدقيق عن الدهشة والارتياح والتردد والإحباط أو الحماس في المواقف الحقيقية.',
    iconName: 'Heart',
  },
  {
    id: 'making-plans',
    number: 8,
    titleEn: 'Making Plans',
    titleAr: 'التخطيط والترتيبات',
    descriptionAr: 'تنسيق المواعيد وتأكيد التوافر وتعديل الخطط أو تأجيلها بطريقة طبيعية.',
    iconName: 'CalendarDays',
  },
  {
    id: 'shopping-services',
    number: 9,
    titleEn: 'Shopping & Services',
    titleAr: 'التسوق والخدمات',
    descriptionAr: 'الاستفسار عن الأسعار والضمان والاستبدال والتعامل مع خدمة العملاء بثقة.',
    iconName: 'ShoppingBag',
  },
  {
    id: 'explaining-describing',
    number: 10,
    titleEn: 'Explaining & Describing',
    titleAr: 'الشرح والوصف',
    descriptionAr: 'تبسيط الأفكار المعقدة ووصف التجارب والأماكن وإعطاء أمثلة واضحة.',
    iconName: 'FileText',
  },
  {
    id: 'requests-suggestions',
    number: 11,
    titleEn: 'Requests & Suggestions',
    titleAr: 'الطلبات والاقتراحات',
    descriptionAr: 'صياغة الطلبات المهذبة وتقديم اقتراحات مقنعة دون فرض أو تردد مفرط.',
    iconName: 'Lightbulb',
  },
  {
    id: 'natural-expressions',
    number: 12,
    titleEn: 'Natural English Expressions',
    titleAr: 'التعبيرات الطبيعية الشائعة',
    descriptionAr: 'عبارات اصطلاحية وتراكيب يومية تجعل كلامك أقرب لإيقاع المتحدثين الأصليين.',
    iconName: 'Compass',
  },
];

export const UNIT_MAP: Record<string, Unit> = Object.fromEntries(
  UNITS.map((unit) => [unit.id, unit])
);
