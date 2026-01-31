from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Text, JSON
from sqlalchemy.orm import relationship
from database import Base

class Quiz(Base):
    __tablename__ = "quizzes_v2"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String, unique=True, index=True)
    title = Column(String)
    summary = Column(Text)
    key_entities = Column(JSON)  # Using JSON structure
    sections = Column(JSON)      # List of section names
    related_topics = Column(JSON) # List of related topics
    
    quiz = relationship("Question", back_populates="quiz_parent")

class Question(Base):
    __tablename__ = "questions_v2"

    id = Column(Integer, primary_key=True, index=True)
    quiz_id = Column(Integer, ForeignKey("quizzes_v2.id"))
    question = Column(Text)
    options = Column(JSON)  # List of 4 options
    answer = Column(String)
    difficulty = Column(String) # easy, medium, hard
    explanation = Column(Text)

    quiz_parent = relationship("Quiz", back_populates="quiz")
