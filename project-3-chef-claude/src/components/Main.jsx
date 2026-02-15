import { useState, useRef, useEffect } from "react";
import IngredientsList from "./IngredientsList";
import ClaudeRecipe from "./ClaudeRecipe";
import { getRecipeFromChefClaude } from "../ai";
/**
 * Review Challenge:
 * Map over the list of ingredients and render them as list items
 *
 * Note: We're doing things a weird way here. Don't worry,
 * we're building up to learning the right way 🙂
 */

/**
 * Challenge:
 * Add an `onSubmit` event listener on the form. Have the function
 * simply console.log("Form submitted!") for now
 */

/**
 * Challenge:
 * Add the new ingredient to the array of ingredients. Also, add a
 * console.log(ingredients) after adding the ingredient, because
 * **warning**: you aren't going to see the page update!
 *
 * Hint: this is a one-liner solution, so don't overthink it 😅
 */

function Main() {
  const [ingredients, setIngredients] = useState([
    "all the main spices",
    "pasta",
    "ground beef",
    "tomato paste",
  ]);

  /**
   * Challenge: Update our app so that when the user enters a
   * new ingredient and submits the form, it adds that new
   * ingredient to our list!
   */

  /**
   * Challenge: use form action instead of onSubmit to
   * handle the data from the form
   */

  function handleSubmit(formData) {
    const newIngredient = formData.get("ingredient");
    if (!newIngredient) return;
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
    // console.log(newIngredient)
    // ingredients.push(newIngredient)
    // console.log(ingredients) // newIngredient will be added to the array, but the page won't update to show it!
  }
  // console.log(ingredientElements)

  // action attribute on form will call handleSubmit function with formData when the form is submitted,
  // and resets the form after submission, it also prevents the default form submission behavior,
  // which would cause a page reload. This allows us to handle the form data in our React component without refreshing the page.

  /**
   * Challenge:
   * Using conditional rendering, only render the new <section> IF
   * there are ingredients added to the list of ingredients.
   */

  /**
   * Challenge:
   * Only display the div.get-recipe-container if the ingredients list
   * has more than 3 items in it. (Fewer than that and it might not
   * give great results from the chef 🤖👩‍🍳)
   */

  /**
   * Challenge:
   * 1. Create a boolean state that, for now, will represent whether
   *    we've gotten a recipe back from the "chef". Default to `false`.
   *    Can call it `recipeShown`.
   * 2. Grab the markup in recipeCode.md and paste it below. This will
   *    be a placeholder for the content that will come back from the
   *    chef once we set up that feature.
   * 3. When the user clicks the "Get a recipe" button, flip the
   *    `recipeShown` state to true.
   * 4. Only display the recipe code content if `recipeShown` is true.
   */

  /**
   * Challenge: clean up our code!
   * Let's make a couple new components to make things a
   * little cleaner. (Notice: I'm not suggesting what we
   * have now is bad or wrong. I'm mostly finding an excuse
   * to get in some hands-on practice 🙂)
   * 
   * 1. Move the entire recipe <section> into its own
   *    ClaudeRecipe component
   * 2. Move the list of ingredients <section> into its
   *    own IngredientsList component.
   * 
   * While you're considering how to structure things, consider
   * where state is, think about if it makes sense or not to
   * move it somewhere else, how you'll communicate between
   * the parent/child components, etc.
   * 
   * The app should function as it currently does when you're
   * done, so there will likely be some extra work to be done
   * beyond what I've listed above.
   */

  /**
   * Challenge: Get a recipe from the AI!
   * 
   * This will be a bit harder of a challenge that will require you
   * to think critically and synthesize the skills you've been
   * learning and practicing up to this point.
   * 
   * We'll start with a mini-quiz:
   * 
   * 1. Think about where the recipe response should live and how you're
   *    going to make sure it doesn't disappear between each state change in
   *    the app. (I don't mean between refreshes of your mini-browser.
   *    You don't need to save this to localStorage or anything more permanent
   *    than in React's memory for now.)
   *    Store it in React state
   * 
   * 2. What action from the user should trigger getting the recipe?
   *    Clicking the "Get a recipe" button
   */

  /**
   * Challenge: Get a recipe from the AI!
   * 
   * This will be a bit harder of a challenge that will require you
   * to think critically and synthesize the skills you've been
   * learning and practicing up to this point.
   * 
   * Using either the `getRecipeFromChefClaude` function or the 
   * `getRecipeFromMistral` function, make it so that when the user
   * clicks "Get a recipe", the text response from the AI is displayed
   * in the <ClaudeRecipe> component.
   * 
   * For now, just have it render the raw markdown that the AI returns,
   * don't worry about making it look nice yet. (We're going to use a
   * package that will render the markdown for us soon.)
   */

  /**
   * Problem:
   * We want to scroll the "Ready for a recipe?" div into view
   * ONLY AFTER the ClaudeRecipe section is rendered to the page 
   * (i.e. when `recipe` is not an empty string). How can we do that?
   */
  const [recipe, setRecipe] = useState('');
  // useRef is a React hook that allows us to create a mutable reference that persists
  // across re-renders of the component. In this case, we're using it to create a reference 
  // to the recipe section of our app, which we can then use to scroll into view 
  // when we get a recipe back from the AI.
  const recipeSection = useRef(null);
  useEffect(() => {
    if (recipe !== '' && recipeSection.current) {
      recipeSection.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [recipe]) 
  // the above effect will run every time the `recipe` state changes, which means it will run after 
  // we get a recipe back from the AI and update the `recipe` state. This is where we can check if 
  // `recipe` is not an empty string and if `recipeSection.current` is not null, 
  // and then call `recipeSection.current.scrollIntoView()` to scroll the recipe section into view.

  /**
   * Challenge:
   * Add a new effect that calls `recipeSection.current.scrollIntoView()`
   * only if recipe is not an empty string and recipeSection.current is not null.
   * Think carefully about what value(s) you would want to include in
   * the dependencies array.
   */

  async function getRecipeFromClaudeAI() {
    let generatedRecipe = await getRecipeFromChefClaude(ingredients);
    setRecipe(generatedRecipe);
  }

  return (
    <main>
      <form action={handleSubmit} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>
      {ingredients.length > 0 && (
        <section>
          <IngredientsList ref={recipeSection} ingredients={ingredients} getRecipeFromClaudeAI={getRecipeFromClaudeAI} />
          {recipe && <ClaudeRecipe recipe={recipe} />}
        </section>
      )}
    </main>
  );
}

export default Main;
