// import Task from "../models/taskModel.js";
import Task from "../models/task.Model.js";
import UserModel from "../models/user.Model.js";

// 🔹 Admin → Create & Assign Task
export const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority, assignedTo } = req.body;

    if (!title || !description || !dueDate || !priority || !assignedTo) {
      return res.status(400).json({
        message: "All fields are required",
        error: true,
        success: false,
      });
    }

    // Check if user exists
    const user = await UserModel.findById(assignedTo);
    if (!user) {
      return res.status(404).json({
        message: "Assigned user not found",
        error: true,
        success: false,
      });
    }

    const task = new Task({
      title,
      description,
      dueDate,
      priority,
      assignedTo,
      createdBy: req.user.id, // admin ka id from token
    });

    const data = await task.save();

    res.status(201).json({
      message: "Task created and assigned successfully",
      success: true,
      error: false,
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating task",
      error: error.message,
      success: false,
    });
  }
};

// 🔹 Admin → Delete Task
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
        error: true,
        success: false,
      });
    }

    const data = await Task.findByIdAndDelete(id);

    res.status(200).json({
      message: "Task deleted successfully",
      success: true,
      error: false,
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting task",
      error: error.message,
      success: false,
    });
  }
};

// 🔹 User → Update Task Status
export const updateTaskStatusByUser = async (req, res) => {
  try {
    const { id } = req.params; // task id
    const { status } = req.body; // new status

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
        error: true,
        success: false,
      });
    }

    console.log("Task assignedTo:", task.assignedTo.toString());
    console.log("Logged in user id:", req.user.id);

    // Check if current logged-in user is the assigned one
    if (task.assignedTo.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You are not authorized to update this task",
        error: true,
        success: false,
      });
    }

    task.status = status;
    await task.save();

    res.status(200).json({
      message: "Task status updated successfully",
      success: true,
      error: false,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating task status",
      error: error.message,
      success: false,
    });
    console.log(error);
  }
};

// 🔹 Admin → Get All Tasks
// export const getAllTasksByAdmin = async (req, res) => {
//   try {
//     const tasks = await Task.find().populate("assignedTo", "name email");

//     res.status(200).json({
//       message: "All tasks fetched",
//       success: true,
//       error: false,
//       data: tasks,
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Error fetching tasks",
//       error: error.message,
//       success: false,
//     });
//   }
// };

export const getAllTasksByAdmin = async (req, res) => {
  try {
    // query params se page aur limit lo (default page=1, limit=5)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    // total count for pagination info
    const totalTasks = await Task.countDocuments();

    const tasks = await Task.find()
      .populate("assignedTo", "name email")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // latest first

    res.status(200).json({
      message: "Tasks fetched successfully",
      success: true,
      error: false,
      data: tasks,
      pagination: {
        totalTasks,
        currentPage: page,
        totalPages: Math.ceil(totalTasks / limit),
        hasNextPage: page * limit < totalTasks,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching tasks",
      error: error.message,
      success: false,
    });
  }
};

// 🔹 User → Get Own Tasks
export const getallUserTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id });

    res.status(200).json({
      message: "User tasks fetched",
      success: true,
      error: false,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user tasks",
      error: error.message,
      success: false,
    });
  }
};

// controllers/taskController.js

export const getSingleTaskByAdmin = async (req, res) => {
  try {
    const { id } = req.params; // task id from URL

    const task = await Task.findById(id)
      .populate("createdBy", "name email role") // admin details
      .populate("assignedTo", "name email role"); // user details

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
        success: false,
        error: true,
      });
    }

    return res.status(200).json({
      message: "Task details fetched successfully",
      success: true,
      error: false,
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error while fetching task details",
      success: false,
      error: error.message,
    });
  }
};
export const getSingleTaskByUser = async (req, res) => {
  try {
    const { id } = req.params; // task id from URL

    const task = await Task.findById(id)
      .populate("createdBy", "name email role") // admin details
      .populate("assignedTo", "name email role"); // user details

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
        success: false,
        error: true,
      });
    }

    return res.status(200).json({
      message: "Task details fetched successfully",
      success: true,
      error: false,
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error while fetching task details",
      success: false,
      error: error.message,
    });
  }
};

export const updateTaskByAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Admin can update any field directly from req.body
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found",
        error: true,
        success: false,
      });
    }

    return res.status(200).json({
      message: "Task updated successfully by Admin",
      success: true,
      error: false,
      data: updatedTask,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error updating task",
      error: error.message,
      success: false,
    });
  }
};
