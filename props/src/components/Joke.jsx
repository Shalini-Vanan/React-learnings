/**
 * Challenge:
 * - Create state `isShown` (boolean, default to `false`)
 * - Add a button that toggles the value back and forth
 */
import React from "react";
function Joke(props) {
  const [isShown, setIsShown] = React.useState(false)
  
  function toggleShown() {
      setIsShown(prevShown => !prevShown)
  }
  /**
   * Only display the punchline paragraph if `isShown` is true
   */
  return (
      <div>
          {props.setup && <h3>{props.setup}</h3>}
          {isShown && <p>{props.punchline}</p>}
          <button onClick={toggleShown}>Show punchline</button>
          <hr />
      </div>
  )
}

// {props.setup && <p className="setup">Setup: {props.setup}</p>} 
// this line is conditional rendering. It checks if props.setup exists (is truthy).

// the above can be done like this too:
// {<p style={{display: props.setup ? "block" : "none"}} className="setup">Setup: {props.setup}</p>}

// {isShown && <p>{props.punchline}</p>} this is conditional rendering. 
// It checks if isShown is true, and if so, it renders the punchline.
// && : it works because in JavaScript, 
// if the first operand of && is true, the second operand is evaluated. 
// If the first operand is false, the second operand is not evaluated and the whole expression returns false.

export default Joke;
