import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

export default function Results({ recipes }) {
  return (
    <div className="page-container">
      <header className="navbar">
        <Link to="/" className="back-link">← Back</Link>
        <h1>WhipIt!! 🍓</h1>
      </header>

      <div className="results-container">
        {recipes.length === 0 && <p>No recipes found 😢</p>}
        {recipes.map((recipe, index) => (
          <div key={index} className="recipe-card">
            <h3>{recipe.name}</h3>
            <p>Ingredients: {recipe.ingredients.join(", ")}</p>
            <p>Cooking Time: {recipe.time}</p>
            <a href={recipe.link} target="_blank">View Recipe →</a>
          </div>
        ))}
      </div>
    </div>
  );
}
