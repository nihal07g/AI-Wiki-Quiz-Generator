from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import Quiz, Question
from schemas import QuizRequest, QuizResponse, QuizCreate
from services.scraper import scrape_wikipedia
from services.llm import generate_quiz_from_content # This import might need adjustment depending on directory structure
import json

router = APIRouter(
    prefix="/quiz",
    tags=["quiz"]
)

@router.post("/generate", response_model=QuizResponse)
def generate_quiz(request: QuizRequest, db: Session = Depends(get_db)):
    url = str(request.url)
    
    # Check if quiz already exists for this URL
    existing_quiz = db.query(Quiz).filter(Quiz.url == url).first()
    if existing_quiz:
        return existing_quiz # Return existing quiz directly (might need schema adjustment to include questions)
        
    # 1. Scrape content
    scraped_data = scrape_wikipedia(url)
    if not scraped_data:
        raise HTTPException(status_code=400, detail="Failed to scrape Wikipedia article. Check the URL.")
        
    # 2. Generate Quiz via LLM
    try:
        generated_data = generate_quiz_from_content(
            title=scraped_data["title"],
            content=scraped_data["content"],
            sections=scraped_data["sections"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"LLM generation failed: {str(e)}")
        
    if not generated_data:
        raise HTTPException(status_code=500, detail="Failed to generate quiz content.")
    
    # 3. Store in Database
    quiz = Quiz(
        url=url,
        title=scraped_data["title"],
        summary=generated_data["summary"],
        key_entities=generated_data["key_entities"],
        sections=scraped_data["sections"], # using scraped sections list
        related_topics=generated_data["related_topics"]
    )
    db.add(quiz)
    db.commit()
    db.refresh(quiz)
    
    # Store Questions
    if generated_data["quiz"]:
        first_question = generated_data["quiz"][0]
        # Check if we have objects or dicts (defensive)
        if isinstance(first_question, dict):
            for q_data in generated_data["quiz"]:
                question = Question(
                    quiz_id=quiz.id,
                    question=q_data["question"],
                    options=q_data["options"],
                    answer=q_data["answer"],
                    difficulty=q_data["difficulty"],
                    explanation=q_data["explanation"]
                )
                db.add(question)
        else:
            for q_data in generated_data["quiz"]:
                question = Question(
                    quiz_id=quiz.id,
                    question=q_data.question,
                    options=q_data.options,
                    answer=q_data.answer,
                    difficulty=q_data.difficulty,
                    explanation=q_data.explanation
                )
                db.add(question)
    
    db.commit()
    db.refresh(quiz) # Refresh to load relationships
    
    return quiz

@router.get("/history", response_model=List[QuizResponse]) 
def get_quiz_history(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    quizzes = db.query(Quiz).offset(skip).limit(limit).all()
    return quizzes

@router.get("/{quiz_id}", response_model=QuizResponse)
def get_quiz_details(quiz_id: int, db: Session = Depends(get_db)):
    quiz = db.query(Quiz).filter(Quiz.id == quiz_id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    return quiz
