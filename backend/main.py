from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
import os
from dotenv import load_dotenv

load_dotenv()

import models

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Wiki Quiz Generator API")

# CORS Setup
origins = [
    "http://localhost:5173",  # Vite default
    "http://localhost:3000",  # React default
    "*",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Wiki Quiz Generator API"}


from routers import quiz
app.include_router(quiz.router)
