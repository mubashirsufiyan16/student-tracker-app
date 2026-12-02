import { useTasks } from "../context/TaskContext";
import withEmptyState from "../hoc/withEmptyState";
import TaskList from "../components/TaskList";
import { useSearchParams } from "react-router-dom";
import "../App.css";

const TaskListWithEmptyState = withEmptyState(TaskList);

function Tasks() {
  const { tasks, dispatch } = useTasks();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const status = searchParams.get("status") || "all";

  const filteredTasks = tasks.filter((task) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      task.title.toLowerCase().includes(searchText) ||
      task.subject.toLowerCase().includes(searchText) ||
      task.description.toLowerCase().includes(searchText);

    const matchesStatus =
      status === "all" ||
      (status === "completed" && task.completed) ||
      (status === "pending" && !task.completed);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="tasks-container">
      <h1>My Tasks</h1>

      <div className="task-filters">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) =>
            setSearchParams({
              search: e.target.value,
              status,
            })
          }
        />

        <select
          value={status}
          onChange={(e) =>
            setSearchParams({
              search,
              status: e.target.value,
            })
          }
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <TaskListWithEmptyState
        data={filteredTasks}
        dispatch={dispatch}
      />
    </div>
  );
}

export default Tasks;
