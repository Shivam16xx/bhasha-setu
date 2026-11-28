import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiService } from "../services/apiService";
import { useSpeechSynthesis } from "../hooks/useSpeechSynthesis";
import { SessionSummary, LanguageCode, SUPPORTED_LANGUAGES } from "../types";
import { EmptyState } from "../components/common/EmptyState";
import { Button } from "../components/common/Button";
import { Clock, MessageSquare, ChevronDown, ChevronUp, Volume2, Mic, Calendar, User } from "lucide-react";

export const SessionHistoryPage: React.FC = () => {
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { speak } = useSpeechSynthesis();
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoading(true);
    apiService
      .getSessions()
      .then((data) => {
        setSessions(data);
        if (data.length > 0) {
          setExpandedSessionId(data[0].id);
        }
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}m ${remainder < 10 ? "0" : ""}${remainder}s`;
  };

  const formatDate = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-warmborder pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-saffron-600" />
            <h1 className="text-3xl font-black text-indigo-950">Teaching Session History</h1>
          </div>
          <p className="text-sm text-indigo-700/80 mt-1">
            Review past classroom translation logs, timestamps, and replay spoken student responses.
          </p>
        </div>

        <Link to="/translate">
          <Button variant="primary" size="md" leftIcon={<Mic className="w-4 h-4" />}>
            Start New Session
          </Button>
        </Link>
      </div>

      {sessions.length > 0 ? (
        <div className="space-y-4">
          {sessions.map((sess) => {
            const isExpanded = expandedSessionId === sess.id;
            const src = SUPPORTED_LANGUAGES[sess.sourceLang];
            const tgt = SUPPORTED_LANGUAGES[sess.targetLang];

            return (
              <div
                key={sess.id}
                className="bg-white rounded-2xl border border-warmborder shadow-warm overflow-hidden transition-all"
              >
                {/* Session Header Row */}
                <div
                  onClick={() => setExpandedSessionId(isExpanded ? null : sess.id)}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-cream-100/50 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-saffron-800 bg-saffron-100 border border-saffron-200 px-2.5 py-0.5 rounded-full">
                        {src?.name} ↔ {tgt?.name}
                      </span>
                      <span className="text-xs text-indigo-500 font-semibold flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(sess.date)}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-indigo-950">
                      {sess.topic || "Classroom Conversation"}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 text-xs text-indigo-700 font-bold">
                    <div className="text-center sm:text-right">
                      <span className="text-gray-400 block text-[10px] uppercase font-semibold">Duration</span>
                      <span className="text-sm text-indigo-950">{formatDuration(sess.durationSeconds)}</span>
                    </div>
                    <div className="text-center sm:text-right">
                      <span className="text-gray-400 block text-[10px] uppercase font-semibold">Exchanges</span>
                      <span className="text-sm text-indigo-950">{sess.exchangesCount || sess.exchanges?.length || 0}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-cream-200 flex items-center justify-center text-indigo-800">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Session Transcript Drawer */}
                {isExpanded && (
                  <div className="p-5 bg-cream-100/60 border-t border-warmborder space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-indigo-700/80 uppercase tracking-wider pb-1">
                      <span>Full Classroom Transcript</span>
                      <span>Teacher: {sess.teacherName}</span>
                    </div>

                    {sess.exchanges && sess.exchanges.length > 0 ? (
                      <div className="space-y-2.5">
                        {sess.exchanges.map((ex, idx) => (
                          <div
                            key={ex.id || idx}
                            className="bg-white p-4 rounded-xl border border-warmborder shadow-sm flex items-start justify-between gap-4"
                          >
                            <div className="space-y-1 flex-1">
                              <div className="flex items-center gap-2 text-[11px] font-bold text-indigo-600">
                                <span>{ex.timestamp || `Exchange #${idx + 1}`}</span>
                                <span>•</span>
                                <span>Teacher Spoke</span>
                              </div>
                              <p className="text-sm font-semibold text-indigo-900">{ex.sourceText}</p>

                              <div className="pt-2 mt-1 border-t border-warmborder/60">
                                <span className="text-[11px] font-bold text-saffron-700 uppercase">
                                  Translated Output
                                </span>
                                <p className="text-base font-extrabold text-indigo-950">
                                  {ex.translatedText}
                                </p>
                                {ex.phonetic && (
                                  <p className="text-xs text-saffron-800 font-medium">{ex.phonetic}</p>
                                )}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => speak(ex.translatedText, sess.targetLang)}
                              className="p-2.5 rounded-xl bg-saffron-50 hover:bg-saffron-100 border border-saffron-300 text-saffron-700 shadow-sm touch-target"
                              title="Replay Spoken Audio"
                            >
                              <Volume2 className="w-5 h-5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-indigo-600 italic">No dialogue logged for this session.</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <EmptyState
          title="No Sessions Recorded Yet"
          description="Start your first live translation session with students to automatically log pedagogical exchanges and progress."
          actionText="Start First Live Session"
          onAction={() => navigate("/translate")}
          actionIcon={<Mic className="w-4 h-4" />}
        />
      )}
    </div>
  );
};
