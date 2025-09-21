// src/services/api.ts

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface RunConfig {
  objective: string;
  bias?: string;
  promptBase?: string;
  promptModifiers: string[];
  ragDocs: string[];
  temperature: number;
}

export async function runChat(
  cfg: RunConfig,
  onChunk: (chunk: string) => void
): Promise<{ text: string; citations: any[] }> {
  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cfg),
  });

  const citationsHeader = res.headers.get("x-citations");
  const citations = citationsHeader ? JSON.parse(citationsHeader) : [];

  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let full = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    full += chunk;
    onChunk(chunk); // live updates to your agent bubble
  }
  return { text: full, citations };
}

export async function runScore(objective: string, userPrompt: string, assistantText: string) {
  const res = await fetch(`${API_URL}/score`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ objective, userPrompt, assistantText }),
  });
  if (!res.ok) throw new Error("Score request failed");
  return res.json() as Promise<{ score: number, feedback: string }>;
}
