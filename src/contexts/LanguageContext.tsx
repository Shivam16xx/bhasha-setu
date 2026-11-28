import React, { createContext, useContext, useState, useEffect } from "react";
import { LanguageCode, SUPPORTED_LANGUAGES, LanguageInfo } from "../types";
import i18n from "../i18n";

interface LanguageContextType {
  sourceLang: LanguageCode;
  targetLang: LanguageCode;
  uiLanguage: LanguageCode;
  sourceInfo: LanguageInfo;
  targetInfo: LanguageInfo;
  setSourceLang: (lang: LanguageCode) => void;
  setTargetLang: (lang: LanguageCode) => void;
  setUiLanguage: (lang: LanguageCode) => void;
  swapLanguages: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sourceLang, setSourceLangState] = useState<LanguageCode>(() => {
    return (localStorage.getItem("bhasha_source_lang") as LanguageCode) || "hi";
  });

  const [targetLang, setTargetLangState] = useState<LanguageCode>(() => {
    return (localStorage.getItem("bhasha_target_lang") as LanguageCode) || "kn";
  });

  const [uiLanguage, setUiLanguageState] = useState<LanguageCode>("en");

  const setSourceLang = (lang: LanguageCode) => {
    setSourceLangState(lang);
    localStorage.setItem("bhasha_source_lang", lang);
    if (lang === targetLang) {
      // Auto adjust target to another valid language
      const other = (["kn", "hi", "en"] as LanguageCode[]).find((l) => l !== lang) || "en";
      setTargetLangState(other);
      localStorage.setItem("bhasha_target_lang", other);
    }
  };

  const setTargetLang = (lang: LanguageCode) => {
    setTargetLangState(lang);
    localStorage.setItem("bhasha_target_lang", lang);
    if (lang === sourceLang) {
      const other = (["kn", "hi", "en"] as LanguageCode[]).find((l) => l !== lang) || "en";
      setSourceLangState(other);
      localStorage.setItem("bhasha_source_lang", other);
    }
  };

  const swapLanguages = () => {
    const prevSource = sourceLang;
    const prevTarget = targetLang;
    setSourceLangState(prevTarget);
    setTargetLangState(prevSource);
    localStorage.setItem("bhasha_source_lang", prevTarget);
    localStorage.setItem("bhasha_target_lang", prevSource);
  };

  const setUiLanguage = (lang: LanguageCode) => {
    setUiLanguageState(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        sourceLang,
        targetLang,
        uiLanguage,
        sourceInfo: SUPPORTED_LANGUAGES[sourceLang],
        targetInfo: SUPPORTED_LANGUAGES[targetLang],
        setSourceLang,
        setTargetLang,
        setUiLanguage,
        swapLanguages
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
};
