import { Routes, Route } from "react-router-dom";
import { TaskProvider } from "./context/TaskContext.jsx";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import AddTask from "./pages/AddTask";
import TaskDetails from "./pages/TaskDetails";

function App() {
  return (
    <TaskProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/tasks/new" element={<AddTask />} />
          <Route path="/tasks/:taskId" element={<TaskDetails />} />
        </Routes>
      </Layout>
    </TaskProvider>
  );
}

export default App;