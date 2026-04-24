const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <h3>{recipe.strMeal}</h3>
    </div>
  );
};

export default RecipeCard;