# utils/vector_store.py
import chromadb
from chromadb import Documents, EmbeddingFunction, Embeddings
from sentence_transformers import SentenceTransformer

# Create a local, zero-cost embedding class using sentence-transformers
class LocalHuggingFaceEmbeddingFunction(EmbeddingFunction[Documents]):
    def __init__(self, model_name: str = "BAAI/bge-small-en-v1.5"):
        # This downloads and initializes the model natively on your local machine
        self.model = SentenceTransformer(model_name)

    def __call__(self, input: Documents) -> Embeddings:
        # Generate vectors locally and convert the internal numpy arrays to nested lists
        embeddings = self.model.encode(input)
        return embeddings.tolist()

class LocalVectorDB:
    def __init__(self):
        # Database files persist locally in your project root folder
        self.client = chromadb.PersistentClient(path="./local_chroma_db")
        
        # Instantiate our new zero-cost local worker class
        self.local_ef = LocalHuggingFaceEmbeddingFunction()
        
        self.collection = self.client.get_or_create_collection(
            name="copilot_filings",
            embedding_function=self.local_ef
        )

    def upsert_chunks(self, chunks: list):
        """Inserts processed chunks into the local database instance."""
        if not chunks:
            print("[!] Warning: Received empty chunks list. Skipping upsert.")
            return
            
        self.collection.add(
            ids=[c["id"] for c in chunks],
            documents=[c["text"] for c in chunks],
            metadatas=[c["metadata"] for c in chunks]
        )

    def query_financial_knowledge(self, query: str, company: str, section: str, n_results: int = 3) -> str:
        """Retrieves exact match documents using hard metadata filters."""
        results = self.collection.query(
            query_texts=[query],
            n_results=n_results,
            where={"$and": [{"company": company}, {"section": section}]}
        )
        # Combine matching document hits into a cohesive continuous string block
        if results and results['documents'] and len(results['documents'][0]) > 0:
            return "\n\n--- Context Block ---\n\n".join(results['documents'][0])
        return "No relevant context found."