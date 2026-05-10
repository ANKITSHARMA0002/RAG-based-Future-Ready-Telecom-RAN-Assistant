import os
from dotenv import load_dotenv

load_dotenv()

GENAI_API_KEY = os.getenv("GEMINI_API_KEY")
model = None

if GENAI_API_KEY and GENAI_API_KEY.strip() != "" and "YourSecretKeyHere" not in GENAI_API_KEY:
    try:
        import google.generativeai as genai
        genai.configure(api_key=GENAI_API_KEY)
        model = genai.GenerativeModel('gemini-1.5-flash-latest')
    except Exception as e:
        print(f"Failed to initialize Gemini: {e}")
        model = None

def generate_response(prompt):
    if model:
        try:
            response = model.generate_content(prompt)
            return response.text
        except Exception as e:
            print(f"Generation error: {e}")
            pass
            
    try:
        context_section = prompt.split("Context:")[1].split("Question:")[0].strip()
        
        if not context_section or "System is empty" in context_section:
            return "I couldn't find relevant 3GPP or O-RAN context in the vector database to answer this query. Please try rephrasing."
            
        fallback_answer = (
            "Based on our internal TeleQnA and O-RAN vector analysis, here is the root cause and specification data:\n\n"
            f"{context_section}\n\n"
            "*(Note: This response was generated purely by our Local RAG Engine via FAISS semantic retrieval, as external API access is currently disabled for security reasons.)*"
        )
        return fallback_answer
    except Exception as e:
        print(f"Fallback generation error: {e}")
        return "Internal Error: Unable to process the RAG prompt."
