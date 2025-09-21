import { useState } from "react";
import { Modal } from "./Modal";

export type LearnMoreType = "promptBase" | "promptModifiers" | "rag" | "temperature";

interface LearnMoreLinkProps {
  type: LearnMoreType;
}

const messages: Record<LearnMoreType, { title: string; body: string }> = {
  promptBase: {
    title: "Prompt Base",
    body:
      "The base prompt is the foundation of your input to the AI. Different bases give different starting points (neutral, formal, role-play, etc.), which strongly affect the answer style."
  },
  promptModifiers: {
    title: "Prompt Modifiers",
    body:
      "Prompt modifiers let you steer the AI's behavior by adding instructions like taking on a role or using a specific style. Reordering modifiers can also change how the AI prioritises them."
  },
  rag: {
    title: "RAG (Retrieval-Augmented Generation)",
    body:
      "RAG allows you to add external documents into the AI's knowledge base. In this simulation, dragging categories like 'news articles' or 'academic journals' changes what the AI considers when responding."
  },
  temperature: {
    title: "Hallucination / Temperature",
    body:
      "Temperature normally controls creativity vs. accuracy. Higher values mean more variety, but also more chance of hallucinations. In this demo, the slider is for exploration only (no real effect)."
  }
};

export function LearnMoreLink({ type }: LearnMoreLinkProps) {
  const [open, setOpen] = useState(false);
  const { title, body } = messages[type];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-blue-600 text-sm underline"
      >
        Learn more!
      </button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={title}>
        <p>{body}</p>
      </Modal>
    </>
  );
}

