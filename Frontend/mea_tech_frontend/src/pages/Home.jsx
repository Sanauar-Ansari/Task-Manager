import React, { useState } from "react";

const Home = () => {
      const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React",
      description: "Finish the React documentation and practice.",
      status: "Pending",
    },
    {
      id: 2,
      title: "Build Task Manager",
      description: "Create a CRUD app using React and Tailwind CSS.",
      status: "Completed",
    },
  ]);

  const handleEdit = (id) => {
    console.log("Edit Task ID:", id);
    // navigate to edit page or open edit modal
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  return (
  <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Task Management
        </h1>

        {/* Task List */}
        {tasks.length > 0 ? (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="p-4 border rounded-lg flex justify-between items-start"
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {task.title}
                  </h2>
                  <p className="text-gray-600">{task.description}</p>
                  <p
                    className={`mt-1 inline-block px-3 py-1 text-sm rounded-full ${
                      task.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {task.status}
                  </p>
                </div>

                <div className="flex flex-col space-y-2">
                  <button
                    onClick={() => handleEdit(task.id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600">No tasks available</p>
        )}
      </div>
    </div>
  )
}

export default Home
