import type { NoteType } from "../../types/note-type";
import { getStoredNotes, saveNotes } from "../../utils/local-storage-handlers";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const createNote = async (note: NoteType): Promise<NoteType> => {
  await delay(2000);

  const notes = getStoredNotes();
  notes.push(note);
  saveNotes(notes);
  return note;
};
