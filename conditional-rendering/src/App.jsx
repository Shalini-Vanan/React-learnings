import React from "react"

function App() {
  // const [unreadMessages, setUnreadMessages] = React.useState([])
  
  /**
   * Challenge:
   * If there are 0 unread messages, display a paragraph that says "You
   * have no unread messages". (So, the logic will be the opposite of
   * what we have for the h1)
   */
  
  // return (
  //   <div>
  //     {
  //       unreadMessages.length > 0 && 
  //       <h1>You have {unreadMessages.length} unread messages!</h1>
  //     }
  //     {
  //       unreadMessages.length > 0 && 
  //       <h1>You have {unreadMessages.length} unread messages!</h1>
  //     }
  //     {
  //       unreadMessages.length &&
  //       <p>You have no unread messages.</p>
  //     }
  //   </div>
  // )

  const [messages, setMessages] = React.useState(['a'])
  let displayText;
  /**
   * Challenge:
   * - If there are no unread messages, display "You're all caught up!"
   * - If there's exactly 1 unread message, it should read "You have 
   *   1 unread message" (singular)
   * - If there are > 1 unread messages, display "You have <n> unread
   *   messages" (plural)
   */
  if (messages.length > 1) {
    displayText = `You have ${messages.length} unread messages`
  } else if (messages.length === 1) {
    displayText = "You have 1 unread message"
  } else {
    displayText = "You're all caught up!"
  }

  return (
    <div>
      <h1>
        {displayText}
      </h1>
    </div>
  )
}

// {
//   unreadMessages.length &&
//   <p>You have no unread messages.</p>
// }
//  the above code will display 0 and the paragraph will not be rendered when there are no unread messages.
//  We need to check if the length is equal to 0 instead, cause boolean value should be used for conditional rendering.
export default App
