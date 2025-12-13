import { useRef } from "react";
import { useNoteDrag } from "../hooks/use-note-drag";
import { useNoteResize } from "../hooks/use-note-resize";
import { useNoteEdit } from "../hooks/use-note-edit";
import { useContextMenu } from "../hooks/use-context-menu";
import { getTextColorClass } from "../utils/contrast-checker";
import ContextMenu from "./context-menu";
import type { StickyNoteType } from "../types/sticky-notes-type";

const StickyNote = ({
  note,
  onUpdate,
  onDelete,
  onBringToFront,
  onSendToBack,
  handleDragStart,
  handleDragMove,
  handleDragEnd,
  isOverTrash,
}: StickyNoteType) => {
  const noteRef = useRef<HTMLDivElement>(null);

  const {
    isOpen,
    position: menuPosition,
    handleContextMenu,
    closeMenu,
  } = useContextMenu();

  const { position, isDragging, handleMouseDown } = useNoteDrag({
    note,
    onUpdate,
    onDelete,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    isOverTrash,
  });

  const { isResizing, handleResizeStart } = useNoteResize({
    note,
    onUpdate,
  });

  const {
    isEditing,
    content,
    textareaRef,
    handleDoubleClick,
    handleChange,
    handleBlur,
    handleKeyDown,
  } = useNoteEdit({
    initialContent: note.content,
    onSave: (newContent) => {
      onUpdate(note.id, { content: newContent });
    },
  });

  const textColorClass = getTextColorClass(note.color);

  const handleBringToFront = () => {
    onBringToFront(note.id);
    closeMenu();
  };

  const handleSendToBack = () => {
    onSendToBack(note.id);
    closeMenu();
  };

  return (
    <>
      <div
        ref={noteRef}
        onMouseDown={handleMouseDown}
        onContextMenu={handleContextMenu}
        className="absolute rounded shadow-lg border-2 select-none transition-transform"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: `${note.size.width}px`,
          height: `${note.size.height}px`,
          backgroundColor: note.color,
          borderColor: `${note.color}dd`,
          zIndex: note.zIndex,
          cursor: isDragging ? "grabbing" : isResizing ? "se-resize" : "grab",
          opacity: isDragging ? 0.8 : 1,
          transform: isOverTrash ? "scale(0.9) rotate(-5deg)" : "scale(1)",
          boxShadow: isOverTrash
            ? "0 0 20px rgba(239, 68, 68, 0.5)"
            : "0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)",
        }}
      >
        <div
          className="flex items-center justify-between p-2 border-b"
          style={{ borderColor: `${note.color}cc` }}
        >
          <div
            className="w-5 h-5 rounded-full border"
            style={{
              backgroundColor: `${note.color}dd`,
              borderColor: `${note.color}99`,
            }}
          />
        </div>

        <div
          className="p-4 h-[calc(100%-44px)] overflow-auto"
          onDoubleClick={handleDoubleClick}
        >
          {isEditing ? (
            <textarea
              ref={textareaRef}
              value={content}
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              className={`w-full h-full text-sm whitespace-pre-wrap bg-transparent border-none outline-none resize-none ${textColorClass}`}
              placeholder="Type your note..."
            />
          ) : (
            <div
              className={`w-full h-full text-sm whitespace-pre-wrap ${textColorClass}`}
            >
              {note.content || "Double-click to edit..."}
            </div>
          )}
        </div>

        <div
          onMouseDown={(e) => {
            if (noteRef.current) {
              handleResizeStart(e, noteRef.current);
            }
          }}
          className="resize-handle absolute bottom-0 right-0 w-4 h-4 cursor-se-resize hover:bg-gray-400/20"
          style={{
            background:
              "linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.3) 50%)",
          }}
        />
      </div>

      {isOpen && (
        <ContextMenu
          position={menuPosition}
          onBringToFront={handleBringToFront}
          onSendToBack={handleSendToBack}
        />
      )}
    </>
  );
};

export default StickyNote;
