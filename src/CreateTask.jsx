import React from "react";
import { useEffect } from "react";
import "./index.css"
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";

const CreateTask = ({
  task,
  updateTask,
  deleteTask,
  editing,
  editingTaskId,
  editingTaskTitle,
  setEditingTaskTitle,
  setEditingTaskPriority,
  saveEditedTask,
  darkMode,
}) => {
  

  const checked = task.completed;

  return (
    <React.Fragment>
      <div className="w-full md:w-[34.5rem] h-auto md:h-16 bg-gray-100 dark:bg-slate-800 rounded-xl flex flex-col md:flex-row justify-between items-center gap-2 md:gap-10 my-2 p-2 md:p-0 shadow-md">
        <div className="flex text-lg md:text-xl overflow-hidden w-full md:w-100 gap-2 md:gap-2 mx-2 md:mx-4">
          <button
            className="text-blue-500 cursor-pointer"
            onClick={() => {
              updateTask(task.id);
            }}
          >
            {checked ? <CheckBoxIcon /> : <CheckBoxOutlineBlankIcon />}
          </button>
          {editingTaskId === task.id ? (
            <React.Fragment>
              <input
                type="text"
                value={editingTaskTitle}
                onChange={(e) => {
                  setEditingTaskTitle(e.target.value);
                }}
                onKeyDown={(e) => e.key === "Enter" && saveEditedTask(task.id)}
                className="bg-white dark:bg-slate-600 dark:text-white rounded-xl px-2 outline-none py-1 w-full"
              />
              <select
                name=""
                id=""
                onChange={(e) => {
                  setEditingTaskPriority(e.target.value);
                }}
                onKeyDown={(e) => e.key === "Enter" && saveEditedTask(task.id)}
                className="bg-white dark:bg-slate-600 dark:text-white rounded-xl outline-none px-2 py-1"
              >
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
                <option value="High">High</option>
              </select>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <p
                className={`${
                  task.completed ? "line-through text-gray-500 dark:text-gray-400" : "dark:text-white"
                } break-words`}
              >
                {task.title}
              </p>
            </React.Fragment>
          )}
        </div>

        <div className="flex flex-wrap md:flex-nowrap items-center gap-2 mx-2 md:mx-4">
          <p
            className={`py-1 px-2 font-light rounded-xl ${
              task.priority === "Medium" ? "text-[#d97706] bg-[#f59e0b20]" : ""
            } ${
              task.priority === "High" ? "text-[#dc2626] bg-[#ef444420]" : ""
            } ${
              task.priority === "Low" ? "text-[#059669] bg-[#10b98120]" : ""
            } text-sm md:text-base`}
          >
            {task.priority}
          </p>
          <button
            className="cursor-pointer text-blue-500"
            onClick={() => {
              editing(task);
            }}
          >
            <EditIcon fontSize="small" />
          </button>
          <button
            className="text-red-700 cursor-pointer"
            onClick={() => {
              deleteTask(task.id);
            }}
          >
            <DeleteIcon fontSize="small" />
          </button>
        </div>
      </div>
    </React.Fragment>
  );
};

export default CreateTask;