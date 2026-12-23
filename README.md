
<div align="center">

# 🎓 StudentHub
### Full-Stack Student Management System

**A web-based application for managing student records with Java, Spring Boot, React and MySQL.**

<br/>

![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-Backend-6DB33F?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql)
![Maven](https://img.shields.io/badge/Maven-Build-C71A36?style=for-the-badge&logo=apachemaven)

[Features](#-key-features) •
[Tech Stack](#-technology-stack) •
[Screenshots](#-application-screenshots) •
[Installation](#-installation-and-setup) •
[API](#-rest-api-documentation)

</div>

---

## 📌 Project Overview

**StudentHub** is a full-stack Student Management System designed to simplify and organize student record management through an interactive web application.

The application allows users to register students, view student records, search for specific students, update information and delete records.

The backend is developed using **Java 17 and Spring Boot**, with Spring Data JPA for database operations and MySQL for persistent storage. The frontend is developed using **React and Vite**, with Axios for communication between the frontend and backend REST APIs.

This project demonstrates practical implementation of:

- Full-stack web application development
- RESTful API development
- Java-based backend development
- Database integration using MySQL
- Frontend and backend communication
- CRUD operations and data management

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 📝 Student Registration | Add new student records |
| 📋 Student Listing | Display registered student information |
| 🔍 Student Search | Search students by name or email |
| ✏️ Update Records | Edit existing student details |
| 🗑️ Delete Records | Remove student information |
| 🔗 REST API Integration | Connect frontend with backend services |
| 🗄️ Database Management | Store student information in MySQL |
| ⚡ Interactive Interface | React-based user interface |

---

## 🖥️ Application Screenshots

### 1. Home Page

Displays the main application interface.

![Home Page](student-management-fullstack/Screenshots/home-page.png)

### 2. Student List

Displays student records in an organized interface.

![Student List](student-management-fullstack/Screenshots/student-list.png)

### 3. Student Search

Allows users to search for student records.

![Search Feature](student-management-fullstack/Screenshots/search-features.png)

### 4. Edit Student Details

Allows users to modify existing student information.

![Edit Feature](student-management-fullstack/Screenshots/edit-features.png)

---

## 🛠️ Technology Stack

### Backend Development

| Technology | Purpose |
|---|---|
| Java 17 | Backend programming |
| Spring Boot | Backend application framework |
| Spring Data JPA | Database interaction and ORM |
| Maven | Dependency management and build |

### Frontend Development

| Technology | Purpose |
|---|---|
| React.js | User interface development |
| Vite | Frontend development and build tool |
| Axios | HTTP communication with REST APIs |

### Database

| Technology | Purpose |
|---|---|
| MySQL 8 | Relational database |
| Hibernate | ORM and database operations |

---

## 🏗️ Application Architecture

StudentHub follows a client-server architecture.

```text
           USER
             |
             v
      REACT FRONTEND
         + VITE
             |
             v
          AXIOS
             |
        HTTP REQUESTS
             |
             v
      SPRING BOOT API
             |
             v
       SPRING DATA JPA
             |
             v
           MYSQL
             |
             v
      DATABASE RECORDS
```

### Application Workflow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Spring Boot backend.
3. Spring Boot processes incoming API requests.
4. Spring Data JPA handles database operations.
5. MySQL stores and retrieves student records.
6. The backend returns responses to the frontend.
7. React updates the interface based on the response.

---

## 📂 Project Structure

```text
student-management-system/
│
├── student-management-fullstack/
│   │
│   ├── backend/
│   │   └── src/
│   │       └── main/
│   │           └── resources/
│   │               └── application.properties
│   │
│   ├── frontend/
│   │   ├── src/
│   │   ├── public/
│   │   └── package.json
│   │
│   └── Screenshots/
│       ├── home-page.png
│       ├── student-list.png
│       ├── search-features.png
│       └── edit-features.png
│
└── README.md
```

---

## ⚙️ Prerequisites

Install the following tools before running the application:

- Java Development Kit (JDK) 17 or above
- Apache Maven 3.8+
- Node.js 18+
- MySQL 8+
- Git
- Visual Studio Code or IntelliJ IDEA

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
2. Create the database:

```sql
CREATE DATABASE student_management;
```

3. Open the backend configuration file:

```text
backend/src/main/resources/application.properties
```

4. Configure your database connection.

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
```

Set DB_USERNAME and DB_PASSWORD to your local MySQL credentials. Adjust the properties to match your existing application configuration.

**Security:** Never upload actual database passwords or credentials to GitHub.

### Step 3: Run the Backend

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend server:

```text
http://localhost:8080
```

### Step 4: Run the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend development server:

```text
http://localhost:5173
```

Open the URL displayed in your terminal to access StudentHub.

---

## 🔗 REST API Documentation

The Spring Boot backend exposes REST endpoints for student record management.

### API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students?search=ana` | Search students by name or email |
| GET | `/api/students/{id}` | Retrieve student by ID |
| POST | `/api/students` | Register a new student |
| PUT | `/api/students/{id}` | Update student information |
| DELETE | `/api/students/{id}` | Delete a student record |

### Sample API Request

**POST – Add a Student**

Endpoint:

```text
http://localhost:8080/api/students
```

Request Body:

```json
{
  "name": "Aisha Sharma",
  "email": "aisha@example.com",
  "course": "Computer Science",
  "year": 2
}
```

The backend processes the request and stores the student information in the MySQL database.

*Note: The sample payload assumes these fields match your application's Student entity.*

---

## 🧠 Technical Highlights

- Developed a full-stack web application using Java, Spring Boot and React.
- Implemented RESTful APIs for student record management.
- Used Spring Data JPA to simplify database interactions.
- Integrated MySQL for persistent data storage.
- Connected frontend and backend using Axios.
- Implemented CRUD operations for student information.
- Developed student search functionality.
- Organized application development into frontend and backend components.

---

## 🎯 Skills Demonstrated

| Skill | Practical Implementation |
|---|---|
| Java Programming | Backend application development |
| Spring Boot | REST API development |
| Spring Data JPA | Database operations |
| React.js | Frontend development |
| MySQL | Relational database management |
| REST APIs | Client-server communication |
| Axios | HTTP request handling |
| Maven | Dependency management |
| Git & GitHub | Version control |

---

## 🔮 Future Enhancements

Potential improvements for future versions:

- User authentication and authorization using Spring Security.
- Role-based access for administrators and users.
- Pagination and sorting for student records.
- Improved validation and exception handling.
- Automated unit and integration testing.
- Docker-based application deployment.
- Cloud deployment and production configuration.

---

## 💼 Resume Description

**StudentHub – Full-Stack Student Management System**

*Java 17 | Spring Boot | React.js | MySQL | Spring Data JPA*

- Developed a full-stack student management application using Java 17, Spring Boot and React.
- Implemented RESTful CRUD APIs for student registration, retrieval, updating and deletion.
- Integrated MySQL with Spring Data JPA for persistent data management.
- Developed a React frontend using Vite and Axios for backend API communication.
- Implemented student search functionality for efficient record management.

---

## 👩‍💻 Developer

**Krithika D P**

2026 B.E. Graduate – Artificial Intelligence and Machine Learning

GitHub: [@Krithikadp759](https://github.com/Krithikadp759)

LinkedIn: [Connect with me](https://www.linkedin.com/in/krithika-d-p-850123257/)

Portfolio: [Visit my Portfolio](https://krithika-ai-soul.lovable.app)

---

<div align="center">

### ⭐ Thank you for visiting StudentHub!

If you find this project interesting, consider giving it a star.

**Built with ❤️ by Krithika D P**

</div>



