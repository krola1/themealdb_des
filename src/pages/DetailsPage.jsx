import { useParams } from "react-router-dom";

export default function DetailsPage() {
  const { mealID } = useParams();

  return (
    <>
      <h1>{mealID}</h1>
    </>
  );
}
