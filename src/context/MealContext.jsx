import { createContext, useContext, useState } from "react";

const MealContext = createContext(null);

export const MealProvider = ({ children }) => {
  const [meals, setMeals] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const value = { meals, searchQuery, setSearchQuery };
  return <MealContext.Provider value={value}>{children}</MealContext.Provider>;
};

export const useMeal = () => {
  const context = useContext(MealContext);

  if (!context) {
    throw new Error("UseMeal must be used within a provider");
  }
  return context;
};
