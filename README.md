# QuickChat — MERN Real-Time Chat App

A full-stack real-time chat application built with MongoDB, Express, React, and Node.js, featuring Socket.io for live messaging, JWT authentication, and Cloudinary for image uploads.

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19, Vite, Tailwind CSS v4     |
| Backend  | Node.js, Express 5                  |
| Database | MongoDB (Mongoose)                  |
| Realtime | Socket.io                           |
| Auth     | JWT (jsonwebtoken + bcryptjs)       |
| Images   | Cloudinary                          |

---

## Features

- Sign up / Login with JWT authentication
- Real-time messaging via Socket.io
- Online/offline user status indicators
- Image sharing in chat (uploaded to Cloudinary)
- Profile picture and bio update
- Unseen message badges
- User search in sidebar
- Responsive design (mobile + desktop)

---

## Project Structure

```
chat_app/
├── server/
│   ├── controllers/
│   │   ├── userControllers.js
│   │   └── messageControllers.js
│   ├── lib/
│   │   ├── db.js
│   │   ├── cloudinary.js
│   │   └── utlis.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── message.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   └── messageRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── client/
    ├── context/
    │   ├── AuthContext.jsx
    │   └── ChatContext.jsx
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   ├── ChatContainer.jsx
    │   │   └── RightSidebar.jsx
    │   ├── lib/
    │   │   └── utilis.js
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── HomePage.jsx
    │   │   └── ProfilePage.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    ├── vite.config.js
    └── .env.example
```

---

## Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account (free tier works)

---

### 1. Clone / Extract the project

```bash
unzip chat_app.zip
cd chat_app
```

---

### 2. Server Setup

```bash
cd server
npm install
```

Copy the env example and fill in your values:
```bash
cp .env.example .env
```

Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/chat_app
JWT_SECRET=some_long_random_secret_string

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

CLIENT_URL=http://localhost:5173
```

Start the server:
```bash
npm run dev      # development (nodemon)
npm start        # production
```

Server will run at: `http://localhost:5000`

---

### 3. Client Setup

```bash
cd client
npm install
```

Copy the env example:
```bash
cp .env.example .env
```

Edit `client/.env`:
```
VITE_BACKEND_URL=http://localhost:5000
```

Start the client:
```bash
npm run dev
```

Client will run at: `http://localhost:5173`

---

### 4. Open in Browser

Navigate to `http://localhost:5173`, create an account, and start chatting!

---

## API Endpoints

### Auth Routes (`/api/auth`)
| Method | Endpoint          | Description            | Auth |
|--------|-------------------|------------------------|------|
| POST   | /signup           | Register new user      | No   |
| POST   | /login            | Login user             | No   |
| PUT    | /update-profile   | Update name/bio/pic    | Yes  |
| GET    | /check            | Check auth status      | Yes  |

### Message Routes (`/api/messages`)
| Method | Endpoint        | Description                    | Auth |
|--------|-----------------|--------------------------------|------|
| GET    | /users          | Get all users + unseen counts  | Yes  |
| GET    | /:id            | Get messages with a user       | Yes  |
| POST   | /send/:id       | Send a message                 | Yes  |
| PUT    | /mark/:id       | Mark message as seen           | Yes  |

---

## Socket Events

| Event           | Direction        | Payload              |
|-----------------|------------------|----------------------|
| getOnlineUsers  | Server → Client  | Array of user IDs    |
| newMessage      | Server → Client  | Message object       |

---

## Environment Variables Summary

### Server
| Variable               | Description                    |
|------------------------|--------------------------------|
| PORT                   | Server port (default 5000)     |
| MONGO_URI              | MongoDB connection string      |
| JWT_SECRET             | Secret for signing JWT tokens  |
| CLOUDINARY_CLOUD_NAME  | Cloudinary cloud name          |
| CLOUDINARY_API_KEY     | Cloudinary API key             |
| CLOUDINARY_API_SECRET  | Cloudinary API secret          |
| CLIENT_URL             | Frontend URL for CORS          |

### Client
| Variable            | Description           |
|---------------------|-----------------------|
| VITE_BACKEND_URL    | Backend server URL    |
