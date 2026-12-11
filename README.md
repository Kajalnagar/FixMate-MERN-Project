# FixMate – College Complaint Management System

A MERN-stack application for students to submit and track college complaints and for administrators to manage them.

## Features
- Student registration and login (JWT authentication).
- Submit complaints for Network/Wi-Fi, Cleanliness, Classroom, Washroom, Electricity, Water, Library, Canteen, Security, Transport and Other.
- Set priority: Low, Medium or High.
- Track complaint status: Pending, In Progress, Resolved or Rejected.
- Student dashboard with complaint counts and personal complaint history.
- Admin dashboard with all complaints, priority/status/category filters and summary counts.
- Admin can update complaint status and add an admin response.
- Responsive peach-and-white UI.

## Requirements
- Node.js 18+
- MongoDB Community Server or MongoDB Atlas
- npm

## 1. Configure the backend
Open a terminal in `backend`:
```bash
npm install
```
Copy `.env.example` to `.env` and update `MONGO_URI`, `JWT_SECRET`, and the admin credentials.
```bash
npm run seed:admin
npm run dev
```
The API runs at `http://localhost:5000`.

The seed command creates (or updates) the admin account using `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`.

## 2. Configure the frontend
Open another terminal in `frontend`:
```bash
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Demo workflow
1. Register a student account.
2. Log in and submit a complaint.
3. View its status in My Complaints.
4. Log out and log in using the admin credentials configured in `backend/.env`.
5. Open Admin Dashboard to filter and manage complaints.

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/complaints`
- `GET /api/complaints/my`
- `GET /api/complaints/:id`
- `GET /api/admin/complaints`
- `GET /api/admin/stats`
- `PATCH /api/admin/complaints/:id`

## Important
- Never share your `.env` file or commit real credentials to GitHub.
- The first admin is created only by the backend seed script. Public registration always creates a student account.
- This is a project starter suitable for local development; deploy with HTTPS, secure secrets, rate limiting, validation and production logging before real institutional use.
