interface ContextMenuProps {
  position: { x: number; y: number };
  onBringToFront: () => void;
  onSendToBack: () => void;
}

const ContextMenu = ({
  position,
  onBringToFront,
  onSendToBack,
}: ContextMenuProps) => {
  return (
    <div
      className="fixed bg-white rounded-lg shadow-xl border border-gray-200 py-1 min-w-[160px] z-9999"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <button
        onClick={onBringToFront}
        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-800 text-sm transition-colors flex items-center gap-2"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 11l5-5m0 0l5 5m-5-5v12"
          />
        </svg>
        Bring to Front
      </button>
      <button
        onClick={onSendToBack}
        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-800 text-sm transition-colors flex items-center gap-2"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 13l-5 5m0 0l-5-5m5 5V6"
          />
        </svg>
        Send to Back
      </button>
    </div>
  );
};

export default ContextMenu;
