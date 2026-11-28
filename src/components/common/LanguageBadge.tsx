import React from "react";
import { LanguageCode, SUPPORTED_LANGUAGES } from "../../types";

interface Props {
  code: LanguageCode;
  showNative?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const LanguageBadge: React.FC<Props> = ({
  code,
  showNative = true,
  size = "md",
  className = ""
}) => {
  const info = SUPPORTED_LANGUAGES[code];
  if (!info) return null;

  const colorStyles: Record<LanguageCode, string> = {
    kn: "bg-amber-100 text-amber-900 border-amber-300",
    hi: "bg-indigo-100 text-indigo-900 border-indigo-300",
    en: "bg-emerald-100 text-emerald-900 border-emerald-300"
  };

  const sizeStyles = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
    lg: "text-base px-3 py-1.5 font-semibold"
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border font-medium ${colorStyles[code]} ${sizeStyles[size]} ${className}`}
    >
      <span>{info.name}</span>
      {showNative && <span className="opacity-75 font-normal">({info.nativeName})</span>}
    </span>
  );
};
