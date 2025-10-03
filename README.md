# Node.js Developer Assessment API

This project is a **Node.js application** that provides a RESTful API for user management, including functionality for registration, login, and user data retrieval. It is built with **Express.js** for handling HTTP requests and **TypeORM** for database interactions.

---

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)

---

## Features

- **User Registration**: New users can register with validation.
- **User Login**: Registered users can log in to receive a JSON Web Token (JWT).
- **List Users**: Admins can retrieve a list of all users, with options to search and filter.
- **User Details**: Users can view their own details, while admins can view any user’s details.
- **Role-Based Access Control**: Secure endpoints are protected, with access granted based on roles (admin/user).

---

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Web framework for building RESTful APIs.
- **TypeORM** – Object-Relational Mapper (ORM) for database interaction.
- **MySQL** – Database used for this project.
- **JSON Web Tokens (JWT)** – For securing API endpoints.
- **bcryptjs** – For password hashing.

---

## Prerequisites

- Node.js (v14 or newer)
- NPM (Node Package Manager)
- MySQL Server

---

## Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <project-directory>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `config.env` file in the root directory and add the following variables:

```env
NODE_ENV=development
PORT=3000

# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USERNAME=root
DATABASE_PASSWORD=
DATABASE=node_assessment

# JWT Configuration
JWT_SECRET=your-very-secret-and-secure-key
JWT_EXPIRES_IN=90d
```

> ⚠️ Replace the database credentials with your own MySQL setup.
> ⚠️ Change `JWT_SECRET` to a long, random string for security.

### 4. Database Setup

- Ensure MySQL server is running.
- Create a new database (e.g., `node_assessment`).
- The app uses `synchronize: true` in `data-source.js`, so TypeORM will auto-create the `users` table.

### 5. Running the Application

```bash
npm start
```

Server will run at: **[http://localhost:3000](http://localhost:3000)**

---

## API Endpoints

### Authentication

#### 1. Register a New User

**Endpoint:** `POST /api/user/signup`
**Body:**

```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "password123",
  "role": "user",
  "phone": "1234567890",
  "city": "New York",
  "country": "USA"
}
```

**Response:**

```json
{
  "status": "success",
  "token": "your_jwt_token",
  "data": {
    "user": {
      /* user object without password */
    }
  }
}
```

#### 2. Login a User

**Endpoint:** `POST /api/user/login`
**Body:**

```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "status": "success",
  "token": "your_jwt_token",
  "data": {
    "user": {
      /* user object without password */
    }
  }
}
```

---

### User Management (JWT Required)

**Header Format:**
`Authorization: Bearer <your_jwt_token>`

#### 3. Get All Users (Admin Only)

**Endpoint:** `GET /api/user/allUser`
Supports filters:

- `?search=John`
- `?country=USA`

**Response:**

```json
{
  "status": "success",
  "data": {
    "alluser": [
      /* array of user objects */
    ]
  }
}
```

#### 4. Get Current User Details

**Endpoint:** `GET /api/user/getMe`
**Response:**

```json
{
  "status": "success",
  "data": {
    "user": {
      /* logged-in user's object */
    }
  }
}
```

#### 5. Get User by ID

**Endpoint:** `GET /api/user/:id`

- Users can view their own details.
- Admins can view any user’s details.

**Response:**

```json
{
  "status": "success",
  "data": {
    "user": {
      /* user object */
    }
  }
}
```

---
