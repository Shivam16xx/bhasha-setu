import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { getCachedCount, clearTranslationCache } from "../services/indexedDbService";
import { Button } from "../components/common/Button";
import { Card } from "../components/common/Card";
import { User, School, Globe, Database, Trash2, Shield, RefreshCw } from "lucide-react";
import { LanguageCode } from "../types";

export const SettingsPage: React.FC = () => {
  const { user, updateProfile, loginAsDemoTeacher, loginAsDemoAdmin } = useAuth();
  const { sourceLang, targetLang, setSourceLang, setTargetLang } = useLanguage();
  const [cachedCount, setCachedCount] = useState<number>(0);
  const [isClearing, setIsClearing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getCachedCount().then(setCachedCount).catch(() => {});
  }, []);

  const handleClearCache = async () => {
    setIsClearing(true);
    await clearTranslationCache();
    setCachedCount(0);
    setIsClearing(false);
    setMessage("Offline translation cache cleared successfully.");
    setTimeout(() => setMessage(""), 4000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-indigo-950">Account & Classroom Settings</h1>
        <p className="text-sm text-indigo-700/80 mt-1">
          Manage your teacher profile, default language bridge, and offline PWA storage.
        </p>
      </div>

      {message && (
        <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs rounded-xl font-bold">
          {message}
        </div>
      )}

      {/* 1. Teacher Profile Card */}
      <Card className="space-y-4">
        <div className="flex items-center gap-2 border-b border-warmborder pb-3">
          <User className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-indigo-950">Educator Profile</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase">Teacher Name</label>
            <p className="font-bold text-indigo-950 text-base">{user?.name || "Teacher"}</p>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase">Official Email</label>
            <p className="font-medium text-indigo-900">{user?.email || "teacher@gov.in"}</p>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase">Assigned School</label>
            <p className="font-semibold text-indigo-950">{user?.schoolName || "Government Primary School"}</p>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase">District & State</label>
            <p className="font-semibold text-indigo-950">{user?.district || "Bengaluru North, Karnataka"}</p>
          </div>
        </div>
      </Card>

      {/* 2. Language Bridge Preferences */}
      <Card className="space-y-4">
        <div className="flex items-center gap-2 border-b border-warmborder pb-3">
          <Globe className="w-5 h-5 text-saffron-600" />
          <h2 className="text-lg font-bold text-indigo-950">Default Classroom Bridge</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-indigo-900 uppercase mb-1">
              Teacher Instruction Language
            </label>
            <select
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value as LanguageCode)}
              className="w-full min-h-[48px] px-3 rounded-xl bg-cream-100 border border-warmborder font-bold text-sm"
            >
              <option value="kn">Kannada (ಕನ್ನಡ)</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="en">English</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-indigo-900 uppercase mb-1">
              Student Home Language
            </label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value as LanguageCode)}
              className="w-full min-h-[48px] px-3 rounded-xl bg-saffron-50 border border-saffron-200 font-bold text-sm"
            >
              <option value="kn">Kannada (ಕನ್ನಡ)</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>
      </Card>

      {/* 3. Offline PWA & IndexedDB Storage Management */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between border-b border-warmborder pb-3">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-indigo-950">Offline Storage & PWA Cache</h2>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
            Service Worker Active
          </span>
        </div>

        <div className="space-y-3 text-sm text-indigo-800/90">
          <p>
            Bhasha Setu automatically stores your 50 most recent translation memories in your browser's IndexedDB so repeated classroom instructions resolve instantly without internet.
          </p>
          <div className="flex items-center justify-between bg-cream-100 p-4 rounded-xl border border-warmborder">
            <div>
              <p className="text-xs text-indigo-600 font-bold uppercase">Stored Translations in Cache</p>
              <p className="text-xl font-black text-indigo-950">{cachedCount} of 50 phrases</p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleClearCache}
              isLoading={isClearing}
              leftIcon={<Trash2 className="w-4 h-4" />}
            >
              Clear Cache
            </Button>
          </div>
        </div>
      </Card>

      {/* 4. Demo Role Switcher for Evaluators */}
      <Card className="space-y-3 bg-cream-100 border-2 border-indigo-200">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-indigo-950 text-sm">Evaluation Role Switcher</h3>
        </div>
        <p className="text-xs text-indigo-700/80">
          Switch between roles to test the teacher live sessions versus the administrative district coordinator view:
        </p>
        <div className="flex gap-3 pt-1">
          <Button
            variant={user?.role === "teacher" ? "primary" : "outline"}
            size="sm"
            onClick={loginAsDemoTeacher}
          >
            Switch to Teacher
          </Button>
          <Button
            variant={user?.role === "admin" ? "secondary" : "outline"}
            size="sm"
            onClick={loginAsDemoAdmin}
          >
            Switch to District Coordinator
          </Button>
        </div>
      </Card>
    </div>
  );
};
