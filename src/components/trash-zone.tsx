import { forwardRef } from "react";

interface TrashZoneProps {
  isActive: boolean;
  isVisible: boolean;
}

const TrashZone = forwardRef<HTMLDivElement, TrashZoneProps>(
  ({ isActive, isVisible }, ref) => {
    if (!isVisible) return null;

    return (
      <div
        ref={ref}
        className={`fixed bottom-8 left-8 px-8 py-6 rounded-lg border-2 border-dashed transition-all animate-in fade-in slide-in-from-bottom-4 ${
          isActive
            ? "bg-red-100 border-red-500 scale-110"
            : "bg-gray-200 border-gray-400"
        }`}
      >
        <div className="flex items-center gap-3">
          <svg
            className={`w-8 h-8 transition-colors ${
              isActive ? "text-red-600" : "text-gray-600"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          <span
            className={`text-lg font-medium transition-colors ${
              isActive ? "text-red-600" : "text-gray-700"
            }`}
          >
            {isActive ? "Drop to delete" : "Drag here to delete"}
          </span>
        </div>
      </div>
    );
  }
);

TrashZone.displayName = "TrashZone";

export default TrashZone;
