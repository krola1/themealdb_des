import { Link } from "react-router-dom";
import { useMeal } from "../context/MealContext";
import { useSearch } from "../hooks/useSearch.js";
import MealCard from "./MealCard.jsx";
import styles from "./MealList.module.css";

export default function MealList() {
  const { searchQuery } = useMeal();
  console.log(searchQuery);

  const { data, isLoading } = useSearch(searchQuery);

  if (isLoading) return <h1>Loading....</h1>;
  if (!data) return <h1>No results found</h1>;

  console.log(data);

  return (
    <div className={styles.wrapper}>
      {data?.meals.map((meal) => (
        <Link key={meal.idMeal} to={`/details/${meal.idMeal}`}>
          <MealCard {...meal} />
        </Link>
      ))}
    </div>
  );
}
