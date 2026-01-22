import { useState } from "react";
import RecipeButton from "./components/RecipeButton";
import RecipeSteps from "./components/RecipeSteps";
import { fetchRecipe } from "./services/recipeService";

function App() {
  const [steps, setSteps] = useState([]);

  async function handleGetRecipe() {
    try {
      const data = await fetchRecipe();

      const instructions = data.meals[0].strInstructions;

      const stepsArray = instructions
        .split(".")
        .map(step => step.trim())
        .filter(step => step !== "");

      setSteps(stepsArray);
    } catch (error) {
      console.error(error);
      alert("Failed to load recipe");
    }
  }

  return (
    <div>
      <h1>Recipe App</h1>
      <RecipeButton onClick={handleGetRecipe} />
      <RecipeSteps steps={steps} />
    </div>
  );
}

export default App;