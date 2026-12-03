import { useParams } from "react-router-dom";
import { useDetails } from "../hooks/useDetails";

export default function DetailsPage() {
  const { mealID } = useParams();
  const { data, isLoading, isError, error } = useDetails(mealID);

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1>Error: {error.message}</h1>;

  console.log(data);
  const {
    strMeal: title,
    strCategory: category,
    strMealThumb: mealImg,
  } = data.meals[0];

  return (
    <>
      <h1>{title}</h1>
      <img src={mealImg} alt={title} />
    </>
  );
}
