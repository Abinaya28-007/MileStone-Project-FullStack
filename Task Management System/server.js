
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const taskRoutes = require("./routes/taskRoutes");

const {
    errorMiddleware,
    notFound
} = require("./middleware/errorMiddleware");

const app = express();

const PORT = process.env.PORT || 5000;


// Parse incoming JSON requests
app.use(express.json());


// API health check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Task Management API is running"
    });
});


// Mount task routes
app.use("/api/tasks", taskRoutes);


// Handle unknown routes
app.use(notFound);


// Central error handler
app.use(errorMiddleware);


// Start application after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error(
            "Server startup failed:",
            error.message
        );
    }
};

startServer();

