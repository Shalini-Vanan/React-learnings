function App() {
  /**
   * Challenge: grab the employment status from the form and log it
   * to the console. (Remember to select one of the radios before submitting)
   * 
   * Note: This won't work the way you might expect quite yet!
   */
  // function signUp(formData) {
  //   const email = formData.get("email")
  //   const password = formData.get("password")
  //   const employmentStatus = formData.get("employmentStatus")
  //   const rolesInterested = formData.getAll("rolesInterested") // getAll is used to get all values of a checkbox group
  //   const favColor = formData.get("favColor")
  //   console.log(email, password, employmentStatus, rolesInterested, favColor)
  // }

  function signUp(formData) {
    const data = Object.fromEntries(formData) // Object.fromEntries is used to convert a FormData object into a regular object
    // However, this won't work for checkboxes because they can have multiple values. We need to use getAll to get all values of the checkbox group.
    const interestedRoles = formData.getAll("rolesInterested")
    const allData = {
      ...data,
      interestedRoles
    }
    console.log(allData)
  }

  // Form actions
  // 1. method attribute (GET, POST, etc.) is used to specify the HTTP method to use when submitting the form data.
  //    Default is GET.
  // 2. action attribute is used to specify the function that will handle the form submission.
  //    Default is the current page.

  // defaultValue is used to set the initial value of an input field in uncontrolled components.
  // htmlFor is used to associate a label with an input field. It should match the id of the input field.
  // the name attribute is used to specify the name of the input field, which is used to identify the form data when it is submitted.
  return (
    <section>
      <h1>Signup form</h1>
      <form action={signUp}>

        <label htmlFor="email">Email:</label>
        <input id="email" defaultValue="joe@schmoe.com" type="email" name="email" placeholder="joe@schmoe.com" />

        <label htmlFor="password">Password:</label>
        <input id="password" defaultValue="password123" type="password" name="password" />

        <label htmlFor="description">Description:</label>
        <textarea id="description" name="description"></textarea>
        
        <fieldset>
          <legend>Employment Status:</legend>
          <label>
            <input type="radio" name="employmentStatus" value="unemployed"/>
              Unemployed
          </label>
            <label>
              <input type="radio" name="employmentStatus" value="part-time" />
              Part-time
          </label>
            <label>
              <input type="radio" name="employmentStatus" value="full-time" defaultChecked={true} />
              Full-time
          </label>
        </fieldset>

        <fieldset>
          <legend>Roles interested:</legend>
          <label>
            <input type="checkbox" name="rolesInterested" value="Backend"/>
              Backend
          </label>
            <label>
              <input type="checkbox" name="rolesInterested" value="Frontend" />
              Frontend
          </label>
            <label>
              <input type="checkbox" name="rolesInterested" value="Full-stack" defaultChecked={true} />
              Full-stack
          </label>
        </fieldset>



        <label htmlFor="favColor">What is your favorite color?</label>
        <select id="favColor" name="favColor" defaultValue="" required>
          <option value="" disabled>-- Choose a color --</option>
          <option value="red">Red</option>
          <option value="orange">Orange</option>
          <option value="yellow">Yellow</option>
          <option value="green">Green</option>
          <option value="blue">Blue</option>
          <option value="indigo">Indigo</option>
          <option value="violet">Violet</option>
        </select>
        
        <button>Submit</button>

      </form>
    </section>
  )
}

export default App
