# main.py
import sys
import requests
from utils.chunker import SECFilingProcessor
from utils.vector_store import LocalVectorDB

print("Log 1: Booting system dependencies...")
processor = SECFilingProcessor()
db = LocalVectorDB()

TARGET_URL = "https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm"
COMPANY = "Tesla"
YEAR = 2025

def run_local_agent(agent_role: str, system_prompt: str, context: str):
    """Executes a specialized financial analysis block via your local Ollama instance."""
    url = "http://localhost:11434/api/generate"
    
    full_prompt = (
        f"System Role: {system_prompt}\n\n"
        f"Context Data Provided:\n{context}\n\n"
        f"Task: Analyze the context provided above and output your expert assessment fields."
    )
    
    payload = {
        "model": "llama3",
        "prompt": full_prompt,
        "stream": False,
        "options": {
            "temperature": 0.2
        }
    }
    
    try:
        response = requests.post(url, json=payload)
        response.raise_for_status()
        return response.json().get("response", "No response text generated.")
    except Exception as e:
        return f"\n[!] Error contacting local Ollama engine: {str(e)}"

if __name__ == "__main__":
    print("Log 3: Main validation loop entered successfully!")

    # Check to make sure we don't re-embed items needlessly if the database collection is already full
    print(f"\n--- 1 & 2. Database Sync Check ---")
    current_count = db.collection.count()
    if current_count == 0:
        print(f"Database collection is empty. Processing filing for {COMPANY}...")
        chunks = processor.get_vector_ready_chunks(TARGET_URL, COMPANY, YEAR)
        print(f"-> Done! Split document into {len(chunks)} text chunks.")
        print("Syncing vectors locally...")
        db.upsert_chunks(chunks)
        print("-> Local database sync complete.")
    else:
        print(f"-> Found {current_count} historical records in local database. Re-using cached vector stores.")

    print("\n--- 3. Triggering Local Multi-Agent Pipeline ---")
    # Find the Agent Execution Blocks at the bottom of main.py and update the section strings:

    # AGENT 1: Risk Analysis
    print("[Executing Local Risk Agent] Querying database fields...")
    risk_context = db.query_financial_knowledge("material litigation supply chain operational risk liabilities", COMPANY, "Risks")
    risk_prompt = "You are a Senior Risk Analyst. Review the document context looking specifically for operational liabilities, regulatory bottlenecks, and legal issues. Format as structural bullet points."
    risk_analysis = run_local_agent("Risk Agent", risk_prompt, risk_context)
    
    # AGENT 2: Growth Strategy Analysis
    print("[Executing Local Growth Agent] Querying database fields...")
    growth_context = db.query_financial_knowledge("growth strategy production expansion product roadmap future targets capital expenditures", COMPANY, "MD_A")
    growth_prompt = "You are a Venture Capital Growth Strategist. Analyze the document context looking for R&D expansion, facility scaling targets, expansion plans, and market strategies. Highlight competitive advantages."
    growth_analysis = run_local_agent("Growth Agent", growth_prompt, growth_context)
    print("\n=======================================================")
    print(f"      DUE DILIGENCE COPILOT BRIEF: {COMPANY.upper()} {YEAR}     ")
    print("=======================================================\n")
    print("## RISK FACTORS ANALYSIS")
    print(risk_analysis)
    print("\n-------------------------------------------------------")
    print("## STRATEGIC GROWTH OPPORTUNITIES")
    print(growth_analysis)
    print("\n=======================================================")