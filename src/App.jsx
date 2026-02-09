import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };


  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app">
      <h1>✅ My Todo List</h1>

      
      <div className="input-box">
        <input
          type="text"
          placeholder="What do you want to do?"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />

        <button onClick={addTodo}>Add</button>
      </div>

      
      <div className="tasks-section">
        <h2>📋 Pending Tasks ({todos.filter(todo => !todo.completed).length})</h2>
        <ul className="todo-list">
          {todos.filter(todo => !todo.completed).length === 0 ? (
            <p className="empty">No pending tasks 🎉</p>
          ) : (
            todos
              .filter(todo => !todo.completed)
              .map((todo) => (
                <li key={todo.id}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="todo-checkbox"
                  />
                  <span>{todo.text}</span>

                  <button
                    className="delete"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    ✖
                  </button>
                </li>
              ))
          )}
        </ul>
      </div>

    
      <div className="tasks-section">
        <h2>✅ Completed Tasks ({todos.filter(todo => todo.completed).length})</h2>
        <ul className="todo-list">
          {todos.filter(todo => todo.completed).length === 0 ? (
            <p className="empty">No completed tasks yet</p>
          ) : (
            todos
              .filter(todo => todo.completed)
              .map((todo) => (
                <li key={todo.id} className="done">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="todo-checkbox"
                  />
                  <span>{todo.text}</span>

                  <button
                    className="delete"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    ✖
                  </button>
                </li>
              ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
