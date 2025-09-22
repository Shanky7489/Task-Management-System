import React, { useEffect, useState } from "react";
import axios from "axios";
import { GoEye } from "react-icons/go";

const UserTaskTable = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null); // for single task
  const [isModalOpen, setIsModalOpen] = useState(false);

  const priorityColor = {
    high: "text-red-500 font-bold bg-gray-100 py-1 px-4",
    medium: "text-yellow-500 font-bold bg-gray-100 py-1 px-4",
    low: "text-green-500 font-bold bg-gray-100 py-1 px-4",
  };

  const statusColor = {
    completed: "text-green-500 font-semibold bg-gray-100 py-1 px-5",
    pending: "text-gray-500 font-semibold bg-gray-100 py-1 px-5",
    "in-progress": "text-blue-500 font-semibold bg-gray-100 py-1 px-4",
  };

  // Fetch user tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/task/getAll-Task-by-user",
          { withCredentials: true }
        );
        if (res.data.success) {
          setTasks(res.data.data);
        }
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };

    fetchTasks();
  }, []);

  // Update task status
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/task/update-task-by-user/${taskId}`,
        { status: newStatus },
        { withCredentials: true }
      );

      if (res.data.success) {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === taskId ? { ...task, status: newStatus } : task
          )
        );
      }
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // Fetch single task by id
  const handleViewTask = async (taskId) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/task/getSingle-task/${taskId}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setSelectedTask(res.data.data);
        setIsModalOpen(true);
      }
    } catch (err) {
      console.error("Error fetching single task:", err);
    }
  };

  return (
    <div className="overflow-x-auto w-[95%] m-auto mt-20">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2">Due Date</th>
            <th className="border px-4 py-2">Priority</th>
            {/* <th className="border px-4 py-2">Assigned To</th> */}
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <tr key={task._id} className="text-center text-gray-300">
                <td className="border px-4 py-2 max-w-xs truncate">
                  {task.title}
                </td>
                <td className="border px-4 py-2 max-w-xs truncate">
                  {task.description}
                </td>
                <td className="border px-4 py-2">
                  {new Date(task.dueDate).toLocaleDateString()}
                </td>
                <td className="border px-4 py-2 text-sm">
                  <span
                    className={`${priorityColor[task.priority]} rounded-full`}
                  >
                    {task.priority}
                  </span>
                </td>
                {/* <td className="border px-4 py-2">
                  {task.assignedTo?.name || task.assignedTo}
                </td> */}
                <td className="border px-4 py-2 text-sm">
                  <span className={`${statusColor[task.status]} rounded-full`}>
                    {task.status}
                  </span>
                </td>
                <td className="border px-4 py-2 flex justify-center gap-2">
                  {/* View button */}
                  <button
                    onClick={() => handleViewTask(task._id)}
                    className="bg-green-500 text-white px-2 py-1 rounded-full cursor-pointer hover:bg-green-600"
                  >
                    <GoEye />
                  </button>

                  {/* Status update dropdown */}
                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task._id, e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center py-4">
                No tasks found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal for single task view */}
      {isModalOpen && selectedTask && (
        <div className="fixed inset-0 bg-black/85 bg-opacity-50 flex items-center justify-center">
          <div className="bg-white w-[400px] p-6 rounded shadow-lg">
            <h2 className="text-xl font-bold ">Task Details</h2>
            <hr className="my-3" />
            <p>
              <strong>Title:</strong> {selectedTask.title}
            </p>
            <p>
              <strong>Description:</strong> {selectedTask.description}
            </p>
            <p>
              <strong>Due Date:</strong>{" "}
              {new Date(selectedTask.dueDate).toLocaleDateString()}
            </p>
            <p>
              <strong>Priority:</strong> {selectedTask.priority}
            </p>
            <p>
              <strong>Status:</strong> {selectedTask.status}
            </p>
            <p>
              <strong>Assigned To:</strong>{" "}
              {selectedTask.assignedTo?.name || selectedTask.assignedTo}
            </p>

            <button
              onClick={() => setIsModalOpen(false)}
              className="mt-4 bg-red-500 text-white px-4 cursor-pointer py-2 rounded hover:bg-red-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTaskTable;
