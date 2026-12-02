import { Link } from "react-router-dom";
import Card from "./Card";

function TaskList({ data, dispatch }) {
  return (
    <>
      {data.map((task) => (
        <Card key={task.id} className="task-card">
          <h2>{task.title}</h2>
          <p>{task.subject}</p>
          <p>{task.description}</p>

          <p className="task-status">
            {task.completed ? "Completed" : "Pending"}
          </p>

          <div className="task-actions">
            <Link to={`/tasks/${task.id}`}>View Details</Link>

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

            <button
              onClick={() =>
                dispatch({
                  type: "DELETE_TASK",
                  payload: task.id,
                })
              }
            >
              Delete
            </button>
          </div>
        </Card>
      ))}
    </>
  );
}

export default TaskList;
