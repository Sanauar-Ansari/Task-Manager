# Live URL- https://fanciful-shortbread-f029ce.netlify.app



# Task Management System

A full-stack **Task Management System** that allows user to create, update and delete task for themself.  

This project was built using **React.js (frontend)** and **Node.js + Express + MongoDB (backend)** with JWT authentication integration.

---

## Features

1. **User Authentication**
- Secure **JWT-based login** for task management.  
- Protected APIs with middleware authentication.  

2. **CRUD Operation**
- Generate a task and also you can change status, edit and delete the task.  


3. **Responsive UI**
- Built with React + Tailwind CSS for a clean and simple UI.  
- Includes success messages, alerts, and hover animations for better UX.  

---

##  Tech Stack

| **Frontend** | **Backend** | **Database** | **Other** |
|-------------|-------------|-------------|-----------|
| React.js | Node.js + Express.js | MongoDB (Mongoose) | JWT (Auth) |
| Axios (API Calls) | Tailwind CSS / Custom CSS | CORS, dotenv | | Render (Deployment) |


## Installation & Setup

### 1 Clone the Repository
---
git clone https://github.com/Sanauar-Ansari/Task-Manager.git
cd mea_tech_frontend


2️ Setup Backend
cd Backend
npm install


Create a .env file in the backend folder:

PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_jwt_secret
BACKEND_URL=https://task-manager-dfjr.onrender.com


Run the backend:

npm run dev

3️ Setup Frontend
cd ../frontend
npm install
npm run dev


Open the app at http://localhost:5173

 API Endpoints
Method	Endpoint	Description
POST	/api/register	   Register a new User
POST	/api/login      	Login user & get JWT token
GET	/api/fetch-task   To fetch the task
POST	/api/create-task   To create a new task
PUT	/api/update-task/:id   To update the existing task
DELETE  /api/delete-task/:id  To delete task

---

 ## Screenshots

![image alt](https://github.com/Sanauar-Ansari/Task-Manager/blob/32e946ea0d3bbdb3a51045cb13575076a56ed473/Screenshot%202025-10-13%20130437.png)
![image alt](https://github.com/Sanauar-Ansari/Task-Manager/blob/32e946ea0d3bbdb3a51045cb13575076a56ed473/Screenshot%202025-10-13%20130513.png)


 

