import { useState, useRef, useEffect } from "react";
import type { UseNoteDragType } from "../types/use-note-drag-type";
import {
  calculatePosition,
  updateElementPosition,
} from "../utils/position-notes-handlers";

//Checks if the target element should block drag initiation
const shouldBlockDrag = (target: HTMLElement): boolean => {
  return (
    target.tagName === "TEXTAREA" || target.classList.contains("resize-handle")
  );
};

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
  const cleanupRef = useRef<(() => void) | null>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    isOverTrashRef.current = isOverTrash;
  }, [isOverTrash]);

  const createMouseMoveHandler = () => (moveEvent: MouseEvent) => {
    moveEvent.preventDefault();

    const newPosition = calculatePosition(
      moveEvent.clientX,
      moveEvent.clientY,
      dragOffsetRef.current,
      note.size.width,
      note.size.height
    );

    positionRef.current = newPosition;
    updateElementPosition(elementRef.current, newPosition);
    handleDragMove(newPosition, note.size);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldBlockDrag(e.target as HTMLElement)) {
      return;
    }

    // Prevent default browser behaviors
    e.preventDefault();

    // Initialize drag state
    const element = e.currentTarget;
    elementRef.current = element;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragOffsetRef.current = {
      x: e.clientX - note.position.x,
      y: e.clientY - note.position.y,
    };

    handleDragStart(note.id);

    const handleMouseMove = createMouseMoveHandler();

    const cleanup = () => {
      isDraggingRef.current = false;
      setIsDragging(false);

      const finalPosition = positionRef.current;

      if (isOverTrashRef.current) {
        onDelete(note.id);
      } else {
        onUpdate(note.id, { position: finalPosition });
      }

      handleDragEnd();

      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", cleanup);
      cleanupRef.current = null;
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", cleanup);

    cleanupRef.current = cleanup;
  };

  return {
    position: note.position,
    isDragging,
    handleMouseDown,
  };
};
