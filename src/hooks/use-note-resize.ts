import { useState, useRef } from "react";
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
  const cleanupRef = useRef<(() => void) | null>(null);
  const isResizingRef = useRef(false);

  // Keep size ref updated when not resizing
  // useEffect(() => {
  //   if (!isResizing) {
  //     sizeRef.current = note.size;
  //   }
  // }, [note.size, isResizing]);

  // Cleanup on unmount
  // useEffect(() => {
  //   return () => {
  //     if (cleanupRef.current) {
  //       cleanupRef.current();
  //     }
  //   };
  // }, []);

  const handleResizeStart = (
    e: React.MouseEvent<HTMLDivElement>,
    element: HTMLDivElement
  ) => {
    e.stopPropagation();
    e.preventDefault();

    // Prevent starting a new resize if already resizing
    if (isResizingRef.current) {
      return;
    }

    // Clean up any existing listeners (safety measure)
    if (cleanupRef.current) {
      cleanupRef.current();
    }

    elementRef.current = element;
    isResizingRef.current = true;
    setIsResizing(true);

    initialSizeRef.current = { ...note.size };
    startPosRef.current = {
      x: e.clientX,
      y: e.clientY,
    };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      moveEvent.preventDefault();

      // Calculate total delta from start position
      const deltaX = moveEvent.clientX - startPosRef.current.x;
      const deltaY = moveEvent.clientY - startPosRef.current.y;

      //this is to prevent the note from being dragged out of the screen, that way we can respect the screen size without overflow to any side.
      const rawWidth = initialSizeRef.current.width + deltaX;
      const rawHeight = initialSizeRef.current.height + deltaY;

      const HEADER_HEIGHT = 64;
      const maxWidth = window.innerWidth - note.position.x;
      const maxHeight = window.innerHeight - HEADER_HEIGHT - note.position.y;

      const newWidth = Math.max(150, Math.min(rawWidth, maxWidth));
      const newHeight = Math.max(150, Math.min(rawHeight, maxHeight));

      sizeRef.current = { width: newWidth, height: newHeight };

      if (elementRef.current) {
        elementRef.current.style.width = `${newWidth}px`;
        elementRef.current.style.height = `${newHeight}px`;
      }
    };

    const cleanup = () => {
      isResizingRef.current = false;
      setIsResizing(false);

      const finalSize = sizeRef.current;
      onUpdate(note.id, { size: finalSize });

      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", cleanup);
      cleanupRef.current = null;
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", cleanup);

    // Store cleanup function
    cleanupRef.current = cleanup;
  };

  return {
    isResizing,
    handleResizeStart,
  };
};
