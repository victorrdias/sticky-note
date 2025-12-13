import type { NoteType } from "../types/note-type";
import { getStoredNotes, saveNotes } from "../utils/storage-functions";

export const notesApi = {
  fetchNotes: async (): Promise<NoteType[]> => {
    return getStoredNotes();
  },

  createNote: async (note: NoteType): Promise<NoteType> => {
    const notes = getStoredNotes();
    notes.push(note);
    saveNotes(notes);
    return note;
  },

  updateNote: async (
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
  },

  deleteNote: async (id: string): Promise<void> => {
    const notes = getStoredNotes();
    const filtered = notes.filter((note) => note.id !== id);
    saveNotes(filtered);
  },
};
