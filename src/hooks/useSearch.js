import { useQuery } from "@tanstack/react-query";
import { searchMeal } from "../api/theMealDB";

export const useSearch = (query) => {
  return useQuery({
    queryKey: ["search", query],
    queryFn: () => searchMeal(query),
    staleTime: 60_000,
    enabled: !!query,
  });
};
