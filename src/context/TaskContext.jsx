import {useEffect, createContext, useContext, useReducer } from "react";
import { taskReducer } from "../reducers/taskReducer";

const TaskContext = createContext();

export function getInitialTasks() {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
}

export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(
    taskReducer,
    undefined,
    getInitialTasks
  );
    useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
