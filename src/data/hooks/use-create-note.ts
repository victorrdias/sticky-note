import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "../queries/create-note";
import type { NoteType } from "../../types/note-type";

export const useCreateNote = () => {
  const queryClient = useQueryClient();

  const options = {
    mutationKey: ["notes", "create"],
    mutationFn: (note: NoteType) => createNote(note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  };

  return useMutation(options);
};
