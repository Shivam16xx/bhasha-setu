import React from "react";

export const ClassroomHeroIllustration: React.FC<{ className?: string }> = ({ className = "w-full max-w-lg h-auto" }) => {
  return (
    <svg viewBox="0 0 600 420" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="warmBg" x1="0" y1="0" x2="600" y2="420" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF8EC" />
          <stop offset="1" stopColor="#F6F1E6" />
        </linearGradient>
        <linearGradient id="amberGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F4A340" />
          <stop offset="1" stopColor="#E08520" />
        </linearGradient>
        <linearGradient id="indigoGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2B3A67" />
          <stop offset="1" stopColor="#1E2849" />
        </linearGradient>
      </defs>

      {/* Classroom background wall */}
      <rect width="600" height="420" rx="24" fill="url(#warmBg)" />
      
      {/* Wooden floor panel */}
      <path d="M0 340H600V420H0V340Z" fill="#E8DEC8" />
      <line x1="0" y1="380" x2="600" y2="380" stroke="#DFD2B7" strokeWidth="2" strokeDasharray="12 12" />

      {/* Classroom Chalkboard */}
      <rect x="50" y="35" width="280" height="170" rx="12" fill="#243329" stroke="#9A7B56" strokeWidth="10" />
      {/* Chalkboard contents in 3 scripts */}
      <text x="75" y="80" fill="#F4A340" fontSize="18" fontWeight="bold" fontFamily="sans-serif">ಶುಭೋದಯ (Kannada)</text>
      <text x="75" y="115" fill="#FFFFFF" fontSize="18" fontWeight="bold" fontFamily="sans-serif">नमस्ते बच्चों (Hindi)</text>
      <text x="75" y="150" fill="#94A9DC" fontSize="18" fontWeight="bold" fontFamily="sans-serif">Good Morning! (English)</text>
      <path d="M75 168H270" stroke="#F4A340" strokeWidth="2" strokeDasharray="4 4" />

      {/* Teacher Character (Illustrated, respectful, stylized) */}
      <g transform="translate(370, 70)">
        {/* Hair bun */}
        <circle cx="95" cy="45" r="32" fill="#1C2642" />
        {/* Face */}
        <circle cx="85" cy="65" r="26" fill="#E09F67" />
        {/* Bindi */}
        <circle cx="85" cy="55" r="3" fill="#DC2626" />
        {/* Gentle smiling eye */}
        <path d="M77 65C79 68 83 68 85 65" stroke="#1C2642" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M89 65C91 68 95 68 97 65" stroke="#1C2642" strokeWidth="2.5" strokeLinecap="round" />
        {/* Smile */}
        <path d="M82 76C85 80 89 80 92 76" stroke="#1C2642" strokeWidth="2" strokeLinecap="round" />
        {/* Saree & Pallu (Indigo & Saffron) */}
        <path d="M60 110C60 95 110 95 110 110L125 280H45L60 110Z" fill="url(#indigoGrad)" />
        <path d="M62 105C80 120 95 160 100 280L125 280C125 180 110 100 62 105Z" fill="url(#amberGrad)" />
        {/* Arm holding tablet */}
        <path d="M60 130L20 160" stroke="#E09F67" strokeWidth="12" strokeLinecap="round" />
        {/* Tablet device with speech waves */}
        <rect x="0" y="145" width="40" height="55" rx="6" fill="#1C2642" stroke="#F4A340" strokeWidth="2" />
        <rect x="4" y="150" width="32" height="45" rx="4" fill="#FBF8F3" />
        <path d="M12 165H28M12 173H24M12 181H20" stroke="#F4A340" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Primary School Child 1 (Left desk, diverse illustrated student) */}
      <g transform="translate(100, 220)">
        {/* Student Desk */}
        <rect x="0" y="70" width="130" height="75" rx="8" fill="#BA6512" />
        <rect x="10" y="60" width="110" height="15" rx="4" fill="#D97706" />
        {/* Child head */}
        <circle cx="65" cy="25" r="22" fill="#CD7F32" />
        {/* Hair */}
        <path d="M43 25C43 10 87 10 87 25C80 14 50 14 43 25Z" fill="#171E34" />
        {/* Eyes & Smile */}
        <circle cx="58" cy="24" r="2" fill="#171E34" />
        <circle cx="72" cy="24" r="2" fill="#171E34" />
        <path d="M61 33C64 36 67 36 70 33" stroke="#171E34" strokeWidth="2" strokeLinecap="round" />
        {/* School uniform shirt */}
        <path d="M45 50C45 42 85 42 85 50L90 75H40L45 50Z" fill="#FBF8F3" stroke="#2B3A67" strokeWidth="2" />
        {/* Open notebook on desk */}
        <rect x="35" y="62" width="60" height="30" rx="3" fill="#FFFFFF" stroke="#94A9DC" strokeWidth="1.5" />
        <line x1="65" y1="62" x2="65" y2="92" stroke="#DFD2B7" strokeWidth="1.5" />
        {/* Speech balloon from child */}
        <g transform="translate(20, -55)">
          <rect x="0" y="0" width="85" height="32" rx="10" fill="#F4A340" />
          <polygon points="35,32 45,32 30,42" fill="#F4A340" />
          <text x="12" y="21" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">ಹೌದು ಗುರುಗಳೇ!</text>
        </g>
      </g>

      {/* Primary School Child 2 (Right desk) */}
      <g transform="translate(260, 225)">
        {/* Student Desk */}
        <rect x="0" y="65" width="130" height="75" rx="8" fill="#BA6512" />
        <rect x="10" y="55" width="110" height="15" rx="4" fill="#D97706" />
        {/* Child head */}
        <circle cx="65" cy="20" r="20" fill="#E09F67" />
        {/* Two braids hairstyle */}
        <circle cx="43" cy="22" r="7" fill="#171E34" />
        <circle cx="87" cy="22" r="7" fill="#171E34" />
        <path d="M45 20C45 8 85 8 85 20Z" fill="#171E34" />
        {/* Face */}
        <circle cx="59" cy="19" r="2" fill="#171E34" />
        <circle cx="71" cy="19" r="2" fill="#171E34" />
        <path d="M62 27C64 30 67 30 69 27" stroke="#171E34" strokeWidth="2" strokeLinecap="round" />
        {/* Uniform */}
        <path d="M48 44C48 38 82 38 82 44L86 65H44L48 44Z" fill="#FBF8F3" stroke="#2B3A67" strokeWidth="2" />
        {/* Pencil box */}
        <rect x="40" y="58" width="45" height="14" rx="3" fill="#2B3A67" />
        {/* Speech balloon */}
        <g transform="translate(25, -60)">
          <rect x="0" y="0" width="85" height="32" rx="10" fill="#2B3A67" />
          <polygon points="35,32 45,32 30,42" fill="#2B3A67" />
          <text x="14" y="21" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">समझ आया!</text>
        </g>
      </g>
    </svg>
  );
};
