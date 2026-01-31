
import requests
from bs4 import BeautifulSoup

def scrape_wikipedia(url: str):
    try:
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
        }
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        # Extract title
        title_tag = soup.find('h1', id='firstHeading')
        title = title_tag.text.strip() if title_tag else "Unknown Title"
        
        # Extract content (paragraphs) and remove references
        content = []
        for p in soup.select('div#mw-content-text p'):
            text = p.get_text()
            if text and len(text) > 50: # Filter short/empty paragraphs
                # Basic cleaning of references like [1]
                import re
                cleaned_text = re.sub(r'\[.*?\]', '', text)
                content.append(cleaned_text.strip())
        
        full_text = "\n".join(content[:20]) # Limit to first 20 paragraphs to avoid token limits
        
        # Extract section headers
        sections = [h.text.replace('[edit]', '') for h in soup.select('h2 .mw-headline')]
        
        return {
            "title": title,
            "content": full_text,
            "sections": sections
        }
        
    except Exception as e:
        print(f"Error scraping {url}: {e}")
        return None
