
function Pad({ color, on, id, toggle }) {
  /**
   * Challenge part 3:
   * Our buttons got turned off by default! Update the code
   * so if the button is "on", it has the className of "on".
   */

  /**
   * Challenge: Create state controlling whether
   * this pad is "on" or "off". Use the incoming
   * `props.on` to determine the initial state.
   * 
   * Create an event listener so when the pad is clicked,
   * it toggles from "on" to "off".
   * 
   * Goal: clicking each pad should toggle it on and off.
   */
  // this implementation causes two issues:
  // 1. the state of each pad is not preserved when the parent component re-renders, 
  //    because the state is local to the Pad component and is initialized with the incoming prop 'on' 
  //    every time the component mounts.
  // 2. if the parent component updates the 'on' prop for a pad, the Pad component 
  //    will not reflect that change because it only uses the initial value of 'on' to set its state
  //    and does not update it when the prop changes.

  // const [isOn, setIsOn] = React.useState(on); --- IGNORE ---

  // function togglePad() {
  //   setIsOn(prevIsOn => !prevIsOn); --- IGNORE ---
  // }

  return (
    <button style={{ backgroundColor: color }} className={on ? "on" : ""} onClick={() => toggle(id)}>
    </button>
  )
}

export default Pad;