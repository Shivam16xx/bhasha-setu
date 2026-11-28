import React, { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Volume2, RotateCw, Sparkles } from "lucide-react";
import { LessonItem, LanguageCode } from "../../types";
import { FlashcardIllustration } from "../illustrations/FlashcardIllustration";

interface Props {
  items: LessonItem[];
  onExit: () => void;
  onPlayAudio: (text: string, lang: LanguageCode) => void;
}

export const FlashcardViewer: React.FC<Props> = ({ items, onExit, onPlayAudio }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentItem = items[currentIndex];

  const goNext = useCallback(() => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsFlipped(false);
    }
  }, [currentIndex, items.length]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setIsFlipped(false);
    }
  }, [currentIndex]);

  // Keyboard navigation support for tablet/laptop classroom use
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onExit();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setIsFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onExit, goNext, goPrev]);

  if (!currentItem) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#171E34] text-white flex flex-col justify-between p-4 sm:p-8 select-none">
      {/* Zero visible chrome top bar: only progress & Exit button */}
      <div className="flex items-center justify-between max-w-4xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <span className="text-sm sm:text-base font-bold text-saffron-400">
            Card {currentIndex + 1} of {items.length}
          </span>
          <div className="w-32 sm:w-48 h-2 bg-indigo-950 rounded-full overflow-hidden border border-indigo-800">
            <div
              className="h-full bg-saffron-500 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all touch-target"
        >
          <X className="w-5 h-5" />
          <span>Exit to Library</span>
        </button>
      </div>

      {/* Main Flashcard Interactive Stage */}
      <div className="max-w-xl w-full mx-auto my-auto py-4">
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="bg-white rounded-3xl p-8 sm:p-12 text-indigo-950 shadow-2xl border-4 border-saffron-400 cursor-pointer min-h-[380px] sm:min-h-[440px] flex flex-col justify-between items-center text-center transition-all duration-300 transform active:scale-[0.99]"
        >
          {/* Top card hint */}
          <div className="flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-indigo-500">
            <span>Class {currentItem.grade} • {currentItem.category}</span>
            <span className="flex items-center gap-1 text-saffron-600">
              <RotateCw className="w-3.5 h-3.5" />
              Tap to Flip
            </span>
          </div>

          {/* Flashcard Illustration */}
          <div className="my-3">
            <FlashcardIllustration iconName={currentItem.illustration} className="w-28 h-28 sm:w-36 sm:h-36" />
          </div>

          {!isFlipped ? (
            /* FRONT: Mother Tongue (Kannada) Presentation */
            <div className="space-y-2">
              <span className="text-xs font-bold text-saffron-700 uppercase bg-saffron-100 px-3 py-1 rounded-full">
                ಕನ್ನಡ (Kannada)
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-indigo-950 leading-tight">
                {currentItem.kannada.text}
              </h2>
              <p className="text-base sm:text-lg font-semibold text-amber-800">
                🗣 {currentItem.kannada.phonetic}
              </p>
            </div>
          ) : (
            /* BACK: Hindi & English Presentation */
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-700 uppercase bg-indigo-100 px-3 py-1 rounded-full">
                  हिन्दी (Hindi)
                </span>
                <h3 className="text-2xl sm:text-4xl font-black text-indigo-950">
                  {currentItem.hindi.text}
                </h3>
                <p className="text-sm font-semibold text-indigo-700">
                  🗣 {currentItem.hindi.phonetic}
                </p>
              </div>

              <div className="pt-2 border-t border-warmborder">
                <span className="text-xs font-bold text-gray-500 uppercase">English</span>
                <p className="text-xl sm:text-2xl font-bold text-indigo-900">
                  {currentItem.english.text}
                </p>
              </div>
            </div>
          )}

          {/* Big Audio Pronunciation Button for Class Presentation */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!isFlipped) {
                onPlayAudio(currentItem.kannada.text, "kn");
              } else {
                onPlayAudio(currentItem.hindi.text, "hi");
              }
            }}
            className="mt-4 px-6 py-3 rounded-2xl bg-saffron-500 hover:bg-saffron-600 text-white font-bold text-base shadow-lg flex items-center gap-2 touch-target-lg active:scale-95"
            title="Play Audio Aloud"
          >
            <Volume2 className="w-6 h-6" />
            <span>Hear Pronunciation</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation Controls: Large Touch Arrows */}
      <div className="flex items-center justify-between max-w-4xl w-full mx-auto">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-base disabled:opacity-30 disabled:pointer-events-none transition-all touch-target"
        >
          <ChevronLeft className="w-6 h-6" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <span className="text-xs text-indigo-300 hidden md:inline">
          Use Left/Right arrows or spacebar to flip
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={currentIndex === items.length - 1}
          className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-saffron-500 hover:bg-saffron-600 text-white font-bold text-base disabled:opacity-30 disabled:pointer-events-none transition-all touch-target shadow-lg"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
