# Backend

Express API running on Node.js, with MongoDB access through Mongoose.

## Setup

1. Run `npm install` in this folder.
2. Copy `.env.example` to `.env`.
3. Configure `MONGODB_URI` for your local MongoDB or Atlas database.
4. Run `npm run dev`.

The initial health endpoint is `GET /api/health`. Authentication, doctor records, and appointment endpoints will be added in subsequent steps.

Do not commit `.env` or credentials.
