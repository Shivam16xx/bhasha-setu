import React from "react";
import { Modal } from "../common/Modal";
import { Button } from "../common/Button";
import { CheckCircle2, Clock, MessageSquare, BookOpen } from "lucide-react";
import { LanguageCode, SUPPORTED_LANGUAGES, SessionExchange } from "../../types";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirmSave: () => void;
  durationSeconds: number;
  exchanges: SessionExchange[];
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
}

export const EndSessionModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onConfirmSave,
  durationSeconds,
  exchanges,
  sourceLang,
  targetLang
}) => {
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}m ${remainder < 10 ? "0" : ""}${remainder}s`;
  };

  const src = SUPPORTED_LANGUAGES[sourceLang];
  const tgt = SUPPORTED_LANGUAGES[targetLang];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="End Classroom Session">
      <div className="space-y-6">
        <div className="text-center py-2">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="text-xl font-bold text-indigo-950">Session Completed!</h3>
          <p className="text-sm text-indigo-700/80 mt-1">
            Review your classroom translation summary before saving to your teaching history.
          </p>
        </div>

        {/* Metrics Box */}
        <div className="grid grid-cols-3 gap-3 bg-cream-100 p-4 rounded-2xl border border-warmborder text-center">
          <div>
            <Clock className="w-5 h-5 text-saffron-600 mx-auto mb-1" />
            <p className="text-xs text-indigo-600 font-semibold uppercase">Duration</p>
            <p className="text-base font-extrabold text-indigo-950">{formatTime(durationSeconds)}</p>
          </div>
          <div>
            <MessageSquare className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
            <p className="text-xs text-indigo-600 font-semibold uppercase">Exchanges</p>
            <p className="text-base font-extrabold text-indigo-950">{exchanges.length}</p>
          </div>
          <div>
            <BookOpen className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
            <p className="text-xs text-indigo-600 font-semibold uppercase">Bridge</p>
            <p className="text-xs font-bold text-indigo-950 truncate">
              {src?.flagHint} ↔ {tgt?.flagHint}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-warmborder">
          <Button variant="outline" size="md" onClick={onClose}>
            Resume Teaching
          </Button>
          <Button variant="primary" size="md" onClick={onConfirmSave}>
            Save to History
          </Button>
        </div>
      </div>
    </Modal>
  );
};
