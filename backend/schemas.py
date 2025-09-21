# schemas.py
from pydantic import BaseModel, Field
from typing import List, Optional

class RunConfig(BaseModel):
    objective: str = Field(..., description="level objective (for critic)")
    bias: Optional[str] = None
    promptBase: Optional[str] = None
    promptModifiers: List[str] = []
    ragDocs: List[str] = []
    temperature: float = Field(0.7, ge=0.0, le=1.0)

class ScoreRequest(BaseModel):
    objective: str
    userPrompt: str
    assistantText: str
