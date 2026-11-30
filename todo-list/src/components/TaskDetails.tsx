import type { Todo } from "../types/types";

type TaskDetailsProps = {
  todo: Todo;
};

function TaskDetails({ todo }: TaskDetailsProps) {
  return (
    <section className="task-details">
      <a href="#/">Back to notes</a>
      <h1>{todo.task}</h1>
      <p>{todo.description || "No description"}</p>
      <p>Due date: {todo.dueDate || "Not set"}</p>
      <p>Status: {todo.completed ? "Complete" : "Incomplete"}</p>
    </section>
  );
}

export default TaskDetails;
