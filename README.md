# StudentHub – Student Management System

A full-stack CRUD application built with **Java 17, Spring Boot, Spring Data JPA, MySQL, React, Vite and Axios**.

## Application Screenshots

### 1. Home Page
![Home Page](student-management-fullstack/Screenshots/home-page.png)

### 2. Student List
![Student List](student-management-fullstack/Screenshots/student-list.png)

### 3. Search Feature
![Search Feature](student-management-fullstack/Screenshots/search-features.png)

### 4. Edit Feature
![Edit Feature](student-management-fullstack/Screenshots/edit-features.png)

## Project structure
```text
student-management-fullstack/
├── backend/       # Spring Boot REST API
├── frontend/      # React + Vite application
├── .gitignore
└── README.md
```

## Requirements
- Java 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8+

## Run the backend
1. Start MySQL.
2. Open `backend/src/main/resources/application.properties`.
3. Set your MySQL username and password. The default username is `root`; the default password is `root`.
   You can override the password with the `DB_PASSWORD` environment variable.
4. From the `backend` folder, run:

   ```bash
   mvn spring-boot:run
   ```

The API starts at `http://localhost:8080`. Hibernate creates the `student_management` database and tables automatically when the MySQL user has permission.

## Run the frontend
Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | List all students |
| GET | `/api/students?search=ana` | Search by name or email |
| GET | `/api/students/{id}` | Get one student |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

Example request body:

```json
{
  "name": "Aisha Sharma",
  "email": "aisha@example.com",
  "course": "Computer Science",
  "year": 2
}
```

## Add it to GitHub
Create a new empty GitHub repository, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Build StudentHub full-stack student management system"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/student-management-fullstack.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Resume description
**StudentHub – Student Management System | Java, Spring Boot, React, MySQL**
- Developed a full-stack student management application with RESTful CRUD APIs using Spring Boot.
- Integrated MySQL with Spring Data JPA for persistent student records.
- Built a responsive React frontend with search, form validation and Axios API integration.

## Notes
This is a portfolio starter project, not a production-ready system. Before production use, add authentication/authorization, stronger centralized error handling, automated tests, environment-based configuration and deployment setup.
