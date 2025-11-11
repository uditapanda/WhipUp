import React, { useState } from "react";
import "../styles/Home.css";
import IngredientInput from "../components/IngredientInput";
import IngredientList from "../components/IngredientList";

export default function Home() {
  const [recipes, setRecipes] = useState([]);

  const handleRecipeSearch = async (ingredients, diet, time) => {
    const apiKey = import.meta.env.VITE_SPOON_KEY;
    const ingredientList = ingredients.split(",").join(",+");
    const url = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredientList}&number=10&apiKey=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      const detailedRecipes = await Promise.all(
        data.map(async (recipe) => {
          const infoUrl = `https://api.spoonacular.com/recipes/${recipe.id}/information?apiKey=${apiKey}`;
          const infoRes = await fetch(infoUrl);
          const infoData = await infoRes.json();

          // Estimate cooking time
          let timeEst = "Unknown";
          if (infoData.analyzedInstructions?.[0]?.steps) {
            const steps = infoData.analyzedInstructions[0].steps.length;
            if (steps <= 2) timeEst = "5 mins";
            else if (steps <= 4) timeEst = "10 mins";
            else if (steps <= 6) timeEst = "15 mins";
            else timeEst = "20+ mins";
          }

          return {
            name: infoData.title,
            ingredients: recipe.usedIngredients
              .map((i) => i.name)
              .concat(recipe.missedIngredients.map((i) => i.name)),
            time: timeEst,
            image: infoData.image,
            link: infoData.sourceUrl,
          };
        })
      );

      setRecipes(detailedRecipes);
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setRecipes([]);
    }
  };

  return (
    <div className="page-container">
      {/* Navbar */}
      <header className="navbar">
        <h1>WhipIt!! 🍓</h1>
      </header>

      {/* Hero */}
      <section className="hero-text">
        <h2>Cook cute, cook easy!</h2>
      </section>

      {/* Ingredient Form */}
      <IngredientInput onSubmit={handleRecipeSearch} />

      {/* Recipe Results */}
      {recipes.length > 0 && <IngredientList recipes={recipes} />}
    </div>
  );
}
