export type Level = 'B1' | 'B1+' | 'B2';

export type StructureType =
  | 'Complex Sentence'
  | 'Compound Sentence'
  | 'Conditional Sentence'
  | 'Phrasal Verb in Context'
  | 'Common Collocation'
  | 'Natural Spoken Expression';

export interface KeyPhrase {
  phrase: string;
  meaningAr: string;
  noteAr?: string;
}

export interface Expression {
  id: string;
  unitId: string;
  level: Level;
  structureType: StructureType;
  english: string;
  arabic: string;
  explanationAr: string;
  keyPhrases: KeyPhrase[];
  extraExampleEn: string;
  extraExampleAr: string;
  /** Optional future MP3/WAV file URL. Falls back seamlessly to Web Speech API. */
  audioUrl?: string;
  /** Optional flag for user-added custom expressions stored in LocalStorage */
  isCustom?: boolean;
}

export interface Unit {
  id: string;
  number: number;
  titleEn: string;
  titleAr: string;
  descriptionAr: string;
  iconName: string;
}

export interface DialogueExpressionNote {
  phrase: string;
  meaningAr: string;
  explanationAr: string;
}

export interface DialogueLine {
  id: string;
  speaker: string;
  speakerRole: string;
  english: string;
  arabic: string;
  audioUrl?: string;
  highlights?: DialogueExpressionNote[];
}

export interface DialogueQuizQuestion {
  id: string;
  questionAr: string;
  promptEn?: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface Conversation {
  id: string;
  titleEn: string;
  titleAr: string;
  unitId: string;
  level: Level;
  situationAr: string;
  participants: [string, string];
  lines: DialogueLine[];
  quiz: DialogueQuizQuestion[];
}

export type ExerciseType =
  | 'complete'
  | 'choose'
  | 'build'
  | 'situation'
  | 'translate'
  | 'listening'
  | 'conversation';

export interface QuizAttempt {
  id: string;
  date: string; // ISO
  type: ExerciseType | 'level-check' | 'conversation-quiz';
  labelAr: string;
  level?: Level;
  unitId?: string;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  learned: number;
  quizzes: number;
  conversations: number;
}

export interface LevelUnlockState {
  B1: boolean;
  'B1+': boolean;
  B2: boolean;
}

export interface LearningProgress {
  learnedIds: string[];
  favoriteIds: string[];
  reviewIds: string[];
  completedConversationIds: string[];
  conversationQuizBest: Record<string, number>;
  quizHistory: QuizAttempt[];
  dailyLog: Record<string, DailyActivity>;
  levelUnlocked: LevelUnlockState;
  customExpressions: Expression[];
  accent: 'en-US' | 'en-GB';
  theme: 'light' | 'dark';
}

export type AppView =
  | 'dashboard'
  | 'library'
  | 'practice'
  | 'conversations'
  | 'saved';
