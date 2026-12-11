
# Task Management System

A RESTful Task Management API built using Node.js, Express.js, MongoDB and Mongoose.

## Project Overview

The Task Management System helps users organize and manage their daily tasks efficiently. Users can create tasks, assign priorities, set deadlines, update task statuses, and track their progress through a centralized REST API.

## Features

- Create new tasks
- Retrieve all tasks
- Retrieve a task by ID
- Update task details
- Delete tasks
- Filter tasks by status
- Filter tasks by priority
- Search tasks by title
- Sort tasks by creation date
- View task summary statistics
- MongoDB database persistence
- Input validation and error handling

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| dotenv | Environment configuration |
| Nodemon | Development tool |
| Postman | API testing |

## Project Structure

    Task Management System/
    ├── config/
    │   └── db.js
    ├── models/
    │   └── taskModel.js
    ├── controllers/
    │   └── taskController.js
    ├── routes/
    │   └── taskRoutes.js
    ├── middleware/
    │   └── errorMiddleware.js
    ├── server.js
    ├── .env
    ├── .env.example
    ├── .gitignore
    ├── package.json
    └── README.md

## Task Data Structure

Each task contains:

| Field | Description |
|---|---|
| _id | Automatically generated ID |
| title | Task title (required) |
| description | Task details |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task deadline |
| createdAt | Creation timestamp |
| updatedAt | Last update timestamp |

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Server status |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Get task statistics |

### Filtering, Searching and Sorting

- `GET /api/tasks?status=Pending`
- `GET /api/tasks?priority=High`
- `GET /api/tasks?search=assignment`
- `GET /api/tasks?sort=latest`
- `GET /api/tasks?sort=oldest`

Filters can be combined.

## Installation and Setup

### 1. Clone the repository

    git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Navigate to the project directory

    cd "Task Management System (Node.js & MongoDB)"

### 3. Install dependencies

    npm install

### 4. Configure environment variables

Create a `.env` file:

    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/task_management

### 5. Start the development server

    npm run dev

### 6. API Testing

Use Postman to test all REST API endpoints.

## Error Handling

The API handles:

- Missing required fields
- Invalid task IDs
- Invalid status and priority values
- Tasks not found
- Invalid JSON requests
- Internal server errors
- Non-existing routes

## Future Enhancements

- User authentication
- Task reminders
- Pagination
- Dashboard integration
- Task deadline notifications

## Learning Outcomes

- Understanding REST API architecture
- Implementing CRUD operations
- Working with MongoDB and Mongoose
- Understanding Express middleware
- Implementing validation and error handling
- Testing APIs using Postman

## AI Assistance

AI tools were used as learning and development support during this project. The implementation was reviewed and studied to understand the backend architecture, API logic, database operations and error handling.

## Author

Developed as a backend development project using Node.js and MongoDB.
## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Task created successfully |
| 400 | Invalid request or input |
| 404 | Task or route not found |
| 500 | Internal server error |
## Live API

Deployment Platform: Render

Live API URL: To be added after deployment.

MongoDB Database: MongoDB Atlas