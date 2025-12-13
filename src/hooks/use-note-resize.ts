import { useState, useRef, useEffect } from "react";
import type { NoteType } from "../types/note-type";

interface UseNoteResizeProps {
  note: NoteType;
  onUpdate: (id: string, updates: Partial<NoteType>) => void;
}

export const useNoteResize = ({ note, onUpdate }: UseNoteResizeProps) => {
  const [isResizing, setIsResizing] = useState(false);
  const sizeRef = useRef(note.size);
  const elementRef = useRef<HTMLDivElement | null>(null);
  const initialSizeRef = useRef({ width: 0, height: 0 });
  const startPosRef = useRef({ x: 0, y: 0 });

  // Keep size ref updated when not resizing
  useEffect(() => {
    if (!isResizing) {
      sizeRef.current = note.size;
    }
  }, [note.size, isResizing]);

  const handleResizeStart = (
    e: React.MouseEvent<HTMLDivElement>,
    element: HTMLDivElement
  ) => {
    e.stopPropagation();
    elementRef.current = element;

    setIsResizing(true);

    initialSizeRef.current = { ...note.size };
    startPosRef.current = {
      x: e.clientX,
      y: e.clientY,
    };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      // Calculate total delta from start position
      const deltaX = moveEvent.clientX - startPosRef.current.x;
      const deltaY = moveEvent.clientY - startPosRef.current.y;

      // Apply delta to initial size
      const newWidth = Math.max(150, initialSizeRef.current.width + deltaX);
      const newHeight = Math.max(150, initialSizeRef.current.height + deltaY);

      sizeRef.current = { width: newWidth, height: newHeight };

      if (elementRef.current) {
        elementRef.current.style.width = `${newWidth}px`;
        elementRef.current.style.height = `${newHeight}px`;
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      const finalSize = sizeRef.current;

      onUpdate(note.id, { size: finalSize });

      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  console.log("isResizing", isResizing);

  return {
    isResizing,
    handleResizeStart,
  };
};
