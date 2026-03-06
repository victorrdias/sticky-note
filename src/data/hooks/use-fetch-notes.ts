import { useQuery } from "@tanstack/react-query";
import { getStoredNotes } from "../../utils/local-storage-handlers";

export const useFetchNotes = () => {
  return useQuery({
    queryKey: ["notes"],
    queryFn: getStoredNotes,
  });
};
