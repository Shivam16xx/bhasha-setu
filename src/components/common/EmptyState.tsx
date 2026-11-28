import React from "react";
import { Button } from "./Button";
import { EmptyBoxIllustration } from "../illustrations/EmptyBoxIllustration";

interface Props {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  actionIcon?: React.ReactNode;
}

export const EmptyState: React.FC<Props> = ({
  title,
  description,
  actionText,
  onAction,
  actionIcon
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-white/70 border-2 border-dashed border-warmborder rounded-3xl">
      <EmptyBoxIllustration className="w-36 h-36 mb-4" />
      <h3 className="text-xl font-bold text-indigo-950 mb-2">{title}</h3>
      <p className="text-indigo-700/80 max-w-md text-sm sm:text-base mb-6">{description}</p>
      {actionText && onAction && (
        <Button variant="primary" size="md" onClick={onAction} leftIcon={actionIcon}>
          {actionText}
        </Button>
      )}
    </div>
  );
};
