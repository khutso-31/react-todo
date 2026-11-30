import { useEffect, useState } from "react";
import { Add } from "reicon-react";
import type { Todo } from "./types/types";
import Modal from "./components/Modal";
import TaskDetails from "./components/TaskDetails";
import TodoList from "./components/TodoList";
import TodoToolbar from "./components/TodoToolbar";
import "./App.css";

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", task: "Note 1", description: "", dueDate: "", completed: false },
    { id: "2", task: "Note 2", description: "", dueDate: "", completed: false },
    { id: "3", task: "Note 3", description: "", dueDate: "", completed: false },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  const [route, setRoute] = useState(
    () => window.location.hash.slice(1) || "/",
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash.slice(1) || "/");
    };

    window.addEventListener("hashchange", handleHashChange);
    if (!window.location.hash) {
      window.location.hash = "/";
    }

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleToggle = (id: string) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    );
  };

  const handleAdd = () => {
    if (newTask.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      task: newTask,
      description: "",
      dueDate: "",
      completed: false,
    };

    setTodos((currentTodos) => [...currentTodos, newTodo]);
    setNewTask("");
    setEditingId(null);
    setShowModal(false);
  };

  const handleEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setNewTask(todo.task);
    setShowModal(true);
  };

  const handleSaveEdit = () => {
    if (newTask.trim() === "" || editingId === null) return;

    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === editingId ? { ...todo, task: newTask } : todo,
      ),
    );
    setNewTask("");
    setEditingId(null);
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
    setNewTask("");
    setEditingId(null);
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.task
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "complete"
          ? todo.completed
          : !todo.completed;

    return matchesSearch && matchesFilter;
  });

  const taskId = route.startsWith("/tasks/")
    ? route.slice("/tasks/".length)
    : null;
  const selectedTodo = taskId
    ? todos.find((todo) => todo.id === taskId)
    : undefined;

  return (
    <main className={darkMode ? "dark" : ""}>
      {taskId ? (
        selectedTodo ? (
          <TaskDetails todo={selectedTodo} />
        ) : (
          <div className="task-details">
            <h1>Note not found</h1>
            <a href="#/">Back to notes</a>
          </div>
        )
      ) : (
        <>
          <TodoToolbar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filter={filter}
            onFilterChange={setFilter}
            darkMode={darkMode}
            onToggleTheme={() => setDarkMode((current) => !current)}
          />

          <TodoList
            todos={filteredTodos}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <button
            className="addNote"
            id="addNote"
            onClick={() => setShowModal(true)}
            aria-label="Add note"
          >
            <Add size="30" className="Add" />
          </button>

          {showModal && (
            <Modal
              title={editingId ? "EDIT NOTE" : "NEW NOTE"}
              buttonText={editingId ? "SAVE" : "APPLY"}
              newTask={newTask}
              setNewTask={setNewTask}
              onClose={handleClose}
              onAdd={editingId ? handleSaveEdit : handleAdd}
            />
          )}
        </>
      )}
    </main>
  );
}

export default App;
