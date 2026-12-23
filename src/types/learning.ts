export type Level = 'A2' | 'B1' | 'B1+' | 'B2';

export type StructureType =
  | 'Complex Sentence'
  | 'Compound Sentence'
  | 'Conditional Sentence'
  | 'Phrasal Verb in Context'
  | 'Common Collocation'
  | 'Natural Spoken Expression';

export type VisualSceneKey =
  | 'phone-call'
  | 'coffee-catchup'
  | 'clock-schedule'
  | 'office-meeting'
  | 'laptop-work'
  | 'agreement-handshake'
  | 'balance-opinion'
  | 'road-decision'
  | 'compass-direction'
  | 'umbrella-backup'
  | 'puzzle-solution'
  | 'lightbulb-idea'
  | 'magnifying-detail'
  | 'calendar-plan'
  | 'travel-map'
  | 'shopping-bag'
  | 'receipt-refund'
  | 'gift-package'
  | 'message-envelope'
  | 'group-friends'
  | 'door-welcome'
  | 'sun-relief'
  | 'cloud-stress'
  | 'spark-joy'
  | 'book-explain'
  | 'stairs-progress'
  | 'hourglass-wait'
  | 'bridge-compromise'
  | 'wrench-repair'
  | 'target-goal'
  | 'home-cozy'
  | 'dinner-table'
  | 'shield-trust'
  | 'headphones-listen'
  | 'flag-milestone'
  | 'leaf-calm';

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
  secondExampleEn?: string;
  secondExampleAr?: string;
  /** Semantic visual scene linked to the meaning of this expression */
  visualKey?: VisualSceneKey;
  /** Short Arabic visual cue shown for accessibility / captioning */
  visualHintAr?: string;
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

export interface StoryQuizQuestion {
  id: string;
  questionAr: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface StoryParagraph {
  english: string;
  arabic: string;
}

export interface Story {
  id: string;
  number: number; // 1..70
  level: Level;
  titleEn: string;
  titleAr: string;
  settingAr: string;
  expressionIds: string[]; // exact 10 expression IDs
  paragraphs: StoryParagraph[];
  quiz: StoryQuizQuestion[];
}

export type ExerciseType =
  | 'complete'
  | 'choose'
  | 'build'
  | 'situation'
  | 'translate'
  | 'listening'
  | 'conversation'
  | 'image-match';

export interface QuizAttempt {
  id: string;
  date: string; // ISO
  type: ExerciseType | 'level-check' | 'conversation-quiz' | 'story-quiz';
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
  stories?: number;
}

export interface LevelUnlockState {
  A2: boolean;
  B1: boolean;
  'B1+': boolean;
  B2: boolean;
}

export interface LearningProgress {
  learnedIds: string[];
  favoriteIds: string[];
  reviewIds: string[];
  completedConversationIds: string[];
  completedStoryIds: string[];
  conversationQuizBest: Record<string, number>;
  storyQuizBest: Record<string, number>;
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
  | 'stories'
  | 'practice'
  | 'conversations'
  | 'saved';
