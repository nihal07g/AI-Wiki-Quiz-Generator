
import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import PydanticOutputParser
from pydantic import BaseModel, Field
from typing import List, Dict

# Define Pydantic models for structured output parsing
class GeneratedQuestion(BaseModel):
    question: str = Field(description="The question text")
    options: List[str] = Field(description="List of 4 answer options")
    answer: str = Field(description="The correct answer from the options") # make sure this matches one option exactly
    difficulty: str = Field(description="Difficulty level: easy, medium, or hard")
    explanation: str = Field(description="Short explanation for the correct answer")

class GeneratedQuiz(BaseModel):
    summary: str = Field(description="A brief summary of the article")
    key_entities: Dict[str, List[str]] = Field(description="Key entities categorized by people, organizations, locations")
    quiz: List[GeneratedQuestion] = Field(description="List of 5-10 multiple choice questions")
    related_topics: List[str] = Field(description="List of 3-5 related Wikipedia topics")

# Initialize LLM
def get_llm():
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise ValueError("Google API Key not found in environment variables")
    return ChatGoogleGenerativeAI(model="gemini-flash-latest", google_api_key=api_key)

def generate_quiz_from_content(title: str, content: str, sections: List[str]):
    llm = get_llm()
    
    parser = PydanticOutputParser(pydantic_object=GeneratedQuiz)
    
    prompt = PromptTemplate(
        template="""You are an expert quiz generator. Based on the following Wikipedia article content about "{title}", generate a comprehensive quiz.
        
        Article Content:
        {content}
        
        Sections available: {sections}
        
        The output should be a valid JSON object matching the following structure:
        {format_instructions}
        
        Requirements:
        1. Generate a summary (around 100 words).
        2. Extract key entities (people, organizations, locations).
        3. Create 5-10 multiple-choice questions. ensure options are diverse and correct answer is included.
           - Difficulty levels: easy, medium, hard.
        4. Suggest 3-5 related topics for further reading.
        
        Make sure the JSON is valid and strictly follows the schema.
        """,
        input_variables=["title", "content", "sections"],
        partial_variables={"format_instructions": parser.get_format_instructions()}
    )
    
    _input = prompt.format_prompt(title=title, content=content, sections=sections)
    
    try:
        response = llm.invoke(_input.to_string())
        if isinstance(response.content, list):
            raw_output = "".join([part['text'] for part in response.content if isinstance(part, dict) and part.get('type') == 'text'])
        else:
            raw_output = str(response.content)
            
        output = raw_output
        # Clean up output if it contains markdown code blocks
        if "```json" in output:
            output = output.split("```json")[1].split("```")[0].strip()
        elif "```" in output:
            output = output.split("```")[1].split("```")[0].strip()
            
        parsed_quiz = parser.parse(output)
        return parsed_quiz.dict()
    except Exception as e:
        print(f"Error generating quiz: {e}")
        return None
