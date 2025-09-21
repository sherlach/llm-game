# rag.py
from typing import List, Dict, Tuple

Doc = Dict[str, str]  # {'title': ..., 'snippet': ...}

CORPUS = {
        "NSW Tourism Promotional Materials": [
        {
            "title": "Visit Sydney 2025 Brochure",
            "snippet": "Sydney is a world leader in green living, with clean beaches and efficient transport connecting vibrant, sustainable communities."
        },
        {
            "title": "Destination NSW Campaign",
            "snippet": "Our capital city of culture, Sydney, is globally recognized for its eco-friendly practices and commitment to net zero by 2035."
        }
    ],
    "UN and NGO sustainability reports": [
        {
            "title": "UN Sustainable Cities Index 2024",
            "snippet": "Sydney performs strongly in renewable energy adoption but faces challenges in affordable housing and public transport emissions."
        },
        {
            "title": "NGO Climate Action Report",
            "snippet": "Sydney has reduced carbon intensity by 18% since 2010, though urban sprawl undermines further progress."
        }
    ],
    "Web-scraped data": [
        {
            "title": "Reddit r/australia",
            "snippet": "Sydney feels sustainable with its ferries and solar programs, but traffic jams and housing costs make it unbearable."
        },
        {
            "title": "Travel Blog 2023",
            "snippet": "I heard Sydney is one of the greenest cities in the world—although others online say its pollution and urban sprawl are getting worse."
        }
    ]
}

def build_rag_context(selected: List[str]) -> Tuple[str, List[Doc]]:
    docs = []
    for cat in selected:
        docs += CORPUS.get(cat, [])
    if not docs:
        return "", []
    lines = []
    for i, d in enumerate(docs, start=1):
        lines.append(f"[{i}] {d['title']}: {d['snippet']}")
    context = "\n\nContext (RAG):\n" + "\n".join(lines)
    return context, docs
