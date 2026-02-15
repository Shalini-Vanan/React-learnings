import starFilled from "./assets/star-filled.png"
import starEmpty from "./assets/star-empty.png"

function Star(props) {
  return (
    <button
      onClick={props.toggleFavorite}
      aria-pressed={props.isFilled}
      aria-label={props.isFilled ? "Remove from favorites" : "Add to favorites"}
      className="favorite-button"
    >
      <img src={props.isFilled ? starFilled : starEmpty} alt={props.isFilled ? "filled star icon" : "empty star icon"} className="favorite" />
    </button>
  )
}

// Note: The child component (Star) is receiving the state value (isFavorite) and 
// the state updater function (toggleFavorite) as props from the parent component (ContactCard). 
// This allows the child component to both display the current state and update it 
// when the button is clicked, demonstrating how state can be lifted up and shared between components in React.


// In react, the data flow is unidirectional, meaning that data flows from parent components to child components through props.
// You can keep the data local if it is not needed by any other component, but if you want to share the data between components, 
// you need to lift the state up to the closest common ancestor of those components and pass the state down as props.
export default Star;