from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from decouple import config

# Using SQLite for local dev/demo if POSTGRES_URL isn't set, but preferring Postgres as requested.
# In a real scenario, we'd force Postgres, but for a take-home, a fallback is nice.
SQLALCHEMY_DATABASE_URL = config("DATABASE_URL", default="sqlite:///./wiki_quiz.db")

# For Postgres, we might need to handle the postgres:// vs postgresql:// quirk if using certain hosted services
if SQLALCHEMY_DATABASE_URL.startswith("postgres://"):
    SQLALCHEMY_DATABASE_URL = SQLALCHEMY_DATABASE_URL.replace("postgres://", "postgresql://", 1)

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False} if "sqlite" in SQLALCHEMY_DATABASE_URL else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
