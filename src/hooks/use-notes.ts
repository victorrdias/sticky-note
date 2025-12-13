import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notesApi } from "../api/notes-api";
import type { NoteType } from "../types/note-type";
import type { CreateNoteFormData } from "../types/note-form-schema";

export function useNotes() {
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const {
    data: notes = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["notes"],
    queryFn: notesApi.fetchNotes,
  });

  const createNoteMutation = useMutation({
    mutationFn: notesApi.createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const updateNoteMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<NoteType> }) =>
      notesApi.updateNote(id, updates),
    onMutate: async ({ id, updates }) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] });
      const previousNotes = queryClient.getQueryData<NoteType[]>(["notes"]);

      queryClient.setQueryData<NoteType[]>(["notes"], (old = []) =>
        old.map((note) => (note.id === id ? { ...note, ...updates } : note))
      );

      return { previousNotes };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousNotes) {
        queryClient.setQueryData(["notes"], context.previousNotes);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn: notesApi.deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const createNote = (formData: CreateNoteFormData) => {
    const newNote: NoteType = {
      id: crypto.randomUUID(),
      position: { x: formData.x, y: formData.y },
      size: { width: formData.width, height: formData.height },
      content: formData.content || "",
      color: formData.color,
      zIndex: notes.length + 1,
    };

    createNoteMutation.mutate(newNote);
  };

  const updateNote = (id: string, updates: Partial<NoteType>) => {
    updateNoteMutation.mutate({ id, updates });
  };

  const deleteNote = (id: string) => {
    deleteNoteMutation.mutate(id);
  };

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  return {
    notes,
    isLoading,
    error,
    isFormOpen,
    createNote,
    updateNote,
    deleteNote,
    openForm,
    closeForm,
  };
}
