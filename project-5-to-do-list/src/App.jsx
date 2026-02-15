import { useState } from 'react'
import Tasks from './Tasks';

export default function App() {
  let [tasks, setTasks] = useState(['Learn React']);
  let [input, setInput] = useState('');

  function addTasks() {
    if (input.trim() === '') return;
    setTasks((prevTasks) => [...prevTasks, input]);
    setInput('');
  }

  function deleteTask(indexToDelete) {
    setTasks((prev) => prev.filter((_ , index) => index !== indexToDelete));
  }

  let tasksElements = tasks.map((task, index) => {
    return (
      <li key={index}>
        <Tasks task={task} onDelete={() => deleteTask(index)}/>
      </li>
    );
  })

  return (
    <div>
      <h1>Todo List</h1>
      <div>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add your task" 
        />
        <div>
          <button onClick={addTasks}>Submit</button>
        </div>
      </div>
      <ul>
        {tasksElements}
      </ul>
    </div>
  );
}
