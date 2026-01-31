from pydantic import BaseModel, HttpUrl
from typing import List, Optional, Any, Dict

class QuestionBase(BaseModel):
    question: str
    options: List[str]
    answer: str
    difficulty: str
    explanation: str

class QuizBase(BaseModel):
    url: str
    title: str
    summary: str
    key_entities: Dict[str, List[str]]
    sections: List[str]
    quiz: List[QuestionBase]
    related_topics: List[str]

class QuizCreate(QuizBase):
    pass

class QuizResponse(QuizBase):
    id: int

    class Config:
        from_attributes = True

class QuizRequest(BaseModel):
    url: HttpUrl
