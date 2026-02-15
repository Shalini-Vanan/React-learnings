import React from "react";
import Count from "./Count";
/**
 * Challenge: 
 * Create state to track our count value (initial value is 0)
 * Don't forget to replace the hard-coded "0" with your new state
 */

/**
 * Challenge:
 * - Create a new component called `Count`
 *    - It should receive a prop called `number`, whose value
 *      is the current value of our count
 *    - Have the component render the h2.count element below
 *      and display the incoming prop `number`
 * - Replace the h2.count below with an instance of
 *   the new Count component, passing the correct value
 *   to its `number` prop.
 * - After doing this, everything should be working the
 *   same as before.
 */

function App() {
  // useState hook here, is used to create state variable 'count' with initial value 0,
  // the function 'setCount' is used to update the value of 'count', then the component re-renders to reflect the new state.
  let [count, setCount] = React.useState(0);

  /**
 * Note: if you ever need the old value of state
 * to help you determine the new value of state,
 * you should pass a callback function to your
 * state setter function instead of using
 * state directly. This callback function will
 * receive the old value of state as its parameter,
 * which you can then use to determine your new
 * value of state.
 */
  function decreaseCount() {
    // setCount(count - 1);
    setCount((prevCount) => prevCount - 1); 
    // in the above line, we are updating the state using the previous state value (prevCount) 
    // to ensure that we are always working with the most up-to-date state, 
    // especially when multiple state updates might be queued, if state is updated directly using 'count'
  }

  function increaseCount() {
    // setCount(count + 1);
    setCount((prevCount) => prevCount + 1);
  }

  return (
    <>
      <main className="container">
        <h1>How many times will Bob say "state" in this section?</h1>
        <div className="counter">
          <button className="minus" aria-label="Decrease count" onClick={decreaseCount}>
            –
          </button>
          <Count number={count}/>
          <button className="plus" aria-label="Increase count" onClick={increaseCount}>
            +
          </button>
        </div>
      </main>
    </>
  );
}

// Note: If the parent component rerenders due to a state change, then the child components get rerendered,
// irrespective of the usage of the state that was changed
export default App
