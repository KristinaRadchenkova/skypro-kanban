import { useCallback, useMemo, useState } from "react";
import { tasksAPI } from "../services/api";
import { TaskContext } from "./useTasks";

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);
    setError(null);

    try {
      const fetchedTasks = await tasksAPI.getAll(forceRefresh);

      setTasks(fetchedTasks);

      return fetchedTasks;
    } catch (err) {
      setError(err.message || "Не удалось загрузить задачи");

      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTask = useCallback(async (taskData) => {
    const updatedTasks = await tasksAPI.create(taskData);

    setTasks(updatedTasks);

    return updatedTasks;
  }, []);

  const updateTask = useCallback(async (id, taskData) => {
    const updatedTasks = await tasksAPI.update(id, taskData);

    setTasks(updatedTasks);

    return updatedTasks;
  }, []);

  const deleteTask = useCallback(async (id) => {
    const updatedTasks = await tasksAPI.delete(id);

    setTasks(updatedTasks);

    return updatedTasks;
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      isLoading,
      error,
      fetchTasks,
      createTask,
      updateTask,
      deleteTask,
      setTasks,
    }),
    [tasks, isLoading, error, fetchTasks, createTask, updateTask, deleteTask],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
