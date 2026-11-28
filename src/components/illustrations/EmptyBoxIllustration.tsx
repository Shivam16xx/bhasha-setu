import React from "react";

export const EmptyBoxIllustration: React.FC<{ className?: string; title?: string }> = ({
  className = "w-48 h-48",
  title = "No items yet"
}) => {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="100" cy="100" r="80" fill="#FFF8EC" />
      {/* Box */}
      <rect x="55" y="75" width="90" height="70" rx="8" fill="#FEDCAD" stroke="#F4A340" strokeWidth="3" />
      <path d="M55 95H145" stroke="#F4A340" strokeWidth="2" />
      {/* Flaps */}
      <path d="M55 75L40 55H80L90 75" fill="#FEEFD6" stroke="#F4A340" strokeWidth="2" />
      <path d="M145 75L160 55H120L110 75" fill="#FEEFD6" stroke="#F4A340" strokeWidth="2" />
      {/* Sparkles */}
      <circle cx="100" cy="50" r="4" fill="#F4A340" />
      <path d="M140 40L145 48L140 56L135 48Z" fill="#2B3A67" />
      <path d="M60 40L65 48L60 56L55 48Z" fill="#2B3A67" />
    </svg>
  );
};
