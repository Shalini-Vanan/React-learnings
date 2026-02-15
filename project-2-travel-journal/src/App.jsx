import Header from "./components/Header";
import Entry from "./components/Entry";
import entryData from "./data.js";
/**
 * Challenge: pass props to the Entry component to display
 * its data. See the `data.md` file for each prop name and its
 * value.
 * 
 * Then on the Entry component, receive and display the values
 * for those props. In the end, the page should look the same
 * as it does now, but without all the hard-coded data in the
 * component
 */


/**
 * Challenge:
 * - import the array of data from data.js
 * - map over the array to create an <Entry /> component
 *   for every item in the data array.
 * - display the array of Entry components in place of the current
 *   hard-coded <Entry /> instance.
 */
function App() {

  // const entries = entryData.map((entry) => {
  //   return (
  //     <Entry 
  //       key = {entry.id} // the key prop helps React identify which items have changed, are added, or are removed
  //       img = {entry.img}
  //       title = {entry.title}
  //       country = {entry.country}
  //       googleMapsLink = {entry.googleMapsLink}
  //       dates = {entry.dates}
  //       text = {entry.text}
  //     />
  //   )
  // });
  // no need to give individual props, we can send a single prop 'entry' as an object
  const entries = entryData.map((entry) => {
    return (
      <Entry 
        key = {entry.id}
        entry = {entry}
      />
    )
  });

  // we can also spread the entry object to pass all its properties as individual props
  // const entries = entryData.map((entry) => {
  //   return (
  //     <Entry 
  //       key = {entry.id}
  //       {...entry} // spread operator to pass all properties of entry as individual props
  //     />
  //   )
  // });
  // drawback of this approach is that it becomes less clear what props the Entry component is expecting
  return (
    <>
      <Header />
      {entries}
    </>
  )
}

export default App
