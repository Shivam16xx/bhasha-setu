import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiService } from "../services/apiService";
import { useLesson } from "../contexts/LessonContext";
import { useSpeechSynthesis } from "../hooks/useSpeechSynthesis";
import { LessonItem } from "../types";
import { VocabularyCard } from "../components/library/VocabularyCard";
import { EmptyState } from "../components/common/EmptyState";
import { Button } from "../components/common/Button";
import { Layers, Bookmark, Trash2, ArrowRight } from "lucide-react";

export const SavedLessonsPage: React.FC = () => {
  const [savedItems, setSavedItems] = useState<LessonItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { savedLessonIds, removeSavedLesson, toggleSaveLesson, isLessonSaved } = useLesson();
  const { speak, isSpeaking, activeText } = useSpeechSynthesis();
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoading(true);
    apiService
      .getLessons()
      .then((all) => {
        const filtered = all.filter((item) => savedLessonIds.includes(item.id));
        setSavedItems(filtered);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [savedLessonIds]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-warmborder pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-600 fill-amber-600" />
            <h1 className="text-3xl font-black text-indigo-950">My Lesson Set</h1>
          </div>
          <p className="text-sm text-indigo-700/80 mt-1">
            Your personalized card playlist for today's classroom teaching. Available 100% offline.
          </p>
        </div>

        {savedItems.length > 0 && (
          <div className="flex items-center gap-3">
            <Link to="/library/flashcards">
              <Button variant="primary" size="md" leftIcon={<Layers className="w-5 h-5" />}>
                Launch Flashcards ({savedItems.length})
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Content List or Empty State */}
      {savedItems.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-indigo-600 uppercase tracking-wider">
            <span>{savedItems.length} cards saved in playlist</span>
            <span className="text-emerald-700 font-semibold">Ready for presentation</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedItems.map((item) => (
              <div key={item.id} className="relative group">
                <VocabularyCard
                  item={item}
                  isSaved={true}
                  onToggleSave={toggleSaveLesson}
                  onPlayAudio={(text, lang) => speak(text, lang)}
                  isSpeaking={isSpeaking}
                  activeAudioText={activeText}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Empty State with custom illustration and CTA as strictly demanded by prompt */
        <EmptyState
          title="No Lesson Cards in Your Set Yet"
          description="Browse the Content Library to favorite numbers, greetings, and classroom instructions into your quick-access lesson set."
          actionText="Explore Content Library"
          onAction={() => navigate("/library")}
          actionIcon={<ArrowRight className="w-4 h-4" />}
        />
      )}
    </div>
  );
};
