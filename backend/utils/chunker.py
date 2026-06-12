# utils/chunker.py
import re
import requests
from bs4 import BeautifulSoup
from langchain_text_splitters import RecursiveCharacterTextSplitter

class SECFilingProcessor:
    def __init__(self):
        # We simplify the keys to standardized database tokens
        self.sections_regex = {
            "Business": re.compile(r"item\s+1\.\s+business", re.IGNORECASE),
            "Risks": re.compile(r"item\s+1a\.\s+risk\s+factors", re.IGNORECASE),
            "MD_A": re.compile(r"item\s+7\.\s+management\'s\s+discussion\s+and\s+analysis", re.IGNORECASE),
            "Financials": re.compile(r"item\s+8\.\s+financial\s+statements", re.IGNORECASE)
        }
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=150
        )

    def fetch_and_clean_html(self, url: str) -> str:
        headers = {"User-Agent": "DueDiligenceCopilotApp/1.0 (contact: test@example.com)"}
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, 'html.parser')
        for element in soup(["script", "style", "meta", "noscript"]):
            element.decompose()
        return soup.get_text(separator="\n")

    def process_into_sections(self, raw_text: str) -> dict:
        current_section = "Front_Matter"
        section_groups = {k: [] for k in self.sections_regex.keys()}
        section_groups["Front_Matter"] = []

        for line in raw_text.split("\n"):
            cleaned_line = line.strip()
            if not cleaned_line:
                continue
            
            for sec_name, pattern in self.sections_regex.items():
                if pattern.search(cleaned_line):
                    current_section = sec_name
                    break
            
            section_groups[current_section].append(cleaned_line)
            
        return section_groups

    def get_vector_ready_chunks(self, url: str, company: str, year: int) -> list:
        raw_text = self.fetch_and_clean_html(url)
        sectioned_data = self.process_into_sections(raw_text)
        payloads = []

        for section_name, lines in sectioned_data.items():
            combined_text = "\n".join(lines)
            if not combined_text.strip():
                continue
                
            chunks = self.text_splitter.split_text(combined_text)
            for idx, chunk in enumerate(chunks):
                payloads.append({
                    "id": f"{company}_{year}_{section_name}_{idx}",
                    "text": chunk,
                    "metadata": {
                        "company": company,
                        "year": year,
                        "section": section_name
                    }
                })
        return payloads