function RecipeSteps({ steps }) {
  if (!steps || steps.length === 0) {
    return <p>No recipe yet</p>;
  }

  return (
    <ol>
      {steps.map((step, index) => (
        <li key={index}>{step}</li>
      ))}
    </ol>
  );
}

export default RecipeSteps;
