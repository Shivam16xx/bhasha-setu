import React, { createContext, useContext, useState, useEffect } from "react";
import { SessionExchange, SessionSummary } from "../types";

interface LessonContextType {
  savedLessonIds: string[];
  toggleSaveLesson: (id: string) => void;
  isLessonSaved: (id: string) => boolean;
  removeSavedLesson: (id: string) => void;
  activeExchanges: SessionExchange[];
  addExchange: (exchange: SessionExchange) => void;
  clearExchanges: () => void;
  sessionStartTime: number | null;
  startNewSession: () => void;
}

const LessonContext = createContext<LessonContextType | undefined>(undefined);

export const LessonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Pre-seed some default saved items so Flashcards mode and Saved Lessons work immediately!
  const [savedLessonIds, setSavedLessonIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("bhasha_saved_lessons");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
    return ["greet-1", "inst-1", "inst-3", "num-1", "num-2", "obj-1"];
  });

  const [activeExchanges, setActiveExchanges] = useState<SessionExchange[]>([]);
  const [sessionStartTime, setSessionStartTime] = useState<number | null>(Date.now());

  useEffect(() => {
    localStorage.setItem("bhasha_saved_lessons", JSON.stringify(savedLessonIds));
  }, [savedLessonIds]);

  const toggleSaveLesson = (id: string) => {
    setSavedLessonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isLessonSaved = (id: string) => savedLessonIds.includes(id);

  const removeSavedLesson = (id: string) => {
    setSavedLessonIds((prev) => prev.filter((item) => item !== id));
  };

  const addExchange = (exchange: SessionExchange) => {
    setActiveExchanges((prev) => [exchange, ...prev]);
  };

  const clearExchanges = () => {
    setActiveExchanges([]);
  };

  const startNewSession = () => {
    setActiveExchanges([]);
    setSessionStartTime(Date.now());
  };

  return (
    <LessonContext.Provider
      value={{
        savedLessonIds,
        toggleSaveLesson,
        isLessonSaved,
        removeSavedLesson,
        activeExchanges,
        addExchange,
        clearExchanges,
        sessionStartTime,
        startNewSession
      }}
    >
      {children}
    </LessonContext.Provider>
  );
};

export const useLesson = () => {
  const context = useContext(LessonContext);
  if (!context) throw new Error("useLesson must be used within a LessonProvider");
  return context;
};
