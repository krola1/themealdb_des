import { Link } from "react-router-dom";

import MealCard from "./MealCard.jsx";
import styles from "./MealList.module.css";
import { useMeal } from "../context/MealContext.jsx";

export default function MealList({ data }) {
  const { categoryFilter } = useMeal();

  const filteredMeals =
    categoryFilter === "all"
      ? data?.meals
      : data?.meals.filter((meal) => meal.strCategory === categoryFilter);

  if (categoryFilter.length === 0) return <h1>No results</h1>;
  return (
    <div className={styles.wrapper}>
      {filteredMeals?.map((meal) => (
        <Link key={meal.idMeal} to={`/details/${meal.idMeal}`}>
          <MealCard {...meal} />
        </Link>
      ))}
    </div>
  );
}
