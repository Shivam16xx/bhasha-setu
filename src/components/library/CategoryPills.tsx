import React from "react";

export type LessonCategory = "all" | "instructions" | "greetings" | "numbers" | "objects";

interface Props {
  selected: LessonCategory;
  onSelect: (cat: LessonCategory) => void;
}

export const CategoryPills: React.FC<Props> = ({ selected, onSelect }) => {
  const categories: { id: LessonCategory; label: string; count: string }[] = [
    { id: "all", label: "All Categories", count: "24+" },
    { id: "instructions", label: "Classroom Instructions", count: "8" },
    { id: "greetings", label: "Greetings & Politeness", count: "6" },
    { id: "numbers", label: "Numbers & Counting", count: "7" },
    { id: "objects", label: "Basic Objects", count: "8" }
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((cat) => {
        const isActive = selected === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelect(cat.id)}
            className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all touch-target ${
              isActive
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-white border border-warmborder text-indigo-800 hover:bg-cream-200"
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`ml-2 text-xs px-2 py-0.5 rounded-full font-bold ${
                isActive ? "bg-saffron-500 text-white" : "bg-cream-200 text-indigo-900"
              }`}
            >
              {cat.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
