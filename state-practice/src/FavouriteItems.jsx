import './favourite-items.css'
import { useState } from 'react'
export default function MyFavoriteThings() {
  /**
   * Challenge: Convert the code below to use an array
   * held in state instead of a local variable. Initialize 
   * the state array as an empty array
   * 
   * Don't worry about fixing `addFavoriteThing` quite yet.
   */
  const [myFavoriteThings, setMyFavouriteThings] = useState([]);
  const allFavoriteThings = ["💦🌹", "😺", "💡🫖", "🔥🧤", "🟤🎁", 
  "🐴", "🍎🥧", "🚪🔔", "🛷🔔", "🥩🍝"]
  const thingsElements = myFavoriteThings.map(thing => <p key={thing}>{thing}</p>)

  function addFavoriteThing() {
    // we return a new array that contains all the previous favorite things plus the next one from the allFavoriteThings array,
    // instead of modifying the existing state array directly, which is important for React to detect the change and re-render the component.
    setMyFavouriteThings(prevFavoriteThings => 
      [...prevFavoriteThings, allFavoriteThings[prevFavoriteThings.length]]
    );
  }
  
  return (
    <main>
      <button onClick={addFavoriteThing}>Add item</button>
      <section aria-live="polite">
        {thingsElements}
      </section>
    </main>
  )
}