import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateNote } from "../queries/update-note";
import type { NoteType } from "../../types/note-type";

interface UpdateNoteParams {
  id: string;
  updates: Partial<NoteType>;
}

export const useUpdateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["notes", "update"],
    mutationFn: ({ id, updates }: UpdateNoteParams) => updateNote(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
};
