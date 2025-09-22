import { useState } from "react";
import { useAuth } from "../context/AuthContext"; // context se users aa rahe hai
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const { storeAllNormalUser } = useAuth();
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
    assignedTo: "",
    status: "pending", // default
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/task/create-task-by-admin",
        task,
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("Task Created Successfully!");
        setTask({
          title: "",
          description: "",
          dueDate: "",
          priority: "medium",
          assignedTo: "",
          status: "pending",
        });
        navigate("/admin");
      }
    } catch (error) {
      console.error("Error creating task:", error);
      toast.error("Failed to create task");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow-md mt-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Create New Task</h2>
      <hr className="mb-1" />
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Title */}
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="font-bold text-gray-600">
            Title
          </label>
          <input
            type="text"
            name="title"
            placeholder="Task Title"
            value={task.title}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
            required
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="font-bold text-gray-600">
            Description
          </label>

          <textarea
            name="description"
            placeholder="Task Description"
            value={task.description}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
            required
          ></textarea>
        </div>

        {/* Due Date */}
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="font-bold text-gray-600">
            Due Date
          </label>

          <input
            type="date"
            name="dueDate"
            value={task.dueDate}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
            required
          />
        </div>

        {/* Priority */}
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="font-bold text-gray-600">
            Priority
          </label>

          <select
            name="priority"
            value={task.priority}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
            required
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Assigned To */}
        <div className="flex flex-col gap-2">
          <label htmlFor="title" className="font-bold text-gray-600">
            Select User
          </label>

          <select
            name="assignedTo"
            value={task.assignedTo}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
            required
          >
            <option value="">Select User</option>
            {storeAllNormalUser.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Create Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;
