# Student Management System

## Project Overview

The **Student Management System** is a full-stack web application developed to manage student information efficiently. It allows users to perform CRUD (Create, Read, Update, Delete) operations, making student record management simple and organized.

The application uses **Spring Boot** for backend development, **React.js** for the frontend, and **MySQL** as the database.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- RESTful APIs

### Database
- MySQL

### Development Tools
- Eclipse / Spring Tool Suite
- Visual Studio Code
- MySQL Workbench
- Postman
- Git & GitHub

## Features

- Add new student records.
- View all registered students.
- Search and retrieve student details using Student ID.
- Update existing student information.
- Delete student records.
- Store and manage student details in MySQL.
- REST API integration between frontend and backend.

## Student Details

The application manages the following student information:

| Field | Description |
|---|---|
| Student ID | Unique ID of the student |
| Student Name | Name of the student |
| Fee | Student fee details |
| City | Student's city |

## REST API Endpoints

The following REST APIs are implemented:

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/createStudent` | Add a new student |
| GET | `/getStudentList` | Retrieve all students |
| GET | `/getStudent/{id}` | Retrieve student by ID |
| PUT | `/updateStudent/{id}` | Update student details |
| DELETE | `/deleteStudent/{id}` | Delete a student |

## Project Structure

```text
StudentManagementSystem/
│
├── backend/
│   └── src/main/java/
│       └── com/vcube/studentportal/
│           ├── model/
│           │   └── Student.java
│           ├── repository/
│           │   └── StudentRepo.java
│           ├── controller/
│           │   └── StudentController.java
│           └── StudentPortalApplication.java
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE studentdb;
```

Configure the database connection in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/studentdb
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

server.port=8080
```

Replace `your_password` with your MySQL password.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/StudentManagementSystem.git
```

### 2. Run the Backend

- Open the backend project in Eclipse or Spring Tool Suite.
- Configure your MySQL database.
- Update the `application.properties` file.
- Run the Spring Boot application.

Backend URL:

```text
http://localhost:8080
```

### 3. Run the Frontend

Open the frontend folder in Visual Studio Code and execute:

```bash
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173/
```

### 4. Test the REST APIs

Use Postman to test the following operations:

- Create a student.
- Retrieve all students.
- Retrieve a student by ID.
- Update student information.
- Delete a student.

## Application Workflow

1. User interacts with the React.js frontend.
2. Frontend sends HTTP requests to the Spring Boot backend.
3. Spring Boot Controller handles incoming requests.
4. Repository layer communicates with the MySQL database using Spring Data JPA.
5. Database performs the requested operations.
6. Backend returns the response to the frontend.

## Future Enhancements

- Student login and authentication.
- Admin dashboard.
- Search and filter functionality.
- Student attendance management.
- Fee payment tracking.
- Role-based access control.

## Author

**Mavya**

B.E. – Computer Science and Engineering

## License

This project is developed for educational and learning purposes.
