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

    const trashPosition = trashZoneRef.current.getBoundingClientRect();

    const notePosition = {
      left: position.x,
      right: position.x + noteWidth,
      top: position.y,
      bottom: position.y + noteHeight,
    };

    const isOver =
      notePosition.right >= trashPosition.left &&
      notePosition.left <= trashPosition.right &&
      notePosition.bottom >= trashPosition.top &&
      notePosition.top <= trashPosition.bottom;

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
