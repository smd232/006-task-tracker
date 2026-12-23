# Student Task Tracker

Student: ____________  Roll no: ______  Option: A (Student Task Tracker)
Stack: React (Vite), Node.js + Express, MongoDB Atlas, Vercel + Render

## Live links
- App (Vercel): https://
- API (Render): https://
- GitHub: https://github.com/

## Run it locally
Backend:

    cd backend
    cp .env.example .env    # then paste your MongoDB connection string
    npm install
    npm run dev             # http://localhost:3000/api/health

Frontend (second terminal):

    cd frontend
    cp .env.example .env
    npm install
    npm run dev             # http://localhost:5173

## API
| Method | Path | Description |
|---|---|---|
| GET | /api/tasks | list all |
| GET | /api/tasks/:id | get one |
| POST | /api/tasks | create |
| PUT / PATCH | /api/tasks/:id | update |
| DELETE | /api/tasks/:id | delete |
