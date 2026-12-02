//https://www.themealdb.com/api/json/v1/1/
//themealdb.com/api/json/v1/1/search.php?s=Arrabiata

import axios from "axios";

const theMealDB = axios.create({
  baseURL: "https://www.themealdb.com/api/json/v1/1/",
});

export const searchMeal = async (query) => {
  // const res = theMealDB.get(`search.php?s=${query}`);
  const res = await theMealDB.get("search.php", { params: { s: query } });
  return res.data;
};
