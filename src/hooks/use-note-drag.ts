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
    const element = e.currentTarget;
    elementRef.current = element;

    setIsDragging(true);
    dragOffsetRef.current = {
      x: e.clientX - note.position.x,
      y: e.clientY - note.position.y,
    };

    handleDragStart(note.id);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const newPosition = {
        x: moveEvent.clientX - dragOffsetRef.current.x,
        y: moveEvent.clientY - dragOffsetRef.current.y,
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

      // Use ref to get the latest isOverTrash value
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
