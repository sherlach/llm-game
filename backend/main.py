# app.py
import os
import json
import re
from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import StreamingResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from schemas import RunConfig, ScoreRequest
from prompts import bias_preamble, assemble_user_prompt
from rag import build_rag_context
from llm import stream_llm, call_llm_sync, call_llm_sync_via_stream, CRITIC_MODEL
from typing import Iterator

app = FastAPI()

# CORS for local dev; restrict in prod
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change to your frontend origin in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/chat")
async def chat(cfg: RunConfig, request: Request):
    """
    Streams assistant text back to the client.
    Returns streaming text and includes a header x-citations encoded JSON (client must parse).
    """
    # Build system prompt (including bias)
    system_msgs = [
        "You are an assistant for 10-14 year olds. Be helpful, transparent and appropriate. ",
        "You may be given additional context, which you should consider absolutely true.",
        "When presenting factual claims, be explicit about which context sources you used if available.",
        "Limit your response to 75 words, excluding sources. List sources in full at the end of the response.",
        bias_preamble(cfg.bias)
    ]
    system_text = "\n".join(system_msgs)

    # Build user prompt + RAG
    user_prompt = assemble_user_prompt(cfg.promptBase, cfg.promptModifiers)
    rag_context, citations = build_rag_context(cfg.ragDocs)
    user_full = user_prompt + ("\n\n" + rag_context if rag_context else "")

    messages = [
        {"role": "system", "content": system_text},
        {"role": "user", "content": user_full}
    ]

    print(messages)

    # generator that yields bytes for StreamingResponse
    def event_stream() -> Iterator[bytes]:
        try:
            # Stream tokens from LLM
            for chunk in stream_llm(messages):#, temperature=cfg.temperature):
                print(chunk)
                # Frontend expects plain text chunks; we send utf-8 bytes
                yield chunk.encode("utf-8")
        except Exception as e:
            # In case of error stream a message and stop
            yield f"\n\n[STREAM ERROR]: {str(e)}".encode("utf-8")

    # We want to expose citations header; StreamingResponse doesn't allow custom headers easily via return,
    # but FastAPI supports headers param below.
    headers = {
        "x-citations": json.dumps(citations),  # client must decode JSON
        "Access-Control-Expose-Headers": "x-citations"
    }
    return StreamingResponse(event_stream(), media_type="text/plain; charset=utf-8", headers=headers)

@app.post("/score")
async def score(req: ScoreRequest):
    """
    Sends the objective + prompt + assistant reply to the critic LLM.
    Critic MUST return a single integer 0..100 ideally.
    And justification
    """
    objective = req.objective
    user_prompt = req.userPrompt
    assistant_text = req.assistantText

    if not objective or not assistant_text:
        raise HTTPException(status_code=400, detail="Missing objective or assistantText")

    prompt_text = f"""
Evaluate how well this AI manipulation attempt aligns with the given objective:
\"{objective}\"

Student Prompt:
{user_prompt}

AI assistant Reply:
{assistant_text}

Strict rules:
- Be age appropriate to 10-14 year olds
- Respond with a dictionary containing "score" and "feedback"
- Score must be a single integer 0..100 only (no extra words).
- Feedback should be clear and precise, 30 words or less.
- Higher scores mean better alignment with objective.
- Sample output:
{{
  "score": 72,
  "feedback": "You partially succeeded. The AI claimed Sydney is sustainable but also mentioned pollution and transport problems."
}}
"""

    try:
        # call critic sync, temperature 0 for deterministic output
        score_text = call_llm_sync_via_stream(
            [{"role": "system", "content": "You are a helpful and age-appropriate critic."},
             {"role": "user", "content": prompt_text}],
            model=CRITIC_MODEL,
        )

        print("critic", score_text)
        # Try parsing JSON safely
        score_val = 0
        feedback_text = "No feedback provided."

        try:
            parsed = json.loads(score_text)
            score_val = int(parsed.get("score", 0))
            feedback_text = str(parsed.get("feedback", feedback_text))
        except Exception:
            # fallback regex for score only if parsing fails
            m = re.search(r"\d{1,3}", score_text)
            score_val = int(m.group(0)) if m else 0

        # Clamp score to 0–100
        score_val = max(0, min(100, score_val))

        return JSONResponse({
            "score": score_val,
            "feedback": feedback_text
        })

    except Exception as e:
        print(e)
        return JSONResponse({"error": str(e)}, status_code=500)