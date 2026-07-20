import { useState } from "react";
import "./style.css";

function Main() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  // this is pull request 

  function addTodo() {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  }

  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <>
      <h1 className="heading">TO DO LIST</h1>

      <div className="container">
        <input
          className="taskInput"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
        />

        <button className="addItem" onClick={addTodo}>
          +
        </button>
      </div>

      <div className="todo">
        {todos.map((todo, index) => (
          <div className="task" key={index}>
            <span>{todo}</span>

            <button onClick={() => deleteTodo(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Main;
