import { useEffect, useState } from "react";

// useEffect hook runs only after the component has rendered. 
// It is used to perform side effects in function components, such as fetching data, 
// setting up subscriptions(web socket connections), or manually changing the DOM.

function App() {
  const [starWarsData, setStarWarsData] = useState({});
  const [count, setCount] = useState(1);

  console.log("Rendered!");

  /**
   * Challenge part 2:
   * Combine the "count" state with the request URL
   * so that pressing the "Get next character" button
   * will get a new character from the Star Wars API.
   * Remember to consider the dependencies array!
   */

  useEffect(
    function () {
      console.log("Effect ran");
      fetch(`https://swapi.dev/api/people/${count}`)
      .then((res) => res.json())
      .then(data => setStarWarsData(data))
    },[count], 
  );
  // 1. if we don't provide the second argument, the effect will run after every render,
  //    which can lead to performance issues and unintended consequences.
  // 2. if we use [0] here, the effect will run only once after the initial render, 
  //    and it will not run again on subsequent renders, even if the count state changes.
  // 3. if we use [count], the effect will run after the initial render and also every time the count state changes.
  //    This is because the effect will re-run whenever any of the dependencies in the array change.
  // 4. By providing an empty array as the second argument, we are telling React that this effect 
  //    does not depend on any state or props, and it should only run once after the initial render.

  return (
    <div>
      <h2>The count is {count}</h2>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Get next character
      </button>
      <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
    </div>
  );
}

export default App;

// useEffect quiz
// 1. In what way are React components meant to be "pure functions"
// - Given the same props or state, the component will always return
//   the same content, or UI
// - Rendering and re-rendering a component will never have any kind
//   of side effect on an outside system


// 2. What is a "side effect" in React? What are some examples?
// - Any code that affects or interacts with an outside system
// - local storage, API, websockets, DOM manipulation


// 3. What is NOT a "side effect" in React? Examples?
// - Anything that React is in charge of.
// - Maintaining state, keeping the UI in sync with data, 
//   rendering DOM elements


// 4. When does React run your useEffect function? When does it NOT run
//    the effect function?
// - As soon as the component renders for the first time
// - On every re-render of the component (assuming no dependencies array)
// - Will NOT run the effect when the values of the dependencies in the
//   array stay the same between renders


// 5. How would you explain what the "dependecies array" is?
// - Second parameter to the useEffect function
// - A way for React to know whether or not it should re-run the effect function