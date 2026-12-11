
const mongoose = require("mongoose");
const Task = require("../models/taskModel");

// CREATE a new task
const createTask = async (req, res, next) => {
    try {
        const {
            title,
            description,
            status,
            priority,
            dueDate
        } = req.body;

        const newTask = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: newTask
        });

    } catch (error) {
        next(error);
    }
};


// GET all tasks with filter, search and sort
const getTasks = async (req, res, next) => {
    try {
        const { status, priority, search, sort } = req.query;

        // Validate query parameter types
        if (
            [status, priority, search, sort].some(
                value => value !== undefined &&
                typeof value !== "string"
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Query parameters must be strings"
            });
        }

        // Validate status
        const allowedStatuses = [
            "Pending",
            "In Progress",
            "Completed"
        ];

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status value"
            });
        }

        // Validate priority
        const allowedPriorities = [
            "Low",
            "Medium",
            "High"
        ];

        if (priority && !allowedPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority value"
            });
        }

        // Validate sorting
        if (sort && !["latest", "oldest"].includes(sort)) {
            return res.status(400).json({
                success: false,
                message: "Sort must be latest or oldest"
            });
        }

        // Build database filter
        const filter = {};

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        // Search tasks by title
        if (search) {
            const safeSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.title = {
                $regex: safeSearch,
                $options: "i"
            };
        }

        // Default: newest tasks first
        const sortOption = sort === "oldest"
            ? { createdAt: 1 }
            : { createdAt: -1 };

        const tasks = await Task.find(filter).sort(sortOption);

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


// GET a single task by ID
const getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE a task by ID
const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        // Validate request body
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Request body must be a JSON object"
            });
        }

        // Only allow these fields to be updated
        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "dueDate"
        ];

        const receivedFields = Object.keys(req.body);

        // Reject unsupported fields
        const invalidFields = receivedFields.filter(
            field => !allowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Unsupported fields: ${invalidFields.join(", ")}`
            });
        }

        // Check whether at least one field is provided
        if (receivedFields.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide fields to update"
            });
        }

        // Validate title
        if (
            req.body.title !== undefined &&
            (typeof req.body.title !== "string" ||
             req.body.title.trim() === "")
        ) {
            return res.status(400).json({
                success: false,
                message: "Task title cannot be empty"
            });
        }

        // Validate date
        if (
            req.body.dueDate !== undefined &&
            req.body.dueDate !== null &&
            (
                typeof req.body.dueDate !== "string" ||
                Number.isNaN(Date.parse(req.body.dueDate))
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid due date"
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask
        });

    } catch (error) {
        next(error);
    }
};


// DELETE a task by ID
const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            data: deletedTask
        });

    } catch (error) {
        next(error);
    }
};


// GET task summary statistics
const getTaskStats = async (req, res, next) => {
    try {
        const total = await Task.countDocuments();

        const pending = await Task.countDocuments({
            status: "Pending"
        });

        const inProgress = await Task.countDocuments({
            status: "In Progress"
        });

        const completed = await Task.countDocuments({
            status: "Completed"
        });

        res.status(200).json({
            success: true,
            data: {
                total,
                pending,
                inProgress,
                completed
            }
        });

    } catch (error) {
        next(error);
    }
};


// Export all controller functions
module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
};
