🏦 Bank Account Management System

A full-stack Bank Account Management application built using Spring Boot, MongoDB, and React (Vite) with Basic Authentication for admin access.

This project demonstrates secure CRUD operations, business rule validation, and frontend–backend integration.

📌 Features
🔐 Authentication

Admin login using HTTP Basic Authentication

Protected backend APIs

Frontend login & logout with session persistence

🏦 Bank Account Management

Create bank accounts

View all accounts

Update account details

Delete accounts

📏 Business Rules

Balance cannot be negative

Balance cannot exceed maximum allowed limit

Maximum limit cannot be less than current balance

📊 Dashboard

Total accounts count

Total balance (₹ INR format)

Quick action to add accounts

🎨 UI

Responsive UI using Bootstrap

Modal-based account editing

Blur background on edit modal

Clean admin navbar with logout

🛠️ Tech Stack
Backend

Java 21

Spring Boot

Spring Security (Basic Auth)

Spring Data MongoDB

MongoDB

JUnit & Mockito

SLF4J Logging

Frontend

React (Vite)

React Router DOM

Bootstrap 5

Fetch API

LocalStorage for session persistence

📂 Project Structure
bank-account-management/
│
├── backend/
│   ├── src/main/java/com/example/bank_account_management
│   │   ├── controller
│   │   ├── service
│   │   ├── repository
│   │   ├── model
│   │   └── security
│   └── src/test/java
│
├── frontend/
│   ├── src/components
│   ├── src/services
│   ├── src/utils
│   └── src/App.jsx
│
└── README.md

🔐 Admin Credentials
Username: admin
Password: admin123

⚙️ Backend Setup
1️⃣ Configure MongoDB

Ensure MongoDB is running locally on port 27017.

2️⃣ application.properties
spring.data.mongodb.database=bankdb
spring.data.mongodb.port=27017
spring.data.mongodb.host=localhost

3️⃣ Run Backend
cd backend
mvn spring-boot:run


Backend runs at:

http://localhost:8080

🌐 Frontend Setup
1️⃣ Install dependencies
cd frontend
npm install

2️⃣ Run frontend
npm run dev


Frontend runs at:

http://localhost:5173

🔄 API Endpoints
Method	Endpoint	Description
GET	/accounts	Get all accounts
POST	/accounts	Create account
PUT	/accounts/{id}	Update account
DELETE	/accounts/{id}	Delete account

🔐 All endpoints are secured using Basic Authentication.

🧪 Testing
Run backend tests
cd backend
mvn test


✔ Service validation tests
✔ Negative balance checks
✔ Max limit enforcement

🚪 Login & Logout Flow
Login

Admin logs in using credentials

Credentials stored in localStorage

Redirects to dashboard automatically

Logout

Clears stored credentials

Redirects to login page

Protected routes become inaccessible

💡 Key Learnings

Spring Security Basic Authentication

REST API best practices

Business rule enforcement at service layer

React routing & protected views

Handling authentication using localStorage

CORS configuration in Spring Boot

Debugging real-world frontend/backend issues

🚀 Future Enhancements

JWT Authentication

Role-based access (Admin / User)

Transaction history

Pagination & search

User-specific accounts

Docker deployment

👤 Author

Developed by: [Your Name]
Purpose: Learning Full-Stack Development with Spring Boot & React