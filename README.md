# Employee Management System

# Project Description
This is a simple Employee Management System built using Spring Boot.The application performs CRUD operations (Create, Read, Update, Delete) using an in-memory ArrayList as the data store.

# Technologies Used
- Java 17+
- Spring Boot 
- REST API
- HTML
- CSS
- JavaScript

# How to Run the Application

# 1  Clone the Repository
git clone https://github.com/SupriyaSubburu/employee-management-system.git

# 2 Navigate to Project Folder
cd employee-management-system

# 3  Run the Spring Boot Application
mvn spring-boot:run

OR (if Maven not installed)
mvnw spring-boot:run

# 4 Application Runs On:
http://localhost:8080


# API Endpoints

# Get All Employees
GET /employees

# Get Employee By ID
GET /employees/{id}

# Create Employee
POST /employees
Body:
{
  "name": "Daniel",
  "role": "Developer"
}

# Update Employee
PUT /employees/{id}
Body:
{
  "name": "Updated Name",
  "role": "Updated Role"
}

#  Delete Employee
DELETE /employees/{id}


# Future Improvements
 Add MySQL database integration
 Add validation
