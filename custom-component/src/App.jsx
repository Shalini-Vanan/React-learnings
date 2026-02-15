import { Fragment } from 'react'
/**
Challenge: 

Part 2: 
- Add a `<header>` element with an `<img />` element with the image of the 
  React logo inside (src="react-logo.png") and make sure to set the 
  width to something more manageable so it doesn't take up the whole screen.
  Also, as always, you should include some alt text on the image.
- Add an `<h1>` with some text describing the page. (E.g. "Reasons
  I'm excited to learn React"). Place it above the ordered list, then wrap
  the `<h1>` and `<ol>` inside a `<main>` element to keep our semantic
  structure flowing well.
- Add a `<footer>` after the list that says: 
    "© 20xx <last name here> development. All rights reserved."
 */

// components look like functions that return JSX
function App() {

  // JSX code
  // return (
  //   <div>
  //     <header>
  //       <img src='src/assets/react.svg' width='60px' alt='React logo'></img>
  //     </header>
  //     <main>
  //       <h1>Reasons I'm excited to learn React</h1>
  //       <ol>
  //         <li>React is a popular library, so I will be able to fit in with all the coolest devs out there! 😎</li>
  //         <li>I am more likely to get a job as a front end developer if I know React</li>
  //       </ol>
  //       <footer>
  //         <small>© 2024 Shalini development. All rights reserved.</small>
  //       </footer>
  //     </main>
  //   </div>
  // )

  // instead of wrapping everything in a div, we can also use Fragment or empty angular brackets <> </>
  return (
    <Fragment>
      <header>
        <img src='src/assets/react.svg' width='60px' alt='React logo'></img>
      </header>
      <main>
        <h1>Reasons I'm excited to learn React</h1>
        <ol>
          <li>React is a popular library, so I will be able to fit in with all the coolest devs out there! 😎</li>
          <li>I am more likely to get a job as a front end developer if I know React</li>
        </ol>
        <footer>
          <small>© 2024 Shalini development. All rights reserved.</small>
        </footer>
      </main>
    </Fragment>
  )
}

export default App
