import React from "react";

interface Props {
  iconName: string;
  className?: string;
}

export const FlashcardIllustration: React.FC<Props> = ({ iconName, className = "w-24 h-24" }) => {
  switch (iconName) {
    case "number-1":
      return (
        <div className={`${className} rounded-2xl bg-amber-100 flex items-center justify-center font-bold text-amber-700 text-5xl shadow-inner border border-amber-200`}>
          1
        </div>
      );
    case "number-2":
      return (
        <div className={`${className} rounded-2xl bg-indigo-100 flex items-center justify-center font-bold text-indigo-700 text-5xl shadow-inner border border-indigo-200`}>
          2
        </div>
      );
    case "number-3":
      return (
        <div className={`${className} rounded-2xl bg-amber-100 flex items-center justify-center font-bold text-amber-700 text-5xl shadow-inner border border-amber-200`}>
          3
        </div>
      );
    case "number-4":
      return (
        <div className={`${className} rounded-2xl bg-indigo-100 flex items-center justify-center font-bold text-indigo-700 text-5xl shadow-inner border border-indigo-200`}>
          4
        </div>
      );
    case "number-5":
      return (
        <div className={`${className} rounded-2xl bg-amber-100 flex items-center justify-center font-bold text-amber-700 text-5xl shadow-inner border border-amber-200`}>
          5
        </div>
      );
    case "number-10":
      return (
        <div className={`${className} rounded-2xl bg-indigo-100 flex items-center justify-center font-bold text-indigo-700 text-4xl shadow-inner border border-indigo-200`}>
          10
        </div>
      );
    case "number-20":
      return (
        <div className={`${className} rounded-2xl bg-amber-100 flex items-center justify-center font-bold text-amber-700 text-4xl shadow-inner border border-amber-200`}>
          20
        </div>
      );
    case "sunrise":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <circle cx="32" cy="40" r="18" fill="#F4A340" />
          <path d="M32 12V20M14 26L20 30M50 26L44 30M10 44H54" stroke="#BA6512" strokeWidth="4" strokeLinecap="round" />
          <path d="M4 48H60" stroke="#2B3A67" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "folded-hands":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#FEEFD6" />
          {/* Namaste hands */}
          <path d="M26 18C28 16 32 16 34 18V46H26V18Z" fill="#F4A340" />
          <path d="M38 18C36 16 32 16 30 18V46H38V18Z" fill="#E08520" />
          <circle cx="32" cy="12" r="3" fill="#DC2626" />
        </svg>
      );
    case "smile":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <circle cx="32" cy="32" r="26" fill="#FEDCAD" stroke="#F4A340" strokeWidth="3" />
          <circle cx="23" cy="27" r="3" fill="#2B3A67" />
          <circle cx="41" cy="27" r="3" fill="#2B3A67" />
          <path d="M22 38C26 44 38 44 42 38" stroke="#2B3A67" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "door-open":
    case "welcome-mat":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect x="12" y="10" width="40" height="46" rx="4" stroke="#2B3A67" strokeWidth="3" fill="#FFF8EC" />
          <path d="M12 12L38 18V52L12 56V12Z" fill="#F4A340" stroke="#BA6512" strokeWidth="2" />
          <circle cx="32" cy="34" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    case "chair":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#F0F3FA" />
          {/* Chair back & seat */}
          <path d="M20 14V36H44V14" stroke="#2B3A67" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 36H48" stroke="#F4A340" strokeWidth="5" strokeLinecap="round" />
          <line x1="20" y1="36" x2="20" y2="52" stroke="#2B3A67" strokeWidth="4" strokeLinecap="round" />
          <line x1="44" y1="36" x2="44" y2="52" stroke="#2B3A67" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "book-open":
    case "book":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#FEEFD6" />
          <path d="M12 44C18 40 28 40 32 44C36 40 46 40 52 44V20C46 16 36 16 32 20C28 16 18 16 12 20V44Z" fill="#FFFFFF" stroke="#2B3A67" strokeWidth="3" strokeLinejoin="round" />
          <line x1="32" y1="20" x2="32" y2="44" stroke="#F4A340" strokeWidth="3" />
        </svg>
      );
    case "ear-listen":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#F0F3FA" />
          <path d="M30 16C22 16 18 22 18 28C18 36 24 38 24 44C24 48 20 48 20 48" stroke="#2B3A67" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 22C42 25 42 33 38 36" stroke="#F4A340" strokeWidth="3" strokeLinecap="round" />
          <path d="M44 16C50 22 50 38 44 44" stroke="#F4A340" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "hand-raised":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#FFF8EC" />
          <path d="M22 30V18C22 16 25 16 25 18V28M25 18C25 15 28 15 28 18V28M28 18C28 16 31 16 31 18V28M31 20C31 18 34 18 34 20V32M22 30C22 38 26 44 34 44H38C42 44 44 40 44 34V28" stroke="#F4A340" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "water-glass":
    case "water-drop":
    case "water":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#F0F3FA" />
          <path d="M32 14C32 14 18 30 18 38C18 46 24 52 32 52C40 52 46 46 46 38C46 30 32 14 32 14Z" fill="#94A9DC" stroke="#2B3A67" strokeWidth="3" />
          <circle cx="28" cy="38" r="3" fill="#FFFFFF" opacity="0.6" />
        </svg>
      );
    case "tree":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#FFF8EC" />
          <rect x="29" y="38" width="6" height="16" fill="#BA6512" rx="2" />
          <circle cx="32" cy="24" r="14" fill="#2E7D32" />
          <circle cx="24" cy="30" r="10" fill="#388E3C" />
          <circle cx="40" cy="30" r="10" fill="#388E3C" />
        </svg>
      );
    case "sun":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#FFF8EC" />
          <circle cx="32" cy="32" r="12" fill="#F4A340" />
          <path d="M32 10V16M32 48V54M10 32H16M48 32H54M17 17L22 22M42 42L47 47M17 47L22 42M42 22L47 17" stroke="#F4A340" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "pencil":
    case "pencil-writing":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#FEEFD6" />
          <path d="M44 14L50 20L24 46L16 48L18 40L44 14Z" fill="#F4A340" stroke="#BA6512" strokeWidth="2.5" />
          <path d="M40 18L46 24" stroke="#BA6512" strokeWidth="2" />
        </svg>
      );
    case "backpack":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#F0F3FA" />
          <rect x="18" y="20" width="28" height="34" rx="8" fill="#2B3A67" />
          <rect x="22" y="32" width="20" height="16" rx="4" fill="#F4A340" />
          <path d="M26 20V14C26 12 38 12 38 14V20" stroke="#2B3A67" strokeWidth="3" />
        </svg>
      );
    case "chalkboard":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#FEEFD6" />
          <rect x="12" y="16" width="40" height="28" rx="3" fill="#243329" stroke="#BA6512" strokeWidth="3" />
          <line x1="18" y1="24" x2="36" y2="24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="30" x2="30" y2="30" stroke="#F4A340" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "desk-table":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className}>
          <rect width="64" height="64" rx="16" fill="#F0F3FA" />
          <rect x="12" y="24" width="40" height="10" rx="3" fill="#D97706" />
          <line x1="18" y1="34" x2="18" y2="48" stroke="#BA6512" strokeWidth="4" strokeLinecap="round" />
          <line x1="46" y1="34" x2="46" y2="48" stroke="#BA6512" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <div className={`${className} rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 font-bold text-lg`}>
          {iconName.slice(0, 3).toUpperCase()}
        </div>
      );
  }
};
