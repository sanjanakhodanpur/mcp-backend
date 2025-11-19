MCP Backend – Authentication & API Server

This is the backend server for the MCP Project, built using Node.js, Express, MongoDB, JWT Authentication, and organized in a modular folder structure.

The backend provides:

✔ User Signup
✔ User Login
✔ JWT Token Authentication
✔ MongoDB Integration
✔ Modular Routes (auth, classify, reports)
✔ Secure password hashing (bcrypt)

Project Folder Structure
backend/
│
├── node_modules/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── classify.js
│   │   └── reports.js
│   ├── utils/
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md

Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/YOUR_USERNAME/mcp-backend.git
cd mcp-backend

--Install Dependencies
npm install

3.Create .env File
--Inside the backend folder, create a .env file:
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000

note:The .env file is NOT included in GitHub, each teammate must create their own.

4️⃣ Run Backend Server
Development mode (auto-reload)
npm run dev

Production mode
npm start
You should see:

✔ Server running on port 5000
✔ MongoDB connected

🔐 API Endpoints
1. User Signup

POST /api/auth/signup

Body JSON:
{
  "name": "Sanjana",
  "email": "sanjana@example.com",
  "password": "MyStrongPass123",
  "role": "citizen"
}

Success Response:
{
  "success": true,
  "message": "Signup successful",
  "token": "...",
  "user": {
    "id": "12345",
    "name": "Sanjana",
    "email": "sanjana@example.com",
    "role": "citizen"
  }
}

2. User Login

POST /api/auth/login

Body JSON:
{
  "email": "sanjana@example.com",
  "password": "MyStrongPass123"
}

Success Response:
{
  "success": true,
  "message": "Login successful",
  "token": "...",
  "user": {
    "name": "Sanjana",
    "email": "sanjana@example.com",
    "role": "citizen"
  }
}

🧪 Testing the API (Postman)

Open Postman

Use:

POST http://localhost:5000/api/auth/signup

POST http://localhost:5000/api/auth/login

Set Body → raw → JSON

Insert JSON data

Hit Send

🛠 Technologies Used

Node.js

Express.js

MongoDB & Mongoose

JWT Authentication

bcrypt for password hashing

dotenv

Nodemon

👨‍💻 Team Guidelines

📌 Every teammate MUST DO:

✔ Clone repo
✔ Run npm install
✔ Create .env file
✔ Start server using npm run dev

📌 Never push:

node_modules

.env

personal secrets
These are already in .gitignore.