import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiService } from "../services/apiService";
import { useLesson } from "../contexts/LessonContext";
import { useSpeechSynthesis } from "../hooks/useSpeechSynthesis";
import { LessonItem } from "../types";
import { FlashcardViewer } from "../components/flashcards/FlashcardViewer";

export const FlashcardModePage: React.FC = () => {
  const [lessons, setLessons] = useState<LessonItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { savedLessonIds } = useLesson();
  const { speak } = useSpeechSynthesis();
  const navigate = useNavigate();

  useEffect(() => {
    apiService
      .getLessons()
      .then((all) => {
        // If teacher has saved lesson items, prioritize presenting the saved set!
        if (savedLessonIds.length > 0) {
          const savedItems = all.filter((item) => savedLessonIds.includes(item.id));
          setLessons(savedItems.length > 0 ? savedItems : all);
        } else {
          setLessons(all);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, [savedLessonIds]);

  if (isLoading || lessons.length === 0) {
    return (
      <div className="fixed inset-0 bg-[#171E34] text-white flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-saffron-400 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-bold text-saffron-300">Loading Classroom Flashcards...</p>
        </div>
      </div>
    );
  }

  return (
    <FlashcardViewer
      items={lessons}
      onExit={() => navigate("/library")}
      onPlayAudio={(text, lang) => speak(text, lang)}
    />
  );
};
