import { Outlet } from "react-router-dom";
import { searchMeal } from "./api/theMealDB";
import Header from "./components/Header";
import MealList from "./components/MealList";

export default function App() {
  return (
    <>
      <Header />
      <Outlet />
      <MealList />
    </>
  );
}
