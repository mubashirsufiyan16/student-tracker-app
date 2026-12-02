import { useParams, Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import Card from "../components/Card";
import "../App.css"

function TaskDetails() {
  const { taskId } = useParams();
  const { tasks, dispatch } = useTasks();

  const task = tasks.find((item) => item.id === Number(taskId));

  if (!task) {
    return (
      <div className="task-not-found">
        <h2>Task Not Found</h2>
        <Link to="/tasks">Back to Tasks</Link>
      </div>
    );
  }

  return (
    <div className="task-details-container">
      <h1>Task Details</h1>

      <Card className="details-card">
        <h2>{task.title}</h2>
        <p>Subject: {task.subject}</p>
        <p>Description: {task.description}</p>
        <p>Status: {task.completed ? "Completed" : "Pending"}</p>

        <div className="details-actions">
        <button
          onClick={() =>
            dispatch({
              type: "TOGGLE_TASK",
              payload: task.id,
            })
          }
        >
          {task.completed ? "Mark Pending" : "Mark Complete"}
        </button>
        </div>

        <Link to="/tasks" className="back-link">Back to Tasks</Link>
      </Card>
    </div>
  );
}

export default TaskDetails;
