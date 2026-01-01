import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import FilterAltIcon from "@mui/icons-material/FilterAlt";

const TaskInput = ({ addTask, setFilter, filter, darkMode }) => {
  const [inputTitle, setInputTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleAddTask = () => {
    if (inputTitle.trim()) {
      const newTask = {
        id: Date.now(),
        title: inputTitle,
        priority: priority || "Medium",
        completed: false,
      };

      addTask(newTask);
      setInputTitle("");
      setPriority("Medium");
    } else {
      toast.error("Enter Task Title", { duration: 1200 });
    }
  };

  return (
    <React.Fragment>
      <Toaster position="top-center" duration={100} />
      <div className="flex flex-col md:flex-row sticky top-0 justify-center items-center bg-gray-200 dark:bg-slate-700 rounded-xl w-full md:h-20 md:w-[34.5rem] gap-2 md:gap-4 mt-10 p-2 md:p-0 shadow-lg">
        <input
          type="text"
          value={inputTitle}
          placeholder="Enter Task Title"
          className="bg-white dark:bg-slate-600 dark:text-white dark:placeholder-gray-400 w-full md:w-auto h-10 md:h-14 p-2 md:px-5 rounded-xl outline-none focus:text-gray-900 dark:focus:text-white focus:placeholder-transparent font-medium placeholder:text-gray-400"
          onChange={(e) => setInputTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setInputTitle(e.target.value)}
        />
        <select
          value={priority}
          className="rounded-xl outline-none bg-white dark:bg-slate-600 dark:text-white w-full md:w-auto h-10 md:h-14 p-2 md:px-2 font-medium cursor-pointer"
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
          <option value="High">High</option>
        </select>
        <button
          className="bg-blue-500 dark:bg-blue-600 hover:dark:bg-blue-700 w-full md:w-auto h-10 md:h-14 rounded-xl font-semibold px-4 md:px-4 text-neutral-100 outline-none cursor-pointer transition-transform duration-400 hover:scale-105 ease-in"
          onClick={handleAddTask}
        >
          Add Task
        </button>
      </div>

      <div className="flex flex-wrap md:flex-nowrap justify-start items-center gap-2 mt-4 mb-4">
        <p className="text-md text-gray-500 dark:text-gray-400 flex items-center">
          <FilterAltIcon className="text-blue-500 mr-1" /> Filter:
        </p>
        <button
          className={`rounded-lg px-2 py-1 cursor-pointer h-8 text-md font-medium duration-300 ${
            filter === "all" 
              ? "bg-blue-500 dark:bg-blue-600 text-white" 
              : "bg-gray-200 dark:bg-slate-600 dark:text-gray-300"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`rounded-lg px-2 py-1 cursor-pointer h-8 text-md font-medium duration-300 ${
            filter === "pending" 
              ? "bg-blue-500 dark:bg-blue-600 text-white" 
              : "bg-gray-200 dark:bg-slate-600 dark:text-gray-300"
          }`}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className={`rounded-lg px-2 py-1 cursor-pointer h-8 text-md font-medium duration-300 ${
            filter === "completed" 
              ? "bg-blue-500 dark:bg-blue-600 text-white" 
              : "bg-gray-200 dark:bg-slate-600 dark:text-gray-300"
          }`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>
    </React.Fragment>
  );
};

export default TaskInput;