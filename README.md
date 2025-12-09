# Skill Exchange Platform

A minimal MERN stack application for exchanging skills between users. Users can list skills they can teach, browse available skills, and send/receive learning requests.

## Features

### Backend (Minimal)

- **Authentication**: JWT-based auth with signup, login, and profile endpoints
- **Users**: Profile management with skills to teach/learn
- **Skills**: Create, browse, and view skill listings
- **Requests**: Send, receive, accept, and reject skill exchange requests

### Frontend

- **Authentication Pages**: Login and Signup
- **Home Page**: Browse all available skills with search and category filtering
- **Profile Page**: View and edit user profile with skills management
- **Add Skill**: Create new skill listings
- **Skill Details**: View detailed skill information and send requests
- **Requests**: Manage sent and received skill exchange requests

## Tech Stack

### Backend

- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend

- React
- React Router for navigation
- Axios for API calls
- TailwindCSS for styling

## Project Structure

```
skill-exchange/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── skillController.js
│   │   └── requestController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Skill.js
│   │   └── Request.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── skillRoutes.js
│   │   └── requestRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── Home.js
    │   │   ├── Profile.js
    │   │   ├── AddSkill.js
    │   │   ├── SkillDetails.js
    │   │   └── Requests.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── package.json
    ├── tailwind.config.js
    └── postcss.config.js
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**

   ```bash
   cd backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the `backend` directory:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/skill-exchange
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

   **Note:**

   - For local MongoDB: Use `mongodb://localhost:27017/skill-exchange`
   - For MongoDB Atlas: Use your connection string from Atlas dashboard
   - Change `JWT_SECRET` to a strong random string in production

4. **Start MongoDB:**

   - If using local MongoDB, make sure MongoDB service is running
   - If using MongoDB Atlas, ensure your connection string is correct

5. **Run the backend server:**

   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

   The backend server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create environment file (optional):**
   Create a `.env` file in the `frontend` directory if you need to change the API URL:

   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

   **Note:** The default API URL is `http://localhost:5000/api`, so this step is optional unless your backend runs on a different port.

4. **Start the frontend development server:**

   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users

- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile (Protected)

### Skills

- `POST /api/skills` - Create a new skill (Protected)
- `GET /api/skills` - Get all skills
- `GET /api/skills/:id` - Get skill by ID

### Requests

- `POST /api/requests` - Send a request (Protected)
- `GET /api/requests/sent` - Get sent requests (Protected)
- `GET /api/requests/received` - Get received requests (Protected)
- `PUT /api/requests/:id/accept` - Accept a request (Protected)
- `PUT /api/requests/:id/reject` - Reject a request (Protected)

## Usage

1. **Sign Up**: Create a new account with name, email, and password
2. **Login**: Sign in with your credentials
3. **Update Profile**: Add skills you can teach and skills you want to learn
4. **Add Skills**: Create skill listings that others can request
5. **Browse Skills**: View all available skills on the home page
6. **Request Skills**: Send requests to learn skills from other users
7. **Manage Requests**: Accept or reject incoming requests, view sent requests

## Development Notes

- The backend uses JWT tokens stored in localStorage on the frontend
- All protected routes require a valid JWT token in the Authorization header
- Passwords are hashed using bcryptjs before storing in the database
- The frontend automatically redirects to login if token is invalid or expired

## Troubleshooting

### Backend Issues

- **MongoDB Connection Error**: Ensure MongoDB is running and the connection string in `.env` is correct
- **Port Already in Use**: Change the `PORT` in `.env` or stop the process using port 5000
- **JWT Secret Error**: Make sure `JWT_SECRET` is set in `.env`

### Frontend Issues

- **API Connection Error**: Verify the backend is running and `REACT_APP_API_URL` is correct
- **CORS Error**: Ensure the backend has CORS enabled (already configured in `server.js`)
- **Build Errors**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

## License

ISC
