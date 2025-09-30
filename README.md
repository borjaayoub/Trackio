# Expense Tracker (React + Vite + Node)

A simple full-stack expense tracker application. The frontend is a Vite + React SPA with a dark, utility-class based UI. The backend (in `server/`) provides authentication and transaction APIs backed by MongoDB.

## Short description

- Track incomes and expenses, filter by type and date range, search transactions with debounce, sort columns and paginate results.

## Key features

- User auth (register / login with JWT)
- Add transactions via modal
- Debounced search and server-side pagination
- Filters: type (income/expense), date range
- Sortable columns and responsive table UI
- Dark mode UI with Tailwind CSS

## Tech stack

### Frontend

- Vite 7.x + React 19.x
- Redux Toolkit for state management
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling
- Recharts for data visualization
- Lucide React for icons

### Backend

- Node.js + Express 5.x
- MongoDB with Mongoose 8.x
- JWT authentication
- bcrypt for password hashing
- CORS enabled

## Project structure

├── frontend/    # Frontend React application
│   ├── src/
│   ├── package.json
│   └── .env
├── backend/            # Backend API server
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── seeds/
│   ├── package.json
│   └── .env
└── README.md          # This file

## Environment variables

Create the following `.env` files before running locally.

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:3000/api
```

### Backend (`backend/.env`)

```env
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=your_secure_random_secret_here
PORT=3000
FRONTEND_URL=http://localhost:5173
```

## Important notes

- `VITE_API_URL` must include `/api` since the server mounts routes under `/api/*`.
- `FRONTEND_URL` must match your Vite dev origin for CORS to work.
- Replace `JWT_SECRET` with a strong random string in production.

## Quick start

### Prerequisites

- Node.js 18+ and npm
- MongoDB 4.4+ running locally or a MongoDB Atlas connection string

### 1. Clone and install

```bash
# Clone the repository
git clone <repo-url>
cd <project-directory>

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Set up environment variables

Create `.env` files in both `frontend/` and `backend/` directories using the templates above.

### 3. Start MongoDB

Ensure MongoDB is running locally:

```bash
# macOS/Linux
mongod

# Or use MongoDB as a service
# Windows: MongoDB usually runs as a service automatically
```

### 4. Run the application

**Terminal 1 - Start the backend:**

```bash
cd backend
npm run dev
```

Server will run on `http://localhost:3000`

**Terminal 2 - Start the frontend:**

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

Visit `http://localhost:5173` in your browser.

## Seeding (optional)

To generate demo users and transactions for testing:

```bash
cd backend
node seeds/seed.js
```

**Note:** Ensure your `backend/.env` has a valid `MONGO_URI` before running the seed script. The seed script uses `@faker-js/faker` and `bcrypt` which are already included in the server dependencies.

## Production build

### Production Build - Frontend

```bash
cd fronend
npm run build
```

The build output will be in `frontend/dist/`. Deploy this folder to any static hosting service (Vercel, Netlify, etc.).

### Production Build - Backend

```bash
cd backend
npm start
```

Make sure to:

- Set `NODE_ENV=production`
- Use a production MongoDB URI (e.g., MongoDB Atlas)
- Set a strong `JWT_SECRET`
- Configure appropriate `FRONTEND_URL` for CORS

## API overview

Base URL: `http://localhost:3000/api`

### Authentication

- `POST /users/register` - Register a new user
- `POST /users/login` - Login and receive JWT token
- `GET /users/me` - Get current user profile (requires auth)
- `POST /users/logout` - Logout current user

### Transactions

- `GET /transactions` - Get all transactions (supports pagination, search, filters, sorting)
- `POST /transactions` - Create a new transaction
- `PUT /transactions/:id` - Update a transaction (if implemented)
- `DELETE /transactions/:id` - Delete a transaction (if implemented)

**Query parameters for GET /transactions:**

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term for description
- `type` - Filter by "income" or "expense"
- `startDate` / `endDate` - Date range filter
- `sortBy` - Sort field
- `sortOrder` - "asc" or "desc"

## Troubleshooting

**CORS errors:** Verify `FRONTEND_URL` in server `.env` matches your frontend origin.

**Connection refused:** Check MongoDB is running and `MONGO_URI` is correct.

**JWT errors:** Ensure `JWT_SECRET` is set in server `.env`.

**Port conflicts:** Change `PORT` in server `.env` and `VITE_API_URL` in frontend `.env`.

## Notes

- Keep lockfiles (`package-lock.json`) committed for reproducible builds.
- Add any local secrets to `.env` and do **NOT** commit them.
- The frontend uses Redux Toolkit for state management.
- Authentication uses HTTP-only cookies for JWT storage.
- Server-side pagination and filtering improve performance with large datasets.