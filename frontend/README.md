# 🏠 HouseRent — Web-Based Property Rental Platform

A full-stack web application built with the **MERN Stack** that connects property renters, owners, and administrators in one platform.

---

## 📌 About the Project

HouseRent is a web-based property rental platform that connects three types of users:

- **Renter** — Browse available properties, submit booking requests, and chat with owners
- **Owner** — List and manage rental properties, respond to booking requests, and chat with renters
- **Admin** — Approve owner accounts, manage users, properties, and bookings across the platform

---

## ✨ Features

- User registration with role selection (Renter / Owner)
- Admin-based owner account verification
- Role-specific dashboards for Renter, Owner, and Admin
- Property listing with image upload (Multer)
- Property browsing and detail view
- Booking lifecycle management (pending → confirmed / cancelled)
- Real-time in-app messaging via Socket.io
- JWT-based authentication and role-based access control
- Password hashing with bcrypt

---

## 🛠️ Tech Stack

| Layer          | Technology                                  |
| -------------- | ------------------------------------------- |
| Frontend       | React.js, Vite, Tailwind CSS, Framer Motion |
| Backend        | Node.js, Express.js                         |
| Database       | MongoDB, Mongoose                           |
| Authentication | JSON Web Token (JWT), bcrypt.js             |
| File Upload    | Multer                                      |
| Real-time      | Socket.io                                   |
| API Testing    | Postman                                     |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or above
- [MongoDB](https://www.mongodb.com/) (local) or a [MongoDB Atlas](https://www.mongodb.com/atlas) account
- [Git](https://git-scm.com/)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/houserent-mern.git
cd houserent-mern
```

**2. Install backend dependencies**

```bash
cd backend
npm install
```

**3. Install frontend dependencies**

```bash
cd ../frontend
npm install
```

**4. Set up environment variables**

Create a `.env` file inside the `backend` folder and add the following:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

**5. Run the application**

Open two terminals:

Terminal 1 — Backend:

```bash
cd backend
npm start
```

Terminal 2 — Frontend:

```bash
cd frontend
npm run dev
```

The backend will run on `http://localhost:5000`  
The frontend will run on `http://localhost:5173`

> **Note:** Make sure the backend is running before starting the frontend.

---

## 📁 Folder Structure

```
houserent-mern/
├── backend/
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── ownerController.js
│   │   └── adminController.js
│   ├── models/
│   │   ├── UserSchema.js
│   │   ├── PropertySchema.js
│   │   ├── BookingSchema.js
│   │   ├── BookingHistory.js
│   │   └── ChatSchema.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── ownerRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── uploads/
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       │   ├── renter/
│       │   ├── owner/
│       │   └── admin/
│       ├── context/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
└── README.md
```

---

## 📡 API Endpoints

### User Routes `/api/users`

| Method | Endpoint    | Description                  | Auth         |
| ------ | ----------- | ---------------------------- | ------------ |
| POST   | /register   | Register a new user          | No           |
| POST   | /login      | Login and get JWT token      | No           |
| GET    | /properties | Get all available properties | Yes (Renter) |
| POST   | /book/:id   | Submit a booking request     | Yes (Renter) |
| GET    | /bookings   | Get renter booking history   | Yes (Renter) |

### Owner Routes `/api/owner`

| Method | Endpoint      | Description                 | Auth        |
| ------ | ------------- | --------------------------- | ----------- |
| POST   | /property     | Add a new property listing  | Yes (Owner) |
| GET    | /properties   | Get all owner properties    | Yes (Owner) |
| PUT    | /property/:id | Update a property listing   | Yes (Owner) |
| DELETE | /property/:id | Delete a property listing   | Yes (Owner) |
| GET    | /bookings     | Get all booking requests    | Yes (Owner) |
| PUT    | /booking/:id  | Confirm or reject a booking | Yes (Owner) |

### Admin Routes `/api/admin`

| Method | Endpoint      | Description              | Auth        |
| ------ | ------------- | ------------------------ | ----------- |
| GET    | /users        | Get all users            | Yes (Admin) |
| PUT    | /approve/:id  | Approve an owner account | Yes (Admin) |
| GET    | /properties   | Get all properties       | Yes (Admin) |
| DELETE | /property/:id | Delete a property        | Yes (Admin) |
| GET    | /bookings     | Get all bookings         | Yes (Admin) |

---

## 🔐 Environment Variables

| Variable     | Description                                        |
| ------------ | -------------------------------------------------- |
| `MONGO_URI`  | MongoDB connection string                          |
| `JWT_SECRET` | Secret key for signing JWT tokens                  |
| `PORT`       | Port number for the backend server (default: 5000) |

## 👤 Author

Kety Nandini
Full Stack Developer

---

> This project was built as part of a Full Stack MERN development course.
