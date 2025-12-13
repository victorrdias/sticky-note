import type { NoteType } from "../../types/note-type";
import { getStoredNotes } from "../../utils/local-storage-handlers";

export const fetchNotes = async (): Promise<NoteType[]> => {
  return getStoredNotes();
};
