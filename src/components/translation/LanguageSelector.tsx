import React from "react";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import { LanguageCode, SUPPORTED_LANGUAGES } from "../../types";

interface Props {
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  onSourceChange: (lang: LanguageCode) => void;
  onTargetChange: (lang: LanguageCode) => void;
  onSwap: () => void;
}

export const LanguageSelector: React.FC<Props> = ({
  sourceLang,
  targetLang,
  onSourceChange,
  onTargetChange,
  onSwap
}) => {
  const languageOptions: LanguageCode[] = ["kn", "hi", "en"];

  return (
    <div className="bg-white rounded-2xl border border-warmborder shadow-sm p-3 sm:p-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        {/* Source Language Picker */}
        <div className="w-full sm:flex-1">
          <label className="block text-xs font-bold text-indigo-700 uppercase tracking-wider mb-1.5">
            Teacher Language (Speaking / Typing)
          </label>
          <select
            value={sourceLang}
            onChange={(e) => onSourceChange(e.target.value as LanguageCode)}
            aria-label="Select source language"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-cream-100/90 border border-warmborder text-indigo-950 font-bold text-base focus:ring-2 focus:ring-indigo-400 focus:outline-none cursor-pointer"
          >
            {languageOptions.map((code) => {
              const info = SUPPORTED_LANGUAGES[code];
              return (
                <option key={code} value={code}>
                  {info.name} ({info.nativeName})
                </option>
              );
            })}
          </select>
        </div>

        {/* Swap Button */}
        <div className="flex items-center justify-center pt-1 sm:pt-6">
          <button
            type="button"
            onClick={onSwap}
            aria-label="Swap language direction"
            className="w-12 h-12 rounded-xl bg-cream-200 hover:bg-saffron-100 hover:border-saffron-400 border border-warmborder text-indigo-800 flex items-center justify-center shadow-sm transition-all duration-150 active:scale-95 touch-target"
            title="Swap source and target languages"
          >
            <ArrowLeftRight className="w-5 h-5 text-indigo-900" />
          </button>
        </div>

        {/* Target Language Picker */}
        <div className="w-full sm:flex-1">
          <label className="block text-xs font-bold text-saffron-700 uppercase tracking-wider mb-1.5">
            Student Language (Output / Hearing)
          </label>
          <select
            value={targetLang}
            onChange={(e) => onTargetChange(e.target.value as LanguageCode)}
            aria-label="Select student target language"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-saffron-50/80 border border-saffron-200 text-indigo-950 font-bold text-base focus:ring-2 focus:ring-saffron-400 focus:outline-none cursor-pointer"
          >
            {languageOptions.map((code) => {
              const info = SUPPORTED_LANGUAGES[code];
              return (
                <option key={code} value={code}>
                  {info.name} ({info.nativeName})
                </option>
              );
            })}
          </select>
        </div>
      </div>
    </div>
  );
};
