import { useState } from "react";
import { useMeal } from "../context/MealContext.jsx";
import { useNavigate } from "react-router-dom";
import Filter from "./Filter.jsx";

export default function Header() {
  const [text, setText] = useState("");
  const { setSearchQuery } = useMeal();
  const navigate = useNavigate();
  const onSearch = (e) => {
    e.preventDefault();
    setSearchQuery(text);
    setText("");
    navigate("/");
  };

  return (
    <>
      <header>
        <form onSubmit={onSearch} action="">
          <input
            type="text"
            placeholder="Search a meal"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button>Search</button>
        </form>
      </header>
      <Filter />
    </>
  );
}
