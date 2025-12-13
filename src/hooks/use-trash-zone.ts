import { useState, useRef } from "react";

interface Position {
  x: number;
  y: number;
}

export function useTrashZone() {
  const [isOverTrash, setIsOverTrash] = useState(false);
  const trashZoneRef = useRef<HTMLDivElement>(null);

  const checkIfOverTrash = (
    position: Position,
    noteWidth: number,
    noteHeight: number
  ): boolean => {
    if (!trashZoneRef.current) return false;

    const trashRect = trashZoneRef.current.getBoundingClientRect();
    const noteCenter = {
      x: position.x + noteWidth / 2,
      y: position.y + noteHeight / 2,
    };

    const isOver =
      noteCenter.x >= trashRect.left &&
      noteCenter.x <= trashRect.right &&
      noteCenter.y >= trashRect.top &&
      noteCenter.y <= trashRect.bottom;

    setIsOverTrash(isOver);
    return isOver;
  };

  return {
    trashZoneRef,
    isOverTrash,
    checkIfOverTrash,
    setIsOverTrash,
  };
}
