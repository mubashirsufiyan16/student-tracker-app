import { useTasks } from "../context/TaskContext";
import Card from "../components/Card";

function Dashboard() {
  const { tasks } = useTasks();

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  return (
    <div>
      <h1>Student Study Planner</h1>

      <div className="dashboard-cards">
        <Card>
          <h2>Total Tasks</h2>
          <p>{totalTasks}</p>
        </Card>

        <Card>
          <h2>Completed Tasks</h2>
          <p>{completedTasks}</p>
        </Card>

        <Card>
          <h2>Pending Tasks</h2>
          <p>{pendingTasks}</p>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;
