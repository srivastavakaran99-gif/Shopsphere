# 🚀 ShopSphere – Full Stack E-Commerce Platform

## 🌟 Overview

ShopSphere is a modern, scalable, and feature-rich full stack e-commerce web application designed to deliver a seamless online shopping experience. The project focuses on real-world backend architecture, secure authentication, efficient data handling, and future-ready integrations such as AI-powered assistance and online payment systems.

This platform is built with an industry-oriented approach, combining performance, security, and user experience. It simulates how real-world e-commerce systems operate while also leaving room for continuous enhancements and scalability.

---

## 🎯 Key Features

### 🛍️ User Features

* Browse products dynamically (fetched via API)
* Add to Cart / Remove from Cart
* Wishlist functionality
* Smooth checkout process
* Order placement system
* Persistent data using LocalStorage

### 🔐 Authentication & Security

* User Signup & Login system
* JWT-based authentication
* Secure password handling
* Environment variables (.env) for sensitive data protection

### 💳 Payment Integration (Planned & In Progress)

* Razorpay payment gateway integration
* Secure checkout workflow

### 🤖 AI Integration (Planned Enhancement)

* Google Gemini AI integration for:

  * Smart product search
  * Personalized recommendations
  * User assistance chatbot

### 📧 Advanced Authentication (Upcoming)

* Gmail OTP verification system
* Email-based account security

---

## 🧠 Tech Stack

### 💻 Frontend

* HTML5
* Tailwind CSS (Modern UI styling)
* JavaScript (ES Modules)

### ⚙️ Backend

* Node.js
* Express.js

### 🗄️ Database

* MySQL (Currently used for authentication)
* Future plan: Full product & order data migration to MySQL

### 🧪 Tools & Utilities

* Postman (API Testing)
* Git & GitHub (Version Control)
* Thunder Client (API debugging)

---

## 🏗️ System Architecture

Client (Browser)
⬇
Frontend (UI + API Calls)
⬇
Backend (Node.js + Express Server)
⬇
Authentication Layer (JWT)
⬇
Database (MySQL)
⬇
External APIs (Dummy Product API, Future: AI + Payment)

---

## 🔄 Current Data Handling Strategy

* Product data is fetched from a **Dummy API**
* Cart & Wishlist are managed using **LocalStorage**
* User authentication data is stored in **MySQL**

⚠️ Note:
Currently, the system uses a hybrid approach (API + LocalStorage + MySQL).
Future improvements will migrate everything to a **fully database-driven architecture** for better scalability and performance.

---

## 📦 Project Structure

```
ShopSphere/
│── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│
│── backend/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│
│── database/
│   ├── schema.sql
│
│── .env
│── package.json
│── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/your-username/shopsphere.git
cd shopsphere
```

### 2️⃣ Install Dependencies

```
npm install
```

### 3️⃣ Setup Environment Variables

Create a `.env` file:

```
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=shopsphere
JWT_SECRET=your_secret_key
```

### 4️⃣ Run the Server

```
npm run dev
```

---

## 🔥 Challenges Faced

* Managing hybrid data flow (API + LocalStorage + Database)
* Understanding real-world request-response cycle
* Implementing secure authentication using JWT
* Handling async operations efficiently
* Designing scalable backend architecture

---

## 🚀 Future Enhancements

* Full migration to MySQL (Products, Orders, Users)
* AI-powered smart assistant (Google Gemini)
* Advanced filtering & recommendation engine
* Razorpay payment integration (production-ready)
* Email OTP authentication system
* Admin dashboard for product & order management
* Deployment with Docker & cloud services
* Real-time updates using WebSockets

---

## 📊 Learning Outcomes

This project helped in understanding:

* Real-world backend development flow
* API design & integration
* Authentication & security practices
* Database design and management
* Scalable system architecture

---

## 📌 Conclusion

ShopSphere is not just a project, but a step toward mastering full stack development with real-world practices. It reflects a strong foundation in backend engineering, problem-solving, and continuous improvement mindset. With upcoming enhancements like AI integration and full database migration, the platform aims to evolve into a production-level application.

---

## 🙌 Author

**Karan Srivastava**
B.Tech CSE (Final Year)
Roll No: 2302200109012

---

## ⭐ Note

This project is continuously evolving with new features and improvements being actively developed.
