import { useState } from "react";
import { useFetchNotes } from "../data/hooks/use-fetch-notes";
import { useCreateNote } from "../data/hooks/use-create-note";
import { useUpdateNote } from "../data/hooks/use-update-note";
import { useDeleteNote } from "../data/hooks/use-delete-note";
import type { NoteType } from "../types/note-type";
import type { CreateNoteFormData } from "../types/note-form-schema";

export const useNotesActions = (activeTabId: string) => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const { data: allNotes = [], isLoading, error } = useFetchNotes();
  const notes = allNotes.filter((n) => n.tabId === activeTabId);

  const { mutate: createNoteMutation, isPending: isCreatingNote } =
    useCreateNote();
  const { mutate: updateNoteMutation } = useUpdateNote();
  const { mutate: deleteNoteMutation } = useDeleteNote();

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  const createNote = (formData: CreateNoteFormData) => {
    const newNote: NoteType = {
      id: crypto.randomUUID(),
      tabId: activeTabId,
      position: { x: formData.x, y: formData.y },
      size: { width: formData.width, height: formData.height },
      content: formData.content || "",
      color: formData.color,
      zIndex: notes.length + 1,
    };

    createNoteMutation(newNote, {
      onSuccess: () => {
        closeForm();
      },
    });
  };

  const updateNote = (id: string, updates: Partial<NoteType>) => {
    updateNoteMutation({ id, updates });
  };

  const deleteNote = (id: string) => {
    deleteNoteMutation(id);
  };

  const bringToFront = (id: string) => {
    const maxZIndex = Math.max(...allNotes.map((n) => n.zIndex), 0);
    updateNoteMutation({ id, updates: { zIndex: maxZIndex + 1 } });
  };

  const sendToBack = (id: string) => {
    const minZIndex = Math.min(...allNotes.map((n) => n.zIndex), 0);
    const newZIndex = Math.max(0, minZIndex - 1);
    updateNoteMutation({ id, updates: { zIndex: newZIndex } });
  };

  return {
    notes,
    isLoading,
    error,
    isFormOpen,
    isCreatingNote,
    createNote,
    updateNote,
    deleteNote,
    bringToFront,
    sendToBack,
    openForm,
    closeForm,
  };
};
