import { useMeal } from "../context/MealContext";
import { useSearch } from "../hooks/useSearch.js";

export default function MealList() {
  const { searchQuery } = useMeal();
  console.log(searchQuery);

  const { data, isLoading } = useSearch(searchQuery);

  if (isLoading) return <h1>Loading....</h1>;
  if (!data) return <h1>No results found</h1>;

  console.log(data);

  return (
    <>
      <h1>hei2</h1>
      {data?.meals.map((meal) => (
        <p key={meal.idMeal}>
          <p>{meal.strMeal}</p>
        </p>
      ))}
    </>
  );
}
