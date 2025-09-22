import axios from "axios";
import React, { useEffect, useState } from "react";
import { GoEye } from "react-icons/go";
import { RiEdit2Fill } from "react-icons/ri";
import { toast } from "react-toastify";
import { MdDelete } from "react-icons/md";

const TaskTable = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editTask, setEditTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // ✅ Fetch tasks with pagination
  const getAllTask = async (pageNumber = 1) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/task/getAll-Task-by-admin?page=${pageNumber}&limit=5`,
        { withCredentials: true }
      );

      if (res.data.success) {
        setData(res.data.data);
        setPage(res.data.pagination.currentPage);
        setTotalPages(res.data.pagination.totalPages);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ✅ Update task API call
  const updateTask = async (taskId) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/task/update-task-by-admin/${taskId}`,
        editTask,
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        setEditTask(null);
        getAllTask(page); // Refresh current page
      }
    } catch (error) {
      console.log(error);
      alert("Update failed!");
    }
  };

  const confirmDeleteTask = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/task/delete-task-by-admin/${taskToDelete._id}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success(res.data.message || "Task deleted successfully!");
        setTaskToDelete(null); // close modal
        getAllTask(page); // refresh tasks
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete task!");
    }
  };

  // ✅ Open modals

  const handleView = (task) => setSelectedTask(task);
  const closeModal = () => setSelectedTask(null);

  const openEditModal = (task) => setEditTask(task);

  useEffect(() => {
    getAllTask(1); // Default page 1
  }, []);

  // Colors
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

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2">Due Date</th>
            <th className="border px-4 py-2">Priority</th>
            <th className="border px-4 py-2">Assigned To</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((task) => (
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
              <td className={`border px-4 py-2 text-sm`}>
                <span
                  className={`${priorityColor[task.priority]} rounded-full`}
                >
                  {task.priority}
                </span>
              </td>
              <td className="border px-4 py-2">{task.assignedTo.name}</td>
              <td className={`border px-4 py-2 text-sm`}>
                <span className={`${statusColor[task.status]} rounded-full`}>
                  {task.status}
                </span>
              </td>
              <td className="border px-4 py-2 flex justify-center gap-2">
                <button
                  onClick={() => handleView(task)}
                  className="bg-green-500 text-white px-2 py-1 rounded-full cursor-pointer hover:bg-green-600"
                >
                  <GoEye />
                </button>
                <button
                  onClick={() => openEditModal(task)}
                  className="bg-blue-500 text-white px-2 py-1 rounded cursor-pointer hover:bg-blue-600"
                >
                  <RiEdit2Fill />
                </button>
                <button
                  onClick={() => setTaskToDelete(task)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  <MdDelete />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-around items-center gap-2 mt-4">
        <button
          onClick={() => getAllTask(page - 1)}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50 cursor-pointer"
        >
          Prev
        </button>

        <span className="px-3 py-1 text-gray-300">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => getAllTask(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50 cursor-pointer"
        >
          Next
        </button>
      </div>

      {/* View Modal */}
      {selectedTask && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-[420px] animate-fadeIn">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">
              {selectedTask.title}
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <span className="font-semibold">Description:</span>{" "}
                {selectedTask.description}
              </p>
              <p>
                <span className="font-semibold">Due Date:</span>{" "}
                {new Date(selectedTask.dueDate).toLocaleDateString()}
              </p>
              <p>
                <span className="font-semibold">Priority:</span>{" "}
                <span
                  className={`px-2 py-1 rounded-full text-sm ${
                    selectedTask.priority === "high"
                      ? "bg-red-100 text-red-600"
                      : selectedTask.priority === "medium"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {selectedTask.priority}
                </span>
              </p>
              <p>
                <span className="font-semibold">Assigned To:</span>{" "}
                {selectedTask.assignedTo.name} (
                <span className="text-blue-500">
                  {selectedTask.assignedTo.email}
                </span>
                )
              </p>
              <p>
                <span className="font-semibold">Status:</span>{" "}
                <span
                  className={`px-2 py-1 rounded-full text-sm ${
                    selectedTask.status === "completed"
                      ? "bg-green-100 text-green-600"
                      : selectedTask.status === "pending"
                      ? "bg-gray-100 text-gray-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {selectedTask.status}
                </span>
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 rounded-lg bg-gray-700 text-white font-medium hover:bg-gray-900 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editTask && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateTask(editTask._id);
            }}
            className="bg-white p-6 rounded-2xl shadow-2xl w-[420px] space-y-4"
          >
            <h2 className="text-xl font-bold text-gray-800 border-b pb-2">
              Edit Task
            </h2>

            <input
              type="text"
              value={editTask.title}
              onChange={(e) =>
                setEditTask({ ...editTask, title: e.target.value })
              }
              className="w-full border p-2 rounded"
              placeholder="Title"
            />

            <textarea
              value={editTask.description}
              onChange={(e) =>
                setEditTask({ ...editTask, description: e.target.value })
              }
              className="w-full border p-2 rounded"
              placeholder="Description"
            />

            <input
              type="date"
              value={editTask.dueDate?.split("T")[0]}
              onChange={(e) =>
                setEditTask({ ...editTask, dueDate: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <select
              value={editTask.priority}
              onChange={(e) =>
                setEditTask({ ...editTask, priority: e.target.value })
              }
              className="w-full border p-2 rounded"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <select
              value={editTask.status}
              onChange={(e) =>
                setEditTask({ ...editTask, status: e.target.value })
              }
              className="w-full border p-2 rounded"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditTask(null)}
                className="px-4 py-2 rounded bg-gray-400 text-white hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      )}

      {taskToDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-[400px] space-y-4 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-800">Delete Task</h2>
            <p className="text-gray-700">
              Are you sure you want to delete{" "}
              <span className="font-semibold">{taskToDelete.title}</span>?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setTaskToDelete(null)}
                className="px-4 py-2 rounded bg-gray-400 text-white hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteTask}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskTable;
