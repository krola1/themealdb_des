import { useMeal } from "../context/MealContext";
import { useSearch } from "../hooks/useSearch.js";

import MealList from "../components/MealList.jsx";

export default function SearchPage() {
  const { searchQuery } = useMeal();
  console.log(searchQuery);

  const { data, isLoading } = useSearch(searchQuery);

  if (isLoading) return <h1>Loading....</h1>;
  if (!data) return <h1>No results found</h1>;

  console.log(data);
  return (
    <>
      <MealList data={data} />
    </>
  );
}
