# TaskFlow - Task Management App

A full-stack Task Management Web Application built with React, Node.js, Express, and MongoDB.

## Tech Stack

**Frontend:** React + Vite, Tailwind CSS, React Router, Axios, Context API  
**Backend:** Node.js, Express.js, MongoDB (in-memory via mongodb-memory-server), JWT Auth, bcrypt

## Features

- User Authentication (Register / Login / Logout)
- JWT-based protected routes
- Create, Edit, Delete, and track Tasks
- Filter by status, priority, due date
- Search tasks instantly
- Dashboard with stats and progress
- Dark / Light mode
- Responsive design (mobile, tablet, desktop)
- Toast notifications & loading states
- Pagination

## Getting Started

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`  
Backend runs on `http://localhost:5000`

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Dashboard stats |
