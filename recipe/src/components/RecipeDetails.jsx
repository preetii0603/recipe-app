import { useEffect, useState } from "react";

const RecipeDetails = ({ recipe, goBack }) => {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipe.idMeal}`)
      .then((res) => res.json())
      .then((data) => setDetails(data.meals[0]));
  }, [recipe]);

  if (!details) return <p>Loading...</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (details[`strIngredient${i}`]) {
      ingredients.push(
        `${details[`strIngredient${i}`]} - ${details[`strMeasure${i}`]}`
      );
    }
  }

  return (
    <div className="details">
      <button onClick={goBack}>⬅ Back</button>
      <h2>{details.strMeal}</h2>
      <img src={details.strMealThumb} alt={details.strMeal} />

      <h3>Ingredients</h3>
      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <p>{details.strInstructions}</p>
    </div>
  );
};

export default RecipeDetails;