import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { apiService } from "../services/apiService";
import { LessonItem, LanguageCode } from "../types";
import { useLesson } from "../contexts/LessonContext";
import { useSpeechSynthesis } from "../hooks/useSpeechSynthesis";
import { VocabularyCard } from "../components/library/VocabularyCard";
import { CategoryPills, LessonCategory } from "../components/library/CategoryPills";
import { GradeSelector } from "../components/library/GradeSelector";
import { VocabularyCardSkeleton } from "../components/common/SkeletonLoader";
import { Button } from "../components/common/Button";
import { Search, Layers, Bookmark, Sparkles } from "lucide-react";

export const ContentLibraryPage: React.FC = () => {
  const [lessons, setLessons] = useState<LessonItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<LessonCategory>("all");
  const [selectedGrade, setSelectedGrade] = useState<number | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { savedLessonIds, toggleSaveLesson, isLessonSaved } = useLesson();
  const { speak, isSpeaking, activeText } = useSpeechSynthesis();

  useEffect(() => {
    setIsLoading(true);
    apiService
      .getLessons(selectedCategory === "all" ? undefined : selectedCategory, selectedGrade === "all" ? undefined : selectedGrade)
      .then((data) => {
        setLessons(data);
      })
      .catch((err) => console.error("Failed to load lessons:", err))
      .finally(() => setIsLoading(false));
  }, [selectedCategory, selectedGrade]);

  const filteredLessons = lessons.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.english.text.toLowerCase().includes(q) ||
      item.hindi.text.toLowerCase().includes(q) ||
      item.kannada.text.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header with Search and Flashcard Trigger */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-warmborder pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-saffron-700 bg-saffron-100 px-3 py-1 rounded-full uppercase tracking-wider">
              Classes 1–5 Pedagogy
            </span>
            <span className="text-xs text-indigo-500 font-semibold">24+ Starter Modules</span>
          </div>
          <h1 className="text-3xl font-black text-indigo-950 mt-1">
            Classroom Content Library
          </h1>
          <p className="text-sm text-indigo-700/80 mt-0.5">
            Pedagogically vetted vocabulary cards displayed simultaneously in Kannada, Hindi, and English with audio.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/library/saved">
            <Button variant="outline" size="md" leftIcon={<Bookmark className="w-4 h-4 text-amber-600" />}>
              My Lesson Set ({savedLessonIds.length})
            </Button>
          </Link>

          <Link to="/library/flashcards">
            <Button variant="primary" size="md" leftIcon={<Layers className="w-4 h-4" />}>
              Flashcard Mode
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search word in English, Hindi, or Kannada..."
            className="w-full min-h-[48px] pl-11 pr-4 rounded-xl bg-white border border-warmborder text-indigo-950 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 shadow-sm"
          />
        </div>

        {/* Category Pills & Grade Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CategoryPills selected={selectedCategory} onSelect={setSelectedCategory} />
          <GradeSelector selectedGrade={selectedGrade} onSelectGrade={setSelectedGrade} />
        </div>
      </div>

      {/* Grid of Vocabulary Cards with Skeleton Loading */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <VocabularyCardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredLessons.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((item) => (
            <VocabularyCard
              key={item.id}
              item={item}
              isSaved={isLessonSaved(item.id)}
              onToggleSave={toggleSaveLesson}
              onPlayAudio={(text, lang) => speak(text, lang)}
              isSpeaking={isSpeaking}
              activeAudioText={activeText}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-warmborder p-12 text-center text-indigo-700/80">
          <p className="text-lg font-bold">No lesson cards match your filter</p>
          <p className="text-sm mt-1">Try selecting "All Categories" or clearing your search term.</p>
        </div>
      )}
    </div>
  );
};
