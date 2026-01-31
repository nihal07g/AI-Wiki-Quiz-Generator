
# Wiki Quiz App

This is a full-stack application that generates quizzes from Wikipedia articles using Google Gemini LLM.

## Setup Instructions

### Backend (FastAPI)

1. Navigate to the root directory.
2. Create virtual environment and install dependencies:
   ```bash
   python -m venv venv
   .\venv\Scripts\activate
   pip install -r backend/requirements.txt
   ```
3. Create a `.env` file in `backend/` (already done if using the provided one) with:
   ```
   DATABASE_URL=sqlite:///./wiki_quiz.db
   GOOGLE_API_KEY=your_key_here
   ```
4. Run the server:
   ```bash
   uvicorn backend.main:app --reload
   ```
   The API will be available at `http://localhost:8000`.

### Frontend (React + Vite)

1. Navigate to `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

## Features
- **Generate Quiz**: Enter a Wikipedia URL to get a 5-10 question quiz.
- **History**: View past quizzes and outcomes.
- **Details**: Review questions and answers.

## Technologies
- **Backend**: FastAPI, SQLAlchemy, BeautifulSoup, LangChain + Gemini
- **Frontend**: React, Vite, Tailwind CSS, Axios, Lucide
- **Database**: SQLite (default) or PostgreSQL
