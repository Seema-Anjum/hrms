HRMS (Human Resource Management System)

A simple HRMS application with authentication, employee management, and team management. Built with Node.js, SQLite, Express, and React with a modern dark-themed UI.

Features

Authentication & Authorization

Register an organisation with admin user

Login / Logout

JWT-based authentication

Employee Management

Add, update, delete employees

Assign employees to teams

Team Management

Add, update, delete teams

View employee count per team

Frontend

React app with dark-themed UI

Responsive and minimal design

Backend

Node.js + Express

SQLite database

Tech Stack

Frontend: React, Axios, CSS

Backend: Node.js, Express, SQLite, JWT, bcrypt

Tools: dotenv, VS Code, Postman (for API testing)

Setup Instructions
1. Clone Repository
git clone <repository-url>
cd hrms

2. Backend Setup
cd backend
npm install


Create a .env file:

PORT=5000
JWT_SECRET=your_jwt_secret


Run the server:

node server.js

3. Frontend Setup
cd frontend
npm install
npm run dev


Open browser at http://localhost:5173

4. Notes

All API requests use JWT tokens stored in localStorage

Make sure backend is running on port 5000 to avoid CORS issues

API Endpoints
Auth
Method	Endpoint	Description
POST	/api/auth/register-org	Register organisation + admin
POST	/api/auth/login	Login user
POST	/api/auth/logout	Logout user (requires token)
Employees
Method	Endpoint	Description
GET	/api/employees	List employees
POST	/api/employees	Add employee
PUT	/api/employees/:id	Update employee
DELETE	/api/employees/:id	Delete employee
Teams
Method	Endpoint	Description
GET	/api/teams	List teams
POST	/api/teams	Add team
PUT	/api/teams/:id	Update team
DELETE	/api/teams/:id	Delete team
Frontend Pages

Login: /

Dashboard: /dashboard

Employees: /employees

Teams: /teams
