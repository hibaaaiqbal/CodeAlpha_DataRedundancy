# Data Redundancy Management System

A full-stack MERN application for identifying, monitoring, and managing redundant user data. The application provides a dashboard for adding users, viewing records, detecting duplicate email and phone values, and removing redundant records.

## Project Overview

Data redundancy occurs when the same information is stored multiple times in a database. This project demonstrates a practical approach to detecting and managing such redundancy using MongoDB aggregation, REST APIs, and a React-based dashboard.

The application allows users to:

* Add new user records
* Validate user input
* Prevent duplicate email entries
* View all stored users
* Detect duplicate email and phone records
* View dashboard statistics
* Delete individual users
* Resolve redundant records
* Automatically refresh dashboard data after changes

## Features

### User Management

* Add users with name, email, and phone number
* Validate required fields
* Validate email format
* Store normalized email addresses
* Prevent duplicate email insertion
* Delete existing users

### Duplicate Detection

The backend analyzes the database to identify duplicate values based on:

* Email
* Phone number

Duplicate records are grouped and displayed separately in the dashboard.

### Dashboard Statistics

The dashboard provides an overview of the database:

* Total Records
* Duplicate Groups
* Redundant Records
* Clean Records

### React Component Architecture

The frontend is divided into reusable components:

* `StatsCards` for dashboard statistics
* `UserTable` for displaying users
* `DuplicateSection` for duplicate records
* `AddUserForm` for adding users

This keeps the application modular and easier to maintain.

## Technology Stack

Frontend:

* React.js
* Vite
* JavaScript
* CSS

Backend:

* Node.js
* Express.js
* REST API

Database:

* MongoDB
* MongoDB Atlas
* Mongoose

Development Tools:

* VS Code
* Thunder Client
* Git
* GitHub

## Project Structure

```text
Data-Redundancy-Management-System/
│
├── README.md
├── .gitignore
│
├── backend/
│   ├── models/
│   │   └── User.js
│   │
│   ├── routes/
│   │   └── userRoutes.js
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
└── frontend/
    ├── public/
    │
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── AddUserForm.jsx
    │   │   ├── DuplicateSection.jsx
    │   │   ├── StatsCards.jsx
    │   │   └── UserTable.jsx
    │   │
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    ├── package.json
    ├── package-lock.json
    ├── eslint.config.js
    └── vite.config.js
```

## How the Application Works

```text
React Frontend
       |
       v
Express REST API
       |
       v
Mongoose
       |
       v
MongoDB Atlas
```

The frontend communicates with the Express backend through REST API endpoints. The backend performs validation and database operations using Mongoose. MongoDB stores the user records and provides the data used for duplicate detection and statistics.

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd Data-Redundancy-Management-System
```

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
node server.js
```

The backend will run on:

```text
http://localhost:5000
```

### Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api/users
```

Start the frontend:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

## API Endpoints

### Add User

```http
POST /api/users
```

Example request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210"
}
```

### Get All Users

```http
GET /api/users
```

Returns all users stored in the database.

### Get Statistics

```http
GET /api/users/stats
```

Returns the total records, duplicate groups, redundant records, and clean records.

### Detect Duplicates

```http
GET /api/users/duplicates
```

Identifies duplicate email and phone values and returns the corresponding records.

### Delete User

```http
DELETE /api/users/:id
```

Deletes a specific user from the database.

### Resolve Duplicate

```http
DELETE /api/users/resolve/:id
```

Removes a selected redundant record from a duplicate group.

## Duplicate Detection Logic

The application uses database aggregation to identify values that occur more than once.

For example, if multiple users have the same email address:

```text
user@example.com
user@example.com
user@example.com
```

the application identifies these records as a duplicate group.

The dashboard then reports:

```text
Duplicate Group: 1
Records: 3
Redundant Records: 2
```

The system can then remove the unnecessary records while retaining one record.

## Environment Variables

Environment variables are used for configuration and sensitive information.

Backend:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Frontend:

```env
VITE_API_URL=http://localhost:5000/api/users
```

The `.env` files are excluded from Git using `.gitignore`.

Do not commit database credentials or other sensitive information to the repository.

## Testing

The backend APIs were tested using Thunder Client.

The following operations were tested:

* Adding users
* Validating user input
* Detecting duplicate emails
* Detecting duplicate phone numbers
* Fetching users
* Fetching dashboard statistics
* Deleting users
* Resolving duplicate records

The same operations are also available directly through the React dashboard.

## Future Improvements

* User authentication and authorization
* Search and filtering
* Pagination
* Bulk duplicate resolution
* CSV data import
* Advanced duplicate matching
* Data quality scoring
* Data visualization
* Improved loading and error states
* Cloud deployment

## Author

Hiba Iqbal

B.Tech Computer Science and Engineering
