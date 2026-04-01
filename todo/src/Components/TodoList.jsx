import TodoItem from "./Todoitem";

function TodoList({ todos, onDelete }) {
  return (
    <ul className="todo-list">
      {todos.map(function(todo) {
        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={onDelete}
          />
        );
      })}
    </ul>
  );
}

export default TodoList;
