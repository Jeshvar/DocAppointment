# Doctor Appointment Booking Application

A beginner-friendly full-stack web application project for browsing doctor profiles and requesting appointments.

**Developer:** Jeshvar V  
**Institution:** Velammal College of Engineering and Technology  
**Department:** Information Technology  
**Project type:** Individual project

## Technology stack

- **Frontend:** React.js with Vite
- **Backend:** Node.js and Express.js
- **Database:** MongoDB
- **Communication:** REST API using JSON over HTTP

## Planned scope

### Patient
- Register and sign in
- Browse doctor profiles and specializations
- View available appointment slots
- Request an appointment
- View appointment history and cancel eligible bookings

### Administrator
- Sign in to a protected admin area
- Add, edit, and remove doctor profiles
- Review appointment requests
- Update appointment status

The first version uses two account roles: Patient and Administrator. A separate doctor login, online payments, video consultations, prescription management, and automated reminders are outside the initial scope.

## Repository structure

```text
DocAppointment/
├── frontend/   # React + Vite client
├── backend/    # Express API + MongoDB connection
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js LTS and npm
- MongoDB Community Server, or a MongoDB Atlas database

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Vite will print the local development URL (normally http://localhost:5173).

## Run the backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set `MONGODB_URI` to your local MongoDB connection string or MongoDB Atlas URI. Then run:

```bash
npm run dev
```

The API health endpoint is `http://localhost:5000/api/health`.

## Important project status

This repository currently contains the initial project scaffold and an interface preview using sample doctor data. The booking form is a demonstration only; it does not save appointments yet. Authentication, database models, real booking APIs, administrator functions, and end-to-end tests will be added in later development steps.

Do not commit real credentials. Keep local `.env` files out of Git and use environment variables for secrets.

## License

No license has been selected yet.
