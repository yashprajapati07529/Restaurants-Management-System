# 🍔 Food Delivery App – Backend REST API

A feature-rich **Food Delivery Application Backend** developed using **Node.js, Express.js, MongoDB, and EJS**. This project provides a structured REST API for managing customers, restaurants, food items, orders, and delivery partners, along with an EJS-based admin dashboard.

The application is designed to simplify food ordering operations through organized API endpoints, database management, input validation, and administrative controls.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Database Models](#-database-models)
- [Admin Dashboard](#-admin-dashboard)
- [Project Architecture](#-project-architecture)
- [Testing](#-testing)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 📖 Project Overview

The Food Delivery App is a backend-focused application that manages the essential operations of an online food delivery platform.

It provides separate modules for customers, restaurants, food items, orders, and delivery partners. Each module supports structured API operations to create, retrieve, update, and delete records.

The project also includes an admin dashboard built with EJS to manage application data through a web interface.

**Main Objectives:**

- Build RESTful APIs using Express.js.
- Manage application data using MongoDB and Mongoose.
- Implement CRUD operations for different modules.
- Validate incoming data before processing requests.
- Organize application logic using MVC architecture.
- Provide an admin dashboard for data management.
- Test API endpoints using Postman.

---

## ✨ Key Features

### 👤 Customer Management
- Create and manage customer records.
- Retrieve customer information.
- Update customer details.
- Delete customer records.

### 🏪 Restaurant Management
- Add new restaurants.
- View restaurant details.
- Update restaurant information.
- Remove restaurant records.

### 🍕 Food Management
- Add and manage food items.
- Retrieve food information.
- Update food details.
- Delete food items.

### 📦 Order Management
- Create and manage customer orders.
- Retrieve order information.
- Update order details.
- Track order-related information.

### 🛵 Delivery Partner Management
- Add delivery partner records.
- View delivery partner details.
- Update partner information.
- Delete delivery partner records.

### 🔍 Additional Features
- Search and filtering functionality.
- Sorting and pagination.
- Request validation using Express Validator.
- Password hashing using Bcrypt.
- MongoDB database integration.
- Centralized error handling.
- JSON-based API responses.
- EJS-based admin dashboard.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript Runtime Environment |
| Express.js | Backend Framework |
| MongoDB | NoSQL Database |
| Mongoose | MongoDB Object Data Modeling |
| EJS | Server-side Templating Engine |
| Tailwind CSS | UI Styling |
| Express Validator | Request Validation |
| Bcrypt | Password Hashing |
| Postman | API Testing |
| Git & GitHub | Version Control |

---

## 📁 Project Structure

```text
Food Delivery App/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── adminAuthController.js
│   ├── customerController.js
│   ├── deliveryController.js
│   ├── foodController.js
│   ├── orderController.js
│   └── restaurantController.js
│
├── middleware/
│   ├── adminAuth.js
│   ├── errorHandler.js
│   └── upload.js
│
├── models/
│   ├── CustomerModels.js
│   ├── DeliveryPartnerModels.js
│   ├── FoodModels.js
│   ├── OrderModels.js
│   └── RestaurantModels.js
│
├── routes/
│   ├── adminRoutes.js
│   ├── customerRoutes.js
│   ├── deliveryRoutes.js
│   ├── foodRoutes.js
│   ├── orderRoutes.js
│   └── restaurantRoutes.js
│
├── scripts/
│
├── validation/
│   ├── customerValidator.js
│   ├── deliveryValidator.js
│   ├── foodValidator.js
│   ├── orderValidator.js
│   ├── restaurantValidator.js
│   └── validateRequest.js
│
├── views/
│
├── .env
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── server.js
└── README.md

```

**Folder Description:**

| Folder / File | Description |
|---|---|
| `config/` | Database configuration |
| `controllers/` | Handles application logic |
| `middleware/` | Authentication, error handling and file uploads |
| `models/` | MongoDB database models |
| `routes/` | Defines API routes |
| `scripts/` | Contains project utility scripts |
| `validation/` | Validates incoming request data |
| `views/` | Contains EJS templates |
| `.env` | Stores environment variables |
| `.env.example` | Example environment configuration |
| `server.js` | Main application entry point |
| `package.json` | Project dependencies and scripts |
| `README.md` | Project documentation |
```

*Note: The structure above represents the main project organization. Actual filenames may differ depending on your implementation.*

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### Step 2: Navigate to Project Directory

```bash
cd REST_API_Project
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory and add your configuration.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

### Step 5: Start the Application

```bash
npm start
```

If your project uses Nodemon, you can also run:

```bash
npm run dev
```

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Port number for the application |
| MONGODB_URI | MongoDB database connection string |

**Important:** Never upload your `.env` file or expose database credentials publicly. Add `.env` to `.gitignore`.

---

## 🚀 Running the Application

After successfully starting the server, open the following URLs:

| Service | URL |
|---|---|
| Backend Server | `http://localhost:5000` |
| API Base URL | `http://localhost:5000/api` |
| Admin Dashboard | `http://localhost:5000/dashboard` |

---

## 🔗 API Documentation

The application provides REST API endpoints for managing different resources.

### API Endpoints

| Module | Base Endpoint | Operations |
|---|---|---|
| Customers | `/api/customers` | CRUD |
| Restaurants | `/api/restaurants` | CRUD |
| Foods | `/api/foods` | CRUD |
| Orders | `/api/orders` | CRUD |
| Delivery Partners | `/api/deliveryPartner` | CRUD |

### Supported HTTP Methods

| Method | Description |
|---|---|
| GET | Retrieve records |
| POST | Create a new record |
| PUT | Update an existing record |
| DELETE | Delete a record |

### Example API Request

**Get All Customers**

```http
GET /api/customers
```

**Create a Customer**

```http
POST /api/customers
Content-Type: application/json
```

Example request body:

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "phone": "9876543210"
}
```

*The request body is an example. Use the actual fields defined in your Customer model.*

---

## 🗄️ Database Models

The application uses MongoDB with Mongoose to organize and manage application data.

| Model | Responsibility |
|---|---|
| Customer | Stores customer information |
| Restaurant | Stores restaurant details |
| Food | Stores food item information |
| Order | Manages customer orders |
| DeliveryPartner | Stores delivery partner information |

Each model defines the structure of its respective collection and supports database operations through Mongoose.

---

## 🖥️ Admin Dashboard

The project includes an EJS-based admin dashboard for managing application records through a web interface.

**Dashboard Management:**

- Customer records
- Restaurant information
- Food items
- Order details
- Delivery partner records

The dashboard provides an interface for administrative operations without requiring direct database access.

---

## 📊 Project Architecture

The application follows an organized MVC-based structure to separate API routes, validation, business logic, and database operations.

### API Workflow Diagram

![Food Delivery App API Flow Chart](./Food%20Delivery%20App%20API%20Flow%20Chart.webp)

### Architecture Components

| Component | Responsibility |
|---|---|
| Routes | Handle incoming API requests |
| Validators | Validate request data |
| Controllers | Manage application logic |
| Models | Define database structure |
| MongoDB | Store application data |
| Middleware | Handle common request operations |
| JSON Response | Return API results to the client |

---

## 🧪 Testing

API endpoints can be tested using **Postman**.

Testing includes:

- Sending GET requests to retrieve records.
- Sending POST requests to create records.
- Sending PUT requests to update records.
- Sending DELETE requests to remove records.
- Checking validation and error responses.
- Verifying database operations.

---

## 🔮 Future Improvements

The project can be extended with additional features such as:

- JWT-based user authentication.
- Role-based access control.
- Online payment gateway integration.
- Real-time order tracking.
- Restaurant ratings and reviews.
- Email and SMS notifications.
- Improved admin analytics dashboard.
- Deployment to a cloud hosting platform.

---

## 👨‍💻 Author

**Yash Kumar**

Full Stack Web Developer

- GitHub: [Yash Kumar](https://github.com/yashprajapati07529)
- LinkedIn: [Yash Prajapati](https://www.linkedin.com/in/yash-prajapati-8169643b4/)

---

## ⭐ Support

If you find this project useful or interesting, consider giving it a ⭐ on GitHub.

**Thank you for checking out the Food Delivery App!**

*Built with ❤️ using Node.js, Express.js, and MongoDB.*