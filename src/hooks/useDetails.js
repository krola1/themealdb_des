import { useQuery } from "@tanstack/react-query";
import { fetchMealDetails } from "../api/theMealDB";

export const useDetails = (id) => {
  return useQuery({
    queryKey: ["details", id],
    queryFn: () => fetchMealDetails(id),
    enabled: !!id,
  });
};
