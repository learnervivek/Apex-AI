# ⚡ ApexAI — AI-Based Training Platform for Athletes

> A full-stack, AI-powered sports performance platform built for athletes and coaches. Features JWT authentication, personalized workout generation, performance analytics, coach management, and a sleek animated React frontend.

![Tech Stack](https://img.shields.io/badge/React-JSX-61DAFB?logo=react) ![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js) ![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb) ![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtoken) ![Vite](https://img.shields.io/badge/Build-Vite-646CFF?logo=vite)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
  - [Auth Routes](#auth-routes)
  - [Performance Routes](#performance-routes)
  - [Training Routes](#training-routes)
  - [Coach Routes](#coach-routes)
- [Frontend Pages](#-frontend-pages)
- [Role-Based Access](#-role-based-access)

---

## ✨ Features

### 🧑‍🤝‍🧑 Authentication
- User **Signup** with name, email, password, and role selection (`athlete` / `coach`)
- **Login** with email & password, returning a JWT token
- Passwords hashed securely with **bcryptjs**
- JWT stored in `localStorage` for persistent sessions
- Automatic redirection to dashboard after auth
- **Sign Out** clears session and redirects to Login

### 📊 Athlete Dashboard
- **AI Readiness Score** — personalized performance indicator (0–100)
- **Weekly Progress Chart** — area chart of score and training load (Mon–Sun)
- **Calories Burned** card — latest training load metric
- **Injury Risk Indicator** — Low / Medium / High badge
- Dynamic greeting using authenticated user's name
- Dark / Light theme toggle

### 🏋️ AI Training Plan
- AI generates a personalized **Today's Workout** based on `stamina`, `speed`, and `strength` stats
- Workout focuses on **Endurance**, **Speed**, or **Strength** based on the highest stat
- **Upcoming Schedule** shows 2 future sessions
- Interactive **Workout Timer Modal** — step through exercises with auto-advance
- Progress bar tracking workout completion
- Exercise preview thumbnails with set counters

### 📈 Performance Analytics
- Log daily performance entries (`aiScore`, `trainingLoad`, `injuryRisk`)
- Retrieve last 7 days grouped by weekday for Recharts graph rendering
- Summary endpoint for the latest indicator snapshot

### 👨‍🏫 Coach Dashboard
- Coaches can list **all registered athletes**
- View any athlete's **performance chart** data
- **Assign custom training plans** to specific athletes
- Submit **feedback with ratings (1–5)** and comments for athletes
- All coach routes are locked behind role-based middleware

### 🎨 UI/UX
- Glassmorphism design with brand color system
- **Framer Motion** animations and staggered transitions
- Fully **responsive** — mobile sidebar + desktop top navbar
- Dark / Light mode with system preference detection
- Animated auth layout with floating background gradients

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 (JSX) | UI framework |
| Vite | Build tool & dev server |
| Framer Motion | Animations & transitions |
| Recharts | Data visualization (area charts) |
| Lucide React | Icon library |
| Axios | API communication |
| React Router DOM | Client-side routing |
| Tailwind CSS v4 | Utility-first styling |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web framework |
| MongoDB | NoSQL database |
| Mongoose | ODM for MongoDB |
| JSON Web Tokens | Authentication |
| bcryptjs | Password hashing |
| dotenv | Environment variables |
| cors | Cross-origin resource sharing |
| express-async-handler | Async error handling |

---

## 📁 Project Structure

```
fproject/
├── index.html                   # Vite entry point
├── vite.config.js               # Vite configuration
├── package.json                 # Frontend dependencies
│
├── src/
│   ├── main.jsx                 # React app entry
│   ├── App.jsx                  # Root app with routing
│   ├── index.css                # Global styles + Tailwind
│   │
│   ├── components/
│   │   ├── ThemeProvider.jsx    # Dark/Light mode context
│   │   ├── Navbar.jsx           # Landing page navigation
│   │   ├── Hero.jsx             # Landing hero section
│   │   ├── Features.jsx         # Feature showcase
│   │   ├── HowItWorks.jsx       # Process walkthrough
│   │   ├── Testimonials.jsx     # User testimonials
│   │   ├── Footer.jsx           # Site footer
│   │   └── WorkoutTimerModal.jsx# Animated workout timer
│   │
│   ├── layouts/
│   │   ├── AuthLayout.jsx       # Split-screen auth wrapper
│   │   └── DashboardLayout.jsx  # Sidebar + top navbar shell
│   │
│   ├── pages/
│   │   ├── Login.jsx            # Login form with JWT auth
│   │   ├── Signup.jsx           # Signup with role selection
│   │   ├── Dashboard.jsx        # Main analytics dashboard
│   │   └── Workouts.jsx         # AI training plan page
│   │
│   └── lib/
│       └── utils.js             # Utility helpers (cn)
│
└── server/
    ├── server.js                # Express app & middleware
    ├── package.json             # Backend dependencies
    ├── .env                     # Environment variables (not in git)
    │
    ├── config/
    │   └── db.js                # MongoDB connection setup
    │
    ├── models/
    │   ├── User.js              # User schema (name, email, role)
    │   ├── Performance.js       # Daily performance logs
    │   ├── Workout.js           # Workout plans + exercises
    │   └── Feedback.js          # Coach feedback schema
    │
    ├── controllers/
    │   ├── authController.js    # Register & login logic
    │   ├── performanceController.js # Analytics CRUD
    │   ├── trainingController.js# AI workout generation
    │   └── coachController.js   # Coach management APIs
    │
    ├── routes/
    │   ├── authRoutes.js        # /api/auth/*
    │   ├── performanceRoutes.js # /api/performance/*
    │   ├── trainingRoutes.js    # /api/training/*
    │   └── coachRoutes.js       # /api/coach/*
    │
    └── middleware/
        └── authMiddleware.js    # JWT protect + coachGuard
```

---

## 📦 Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **MongoDB** running locally on port `27017`

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/learnervivek/Apex-AI.git
cd Apex-AI
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create the `.env` file inside the `server/` directory:

```bash
cp .env.example .env  # or create manually — see Environment Variables below
```

Start the backend server:

```bash
node server.js
# or with hot-reload:
npx nodemon server.js
```

The backend will start at **http://localhost:5001**

### 3. Set Up the Frontend

Open a new terminal tab:

```bash
cd fproject       # root directory
npm install
npm run dev
```

The frontend will start at **http://localhost:5173** (or `5174` if port is busy)

### 4. Open the App

Navigate to **http://localhost:5173** in your browser. Sign up for a new account to get started!

---

## 🔐 Environment Variables

Create a `.env` file in the `/server` directory:

```env
NODE_ENV=development
PORT=5001
MONGO_URI=mongodb://localhost:27017/apexai
JWT_SECRET=your_super_secret_key_here
```

| Variable | Description | Example |
|---|---|---|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Backend server port | `5001` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/apexai` |
| `JWT_SECRET` | Secret for signing JWT tokens | Any long random string |

> ⚠️ Never commit your `.env` file to version control. It is already listed in `.gitignore`.

---

## 📡 API Documentation

All protected routes require a `Bearer` token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

---

### Auth Routes

**Base URL:** `/api/auth`

#### `POST /api/auth/register`
Register a new user.

**Request Body:**
```json
{
  "name": "Vivek Kumar",
  "email": "vivek@example.com",
  "password": "password123",
  "role": "athlete"
}
```

**Response `201`:**
```json
{
  "_id": "64a...",
  "name": "Vivek Kumar",
  "email": "vivek@example.com",
  "role": "athlete",
  "token": "eyJhbGciOiJIUzI1NiIsInR5..."
}
```

---

#### `POST /api/auth/login`
Login with existing credentials.

**Request Body:**
```json
{
  "email": "vivek@example.com",
  "password": "password123"
}
```

**Response `200`:**
```json
{
  "_id": "64a...",
  "name": "Vivek Kumar",
  "email": "vivek@example.com",
  "role": "athlete",
  "token": "eyJhbGciOiJIUzI1NiIsInR5..."
}
```

---

### Performance Routes

**Base URL:** `/api/performance` | 🔒 Requires JWT

#### `POST /api/performance`
Log a daily performance entry.

**Request Body:**
```json
{
  "aiScore": 87,
  "trainingLoad": 650,
  "injuryRisk": "Low",
  "date": "2026-02-21"
}
```

**Response `201`:**
```json
{
  "_id": "...",
  "user": "64a...",
  "aiScore": 87,
  "trainingLoad": 650,
  "injuryRisk": "Low",
  "date": "2026-02-21T00:00:00.000Z"
}
```

---

#### `GET /api/performance/:userId`
Get the last 7 days of performance, grouped by weekday for chart rendering.

**Response `200`:**
```json
[
  { "id": "...", "day": "Mon", "score": 72, "load": 550 },
  { "id": "...", "day": "Tue", "score": 85, "load": 700 },
  { "id": "...", "day": "Sat", "score": 95, "load": 850 }
]
```

---

#### `GET /api/performance/summary/:userId`
Get the latest performance snapshot for dashboard cards.

**Response `200`:**
```json
{
  "aiScore": 95,
  "trainingLoad": 850,
  "injuryRisk": "Low",
  "lastUpdated": "2026-02-21T07:12:26.580Z"
}
```

---

### Training Routes

**Base URL:** `/api/training` | 🔒 Requires JWT

#### `POST /api/training/generate`
Generate a personalized AI training plan based on user stats.

**Request Body:**
```json
{
  "stamina": 85,
  "speed": 60,
  "strength": 75
}
```

**AI Logic:**
- Highest stat wins → focus area is `Endurance`, `Speed`, or `Strength`
- Duration: Endurance = 60 min, others = 45 min
- Calories: Endurance = 600 kcal, others = 450 kcal

**Response `201`:**
```json
{
  "todayWorkout": {
    "_id": "...",
    "name": "Endurance Focus Training",
    "day": "Today",
    "duration": 60,
    "intensity": "Medium",
    "calories": 600,
    "description": "AI optimized routine...",
    "tags": ["Endurance", "Full Body", "AI Generated"],
    "exercises": [
      { "name": "Warm Up / Stretching", "duration": 300, "sets": 1 },
      { "name": "Long Run", "duration": 1800, "sets": 3 },
      { "name": "Cool Down", "duration": 300, "sets": 1 }
    ],
    "status": "Pending"
  },
  "upcomingWorkouts": [
    { "name": "Active Recovery & Mobility", "day": "Tomorrow", "duration": 30, "intensity": "Low" },
    { "name": "Core Stability", "day": "Wednesday", "duration": 40, "intensity": "Medium" }
  ]
}
```

---

#### `GET /api/training/:userId`
Fetch active (pending) training plan for a user.

**Response `200`:**
```json
{
  "todayWorkout": { ... },
  "upcomingWorkouts": [ ... ]
}
```

---

#### `PUT /api/training/progress`
Mark a workout as completed.

**Request Body:**
```json
{
  "workoutId": "64a...",
  "status": "Completed"
}
```

**Response `200`:** Returns the updated workout document.

---

### Coach Routes

**Base URL:** `/api/coach` | 🔒 Requires JWT + `coach` role

#### `GET /api/coach/athletes`
List all registered athletes.

**Response `200`:**
```json
[
  { "_id": "...", "name": "Vivek Kumar", "email": "vivek@example.com", "role": "athlete" },
  { "_id": "...", "name": "Test Athlete", "email": "test@example.com", "role": "athlete" }
]
```

---

#### `GET /api/coach/performance/:athleteId`
View an athlete's weekly performance chart data.

**Response `200`:**
```json
[
  { "day": "Mon", "score": 72, "load": 550 },
  { "day": "Sat", "score": 90, "load": 800 }
]
```

---

#### `POST /api/coach/assign-training`
Assign a custom training plan to an athlete.

**Request Body:**
```json
{
  "athleteId": "64a...",
  "name": "Coach Assigned Elite Routine",
  "day": "Tomorrow",
  "duration": 90,
  "intensity": "High",
  "calories": 800,
  "description": "Custom game-day prep.",
  "tags": ["Elite", "Assigned"]
}
```

**Response `201`:** Returns the created workout document.

---

#### `POST /api/coach/feedback`
Submit feedback for an athlete.

**Request Body:**
```json
{
  "athleteId": "64a...",
  "rating": 5,
  "comments": "Great progress on endurance this week!"
}
```

**Response `201`:**
```json
{
  "_id": "...",
  "coach": "64a...",
  "athlete": "64a...",
  "rating": 5,
  "comments": "Great progress on endurance this week!",
  "date": "2026-02-21T07:18:36.083Z"
}
```

---

## 📱 Frontend Pages

| Route | Component | Description |
|---|---|---|
| `/` | Landing Page | Hero, Features, Testimonials |
| `/login` | `Login.jsx` | JWT login form |
| `/signup` | `Signup.jsx` | Signup with role selection |
| `/dashboard` | `Dashboard.jsx` | Performance overview + charts |
| `/dashboard/workouts` | `Workouts.jsx` | AI training plan + timer |
| `/dashboard/analytics` | Placeholder | Analytics (future) |
| `/dashboard/settings` | Placeholder | Settings (future) |

---

## 🛡 Role-Based Access

| Feature | Athlete | Coach |
|---|---|---|
| View own dashboard | ✅ | ✅ |
| Log performance | ✅ | ❌ |
| Generate training plan | ✅ | ❌ |
| View own workout timer | ✅ | ❌ |
| List all athletes | ❌ | ✅ |
| View athlete performance | ❌ | ✅ |
| Assign training to athlete | ❌ | ✅ |
| Submit feedback | ❌ | ✅ |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">
  Built with ❤️ using React, Node.js, and MongoDB
</div>
