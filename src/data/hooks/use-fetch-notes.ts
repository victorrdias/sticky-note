import { useQuery } from "@tanstack/react-query";
import { fetchNotes } from "../queries/fetch-notes";

export const useFetchNotes = () => {
  const options = {
    queryKey: ["notes"],
    queryFn: fetchNotes,
  };

  return useQuery(options);
};
