# FixMate – College Complaint Management System

**Report. Track. Resolve.**

**MCA Academic Project – KIET Group of Institutions**

FixMate is a full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** based College Complaint Management System designed to simplify and organize the process of reporting, managing, tracking and resolving campus-related issues.

The platform provides separate interfaces for students and administrators. Students can submit complaints, select priority levels and track their complaint status, while administrators can view, manage, update and respond to complaints through an admin dashboard.

---

## 1. Project Overview

FixMate provides a centralized digital platform for managing college complaints.

Students can report problems related to campus facilities, including network connectivity, classroom maintenance, cleanliness, electricity, water supply, washrooms, library and other institutional services.

The system allows students to select complaint priorities such as High, Medium and Low and monitor progress through different complaint statuses.

Administrators can access a centralized dashboard to monitor complaints, filter records, update complaint statuses and manage reported issues.

The application aims to make campus complaint management more organized, transparent and efficient.

---

## 2. Problem Statement

In many educational institutions, students report campus-related problems through verbal communication, registers or informal messaging platforms.

These traditional methods can make complaint tracking difficult and may result in delayed responses, poor communication, lack of transparency and difficulty maintaining complaint records.

There is a need for a centralized digital system that allows students to submit complaints easily and enables administrators to manage and monitor them efficiently.

FixMate addresses these challenges by providing an online complaint management platform with student and administrator modules.

---

## 3. Objectives

- Develop a centralized digital platform for college complaint management.
- Provide students with an easy interface to submit complaints.
- Allow students to select complaint categories and priority levels.
- Enable students to track complaint progress and status.
- Provide administrators with a centralized complaint management dashboard.
- Allow administrators to view, filter and update complaints.
- Implement secure user authentication and role-based access.
- Store user and complaint information in MongoDB.
- Improve communication and transparency between students and college administration.
- Reduce manual complaint handling and improve the overall complaint management process.

---

## 4. Key Features

- **Student Registration and Login:** Secure registration and login functionality for students.
- **Admin Authentication:** Separate administrator access for managing campus complaints.
- **Complaint Submission:** Students can submit complaints by providing relevant details, descriptions and categories.
- **Priority Management:** Complaints can be assigned High, Medium or Low priority.
- **Complaint Tracking:** Students can monitor the current status of their submitted complaints.
- **Student Dashboard:** Provides students with access to their complaint information and records.
- **Admin Dashboard:** Provides administrators with an overview of submitted complaints and complaint statistics.
- **Complaint Management:** Administrators can view complaint details and manage reported issues.
- **Status Updates:** Administrators can update complaint statuses, including Pending, In Progress, Resolved and Rejected.
- **Complaint Filtering:** Administrators can organize complaints using available filtering options.
- **Database Management:** MongoDB stores application data, including user and complaint information.
- **Responsive User Interface:** A clean white-and-peach themed interface designed for a user-friendly experience.

---

## 5. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js, JavaScript, HTML5, CSS3 |
| **Frontend Build Tool** | Vite |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose ODM |
| **API Communication** | Axios, REST APIs |
| **Authentication** | JSON Web Token (JWT) |
| **Styling** | CSS3, Bootstrap |
| **Icons** | Lucide React |
| **Development Tools** | Visual Studio Code, npm |
| **Database Interface** | MongoDB Compass |
| **Version Control** | Git and GitHub |

---

## 6. System Architecture

FixMate follows a three-layer MERN architecture consisting of the frontend, backend and database.

```text
             STUDENT / ADMIN
                    |
                    |
             REACT FRONTEND
               (Vite)
             Port: 5173
                    |
                    |
          React Components and Pages
                    |
                    |
             Axios HTTP Client
                    |
                    |
               REST APIs
                    |
                    |
            EXPRESS BACKEND
              (Node.js)
             Port: 5000
                    |
                    |
             API ROUTES
                    |
                    |
        Authentication Middleware
                    |
                    |
              CONTROLLERS
                    |
                    |
               MONGOOSE
                    |
                    |
                MONGODB
                    |
                    |
            DATABASE: FIXMATE
                    |
              -------------
              |           |
            Users      Complaints
```

### Working Architecture

1. The user interacts with the React frontend.
2. React components collect user input and display information.
3. Axios sends HTTP requests to the Express backend.
4. Express receives and processes API requests.
5. Authentication middleware verifies protected requests.
6. Controllers handle application operations.
7. Mongoose communicates with MongoDB.
8. MongoDB stores and retrieves application data.
9. The backend sends responses to the frontend.
10. React updates the interface with the received information.

---

## 7. Project Folder Structure

```text
FixMate_MERN_Project/
│
├── backend/
│   ├── node_modules/
│   ├── src/
│   │   └── config/
│   │       └── db.js
│   │
│   ├── scripts/
│   │   └── seedAdmin.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── admin/
│   │   │   ├── AdminDashboard
│   │   │   ├── AdminComplaints
│   │   │   └── AdminUsers
│   │   │
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── README.md
└── package-lock.json
```

### Important Files and Their Responsibilities

**Backend**

- `server.js` – Main entry point of the backend application. Initializes the Express server and its configurations.
- `src/config/db.js` – Establishes the MongoDB connection using Mongoose.
- `scripts/seedAdmin.js` – Creates or prepares the initial administrator account.
- `package.json` – Contains backend dependencies and execution scripts.
- `.env` – Stores environment variables and database configuration.

**Frontend**

- `main.jsx` – Entry point of the React application.
- `App.jsx` – Main application component and page routing.
- `admin/` – Contains administrator dashboard and management components.
- `components/` – Contains reusable interface components.
- `pages/` – Contains application pages.
- `assets/` – Stores images and other frontend assets.
- `index.css` – Contains application-wide styling.
- `package.json` – Contains frontend dependencies and scripts.
- `vite.config.js` – Contains Vite development and build configuration.

---

## 8. Application Modules

### 8.1 Student Module

The student module provides the interface for submitting and tracking campus complaints.

Main functionalities:

- Student registration.
- Student login.
- Complaint submission.
- Complaint category selection.
- Priority selection.
- Viewing submitted complaints.
- Tracking complaint status.

### 8.2 Admin Module

The administrator module provides centralized control over complaint management.

Main functionalities:

- Admin login.
- View all submitted complaints.
- View complaint details.
- Monitor complaint statistics.
- Filter complaints.
- Update complaint status.
- Manage complaint records.
- View user information through the admin interface.

### 8.3 Authentication Module

The authentication module manages user login and registration.

It supports:

- User registration.
- Credential verification.
- JWT-based authentication.
- Protected API access.
- Student and administrator role-based access.

---

## 9. Database Design (MongoDB)

FixMate uses MongoDB as its primary database and Mongoose as its Object Data Modeling library.

The database stores information required for authentication and complaint management.

**Database Name:** `fixmate`

### User Collection

Stores user account information.

Typical fields include:

- User name
- Email address
- Password (securely hashed)
- User role
- Account timestamps

### Complaint Collection

Stores complaints submitted by students.

Typical fields include:

- Complaint title
- Category
- Description
- Priority
- Status
- Student reference
- Admin response, where supported
- Creation and update timestamps

### Database Connectivity

Local MongoDB connection:

```text
mongodb://127.0.0.1:27017/fixmate
```

MongoDB Compass can be used to view the database, collections and stored documents.

---

## 10. RESTful API Documentation

The backend provides REST API endpoints for authentication and complaint management.

**Base URL:**

```text
http://localhost:5000/api
```

### Authentication APIs

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/auth/register` | Register a student account |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/me` | Retrieve authenticated user information |

### Student Complaint APIs

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/complaints` | Submit a new complaint |
| GET | `/complaints/my` | Retrieve complaints of the logged-in student |
| GET | `/complaints/:id` | Retrieve a particular complaint |

### Administrator APIs

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/admin/complaints` | Retrieve complaints for administration |
| GET | `/admin/stats` | Retrieve dashboard statistics |
| PATCH | `/admin/complaints/:id` | Update complaint information and status |

**Authentication:** Protected endpoints require a valid JWT token in the authorization header.

```text
Authorization: Bearer <JWT_TOKEN>
```

---

## 11. Frontend and Backend Connectivity

FixMate uses Axios to establish communication between the React frontend and Express backend.

The frontend and backend run on separate development servers.

| Application | Local Address |
| :--- | :--- |
| React Frontend | `http://localhost:5173` |
| Express Backend | `http://localhost:5000` |
| MongoDB | `mongodb://127.0.0.1:27017` |

### Complaint Submission Workflow

1. Student opens the complaint submission page.
2. Student enters complaint information.
3. Student selects a category and priority.
4. Student clicks the Submit button.
5. React collects the form information.
6. Axios sends a POST request to the backend.
7. Express processes the complaint request.
8. Mongoose saves the complaint in MongoDB.
9. Backend returns a response.
10. Frontend displays the submission result.

### Complaint Status Update Workflow

1. Admin opens the complaint management dashboard.
2. Admin selects a complaint.
3. Admin updates its status.
4. Axios sends a PATCH request.
5. Backend validates the request and updates the record.
6. MongoDB stores the updated status.
7. Student can view the latest complaint status.

---

## 12. Authentication and Security

FixMate uses authentication and authorization mechanisms to protect application functionality.

- **JWT Authentication:** JSON Web Tokens are used to authenticate users.
- **Password Protection:** Passwords are stored using secure hashing rather than plain text.
- **Role-Based Access:** Student and administrator functionality is separated using user roles.
- **Protected Routes:** Restricted operations require authentication.
- **Environment Variables:** Sensitive configuration values are stored in environment files.
- **CORS:** Cross-Origin Resource Sharing is configured to allow frontend-backend communication.

---

## 13. Local Installation and Environment Setup

### Run the complete app with Docker

Docker and the Docker Compose plugin are required. From the repository root, copy `.env.example` to `.env`, then set a unique `JWT_SECRET` and `ADMIN_PASSWORD`. The `.env` file is ignored by Git.

```bash
cp .env.example .env
# Edit .env and replace the placeholder values.
docker compose up --build -d
docker compose run --rm backend npm run seed:admin
```

Open the frontend at `http://localhost:3000`. Sign in as the admin using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from `.env`. The API is available at `http://localhost:5000`; MongoDB data is stored in a Docker volume.

Stop the app with `docker compose down`. To also remove the database volume and its data, run `docker compose down -v`.

### Prerequisites

Install the following software:

- Node.js
- npm
- MongoDB Community Server or MongoDB Atlas
- MongoDB Compass
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Kajalnagar/FixMate-MERN-Project.git
```

Navigate to the project directory:

```bash
cd FixMate-MERN-Project
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/fixmate
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
ADMIN_NAME=FixMate Admin
ADMIN_EMAIL=admin@fixmate.com
ADMIN_PASSWORD=your_admin_password
```

Use your own secure JWT secret and administrator password.

Never commit your actual `.env` file to GitHub.

### 4. Prepare the Admin Account

Run:

```bash
npm run seed:admin
```

This executes the administrator seeding script.

### 5. Start the Backend

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

---

## 14. Testing

The application can be tested using the following functional test cases.

| Test Case | Expected Result |
| :--- | :--- |
| Student registration | Student account is created |
| Student login | Student is authenticated |
| Admin login | Administrator is authenticated |
| Complaint submission | Complaint is saved in MongoDB |
| Priority selection | Selected priority is assigned |
| Complaint tracking | Student can view complaint status |
| Admin complaint listing | Admin can view complaints |
| Status update | Complaint status is updated |
| Invalid login | Appropriate error message is displayed |
| Protected API access | Unauthorized requests are rejected |

Testing should be performed with valid and invalid inputs to verify the correctness of application functionality.

---

## 15. Deployment

### Deploy the full app on Render

The root `render.yaml` Blueprint deploys the frontend and API together as one Render web service. MongoDB must be hosted separately on MongoDB Atlas.

1. Create a MongoDB Atlas database and database user. Allow connections from Render in the Atlas Network Access settings; for a quick setup, Atlas permits `0.0.0.0/0`, but restrict this to Render's outbound IP ranges when available.
2. In Render, choose **New → Blueprint**, connect this GitHub repository, and select the branch containing `render.yaml`.
3. When prompted, set `MONGO_URI` to the Atlas connection URI for the `fixmate` database, and provide `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD`. The Blueprint generates `JWT_SECRET`; secrets are configured in Render and must not be committed to GitHub.
4. Deploy the Blueprint and open the generated `https://<service-name>.onrender.com` URL.

The service seeds or updates its configured admin account when it starts. GitHub hosts the source code; Render hosts the application, and Atlas hosts the database.

---

## 16. Future Scope

- Email notifications for complaint submission and status updates.
- Complaint image and document attachments.
- Real-time complaint status notifications.
- Advanced complaint analytics and reporting.
- Department-wise complaint assignment.
- Automatic complaint assignment to responsible departments.
- Complaint escalation for unresolved issues.
- Student feedback and rating after complaint resolution.
- Mobile application for easier accessibility.
- Integration with college ERP systems.
- Advanced search and filtering functionality.

---

## 17. Screenshots

Add screenshots of the actual application in this section.

Suggested screenshots:

1. FixMate Home Page
2. Student Registration Page
3. Student Login Page
4. Student Dashboard
5. Complaint Submission Form
6. My Complaints Page
7. Admin Login Page
8. Admin Dashboard
9. Admin Complaint Management Page
10. MongoDB Compass Database View

Example folder structure:

```text
docs/
└── screenshots/
    ├── home.png
    ├── student-dashboard.png
    ├── complaint-form.png
    ├── my-complaints.png
    ├── admin-dashboard.png
    └── admin-complaints.png
```

---

## 18. Conclusion

FixMate provides a centralized and user-friendly solution for managing college-related complaints. It simplifies complaint submission, improves complaint tracking and provides administrators with an organized dashboard for managing reported issues.

By using the MERN stack, the application combines a responsive React frontend, an Express and Node.js backend, and MongoDB database management.

The project demonstrates the practical implementation of full-stack web development concepts, REST API integration, authentication, database connectivity and role-based application functionality.

---

## 19. Author

**Developed by:** Kajal Nagar

**Programme:** Master of Computer Applications (MCA)

**Institution:** KIET Group of Institutions

**Project:** FixMate – College Complaint Management System

**GitHub Repository:** https://github.com/Kajalnagar/FixMate-MERN-Project

---

**Technologies:** React.js | Node.js | Express.js | MongoDB | Mongoose | Axios | JWT
