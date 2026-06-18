"use client"

import {useState} from "react";

export default function Home() {

  const [task, setTask]= useState("");
  const [tasks, setTasks]= useState([]);

 return (
  <div className="min-h-screen bg-gray-100 flex">
    
    {/* Sidebar */}
    <div className="w-64 bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-8">
        TASKIFY
      </h1>

      <ul className="space-y-4">
        <li className="bg-slate-700 p-3 rounded">
          Dashboard
        </li>

        <li className="p-3 hover:bg-slate-700 rounded">
          Tasks
        </li>

        <li className="p-3 hover:bg-slate-700 rounded">
          Completed
        </li>

        <li className="p-3 hover:bg-slate-700 rounded">
          Settings
        </li>
      </ul>
    </div>

    {/* Main Content */}
    <div className="flex-1 p-8">

      <h1 className="text-4xl font-bold text-black">
        Student Task Manager
      </h1>

      <p className="text-gray-600 mt-2">
        Manage your daily tasks efficiently
      </p>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4 mt-8">

        <div className="bg-white p-5 rounded-lg shadow">
          <h3 className="text-gray-500">
            Total Tasks
          </h3>

          <p className="text-3xl font-bold text-black">
            {tasks.length}
          </p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h3 className="text-gray-500">
            Pending
          </h3>

          <p className="text-3xl font-bold text-orange-500">
            {tasks.length}
          </p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h3 className="text-gray-500">
            Completed
          </h3>

          <p className="text-3xl font-bold text-green-500">
            0
          </p>
        </div>

      </div>

      {/* Add Task */}
      <div className="bg-white p-6 rounded-lg shadow mt-8">

        <h2 className="text-xl font-bold mb-4 text-black">
          Add New Task
        </h2>

        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border p-3 rounded w-80 text-black"
        />

        <button
          className="ml-3 bg-blue-600 text-white px-5 py-3 rounded"
          onClick={() => {
            if (task.trim() === "") return;

            setTasks([...tasks, task]);
            setTask("");
          }}
        >
          Add Task
        </button>

      </div>

      {/* Task Table */}
      <div className="bg-white p-6 rounded-lg shadow mt-8">

        <h2 className="text-xl font-bold mb-4 text-black">
          Task List
        </h2>

        <table className="w-full">

          <thead>
            <tr className="border-b text-left text-black">
              <th className="p-3">ID</th>
              <th className="p-3">Task Name</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((item, index) => (
              <tr key={index} className="border-b text-black">
                <td className="p-3">
                  {index + 1}
                </td>

                <td className="p-3">
                  {item}
                </td>

                <td className="p-3 text-orange-500">
                  Pending
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>

  </div>
);
}