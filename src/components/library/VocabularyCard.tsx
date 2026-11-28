import React from "react";
import { Volume2, Bookmark, Sparkles } from "lucide-react";
import { LessonItem, LanguageCode } from "../../types";
import { FlashcardIllustration } from "../illustrations/FlashcardIllustration";

interface Props {
  item: LessonItem;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onPlayAudio: (text: string, lang: LanguageCode) => void;
  isSpeaking: boolean;
  activeAudioText: string | null;
}

export const VocabularyCard: React.FC<Props> = ({
  item,
  isSaved,
  onToggleSave,
  onPlayAudio,
  isSpeaking,
  activeAudioText
}) => {
  return (
    <div className="bg-white rounded-2xl border border-warmborder hover:border-saffron-300 shadow-warm hover:shadow-warm-lg p-5 flex flex-col justify-between transition-all duration-200">
      <div>
        {/* Card Header: Illustration + Badges */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <FlashcardIllustration iconName={item.illustration} className="w-14 h-14" />
            <div>
              <span className="text-[11px] font-bold text-saffron-700 bg-saffron-100 border border-saffron-200 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Class {item.grade}
              </span>
              <p className="text-xs text-indigo-500 font-semibold capitalize mt-1">
                {item.category}
              </p>
            </div>
          </div>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            className={`p-2.5 rounded-xl border transition-all touch-target ${
              isSaved
                ? "bg-amber-100 border-amber-400 text-amber-800"
                : "bg-cream-100 border-warmborder text-indigo-500 hover:text-amber-600 hover:bg-cream-200"
            }`}
            title={isSaved ? "Remove from My Lesson Set" : "Save to My Lesson Set"}
            aria-label="Bookmark lesson card"
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? "fill-amber-600" : ""}`} />
          </button>
        </div>

        {/* 3-Language Side-by-Side Content Display */}
        <div className="space-y-2.5">
          {/* 1. Kannada (Mother Tongue Anchor) */}
          <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-amber-800 uppercase">Kannada (ಕನ್ನಡ)</span>
              <p className="text-lg font-bold text-indigo-950">{item.kannada.text}</p>
              <p className="text-xs text-amber-700 font-medium">{item.kannada.phonetic}</p>
            </div>
            <button
              type="button"
              onClick={() => onPlayAudio(item.kannada.text, "kn")}
              className={`p-2 rounded-lg bg-white border border-amber-300 hover:bg-amber-100 text-amber-800 shadow-sm touch-target ${
                isSpeaking && activeAudioText === item.kannada.text ? "animate-pulse ring-2 ring-amber-400" : ""
              }`}
              title="Play Kannada audio"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          {/* 2. Hindi */}
          <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-indigo-800 uppercase">Hindi (हिन्दी)</span>
              <p className="text-lg font-bold text-indigo-950">{item.hindi.text}</p>
              <p className="text-xs text-indigo-700 font-medium">{item.hindi.phonetic}</p>
            </div>
            <button
              type="button"
              onClick={() => onPlayAudio(item.hindi.text, "hi")}
              className={`p-2 rounded-lg bg-white border border-indigo-300 hover:bg-indigo-100 text-indigo-800 shadow-sm touch-target ${
                isSpeaking && activeAudioText === item.hindi.text ? "animate-pulse ring-2 ring-indigo-400" : ""
              }`}
              title="Play Hindi audio"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          {/* 3. English */}
          <div className="p-2.5 rounded-xl bg-cream-100/80 border border-warmborder flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-indigo-700 uppercase">English</span>
              <p className="text-base font-bold text-indigo-950">{item.english.text}</p>
              <p className="text-xs text-indigo-600 font-medium">{item.english.phonetic}</p>
            </div>
            <button
              type="button"
              onClick={() => onPlayAudio(item.english.text, "en")}
              className={`p-2 rounded-lg bg-white border border-warmborder hover:bg-cream-200 text-indigo-800 shadow-sm touch-target ${
                isSpeaking && activeAudioText === item.english.text ? "animate-pulse ring-2 ring-indigo-400" : ""
              }`}
              title="Play English audio"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
