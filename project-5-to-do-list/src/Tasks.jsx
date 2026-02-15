export default function Tasks(props) {
  return (
    <>
      <span>{props.task}</span>
      <button onClick={props.onDelete}>Delete</button>
    </>
  )
}
