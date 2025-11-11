// import React from "react";
// import "../styles/Components.css";

// export default function IngredientList({ recipes }) {
//   return (
//     <div className="ingredient-list">
//       {recipes.length === 0 && <p>No recipes yet 🍑</p>}
//       {recipes.map((recipe, index) => (
//         <div key={index} className="recipe-card">
//           <h3>{recipe.name}</h3>
//           {recipe.image && (
//             <img src={recipe.image} alt={recipe.name} className="recipe-img" />
//           )}
//           <p>Ingredients: {recipe.ingredients.join(", ")}</p>
//           <p>Cooking Time: {recipe.time}</p>
//           {recipe.link !== "#" && (
//             <a href={recipe.link} target="_blank" rel="noopener noreferrer">
//               View Recipe →
//             </a>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }


import React from "react";
import "../styles/Components.css";

export default function IngredientList({ recipes }) {
  return (
    <div className="ingredient-list">
      {recipes.map((recipe, idx) => (
        <div key={idx} className="recipe-card">
          <img src={recipe.image} alt={recipe.name} style={{ width: "100%", borderRadius: "12px" }} />
          <h3>{recipe.name}</h3>
          <p><strong>Ingredients:</strong> {recipe.ingredients.join(", ")}</p>
          <p><strong>Cooking Time:</strong> {recipe.time}</p>
          <a href={recipe.link} target="_blank" className="view-recipe">View Recipe →</a>
        </div>
      ))}
    </div>
  );
}

