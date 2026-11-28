export type LanguageCode = "kn" | "hi" | "en";

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  script: string;
  flagHint: string;
  voiceLangCode: string;
}

export const SUPPORTED_LANGUAGES: Record<LanguageCode, LanguageInfo> = {
  kn: {
    code: "kn",
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
    script: "Kannada",
    flagHint: "KA",
    voiceLangCode: "kn-IN"
  },
  hi: {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    script: "Devanagari",
    flagHint: "IN",
    voiceLangCode: "hi-IN"
  },
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    script: "Latin",
    flagHint: "EN",
    voiceLangCode: "en-IN"
  }
};

export type UserRole = "teacher" | "admin";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  schoolId?: string;
  schoolName?: string;
  district?: string;
  primaryLanguage: LanguageCode;
  targetLanguages: LanguageCode[];
  isOnboarded: boolean;
}

export interface School {
  id: string;
  name: string;
  district: string;
  state: string;
  udiseCode: string;
  totalTeachers?: number;
  activeGrades?: string;
}

export interface LessonPhrase {
  text: string;
  phonetic: string;
}

export interface LessonItem {
  id: string;
  category: "numbers" | "greetings" | "instructions" | "objects";
  grade: number; // 1 to 5
  english: LessonPhrase;
  hindi: LessonPhrase;
  kannada: LessonPhrase;
  illustration: string;
}

export interface SessionExchange {
  id: string;
  sourceText: string;
  translatedText: string;
  phonetic?: string;
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  timestamp: string;
  simplified?: boolean;
}

export interface SessionSummary {
  id: string;
  teacherId: string;
  teacherName: string;
  date: string;
  durationSeconds: number;
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  exchangesCount: number;
  topic?: string;
  exchanges: SessionExchange[];
}

export interface TranslationResult {
  translatedText: string;
  phonetic?: string;
  sourceText: string;
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  simplified: boolean;
  fromCache?: boolean;
  provider?: string;
}

export interface CachedTranslation {
  key: string;
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  sourceText: string;
  translatedText: string;
  phonetic?: string;
  timestamp: number;
}

export interface AdminAnalytics {
  activeTeachers: number;
  totalSchools: number;
  totalDistricts: number;
  totalExchanges: number;
  avgExchangesPerSession: number;
  languagePairs: { pair: string; percentage: number; count: number }[];
  topCategories: { category: string; usage: number; count: number }[];
  weeklySessions: { day: string; sessions: number; exchanges: number }[];
}

export interface TeacherRosterItem {
  id: string;
  name: string;
  email: string;
  schoolId: string;
  schoolName: string;
  district: string;
  primaryLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  registeredDate: string;
  lastActive: string;
  totalSessions: number;
  totalExchanges: number;
}

export interface LeadSubmission {
  fullName: string;
  designation: string;
  organization: string;
  district: string;
  state: string;
  schoolCount: string;
  email: string;
  phone: string;
  message: string;
}
