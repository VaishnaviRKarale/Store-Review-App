# Store Rating App

A full-stack web application for rating stores, built with Express.js, React, and MySQL.

## Tech Stack
- **Backend**: Express.js (Node.js)
- **Database**: MySQL
- **Frontend**: React.js

## Project Structure

```
store-rating-app/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── adminController.js
│   │   │   ├── storeController.js
│   │   │   └── ownerController.js
│   │   ├── middleware/auth.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── adminRoutes.js
│   │   │   ├── storeRoutes.js
│   │   │   └── ownerRoutes.js
│   │   └── index.js
│   ├── schema.sql
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── api/axios.js
    │   ├── components/
    │   │   ├── ProtectedRoute.js
    │   │   ├── Sidebar.js
    │   │   ├── SortHeader.js
    │   │   └── StarRating.js
    │   ├── context/AuthContext.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── AdminDashboard.js
    │   │   ├── AdminUsers.js
    │   │   ├── AdminStores.js
    │   │   ├── UserStores.js
    │   │   ├── OwnerDashboard.js
    │   │   └── ChangePassword.js
    │   ├── utils/validators.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Setup Instructions

### 1. Database Setup

Make sure MySQL is running, then:

```bash
mysql -u root -p < backend/schema.sql
```

This creates the database, tables, and a default admin account:
- **Email**: admin@storerating.com
- **Password**: password

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your MySQL credentials and a JWT secret:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=store_rating_db
JWT_SECRET=your_very_long_secret_key_here
JWT_EXPIRES_IN=7d
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`.

## User Roles

| Role | Access |
|------|--------|
| **System Administrator** | Dashboard stats, manage users & stores |
| **Normal User** | Browse stores, submit/modify ratings |
| **Store Owner** | View their store's ratings & average score |

## API Endpoints

### Auth
- `POST /api/auth/register` — Register new user
- `POST /api/auth/login` — Login
- `PUT /api/auth/update-password` — Update password (authenticated)

### Admin (role: admin)
- `GET /api/admin/dashboard` — Stats
- `GET /api/admin/users` — List users (filterable, sortable)
- `GET /api/admin/users/:id` — User detail
- `POST /api/admin/users` — Create user
- `GET /api/admin/stores` — List stores (filterable, sortable)
- `POST /api/admin/stores` — Create store

### Normal User (role: user)
- `GET /api/stores` — List stores with user's rating
- `POST /api/stores/:storeId/rate` — Submit or update rating

### Store Owner (role: store_owner)
- `GET /api/owner/dashboard` — Raters list and average rating

## Form Validation Rules

- **Name**: 20–60 characters
- **Email**: Valid email format
- **Password**: 8–16 chars, must include uppercase letter and special character
- **Address**: Max 400 characters
