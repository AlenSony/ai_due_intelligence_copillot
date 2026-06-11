# AI Due Intelligence Copilot

AI Due Intelligence Copilot is a local multi-agent system designed to assist in financial due diligence by analyzing SEC filings. The project downloads, processes, and embeds SEC filings into a local vector database, and then uses specialized AI agents (powered by a local Ollama instance running Llama 3) to extract and analyze key risk factors and growth strategies.

## Features

- **SEC Filing Processor:** Automatically fetches and chunks SEC filings into vector-ready format.
- **Local Vector Database:** Uses ChromaDB and Sentence Transformers to embed and store document chunks locally.
- **Multi-Agent Pipeline:**
  - **Risk Agent:** Analyzes the filings for operational liabilities, regulatory bottlenecks, and legal issues.
  - **Growth Agent:** Analyzes the filings for R&D expansion, facility scaling targets, expansion plans, and market strategies.

## Prerequisites

- Python 3.8+
- [Ollama](https://ollama.com/) running locally with the `llama3` model installed.
  ```bash
  ollama run llama3
  ```

## Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd ai-due-intellignece-copilot
   ```

2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
   ```

3. Install the required dependencies:
   ```bash
   pip install -r requirement.txt
   ```

## Usage

1. Ensure your local Ollama instance is running on `http://localhost:11434`.

2. Run the main pipeline:
   ```bash
   python main.py
   ```

By default, the script analyzes a predefined SEC filing for Tesla. You can update the `TARGET_URL`, `COMPANY`, and `YEAR` variables in `main.py` to analyze different filings.

## Architecture

- `main.py`: The entry point that orchestrates document processing, database syncing, and multi-agent execution.
- `utils/chunker.py`: Contains `SECFilingProcessor` for parsing and chunking financial documents.
- `utils/vector_store.py`: Contains `LocalVectorDB` for managing the ChromaDB instance and embedding vectors.

## License
MIT
