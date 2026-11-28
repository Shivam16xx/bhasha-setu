import React from "react";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { WifiOff, CheckCircle } from "lucide-react";

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="bg-amber-500 text-white px-4 py-2.5 text-sm font-medium shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <WifiOff className="w-4 h-4 flex-shrink-0 animate-bounce" />
          <span>
            <strong>Offline Mode Active:</strong> You are disconnected from the internet. All 24+ starter classroom lessons and your 50 most recent translation memories remain fully accessible offline.
          </span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 text-xs bg-amber-600/60 px-2.5 py-1 rounded-md">
          <CheckCircle className="w-3.5 h-3.5" /> IndexedDB Active
        </span>
      </div>
    </div>
  );
};
