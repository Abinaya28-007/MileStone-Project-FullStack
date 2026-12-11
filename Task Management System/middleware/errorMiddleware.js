
const errorMiddleware = (err, req, res, next) => {

    let statusCode = 500;
    let message = "Internal Server Error";

    // Mongoose validation errors
    if (err.name === "ValidationError") {
        statusCode = 400;

        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    // Invalid MongoDB ID format
    else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID format";
    }

    // Invalid JSON request
    else if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        "body" in err
    ) {
        statusCode = 400;
        message = "Invalid JSON format";
    }

    // Other errors
    else {
        statusCode = err.statusCode || 500;

        message = statusCode === 500
            ? "Internal Server Error"
            : err.message;
    }

    // Pass error if response was already sent
    if (res.headersSent) {
        return next(err);
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};


// Handle unknown routes
const notFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`
    });
};


module.exports = {
    errorMiddleware,
    notFound
};
