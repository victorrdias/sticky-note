import type { NoteType } from "../../types/note-type";
import { getStoredNotes, saveNotes } from "../../utils/local-storage-handlers";

export const updateNote = async (
  id: string,
  updates: Partial<NoteType>
): Promise<NoteType> => {
  const notes = getStoredNotes();
  const index = notes.findIndex((note) => note.id === id);

  if (index === -1) {
    throw new Error(`Note with id ${id} not found`);
  }

  const updatedNote = { ...notes[index], ...updates };
  notes[index] = updatedNote;
  saveNotes(notes);
  return updatedNote;
};
