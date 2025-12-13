import { saveNotes, getStoredNotes } from "../../utils/local-storage-handlers";

export const deleteNote = async (id: string): Promise<void> => {
  const notes = getStoredNotes();
  const filtered = notes.filter((note: { id: string }) => note.id !== id);
  saveNotes(filtered);
};
