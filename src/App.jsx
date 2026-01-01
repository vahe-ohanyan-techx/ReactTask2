import React, { useState, useEffect } from "react";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import CreateTask from "./CreateTask";
import TaskInput from "./Input";

const App = () => {
  // const [darkMode, setDarkMode] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskTitle, setEditingTaskTitle] = useState("");
  const [editingTaskPriority, setEditingTaskPriority] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);
  const addTask = (task) => setTasks([...tasks, task]);

  const updateTask = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditingTaskPriority(task.priority);
    setEditingTaskTitle(task.title);
  };

  const saveEditedTask = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, title: editingTaskTitle, priority: editingTaskPriority }
          : task
      )
    );
    setEditingTaskId(null);
    setEditingTaskPriority("");
    setEditingTaskTitle("");
  };
  console.log(tasks);
  const filteredTask = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <React.Fragment>
      <div className="
    min-h-screen w-full
    bg-gray-100 dark:bg-slate-900
    text-gray-900 dark:text-gray-100
    transition-colors duration-300
  ">
    
      <div className="flex justify-end w-full px-4 md:px-0">
        <button
          className={`p-2 rounded-xl cursor-pointer m-4 ${
            darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-200 text-black"
          }`}
          onClick={() => setDarkMode(!darkMode)}
        >
          <DarkModeIcon />
        </button>
      </div>

      <div className="grid justify-center items-center w-full px-4 md:px-0">
        <TaskInput
          addTask={addTask}
          setFilter={setFilter}
          filter={filter}
          darkMode={darkMode}
        />
        {filteredTask.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            {filter === "completed"
              ? "No completed tasks yet"
              : filter === "pending"
              ? "No pending tasks"
              : "No tasks yet. Add one to get started!"}
          </div>
        ) : (
          filteredTask.map((task) => (
            <CreateTask
              key={task.id}
              task={task}
              darkMode={darkMode}
              updateTask={updateTask}
              deleteTask={deleteTask}
              editing={startEditing}
              editingTaskId={editingTaskId}
              editingTaskTitle={editingTaskTitle}
              setEditingTaskTitle={setEditingTaskTitle}
              setEditingTaskPriority={setEditingTaskPriority}
              saveEditedTask={saveEditedTask}
            />
          ))
        )}
      </div>
      </div>
    </React.Fragment>
  );
};

export default App;
