import { useState } from "react";
import TodoItem from "./TodoItem";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    setTodos([...todos, task]);
    setTask("");
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      {todos.map((todo, index) => (
        <TodoItem key={index} item={todo} />
      ))}
    </div>
  );
}

export default App;
