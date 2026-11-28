import React from "react";
import { Volume2, Clock, Check, Sparkles } from "lucide-react";
import { SessionExchange, LanguageCode, SUPPORTED_LANGUAGES } from "../../types";

interface Props {
  exchanges: SessionExchange[];
  onReplayAudio: (text: string, lang: LanguageCode) => void;
  isOpen?: boolean;
}

export const SessionHistoryDrawer: React.FC<Props> = ({ exchanges, onReplayAudio }) => {
  if (exchanges.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-warmborder p-6 text-center text-indigo-600/70 shadow-sm">
        <Clock className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
        <p className="font-semibold text-sm">No exchanges yet in this session</p>
        <p className="text-xs mt-1">Speak or type above to start logging classroom dialogue.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-warmborder shadow-warm p-5">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-warmborder">
        <h3 className="font-bold text-indigo-900 text-base flex items-center gap-2">
          <Clock className="w-4 h-4 text-saffron-600" />
          <span>Live Session Log ({exchanges.length} exchanges)</span>
        </h3>
        <span className="text-xs font-semibold text-saffron-700 bg-saffron-100 px-2.5 py-0.5 rounded-full">
          Active
        </span>
      </div>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {exchanges.map((item) => {
          const src = SUPPORTED_LANGUAGES[item.sourceLang];
          const tgt = SUPPORTED_LANGUAGES[item.targetLang];

          return (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-cream-100/70 border border-warmborder hover:border-indigo-300 transition-all text-sm"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-indigo-600/80 mb-1.5">
                <span>{item.timestamp}</span>
                <span>
                  {src?.name} → {tgt?.name}
                </span>
              </div>

              {/* Source Text */}
              <p className="text-indigo-900 font-medium text-sm mb-1">{item.sourceText}</p>

              {/* Target Text */}
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-warmborder/60">
                <div>
                  <p className="text-indigo-950 font-bold text-base">{item.translatedText}</p>
                  {item.phonetic && (
                    <p className="text-xs text-saffron-800 font-semibold">{item.phonetic}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onReplayAudio(item.translatedText, item.targetLang)}
                  className="p-2 rounded-lg bg-white border border-warmborder hover:bg-saffron-100 text-indigo-900 shadow-sm touch-target"
                  title="Listen again"
                >
                  <Volume2 className="w-4 h-4 text-saffron-700" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
