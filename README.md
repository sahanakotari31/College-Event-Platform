🎓 CampusConnect – College Event Management Platform

A MERN Stack-Based Web Application for Managing College Events and Student Participation

CampusConnect is a full-stack college event management platform developed to simplify and digitalize the process of organizing college events and managing student participation. It provides a centralized platform where students can explore upcoming events, register for activities, check seat availability, and receive event-related updates.

The platform also provides administrators with dedicated tools to create and manage events, monitor student registrations, and manage event-related information efficiently.

---

🚀 Project Overview

Managing college events manually can be time-consuming and difficult when handling multiple events and student registrations.

CampusConnect aims to solve this problem by bringing students and administrators together on a single digital platform.

It provides two main user roles:

- Students: Can register, log in, explore college events, view event details, register for events, and manage their participation.
- Administrators: Can log in through the admin interface, create and manage events, view registered students, and monitor event registrations.

---

✨ Key Features

👨‍🎓 Student Features

- Student Registration: Students can create an account using their details.
- Student Login: Secure login functionality for registered students.
- Student Dashboard: A dedicated dashboard to access student-related activities.
- Browse Events: Explore available college events and their details.
- Event Registration: Register online for selected college events.
- Seat Availability: View the availability of seats for events.
- Registration Management: View registered events and manage participation, including cancellation where supported.
- Notifications: Receive event-related messages and updates through the platform.

🛡️ Admin Features

- Admin Login: Dedicated login access for administrators.
- Admin Dashboard: Centralized interface for managing college events and student information.
- Event Management: Add, view, and manage college events.
- Student Management: View registered student details.
- Registration Management: Monitor student registrations for different events.
- Dashboard Statistics: View summary information about events, students, and registrations.

---

🛠️ Technologies Used

CampusConnect is developed using the MERN Stack along with standard web development technologies.

Frontend Technologies

Technology| Purpose
React.js| Building reusable UI components and interactive dashboards
HTML5| Structuring web pages
CSS3| Styling, layouts, and responsive design
JavaScript| Application logic and interactive functionality

Backend Technologies

Technology| Purpose
Node.js| JavaScript runtime for server-side development
Express.js| Creating backend APIs and handling HTTP requests
REST API| Communication between the frontend and backend

Database Technologies

Technology| Purpose
MongoDB| Storing application data
MongoDB Atlas| Cloud-hosted MongoDB database service
Mongoose| Modeling application data and interacting with MongoDB

Additional Tools and Libraries

- Visual Studio Code – Code editor and development environment.
- Git – Version control system.
- GitHub – Source code hosting and project collaboration.
- npm – Package management.
- bcryptjs – Password hashing for authentication.
- CORS – Handling cross-origin requests.
- dotenv – Managing environment variables.

---

🏗️ Project Architecture

CampusConnect follows a client-server architecture.

1. Frontend: React.js provides the user interface for students and administrators.
2. Backend: Node.js and Express.js handle API requests and application logic.
3. Database: MongoDB stores student information, event details, and registration data.
4. Communication: The frontend communicates with the backend through REST API endpoints.

Application Workflow

             CAMPUSCONNECT
                   |
          -------------------
          |                 |
       STUDENT             ADMIN
          |                 |
    Student Login       Admin Login
          |                 |
    Student Dashboard   Admin Dashboard
          |                 |
    Browse Events       Manage Events
          |                 |
    Register Events    Manage Students
          |                 |
    View Registrations  View Registrations
          |                 |
          -------------------
                   |
             EXPRESS API
                   |
               NODE.JS
                   |
                MONGODB

---

📂 Project Structure

The project is organized into separate frontend and backend sections.

CampusConnect/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── public/
│   └── mgm-campus.png
│
├── src/
│   ├── App.js
│   ├── App.css
│   ├── Auth.jsx
│   ├── StudentDashboard.jsx
│   ├── StudentDashboard.css
│   ├── AdminDashboard.jsx
│   ├── AdminDashboard.css
│   ├── index.js
│   └── index.css
│
├── package.json
└── README.md

Note: The structure above represents the main project files and folders. Additional files may be present in the repository.

---

📱 Responsive Design

CampusConnect includes responsive CSS layouts to support different screen sizes.

The interface uses CSS media queries and flexible layouts to adapt to:

- Desktop computers
- Laptops
- Tablets
- Mobile phones
- Small mobile screens

Responsive styling is included across the landing page, student dashboard, and admin dashboard.

---

🎯 Project Objectives

- To digitalize the college event management process.
- To provide a centralized platform for college event information.
- To simplify student event registration.
- To help administrators manage events and registrations efficiently.
- To improve communication between students and event administrators.
- To reduce the effort involved in manual event management.

---

🔮 Future Enhancements

- Advanced notification system with real-time updates.
- Email notifications for event registrations.
- Improved event search and filtering.
- Event attendance tracking.
- Enhanced admin analytics and reports.
- Additional security improvements.
- Further responsive UI optimization.

---

⚙️ Installation and Setup

Follow these steps to run the project locally.

Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code
- Git

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the Project Folder

cd CampusConnect

3. Install Frontend Dependencies

npm install

4. Install Backend Dependencies

cd backend
npm install

5. Configure Environment Variables

Create a ".env" file inside the backend folder.

Add your MongoDB connection string and other required configuration values.

MONGODB_URI=your_mongodb_connection_string
PORT=5000

Important: Never upload your ".env" file or expose database credentials on GitHub.

6. Run the Backend

From the backend folder, run:

node server.js

7. Run the Frontend

Open another terminal, navigate to the main CampusConnect project folder, and run:

npm start

The application should open in your browser using the local development address shown by the React development server.

---

👩‍💻 Developer

Sahana

BCA Final-Year Student | Aspiring IT Professional

Interested in full-stack web development, software development, and learning emerging technologies.

---

📌 Project Status

Currently Under Development

CampusConnect is an academic project developed as part of the Bachelor of Computer Applications (BCA) program. New features, improvements, and optimizations may be added as development progresses.

---

⭐ If you find this project interesting, feel free to explore the repository!

Built with ❤️ using the MERN Stack.
