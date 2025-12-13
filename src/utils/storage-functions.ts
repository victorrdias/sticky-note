import type { NoteType } from "../types/note-type";

export const STORAGE_KEY = "sticky-notes";

export const getStoredNotes = (): NoteType[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
};

export const saveNotes = (notes: NoteType[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};
