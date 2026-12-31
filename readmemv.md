# Noted! 📝

### A little organization, a little personality.

Noted! is a full-stack, notebook-inspired task management application that brings the familiar experience of writing tasks in a traditional notebook into a modern digital workspace. Users can create, edit, organize, and track their daily tasks through a personalized interface featuring handwritten typography, lined-paper styling, and customizable light and dark themes.

Built with React, Node.js, Express, and MongoDB, Noted! combines an interactive frontend with a RESTful API, JWT authentication, and role-based administrative functionality.

## ✨ Features

### Personal Task Management

- Create new tasks.
- Edit existing tasks directly within the task list.
- Delete tasks.
- Mark tasks as completed or incomplete.
- Tasks are stored persistently in MongoDB.
- Each user's tasks are associated with their individual account.

### User Authentication

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Persistent login sessions using browser local storage.
- Automatic authentication token attachment through Axios interceptors.

### Administrative Dashboard

- Role-based access control for administrators.
- View registered users.
- View user roles and account creation dates.
- Delete user accounts.
- Prevent administrators from deleting their own accounts.

### Visual Design & User Experience

- Notebook-inspired interface with lined paper and a red margin.
- Handwritten typography using Caveat and Patrick Hand fonts.
- Marble-textured background.
- Custom-designed checkboxes and task completion animations.
- Interactive hover effects and subtle rotations.
- Responsive layouts for different screen sizes.
- Customizable light and dark themes.

## 🛠️ Technologies Used

### Frontend

- React 19
- JavaScript (ES Modules)
- Vite
- Bootstrap 5
- Axios
- CSS3

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- CORS
- dotenv

### Development Tools

- ESLint
- Nodemon
- Git and GitHub

## 🏗️ Application Architecture

Noted! uses a client-server architecture with a React frontend communicating with a Node.js and Express backend through RESTful API endpoints.

### Frontend

- React components manage the user interface and application state.
- React Context API manages authentication state.
- Axios handles communication with the backend.
- CSS custom properties support theme switching and visual consistency.

### Backend

- Express organizes API routes.
- Controllers handle application logic.
- JWT middleware verifies authenticated requests.
- Role-based middleware restricts administrative endpoints.
- Mongoose manages database models and MongoDB interactions.

### Database

- MongoDB stores user accounts and task data.
- Each task references its associated user.
- User passwords are stored as bcrypt hashes rather than plaintext.

## 🚀 Getting Started

Follow these instructions to run Noted! locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas account)
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Set Up the Backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file in the server directory:

```env
PORT=5600
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret_key
```

Replace the example values with your actual MongoDB connection string and a securely generated JWT secret.

Start the backend development server:

```bash
npm run dev
```

The backend will run on:

`http://localhost:5600`

### 3. Set Up the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd client
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_BACKEND_URL=http://localhost:5600/api
```

Start the frontend development server:

```bash
npm run dev
```

Vite will display the local development URL in your terminal.

### 4. Create an Account

Open the application in your browser and register a new account.

Your account will initially receive the standard user role.

Administrative access is available to accounts assigned the `admin` role.

## 📡 API Endpoints

All API endpoints are prefixed with `/api`.

### Authentication

| Method | Endpoint         | Description                   |
| ------ | ---------------- | ----------------------------- |
| POST   | `/auth/register` | Register a new user           |
| POST   | `/auth/login`    | Authenticate an existing user |

### Tasks

| Method | Endpoint     | Description                         |
| ------ | ------------ | ----------------------------------- |
| GET    | `/todos`     | Retrieve authenticated user's tasks |
| POST   | `/todos`     | Create a new task                   |
| PUT    | `/todos/:id` | Update a task                       |
| DELETE | `/todos/:id` | Delete a task                       |

Task endpoints require a valid JWT authentication token.

### Administration

| Method | Endpoint           | Description               |
| ------ | ------------------ | ------------------------- |
| GET    | `/admin/users`     | Retrieve registered users |
| DELETE | `/admin/users/:id` | Delete a user account     |

Administrative endpoints require authentication and administrator privileges.

## 📁 Project Structure

The application is organized into separate frontend and backend directories.

```text
Noted/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── index.js
│   └── package.json
│
└── README.md
```

## 💡 What I Learned

Developing Noted! provided an opportunity to build and connect a full-stack application while exploring both backend functionality and frontend design.

Key areas of development included:

- Building a RESTful API with Express and MongoDB.
- Implementing JWT authentication and password hashing.
- Managing authentication state with React Context.
- Creating protected routes and role-based authorization.
- Connecting frontend components to backend endpoints using Axios.
- Designing a responsive interface with custom CSS.
- Implementing interactive light and dark themes.
- Organizing application logic into reusable components, controllers, models, and middleware.

---

**Noted! — Because sometimes the best ideas start with putting pen to paper.** 📝
