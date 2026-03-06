import { useQuery } from "@tanstack/react-query";
import { getStoredTabs } from "../../utils/local-storage-handlers";

export const useFetchTabs = () => {
  return useQuery({
    queryKey: ["tabs"],
    queryFn: getStoredTabs,
  });
};
