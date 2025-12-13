import type { NoteType } from "../../types/note-type";
import { getStoredNotes } from "../../utils/local-storage-handlers";
// const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchNotes = async (): Promise<NoteType[]> => {
  // await delay(2000);
  return getStoredNotes();
};
