# AI Prompt Library

A full-stack web application to manage and explore AI prompts. Users can view prompts, add new prompts, and see prompt details including complexity and usage count.

## Live Demo

Frontend: https://ai-prompt-library-virid.vercel.app  
Backend API: https://ai-prompt-backend-tqvt.onrender.com/prompts/

---

# Tech Stack

## Frontend
- Angular
- TypeScript
- Bootstrap
- RxJS

## Backend
- Django
- Django REST-style JSON APIs
- Gunicorn

## Database
- PostgreSQL (Production)
- SQLite (Local Development optional)

## Deployment
- Vercel (Frontend)
- Render (Backend)

---

# Features

- View all prompts
- View single prompt details
- Add new prompts
- Track prompt view count
- Responsive UI
- REST API integration

---

# Project Structure

ai-prompt-library/
│── frontend/        # Angular frontend  
│── backend/         # Django backend  
│── docker-compose.yml

---

# Local Setup Instructions

## 1. Clone Repository

```bash
git clone https://github.com/atulvats/ai-prompt-library.git
cd ai-prompt-library

## 2. Backend Setup

cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

--Backend runs at:
http://127.0.0.1:8000/

## 3. Frontend Setup
cd frontend
npm install
ng serve

-- Frontend runs at:
http://localhost:4200/

## Docker Setup

Run full project using Docker:
docker-compose up --build

## API Endpoints
-- Get All Prompts: GET /prompts/
-- Get Single Prompt: GET /prompts/<id>/
-- Add Prompt: POST /prompts/
Example JSON:
{
  "title": "Cyberpunk City",
  "content": "Generate futuristic neon cyberpunk city at night.",
  "complexity": 7
}

## Architectural Decisions
# 1. Angular Frontend + Django Backend

Used a separated frontend/backend architecture for scalability and clean API-based communication.

Benefits:

Independent deployment
Easy maintenance
Reusable backend APIs
Modern SPA frontend experience

## 2. REST-style API Design

Backend exposes simple JSON endpoints:
/prompts/
/prompts/<id>/

This keeps frontend loosely coupled.

## 3. PostgreSQL for Production

Chosen for:
Reliability
Better scalability than SQLite
Industry standard relational database

## 4. Vercel + Render Deployment

Frontend hosted on Vercel for fast static deployment.
Backend hosted on Render for simple Python hosting.

## 5. Component-Based Frontend Structure

Angular components split into:

Prompt List
Prompt Detail
Add Prompt

## Future Improvements

User authentication
Edit/Delete prompts
Search and filter prompts
AI-generated prompts
Categories and tags
Dark mode


## Author

Atul Vats