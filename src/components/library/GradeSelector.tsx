import React from "react";

interface Props {
  selectedGrade: number | "all";
  onSelectGrade: (grade: number | "all") => void;
}

export const GradeSelector: React.FC<Props> = ({ selectedGrade, onSelectGrade }) => {
  const grades: (number | "all")[] = ["all", 1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1 bg-white border border-warmborder p-1 rounded-xl shadow-sm">
      {grades.map((g) => {
        const isActive = selectedGrade === g;
        return (
          <button
            key={g}
            type="button"
            onClick={() => onSelectGrade(g)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all touch-target ${
              isActive
                ? "bg-saffron-500 text-white shadow-sm"
                : "text-indigo-800 hover:bg-cream-100"
            }`}
          >
            {g === "all" ? "All Grades" : `Class ${g}`}
          </button>
        );
      })}
    </div>
  );
};
