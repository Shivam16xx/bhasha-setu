import React from "react";

export const BridgeConceptIllustration: React.FC<{ className?: string }> = ({ className = "w-full max-w-md h-auto" }) => {
  return (
    <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bridgeGrad" x1="50" y1="180" x2="450" y2="180" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F4A340" />
          <stop offset="0.5" stopColor="#FEDCAD" />
          <stop offset="1" stopColor="#2B3A67" />
        </linearGradient>
      </defs>

      {/* Left Bank (Teacher Language: Hindi/English) */}
      <path d="M0 200C60 200 80 230 110 260C130 280 140 320 140 320H0V200Z" fill="#F0F3FA" stroke="#2B3A67" strokeWidth="3" />
      <rect x="20" y="160" width="90" height="40" rx="8" fill="#2B3A67" />
      <text x="35" y="185" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="sans-serif">हिन्दी / English</text>

      {/* Right Bank (Student Mother Tongue: Kannada) */}
      <path d="M500 200C440 200 420 230 390 260C370 280 360 320 360 320H500V200Z" fill="#FFF8EC" stroke="#F4A340" strokeWidth="3" />
      <rect x="390" y="160" width="90" height="40" rx="8" fill="#F4A340" />
      <text x="415" y="185" fill="#FFFFFF" fontSize="15" fontWeight="bold" fontFamily="sans-serif">ಕನ್ನಡ</text>

      {/* River of Comprehension below */}
      <path d="M120 300C200 285 300 285 380 300L400 320H100L120 300Z" fill="#DEE4F4" opacity="0.6" />
      <path d="M160 310C220 305 280 305 340 310" stroke="#94A9DC" strokeWidth="2" strokeDasharray="8 8" />

      {/* The Setu (Arch Bridge) */}
      <path d="M90 200C170 120 330 120 410 200" stroke="#2B3A67" strokeWidth="12" strokeLinecap="round" />
      <path d="M100 206C175 132 325 132 400 206" stroke="#F4A340" strokeWidth="6" strokeLinecap="round" />

      {/* Vertical Bridge Support Cables */}
      <line x1="160" y1="160" x2="160" y2="240" stroke="#F4A340" strokeWidth="3" strokeDasharray="4 4" />
      <line x1="250" y1="138" x2="250" y2="240" stroke="#2B3A67" strokeWidth="4" />
      <line x1="340" y1="160" x2="340" y2="240" stroke="#F4A340" strokeWidth="3" strokeDasharray="4 4" />

      {/* Central Emblem: Sound Waves uniting */}
      <g transform="translate(225, 80)">
        <circle cx="25" cy="25" r="28" fill="#F4A340" />
        <path d="M18 25L24 19V31L18 25Z" fill="#FFFFFF" />
        <path d="M28 20C30 22 30 28 28 30" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M32 16C36 20 36 30 32 34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
};
