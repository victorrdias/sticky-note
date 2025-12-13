import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateNote } from "../queries/update-note";
import type { NoteType } from "../../types/note-type";

interface UpdateNoteParams {
  id: string;
  updates: Partial<NoteType>;
}

export const useUpdateNote = () => {
  const queryClient = useQueryClient();

  const options = {
    mutationKey: ["notes", "update"],
    mutationFn: ({ id, updates }: UpdateNoteParams) => updateNote(id, updates),
    onMutate: async ({ id, updates }: UpdateNoteParams) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] });
      const previousNotes = queryClient.getQueryData<NoteType[]>(["notes"]);

      queryClient.setQueryData<NoteType[]>(["notes"], (old = []) =>
        old.map((note) => (note.id === id ? { ...note, ...updates } : note))
      );

      return { previousNotes };
    },
    onError: (
      _err: unknown,
      _variables: UpdateNoteParams,
      context: unknown
    ) => {
      if (
        context &&
        typeof context === "object" &&
        "previousNotes" in context
      ) {
        queryClient.setQueryData(["notes"], context.previousNotes);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  };

  return useMutation(options);
};
