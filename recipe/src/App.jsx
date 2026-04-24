import { useState } from "react";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";
import RecipeDetails from "./components/RecipeDetails";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const searchRecipes = async (input) => {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${input}`
  );
  const data = await res.json();
  setRecipes(data.meals || []);
};

  return (
    <div className="app">
      <h1>🍲 Recipe Finder</h1>

      <SearchBar onSearch={searchRecipes} />

      {selectedRecipe ? (
        <RecipeDetails recipe={selectedRecipe} goBack={() => setSelectedRecipe(null)} />
      ) : (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              onClick={() => setSelectedRecipe(recipe)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
