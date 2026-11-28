import React from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";

interface Props {
  isListening: boolean;
  onClick: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}

export const MicButton: React.FC<Props> = ({
  isListening,
  onClick,
  disabled = false,
  ariaLabel = "Toggle microphone recording"
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="relative flex items-center justify-center">
        {/* Pulsing ring while recording */}
        {isListening && (
          <div className="absolute w-28 h-28 rounded-full bg-saffron-400/40 animate-mic-pulse pointer-events-none" />
        )}

        {/* The Dominant 80px Interactive Microphone Button (exceeds 64px requirement) */}
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-pressed={isListening}
          className={`relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 select-none focus:outline-none focus:ring-4 focus:ring-saffron-400/50 active:scale-95 disabled:opacity-50 touch-target-lg ${
            isListening
              ? "bg-saffron-600 text-white scale-105 shadow-saffron-glow"
              : "bg-saffron-500 hover:bg-saffron-600 text-white hover:scale-105 hover:shadow-2xl"
          }`}
        >
          {isListening ? (
            <div className="flex items-center justify-center">
              <Mic className="w-9 h-9 sm:w-11 sm:h-11 animate-pulse text-white" />
            </div>
          ) : (
            <Mic className="w-9 h-9 sm:w-11 sm:h-11 text-white" />
          )}
        </button>
      </div>

      <div className="text-center">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
            isListening
              ? "bg-red-100 text-red-700 animate-pulse border border-red-300"
              : "bg-cream-200 text-indigo-900 border border-warmborder"
          }`}
        >
          {isListening ? (
            <>
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
              Recording Speech (Listening...)
            </>
          ) : (
            <>Tap Microphone to Speak</>
          )}
        </span>
      </div>
    </div>
  );
};
