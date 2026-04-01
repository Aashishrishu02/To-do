import { useState, useEffect } from "react";
import "./App.css";
import { getTodos, addTodo, deleteTodo } from "./data";
import AddTodo from "./Components/AddTodo";
import TodoList from "./Components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  // GET - pehli baar data load karna h
  useEffect(function() {
    const data = getTodos();
    setTodos(data);
  }, []);

  // POST - naya todo banana h
  function handleAdd(text) {
    const newTodo = {
      id: Date.now(),
      text: text,
      done: false,
    };
    addTodo(newTodo);
    setTodos(getTodos());
  }

  // DELETE - todo hatana h
  function handleDelete(id) {
    deleteTodo(id);
    setTodos(getTodos());
  }

  return (
    <div className="app">
      <h1>Todo App</h1>

      <AddTodo onAdd={handleAdd} />

      <TodoList todos={todos} onDelete={handleDelete} />
    </div>
  );
}

export default App;
