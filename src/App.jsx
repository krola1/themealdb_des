import { searchMeal } from "./api/theMealDB";

export default function App() {
  const test = searchMeal("arr");

  console.log(test);

  return (
    <>
      <h1>hei</h1>
    </>
  );
}
