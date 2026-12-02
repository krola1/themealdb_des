import { useState } from "react";
import { useMeal } from "../context/MealContext.jsx";

export default function Header() {
  const [text, setText] = useState("");
  const { setSearchQuery } = useMeal();

  const onSearch = (e) => {
    e.preventDefault();
    setSearchQuery(text);
    setText("");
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
    </>
  );
}
