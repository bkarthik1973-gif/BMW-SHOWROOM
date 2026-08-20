# BMW-SHOWROOM

# 🚗 BMW Showroom

A modern **BMW Showroom web application** developed as a full-stack project using **HTML, CSS, JavaScript, Spring Boot, and MySQL**.

The project provides an interactive showroom experience where users can explore BMW cars, view car information, manage their cart, and submit customer details through forms. The backend handles the application logic and stores submitted data in a MySQL database.

---

## 📌 Project Overview

The **BMW Showroom** project is designed to simulate a digital automobile showroom.

Instead of visiting a physical showroom, users can explore available BMW models through a web interface, view vehicle details, add cars to their cart, and submit their information through the provided forms.

The project demonstrates the integration of:

* 🎨 Frontend web development
* ⚙️ Spring Boot backend development
* 🗄️ MySQL database management
* 🔗 REST API communication
* 🛒 Shopping cart functionality
* 📝 Customer form handling
* 🔄 Frontend-to-backend data flow

---

## ✨ Features

### 🚘 Car Showcase

* Display BMW vehicles in an attractive showroom interface
* View vehicle names and details
* Browse different BMW models
* Responsive card-based vehicle presentation

### 🔍 Vehicle Exploration

Users can explore available cars and view relevant information such as:

* Model name
* Price
* Category
* Vehicle information
* Images
* Other available specifications

### 🛒 Shopping Cart

The application provides cart functionality where users can:

* Add vehicles to the cart
* View selected vehicles
* Manage cart items
* View the total amount
* Remove items from the cart

### 📝 Customer Form

Users can submit their details through a showroom form.

The submitted information is sent from the frontend to the Spring Boot backend and stored in the MySQL database.

### 🗄️ Database Integration

The application uses **MySQL** to store customer/form information.

The Spring Boot backend communicates with MySQL using:

* Spring Data JPA
* Hibernate
* MySQL Connector/J

### ⚙️ Backend

The Spring Boot backend provides the application with:

* REST APIs
* Request handling
* Database communication
* Entity management
* Repository-based data access

---

## 🛠️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript
* Bootstrap
* Font Awesome

### Backend

* Java
* Spring Boot
* Spring Data JPA
* Hibernate
* REST APIs

### Database

* MySQL

### Tools

* IntelliJ IDEA / VS Code
* Maven
* Git
* GitHub
* MySQL Workbench
* Postman

---

## 🏗️ Project Architecture

```text
                    BMW SHOWROOM
                         │
                         ▼
                ┌─────────────────┐
                │    Frontend     │
                │ HTML / CSS / JS │
                └────────┬────────┘
                         │
                         │ HTTP Request
                         ▼
                ┌─────────────────┐
                │  Spring Boot    │
                │    Controller   │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │     Service     │
                │     Layer       │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │    Repository   │
                │ Spring Data JPA │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │      MySQL      │
                │  bmw_showroom   │
                └─────────────────┘
```

---

## 📂 Project Structure

```text
bmwshowroom/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── example/
│   │   │           └── bmwshowroom/
│   │   │               │
│   │   │               ├── BmwshowroomApplication.java
│   │   │               │
│   │   │               ├── controller/
│   │   │               │
│   │   │               ├── service/
│   │   │               │
│   │   │               ├── repository/
│   │   │               │
│   │   │               └── entity/
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── style.css
│   │       │   └── script.js
│   │       │
│   │       └── application.properties
│   │
│   ├── test/
│   │
│   └── pom.xml
│
└── README.md
```

---

## 🗄️ Database Configuration

The application uses a MySQL database named:

```text
bmw_showroom
```

Create the database using:

```sql
CREATE DATABASE bmw_showroom;
```

Configure the database connection in:

```text
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bmw_showroom
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8082
```

> Replace `YOUR_PASSWORD` with your local MySQL password.

---

## 🚀 How to Run the Project

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/bmwshowroom.git
```

Move into the project:

```bash
cd bmwshowroom
```

---

### 2️⃣ Start MySQL

Make sure MySQL is running on your system.

Create the database:

```sql
CREATE DATABASE bmw_showroom;
```

---

### 3️⃣ Configure Database

Update:

```text
src/main/resources/application.properties
```

with your MySQL username and password.

---

### 4️⃣ Build the Project

Run:

```bash
mvn clean install
```

---

### 5️⃣ Start Spring Boot

Run:

```bash
mvn spring-boot:run
```

Or run:

```text
BmwshowroomApplication.java
```

from your IDE.

---

### 6️⃣ Open the Application

If the application is configured to use port `8082`, open:

```text
http://localhost:8082
```

---

## 🔄 Application Flow

The basic application flow is:

```text
User
 │
 ▼
BMW Showroom Website
 │
 ├── Browse Cars
 │
 ├── View Details
 │
 ├── Add to Cart
 │
 └── Submit Form
          │
          ▼
     Spring Boot API
          │
          ▼
       Service
          │
          ▼
      JPA Repository
          │
          ▼
        MySQL
```

---

## 📡 Backend API

The backend exposes REST endpoints to communicate with the frontend.

Example:

```text
POST /api/...
```

The frontend sends form information to the Spring Boot backend.

The controller receives the request and passes it through the service and repository layers before storing it in MySQL.

---

## 🧪 Testing

The backend APIs can be tested using **Postman**.

Example workflow:

```text
POST Request
     ↓
Spring Boot Controller
     ↓
Service Layer
     ↓
Repository
     ↓
MySQL
```

After submitting data, the stored records can be verified using MySQL:

```sql
USE bmw_showroom;

SELECT * FROM your_table_name;
```

---

## 🎯 Learning Objectives

This project was developed to understand practical full-stack development concepts including:

* Building responsive web pages
* JavaScript-based frontend interactions
* REST API development
* Spring Boot application structure
* Dependency injection
* Spring Data JPA
* Hibernate ORM
* MySQL database connectivity
* CRUD operations
* Frontend-backend integration
* Git and GitHub project management

---

## 🔮 Future Enhancements

The project can be extended with:

* 🔐 User authentication and login
* 👤 Customer profile management
* ❤️ Wishlist functionality
* 💳 Online payment integration
* 📦 Booking/test-drive management
* 🔎 Advanced vehicle search and filtering
* 📊 Admin dashboard
* 🚘 Dynamic vehicle management
* 📱 Improved mobile responsiveness
* ☁️ Cloud deployment
* 🔒 JWT-based authentication
* 📧 Email confirmation
* 📈 Sales and customer analytics


## 💡 What This Project Demonstrates

This project demonstrates how a **frontend application can communicate with a Java Spring Boot backend and persist information in a relational database**.

It combines UI development, backend programming, API development, and database management into a single full-stack application.

The project also provides practical experience with the complete flow:

```text
Frontend
   ↓
HTTP Request
   ↓
REST API
   ↓
Spring Boot
   ↓
JPA / Hibernate
   ↓
MySQL
```

---

## 👩‍💻 Developer

 Sivaani G K

B.Tech Information Technology

Interested in:

* Java Development
* Full-Stack Development
* Spring Boot
* AI/ML
* Cloud & DevOps

---

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.

---

## 📄 License

This project is developed for **educational and portfolio purposes**.

BMW and its associated trademarks belong to their respective owners. This project is **not affiliated with or officially endorsed by BMW**.
