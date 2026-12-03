import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../api/theMealDB";
import { useMeal } from "../context/MealContext";

export default function Filter() {
  const { categoryFilter, setCategoryFilter } = useMeal();

  const { data, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  if (isLoading) return null;
  console.log(data);

  return (
    <>
      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
      >
        <option value="all">All</option>
        {data.categories.map((category) => (
          <option key={category.idCategory} value={category.strCategory}>
            {category.strCategory}
          </option>
        ))}
      </select>
    </>
  );
}
