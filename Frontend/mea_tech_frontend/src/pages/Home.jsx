import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [loading, setLoading] = useState(false);

  const BASE_URL = "https://task-manager-dfjr.onrender.com/api";

  // ✅ Redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
    } else {
      fetchTasks();
    }
  }, []);

  // 🟢 Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await axios.get(`${BASE_URL}/fetch-task`, {
        headers: { Authorization: `Bearer ${token}` },
      });
console.log(res)
      setTasks(res.data.tasks || res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      if (error.response?.status === 401) {
        alert("Session expired! Please log in again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    } finally {
      setLoading(false);
    }
  };

  // 🟢 Create or Update task
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTask.title || !newTask.description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };

      if (editingTaskId) {
        // update task
        await axios.put(`${BASE_URL}/update-task/${editingTaskId}`, newTask, config);
      } else {
        // create task
        await axios.post(`${BASE_URL}/create-task`, newTask, config);
      }

      setNewTask({ title: "", description: "" });
      setEditingTaskId(null);
      fetchTasks();
    } catch (error) {
      console.error("Error creating/updating task:", error);
      if (error.response?.status === 401) {
        alert("Session expired! Please log in again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
  };

  // 🟢 Toggle task status
  const toggleStatus = async (task) => {
    try {
      const token = localStorage.getItem("token");
      const updatedStatus = task.status === "pending" ? "completed" : "pending";

      await axios.put(
        `${BASE_URL}/update-task/${task._id}`,
        { ...task, status: updatedStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchTasks();
    } catch (error) {
      console.error("Error toggling status:", error);
    }
  };

  // 🟢 Delete task
  const deleteTask = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${BASE_URL}/delete-task/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // 🟢 Edit task
  const editTask = (task) => {
    setNewTask({ title: task.title, description: task.description });
    setEditingTaskId(task._id);
  };

  // 🟢 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4 py-8">

<div className="w-full max-w-4xl relative flex items-center justify-center mb-6 px-4">
  <h1 className="text-2xl sm:text-3xl font-bold text-center">
    Welcome To your Task 
  </h1>
  <button
    onClick={handleLogout}
    className="absolute right-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 cursor-pointer"
  >
    Logout
  </button>
</div>





      {/* Task Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-md mb-6"
      >
        <input
          type="text"
          placeholder="Task Title"
          className="w-full border rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
        />
        <textarea
          placeholder="Task Description"
          className="w-full border rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={newTask.description}
          onChange={(e) =>
            setNewTask({ ...newTask, description: e.target.value })
          }
        ></textarea>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition cursor-pointer"
        >
          {editingTaskId ? "Update Task" : "Create Task"}
        </button>
      </form>

      {/* Task List */}
      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="text-gray-600">No tasks yet. Add one!</p>
      ) : (
        <div className="w-full max-w-2xl space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-semibold">{task.title}</h3>
                <p className="text-gray-600">{task.description}</p>
                <button
                  onClick={() => toggleStatus(task)}
                  className={`mt-2 px-3 py-1 rounded-lg text-sm font-medium ${
                    task.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  } cursor-pointer`}
                >
                  {task.status}
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => editTask(task)}
                  className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
