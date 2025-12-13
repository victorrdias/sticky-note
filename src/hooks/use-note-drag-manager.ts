import { useState } from "react";
import { useTrashZone } from "./use-trash-zone";

export const useNoteDragManager = () => {
  const { trashZoneRef, isOverTrash, checkIfOverTrash, setIsOverTrash } =
    useTrashZone();
  const [currentDraggingId, setCurrentDraggingId] = useState<string | null>(
    null
  );

  const handleDragStart = (noteId: string) => {
    setCurrentDraggingId(noteId);
  };

  const handleDragMove = (
    position: { x: number; y: number },
    size: { width: number; height: number }
  ) => {
    checkIfOverTrash(position, size.width, size.height);
  };

  const handleDragEnd = () => {
    setCurrentDraggingId(null);
    setIsOverTrash(false);
  };

  const isNoteOverTrash = (noteId: string) => {
    return currentDraggingId === noteId && isOverTrash;
  };

  return {
    trashZoneRef,
    isOverTrash,
    currentDraggingId,
    isTrashVisible: currentDraggingId !== null,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    isNoteOverTrash,
  };
};
