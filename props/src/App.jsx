import Joke from "./components/Joke";
import jokesData from "./jokesData";

function App() {
  // return (
  //   <main>
  //     <Joke
  //       punchline={
  //         "It's hard to explain puns to kleptomaniacs because they always take things literally."
  //       }
  //       upvotes={10}
  //       isPun={true}
  //       comments={[
  //         { author: "", text: "", title: "" },
  //         { author: "", text: "", title: "" },
  //       ]}
  //     />
  //     <Joke
  //       setup="How did the hacker escape the police?"
  //       punchline="He just ransomware!"
  //       isPun={true}
  //     />
  //     <Joke
  //       setup="Why don't pirates travel on mountain roads?"
  //       punchline="Scurvy."
  //       isPun={true}
  //     />
  //     <Joke
  //       setup="Why do bees stay in the hive in the winter?"
  //       punchline="Swarm."
  //       isPun={true}
  //     />
  //     <Joke
  //       setup="What's the best thing about Switzerland?"
  //       punchline="I don't know, but the flag is a big plus!"
  //       isPun={false}
  //     />
  //   </main>
  // );

  // const ninjaTurtles = ["Donatello", "Michaelangelo", "Rafael", "Leonardo"]
  // return (
  //   <main>
  //       {ninjaTurtles}
  //   </main>
  // )

  let jokeElements = jokesData.map((joke) => {
    return <Joke key={joke.id} setup={joke.setup} punchline={joke.punchline} />;
  });
  return (
    <main>
      {jokeElements}
    </main>
  )
}

export default App;

/* <Joke
    punchline={
      "It's hard to explain puns to kleptomaniacs because they always take things literally."
    }
    upvotes={10}
    isPun={true}
    comments={[
      { author: "", text: "", title: "" },
      { author: "", text: "", title: "" },
    ]}
  /> 
  Note, here we pass non-string props within {}.
*/


// const ninjaTurtles = ["Donatello", "Michaelangelo", "Rafael", "Leonardo"]
// return (
//   <main>
//       {ninjaTurtles}
//   </main>
// )
// Note: When rendering an array directly in JSX, React will convert each element to a string and concatenate them.
    
/**
 * Challenge: manually turn this string array into an array of
 * JSX elements by surrounding each ninja turtle with an <h2> element
 */
// const ninjaTurtles = ["Donatello", "Michaelangelo", "Rafael", "Leonardo"]
// const turtleElements = ninjaTurtles.map(turtle => <h2>{turtle}</h2>)
// return (
//   <main>
//       {turtleElements}
//   </main>
// )
