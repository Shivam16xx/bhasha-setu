import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { useLesson } from "../contexts/LessonContext";
import { getCachedCount } from "../services/indexedDbService";
import { apiService } from "../services/apiService";
import { SessionSummary, LanguageCode, SUPPORTED_LANGUAGES } from "../types";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import {
  Mic,
  BookOpen,
  Bookmark,
  History,
  Sparkles,
  ArrowRight,
  School,
  WifiOff,
  Layers,
  Volume2,
  Clock
} from "lucide-react";

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { sourceLang, targetLang, swapLanguages } = useLanguage();
  const { savedLessonIds, startNewSession } = useLesson();
  const [cachedCount, setCachedCount] = useState<number>(0);
  const [recentSessions, setRecentSessions] = useState<SessionSummary[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getCachedCount().then(setCachedCount).catch(() => {});
    apiService
      .getSessions()
      .then((data) => setRecentSessions(data.slice(0, 3)))
      .catch(() => {});
  }, []);

  const sourceInfo = SUPPORTED_LANGUAGES[sourceLang];
  const targetInfo = SUPPORTED_LANGUAGES[targetLang];

  const handleStartLive = () => {
    startNewSession();
    navigate("/translate");
  };

  const dailyPhrases = [
    { en: "Please sit down", hi: "कृपया बैठ जाइए", kn: "ದಯವಿಟ್ಟು ಕುಳಿತುಕೊಳ್ಳಿ" },
    { en: "Open your notebook", hi: "अपनी कॉपी खोलिए", kn: "ನಿಮ್ಮ ನೋಟ್‌ಬುಕ್ ತೆರೆಯಿರಿ" },
    { en: "Listen carefully", hi: "ध्यान से सुनिए", kn: "ಗಮನವಿಟ್ಟು ಕೇಳಿ" },
    { en: "Drink water", hi: "पानी पी लीजिए", kn: "ನೀರು ಕುಡಿಯಿರಿ" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. WELCOME BANNER */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-saffron-400 uppercase tracking-wider">
            <School className="w-4 h-4 text-saffron-400" />
            <span>{user?.schoolName || "Government Primary School"} • {user?.district || "Karnataka"}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Namaskara, {user?.name || "Teacher"}!
          </h1>

          <p className="text-sm sm:text-base text-indigo-200 leading-relaxed">
            Your active classroom language bridge is set to{" "}
            <span className="font-bold text-white underline decoration-saffron-400">
              {sourceInfo?.name} ({sourceInfo?.nativeName})
            </span>{" "}
            ↔{" "}
            <span className="font-bold text-white underline decoration-saffron-400">
              {targetInfo?.name} ({targetInfo?.nativeName})
            </span>
            . Ready to bridge your students' mother tongue today?
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={handleStartLive}
              className="px-6 py-3 rounded-2xl bg-saffron-500 hover:bg-saffron-600 text-white font-black text-sm sm:text-base shadow-lg flex items-center gap-2.5 touch-target active:scale-95 transition-all"
            >
              <Mic className="w-5 h-5" />
              <span>Start Live Classroom Session</span>
            </button>

            <Link
              to="/library/flashcards"
              className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm flex items-center gap-2 touch-target transition-all"
            >
              <Layers className="w-4 h-4 text-saffron-300" />
              <span>Launch Flashcards Mode</span>
            </Link>
          </div>
        </div>

        {/* Decorative corner glow */}
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-saffron-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 2. STATS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 sm:p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-saffron-100 text-saffron-700 flex items-center justify-center font-bold">
            <Mic className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Live Bridge</p>
            <p className="text-sm sm:text-base font-extrabold text-indigo-950">
              {sourceInfo?.flagHint} ↔ {targetInfo?.flagHint}
            </p>
          </div>
        </Card>

        <Card className="p-4 sm:p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Saved Cards</p>
            <p className="text-xl sm:text-2xl font-black text-indigo-950">{savedLessonIds.length}</p>
          </div>
        </Card>

        <Card className="p-4 sm:p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <WifiOff className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Offline Cache</p>
            <p className="text-xl sm:text-2xl font-black text-indigo-950">{cachedCount} items</p>
          </div>
        </Card>

        <Card className="p-4 sm:p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cream-200 text-indigo-900 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Sessions Done</p>
            <p className="text-xl sm:text-2xl font-black text-indigo-950">
              {recentSessions.length > 0 ? recentSessions.length + 12 : 12}
            </p>
          </div>
        </Card>
      </div>

      {/* 3. QUICK NAVIGATION TILES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/translate" className="group">
          <Card hoverEffect className="h-full flex flex-col justify-between border-2 group-hover:border-saffron-400">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-saffron-500 text-white flex items-center justify-center shadow-md">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-indigo-950 group-hover:text-saffron-700 transition-colors">
                Live Speech Translation
              </h3>
              <p className="text-xs sm:text-sm text-indigo-700/80 leading-relaxed">
                Speak directly into your phone or tablet. Bhasha Setu gives instantaneous spoken audio and large script display in the child's mother tongue.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-saffron-600 gap-1.5">
              <span>Open live session</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        </Link>

        <Link to="/library" className="group">
          <Card hoverEffect className="h-full flex flex-col justify-between border-2 group-hover:border-indigo-400">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-indigo-950 group-hover:text-indigo-700 transition-colors">
                Content Library
              </h3>
              <p className="text-xs sm:text-sm text-indigo-700/80 leading-relaxed">
                Explore 24+ foundational vocabulary cards for Classes 1–5: Numbers, Classroom Rules, Greetings, and Basic Objects in 3 languages.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-indigo-700 gap-1.5">
              <span>Browse 24+ cards</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        </Link>

        <Link to="/library/saved" className="group">
          <Card hoverEffect className="h-full flex flex-col justify-between border-2 group-hover:border-amber-400">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-indigo-950 group-hover:text-amber-700 transition-colors">
                My Lesson Set ({savedLessonIds.length})
              </h3>
              <p className="text-xs sm:text-sm text-indigo-700/80 leading-relaxed">
                Curate your customized card playlist for today's lesson. Launch directly into full-screen Flashcard Mode to present to students.
              </p>
            </div>
            <div className="pt-4 flex items-center text-xs font-bold text-amber-700 gap-1.5">
              <span>View saved set</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        </Link>
      </div>

      {/* 4. ESSENTIAL DAILY PHRASES FOR TODAY */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-saffron-600" />
            <h3 className="text-lg font-bold text-indigo-950">
              Today's Recommended Classroom Phrases
            </h3>
          </div>
          <span className="text-xs font-semibold text-indigo-600">
            {sourceInfo?.name} ↔ {targetInfo?.name}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {dailyPhrases.map((phrase, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-cream-100 border border-warmborder flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-bold text-indigo-600 uppercase">
                  {phrase[sourceLang]}
                </p>
                <p className="text-base font-extrabold text-indigo-950 mt-1">
                  {phrase[targetLang]}
                </p>
              </div>
              <Link
                to="/translate"
                className="mt-3 text-[11px] font-bold text-saffron-700 hover:text-saffron-800 flex items-center gap-1"
              >
                <span>Use in Live Session</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
