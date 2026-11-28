import React from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  className = "",
  disabled,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-semibold transition-all duration-150 rounded-xl select-none focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";

  const sizeClasses: Record<ButtonSize, string> = {
    sm: "min-h-[44px] px-3.5 py-1.5 text-sm gap-1.5",
    md: "min-h-[48px] px-5 py-2.5 text-base gap-2", // 48px min touch target standard
    lg: "min-h-[56px] px-7 py-3 text-lg gap-2.5 rounded-2xl",
    icon: "min-h-[48px] min-w-[48px] p-2.5 rounded-xl"
  };

  const variantClasses: Record<ButtonVariant, string> = {
    // Primary actions use Amber/Saffron anchor color
    primary:
      "bg-saffron-500 text-white hover:bg-saffron-600 focus:ring-saffron-400 shadow-sm hover:shadow active:bg-saffron-700",
    // Secondary / navigational actions use Indigo-blue anchor color
    secondary:
      "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-400 shadow-sm hover:shadow active:bg-indigo-800",
    outline:
      "border-2 border-warmborder bg-white text-indigo-900 hover:bg-cream-100 hover:border-indigo-200 focus:ring-indigo-300",
    ghost:
      "bg-transparent text-indigo-800 hover:bg-cream-200/80 focus:ring-indigo-200",
    // Destructive actions use pure distinct Red
    destructive:
      "bg-destructivered text-white hover:bg-red-700 focus:ring-red-400 shadow-sm active:bg-red-800"
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : (
        leftIcon
      )}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
};
