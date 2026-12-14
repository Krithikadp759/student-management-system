
# 🎓 StudentHub – Student Management System

<p align="center">
  <b>A Full-Stack Student Management Application</b>
</p>

<p align="center">
  Built using Java 17, Spring Boot, Spring Data JPA, MySQL, React, Vite and Axios.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?logo=openjdk" />
  <img src="https://img.shields.io/badge/Spring%20Boot-Backend-6DB33F?logo=springboot" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql" />
  <img src="https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite" />
</p>

---

## 📌 Project Overview

StudentHub is a full-stack Student Management System developed to simplify the management of student records through an interactive web application.

The application provides CRUD (Create, Read, Update and Delete) operations, allowing users to add, view, search, update and delete student information.

The backend is developed using Java and Spring Boot, with Spring Data JPA for database operations and MySQL for persistent storage. The frontend is built using React and Vite, with Axios for communication with REST APIs.

This project demonstrates practical knowledge of full-stack application development, REST API integration, database management and frontend-backend communication.

---

## ✨ Key Features

- **Student Registration:** Add new student records with relevant details.
- **Student Listing:** View all registered students.
- **Search Functionality:** Search students by name or email.
- **Update Student Details:** Edit existing student information.
- **Delete Student Records:** Remove student records when required.
- **REST API Integration:** Connect the React frontend with the Spring Boot backend.
- **Database Integration:** Store and manage student information using MySQL.
- **Responsive Interface:** Interactive frontend built with React.

---

## 🖥️ Application Screenshots

### 1. Home Page

<p align="center">
  <img src="https://github.com/Krithikadp759/student-management-system/raw/main/student-management-fullstack/Screenshots/home-page.png" width="850" alt="StudentHub Home Page"/>
</p>

### 2. Student List

<p align="center">
  <img src="https://github.com/Krithikadp759/student-management-system/raw/main/student-management-fullstack/Screenshots/student-list.png" width="850" alt="Student List"/>
</p>

### 3. Search Feature

<p align="center">
  <img src="https://github.com/Krithikadp759/student-management-system/raw/main/student-management-fullstack/Screenshots/search-features.png" width="850" alt="Student Search Feature"/>
</p>

### 4. Edit Feature

<p align="center">
  <img src="https://github.com/Krithikadp759/student-management-system/raw/main/student-management-fullstack/Screenshots/edit-features.png" width="850" alt="Edit Student Feature"/>
</p>

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java 17 | Backend programming |
| Spring Boot | Backend application framework |
| Spring Data JPA | Database access and ORM |
| MySQL 8 | Relational database |
| React | Frontend development |
| Vite | Frontend build tool |
| Axios | HTTP client for API integration |
| Maven | Backend dependency management |

---

## 📂 Project Structure

```text
student-management-fullstack/
│
├── backend/
│   └── src/
│       └── main/
│           └── resources/
│               └── application.properties
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── Screenshots/
│   ├── home-page.png
│   ├── student-list.png
│   ├── search-features.png
│   └── edit-features.png
│
├── .gitignore
└── README.md
```

---

## ⚙️ Prerequisites

Make sure the following software is installed:

- Java Development Kit (JDK) 17 or above
- Apache Maven 3.8+
- Node.js 18+
- MySQL 8+
- Git

---

## 🚀 Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/Krithikadp759/student-management-system.git
```

Navigate to the project directory:

```bash
cd student-management-system/student-management-fullstack
```

### Step 2: Configure MySQL

1. Start your MySQL server.
2. Open the backend configuration file:

```text
backend/src/main/resources/application.properties
```

3. Configure your database username and password.

The default username is `root` and the default password is `root`, unless overridden using the `DB_PASSWORD` environment variable.

**Important:** Change default credentials for your local environment and never commit real database passwords to GitHub.

### Step 3: Run the Backend

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend REST API will start at:

```text
http://localhost:8080
```

Hibernate creates the `student_management` database and tables automatically when the MySQL user has the required permissions.

### Step 4: Run the Frontend

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, normally:

```text
http://localhost:5173
```

---

## 🔗 REST API Documentation

The backend provides the following REST endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students?search=ana` | Search students by name or email |
| GET | `/api/students/{id}` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/{id}` | Update student information |
| DELETE | `/api/students/{id}` | Delete a student |

### Sample JSON Request

**POST /api/students**

```json
{
  "name": "Aisha Sharma",
  "email": "aisha@example.com",
  "course": "Computer Science",
  "year": 2
}
```

---

## 🧠 Technical Highlights

- Implemented RESTful CRUD operations using Spring Boot.
- Used Spring Data JPA for database interaction.
- Integrated MySQL for persistent data storage.
- Developed an interactive React frontend.
- Used Axios to communicate with backend REST APIs.
- Implemented student search functionality.
- Connected frontend and backend components in a full-stack application.

---

## 🔮 Future Improvements

The following enhancements can be considered for future development:

- User authentication and authorization using Spring Security.
- Role-based access for administrators and users.
- Improved centralized exception handling.
- Automated unit and integration testing.
- Pagination and sorting for student records.
- Docker-based deployment.
- Cloud hosting and production configuration.

---

## 💼 Resume Description

**StudentHub – Student Management System | Java 17, Spring Boot, React, MySQL**

- Developed a full-stack student management application with RESTful CRUD APIs using Java and Spring Boot.
- Integrated MySQL with Spring Data JPA for persistent student record management.
- Built a React frontend using Vite and Axios for backend API communication.
- Implemented student registration, search, update and delete functionality.

---

## 👩‍💻 Developer

**Krithika D P**

2026 Graduate – Artificial Intelligence and Machine Learning

<p>
  <a href="https://github.com/Krithikadp759">
    <img src="https://img.shields.io/badge/GitHub-Profile-black?style=for-the-badge&logo=github"/>
  </a>
  <a href="https://www.linkedin.com/in/krithika-d-p-850123257/">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin"/>
  </a>
  <a href="https://krithika-ai-soul.lovable.app">
    <img src="https://img.shields.io/badge/Portfolio-Visit-green?style=for-the-badge&logo=googlechrome"/>
  </a>
</p>

---

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>

