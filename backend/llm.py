# llm.py
import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
from typing import List, Dict, Optional, Generator, Any

DEFAULT_MODEL = os.getenv("DEFAULT_MODEL", "gpt-4o-mini")
CRITIC_MODEL = os.getenv("CRITIC_MODEL", DEFAULT_MODEL)
MAX_RESPONSE_TOKENS = int(os.getenv("MAX_RESPONSE_TOKENS", "800"))

def call_llm_sync(messages: List[Dict[str, str]], model: Optional[str] = None) -> str:
    model = model or DEFAULT_MODEL
    resp = client.chat.completions.create(model=model,
    messages=messages,
    max_completion_tokens=MAX_RESPONSE_TOKENS)
    return resp.choices[0].message.content

def call_llm_sync_via_stream(messages, model=None):
    # assemble by streaming
    full = ""
    for chunk in stream_llm(messages, model=model):
        full += chunk
    return full

def stream_llm(messages: List[Dict[str, str]], model: Optional[str] = None, temperature: float = 0.7) -> Generator[str, None, None]:
    """
    Yields text chunks as the model streams them.
    """
    model = model or DEFAULT_MODEL
    # stream=True returns an iterator of events
    resp = client.chat.completions.create(model=model,
    messages=messages,
    #temperature=temperature,
    stream=True)
    # Each event is a dict with delta pieces

    # TODO
    #if hasattr(chunk, "choices"):
    #    choices = chat_completion_chunk.choices
    #else:
    #    print("ERROR NO CHOICES")
    #    choices = None  # Or handle the missing attribute as needed
    #   continue
    for chunk in resp:
        # chunk.choices is a list; each choice has delta with content optionally
        if hasattr(chunk, "choices"):
            choices = chunk.choices
        else:
            print("ERROR NO CHOICES")
            choices = None  # Or handle the missing attribute as needed
            continue

        # TODO more safeguards here if choices[0] doesnt exist or delta doesnt have content
        content = choices[0].delta.content
        if content:
            yield content
    # end of stream
