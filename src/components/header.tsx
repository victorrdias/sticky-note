import { useRef, useState } from "react";
import AddTabForm from "./add-tab-form";
import type { TabType } from "../types/tab-type";

interface HeaderProps {
  onCreateNote: () => void;
  tabs: TabType[];
  activeTabId: string;
  onAddTab: (name: string) => void;
  onSelectTab: (tabId: string) => void;
}

const Header = ({
  onCreateNote,
  tabs,
  activeTabId,
  onAddTab,
  onSelectTab,
}: HeaderProps) => {
  const [isAddTabFormOpen, setIsAddTabFormOpen] = useState(false);
  const tabsScrollRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const hasMovedRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const DRAG_THRESHOLD = 5;

  const handlePointerDown = (e: React.PointerEvent) => {
    const el = tabsScrollRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.clientX;
    scrollLeftRef.current = el.scrollLeft;
    el.style.cursor = "grabbing";
    el.style.userSelect = "none";
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const el = tabsScrollRef.current;
    if (!el) return;
    const walk = e.clientX - startXRef.current;
    if (!hasMovedRef.current && Math.abs(walk) > DRAG_THRESHOLD) {
      hasMovedRef.current = true;
    }
    if (hasMovedRef.current) {
      e.preventDefault();
      el.scrollLeft = scrollLeftRef.current - walk;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    const el = tabsScrollRef.current;
    if (el) {
      el.style.cursor = "grab";
      el.style.userSelect = "";
    }
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  const handlePointerLeave = () => {
    isDraggingRef.current = false;
    const el = tabsScrollRef.current;
    if (el) {
      el.style.cursor = "grab";
      el.style.userSelect = "";
    }
  };

  const handleTabClick = (tabId: string) => {
    if (!hasMovedRef.current) {
      onSelectTab(tabId);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 shadow-sm z-20 flex items-center px-4 gap-4">
      <div
        ref={tabsScrollRef}
        className="flex-1 min-w-0 overflow-x-hidden overflow-y-hidden flex items-center gap-1 cursor-grab touch-pan-x select-none"
        style={{ WebkitOverflowScrolling: "touch" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
      >
        {tabs.map((tab) => (
          <div
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`
              flex-shrink-0 px-4 py-2 rounded-t-lg cursor-pointer
              transition-colors border-b-2 -mb-px
              ${activeTabId === tab.id ? "bg-gray-100 border-gray-600 text-gray-900 font-medium" : "border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-800"}
            `}
          >
            <span className="truncate max-w-[120px] block">{tab.name}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={() => setIsAddTabFormOpen(true)}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2.5 rounded-lg shadow-sm hover:shadow transition-all font-medium flex items-center gap-2"
        >
          <span aria-hidden>+</span>
          Add Tab
        </button>
        <button
          onClick={onCreateNote}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2.5 rounded-lg shadow-sm hover:shadow transition-all font-medium flex items-center gap-2"
        >
          Add Note
        </button>
      </div>

      {isAddTabFormOpen && (
        <AddTabForm
          onClose={() => setIsAddTabFormOpen(false)}
          onSubmit={(name) => {
            onAddTab(name);
            setIsAddTabFormOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;
