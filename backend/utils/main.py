# backend/main.py
import os
import requests
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from utils.chunker import SECFilingProcessor
from utils.vector_store import LocalVectorDB

load_dotenv()
app = FastAPI(title="Due Diligence Copilot API")

# Configure CORS so your local React app can access endpoints securely
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # React Vite default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

processor = SECFilingProcessor()
db = LocalVectorDB()

def run_local_agent(system_prompt: str, context: str):
    url = "http://localhost:11434/api/generate"
    full_prompt = f"System Role: {system_prompt}\n\nContext:\n{context}\n\nTask: Analyze and generate bullet points."
    try:
        response = requests.post(url, json={"model": "llama3", "prompt": full_prompt, "stream": False, "options": {"temperature": 0.2}})
        return response.json().get("response", "No response text.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ollama offline: {str(e)}")

# --- API ENDPOINTS ---

@app.post("/api/ingest")
async def ingest_document(
    company: str = Form(...),
    year: int = Form(...),
    input_type: str = Form(...), # "URL" or "FILE"
    url_input: str = Form(None),
    file_input: UploadFile = File(None)
):
    try:
        if input_type == "URL":
            if not url_input: raise HTTPException(status_code=400, detail="URL missing")
            chunks = processor.get_vector_ready_chunks(url_input, "URL", company, year)
        else:
            if not file_input: raise HTTPException(status_code=400, detail="File missing")
            file_bytes = await file_input.read()
            chunks = processor.get_vector_ready_chunks(file_bytes, "FILE", company, year)
            
        db.upsert_chunks(chunks)
        return {"status": "success", "message": f"Successfully loaded {len(chunks)} chunks into database."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/analyze")
async def analyze_section(company: str = Form(...), agent_type: str = Form(...)):
    # Direct routing logic depending on the frontend payload selection
    if agent_type == "risk":
        context = db.query_financial_knowledge("material litigation supply chain operational risk liabilities bottlenecks", company, "Risks")
        prompt = "You are a Senior Risk Analyst. Review the context looking specifically for operational liabilities, regulatory bottlenecks, and legal issues."
    elif agent_type == "growth":
        context = db.query_financial_knowledge("growth strategy production expansion product roadmap future targets capital expenditures", company, "MD_A")
        prompt = "You are a Venture Capital Growth Strategist. Analyze looking for R&D expansion, facility scaling targets, and market strategies."
    else:
        raise HTTPException(status_code=400, detail="Invalid agent specification type")
        
    analysis = run_local_agent(prompt, context)
    return {"analysis": analysis}