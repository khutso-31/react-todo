import { Pen, Trash2 } from "reicon-react";
import type { Todo } from "../types/types";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
};

function TodoList({ todos, onToggle, onEdit, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return <p className="empty">No notes found</p>;
  }

  return (
    <>
      {todos.map((todo) => (
        <div key={todo.id}>
          <hr className="Inline" />
          <div className="list">
            <div className="list-items">
              <input
                type="checkbox"
                className="check"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                aria-label={`Mark ${todo.task} as ${
                  todo.completed ? "incomplete" : "complete"
                }`}
              />
              <h2 className={todo.completed ? "done" : ""}>
                <a className="task-link" href={`#/tasks/${todo.id}`}>
                  {todo.task}
                </a>
              </h2>
            </div>
            <div className="icons">
              <button
                className="icon-btn"
                onClick={() => onEdit(todo)}
                aria-label={`Edit ${todo.task}`}
              >
                <Pen size={22} />
              </button>
              <button
                className="icon-btn"
                onClick={() => onDelete(todo.id)}
                aria-label={`Delete ${todo.task}`}
              >
                <Trash2 size={24} />
              </button>
            </div>
          </div>
        </div>
      ))}
      <hr className="Inline" />
    </>
  );
}

export default TodoList;
