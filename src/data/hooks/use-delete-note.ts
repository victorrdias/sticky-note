import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "../queries/delete-note";

export const useDeleteNote = () => {
  const queryClient = useQueryClient();

  const options = {
    mutationKey: ["notes", "delete"],
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  };

  return useMutation(options);
};
