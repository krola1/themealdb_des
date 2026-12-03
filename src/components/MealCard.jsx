import styles from "./MealCard.module.css";

export default function MealCard({
  strMeal: title,
  strCategory: category,
  strMealThumb: mealImg,
}) {
  return (
    <div className={styles.wrapper}>
      <h2>{title}:</h2>
      <p>Category: {category}</p>
      <img className={styles.image} src={mealImg} alt={title} />
    </div>
  );
}
