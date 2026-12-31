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

### 4. Create an Account

Open the application in your browser and register a new account.

Your account will initially receive the standard user role.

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
