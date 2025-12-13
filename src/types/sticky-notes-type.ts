import type { NoteType } from "./note-type";

export interface StickyNoteType {
  note: NoteType;
  onUpdate: (id: string, updates: Partial<NoteType>) => void;
  onDelete: (id: string) => void;
  onBringToFront: (id: string) => void;
  onSendToBack: (id: string) => void;
  handleDragStart: (noteId: string) => void;
  handleDragMove: (
    position: { x: number; y: number },
    size: { width: number; height: number }
  ) => void;
  handleDragEnd: () => void;
  isOverTrash: boolean;
}
