# Personal Book Manager

A simple, clean bookshelf app where you can save the books you want to read, are reading, or have finished.

**Live App:** https://personal-book-manager-weld.vercel.app/
**Backend API:** https://personal-book-manager-tfbn.onrender.com

## Features

- Sign up, log in and log out (secure JWT auth)
- Add, edit and delete books
- Track status: Want to Read / Reading / Completed
- Add tags to books
- Filter books by status and tag
- Dashboard with stats
- Every user sees only their own books
- Responsive design

## Tech Stack

**Frontend:** Next.js (App Router), JavaScript, Tailwind CSS
**Backend:** Node.js, Express.js, Mongoose
**Database:** MongoDB Atlas
**Auth:** JWT in HTTP-only cookies, bcryptjs for password hashing
**Deployment:** Vercel (frontend), Render (backend)

## Project Structure

personal-book-manager/
├── frontend/   # Next.js app
└── backend/    # Express API

## Run Locally

1. Clone the repo
   git clone https://github.com/Ajaygogikar2612/personal-book-manager.git
   cd personal-book-manager

2. Backend setup
   cd backend
   npm install
   Copy .env.example to .env and fill in your values
   npm run dev        (runs on http://localhost:5000)

3. Frontend setup (open a new terminal)
   cd frontend
   npm install
   Copy .env.example to .env.local and fill in your values
   npm run dev        (runs on http://localhost:3000)

## Environment Variables

**backend/.env**
- PORT
- MONGO_URI
- JWT_SECRET
- CLIENT_URL

**frontend/.env.local**
- NEXT_PUBLIC_API_URL

## API Endpoints

Auth: POST /api/auth/signup, POST /api/auth/login, GET /api/auth/me, POST /api/auth/logout
Books: GET /api/books, POST /api/books, GET /api/books/:id, PUT /api/books/:id, DELETE /api/books/:id

## Design Decisions

- **JWT in HTTP-only cookies**, not localStorage, so JavaScript can't read the token (safer against XSS).
- **Ownership checks** on every book route, so one user can never read or change another user's books.
- **Simple schema:** two collections (User, Book). Tags are stored as an array on the book, which avoids an extra collection.

## Author

Ajay Gogikar — [GitHub](https://github.com/Ajaygogikar2612)
