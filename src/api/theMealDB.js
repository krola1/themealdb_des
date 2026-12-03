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

//https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772
export const fetchMealDetails = async (id) => {
  const res = await theMealDB.get("lookup.php", { params: { i: id } });
  return res.data;
};

// list categories:
// themealdb.com/api/json/v1/1/categories.php
export const fetchCategories = async () => {
  const res = await theMealDB.get("categories.php");
  return res.data;
};

//filter by category
//themealdb.com/api/json/v1/1/filter.php?c=Seafood
