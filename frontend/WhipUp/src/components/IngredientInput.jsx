// import React, { useState } from "react";
// import "../styles/Components.css";

// export default function IngredientInput({ onSubmit }) {
//   const [ingredient, setIngredient] = useState("");
//   const [diet, setDiet] = useState("Vegetarian");
//   const [time, setTime] = useState("5");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (onSubmit) onSubmit(ingredient, diet, time);
//     setIngredient(""); // clear input after submit
//   };

//   return (
//     <form className="ingredient-input" onSubmit={handleSubmit}>
//       <input
//         type="text"
//         placeholder="Enter your ingredients (comma separated)"
//         value={ingredient}
//         onChange={(e) => setIngredient(e.target.value)}
//       />

//       <div className="dropdowns">
//         <select value={diet} onChange={(e) => setDiet(e.target.value)}>
//           <option>Vegetarian</option>
//           <option>Non-Vegetarian</option>
//           <option>Vegan</option>
//         </select>

//         <select value={time} onChange={(e) => setTime(e.target.value)}>
//           <option value="5">5 mins</option>
//           <option value="10">10 mins</option>
//           <option value="15">15 mins</option>
//         </select>
//       </div>

//       <button type="submit">Whip it! 🍓</button>
//     </form>
//   );
// }


import React, { useState } from "react";
import "../styles/Components.css";

export default function IngredientInput({ onSubmit }) {
  const [ingredient, setIngredient] = useState("");
  const [diet, setDiet] = useState("Vegetarian");
  const [time, setTime] = useState("5");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ingredient) return;
    onSubmit(ingredient, diet, time);
    setIngredient("");
  };

  return (
    <form className="ingredient-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter ingredients (comma separated)"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
      />

      <div className="dropdowns">
        <select value={diet} onChange={(e) => setDiet(e.target.value)}>
          <option>Vegetarian</option>
          <option>Vegan</option>
          <option>Non-Vegetarian</option>
        </select>

        <select value={time} onChange={(e) => setTime(e.target.value)}>
          <option value="5">5 mins</option>
          <option value="10">10 mins</option>
          <option value="15">15 mins</option>
        </select>
      </div>

      <button type="submit">Whip it! 🍰</button>
    </form>
  );
}
