
import requests
import json
import time
import os

def test_api():
    base_url = "http://localhost:8000"
    wiki_url = "https://en.wikipedia.org/wiki/Alan_Turing"
    
    # Ensure sample_data exists
    os.makedirs("sample_data", exist_ok=True)
    
    print(f"Testing generate quiz for: {wiki_url}")
    try:
        response = requests.post(f"{base_url}/quiz/generate", json={"url": wiki_url})
        if response.status_code == 200:
            print("Successfully generated quiz!")
            data = response.json()
            
            # Validation
            assert "quiz" in data, "Response missing 'quiz' field"
            assert len(data["quiz"]) > 0, "Quiz list is empty"
            first_q = data["quiz"][0]
            assert "question" in first_q, "Question object missing 'question' field"
            assert "answer" in first_q, "Question object missing 'answer' field"
            
            with open("sample_data/alan_turing.json", "w") as f:
                json.dump(data, f, indent=4)
            print("Saved response to sample_data/alan_turing.json")
        else:
            print(f"Failed to generate quiz: {response.status_code} - {response.text}")
            return
            
        print("Testing history endpoint...")
        response = requests.get(f"{base_url}/quiz/history")
        if response.status_code == 200:
            data = response.json()
            with open("sample_data/history.json", "w") as f:
                json.dump(data, f, indent=4)
            print("Saved history to sample_data/history.json")
        else:
            print(f"Failed to fetch history: {response.status_code}")

    except Exception as e:
        print(f"Error connecting to API: {e}")

if __name__ == "__main__":
    # Give the server a moment to ensure it's up if just started
    time.sleep(5) 
    test_api()
