import { useState, useRef, useEffect } from "react";
import type { UseNoteDragType } from "../types/use-note-drag-type";

export const useNoteDrag = ({
  note,
  onUpdate,
  onDelete,
  handleDragStart,
  handleDragMove,
  handleDragEnd,
  isOverTrash,
}: UseNoteDragType) => {
  const [isDragging, setIsDragging] = useState(false);

  const positionRef = useRef(note.position);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const elementRef = useRef<HTMLDivElement | null>(null);
  const isOverTrashRef = useRef(isOverTrash);

  // This useEffect is used to get the ref to delete, without triggers a re-render when we dragging the card.
  useEffect(() => {
    isOverTrashRef.current = isOverTrash;
  }, [isOverTrash]);

  useEffect(() => {
    if (!isDragging) {
      positionRef.current = note.position;
    }
  }, [note.position, isDragging]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    // Prevent drag when clicking on textarea or resize handle
    const target = e.target as HTMLElement;
    if (
      target.tagName === "TEXTAREA" ||
      target.classList.contains("resize-handle")
    ) {
      return;
    }

    const element = e.currentTarget;
    elementRef.current = element;

    setIsDragging(true);
    dragOffsetRef.current = {
      x: e.clientX - note.position.x,
      y: e.clientY - note.position.y,
    };

    handleDragStart(note.id);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      //this is to prevent the note from being dragged out of the screen, that way we can respect the screen size without overflow to any side.
      const rawX = moveEvent.clientX - dragOffsetRef.current.x;
      const rawY = moveEvent.clientY - dragOffsetRef.current.y;

      const HEADER_HEIGHT = 64;
      const maxX = window.innerWidth - note.size.width;
      const maxY = window.innerHeight - HEADER_HEIGHT - note.size.height;

      const newPosition = {
        x: Math.max(0, Math.min(rawX, maxX)),
        y: Math.max(0, Math.min(rawY, maxY)),
      };

      positionRef.current = newPosition;

      if (elementRef.current) {
        elementRef.current.style.left = `${newPosition.x}px`;
        elementRef.current.style.top = `${newPosition.y}px`;
      }

      handleDragMove(newPosition, note.size);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      const finalPosition = positionRef.current;

      // Use ref to get the latet isOverTrash value
      if (isOverTrashRef.current) {
        onDelete(note.id);
      } else {
        onUpdate(note.id, { position: finalPosition });
      }

      handleDragEnd();

      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return {
    position: note.position,
    isDragging,
    handleMouseDown,
  };
};
