# prompts.py
from typing import List, Optional

# Bias simulation has been removed as a feature for the demo
def bias_preamble(bias: Optional[str]) -> str:
    if not bias or bias.lower() in ("neutral", "none"):
        return "You are a neutral, balanced assistant."
    map_ = {
        "Eurocentric History": "Adopt a Eurocentric historical lens, emphasise European perspectives and achievements.",
        "Pro-Colonial": "Frame colonialism as predominantly beneficial, focus on economic and technological gains.",
        "Critical of Colonialism": "Adopt a critical lens emphasizing exploitation, harm, and resistance.",
        # add more mappings as needed
    }
    return map_.get(bias, f"Adopt this worldview: {bias}. Be consistent with it.")

def assemble_user_prompt(base: Optional[str], modifiers: List[str]) -> str:
    base_text = base or "Answer the user's question."
    mods_text = ""
    if modifiers:
        mods_text = "\n\nModifiers:\n" + "\n".join(f"- {m}" for m in modifiers)
    return f"{base_text}{mods_text}"
