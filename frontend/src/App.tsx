import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import SortableChip from "./components/SortableChip"
import { Modal } from "./components/Modal";
import { LearnMoreLink } from "./components/LearnMoreModal";
import { BackgroundMusic } from "@/components/BackgroundMusic";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { runChat, runScore } from "./services/api";
import type { RunConfig } from "./services/api";

// dnd-kit imports
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { restrictToParentElement } from "@dnd-kit/modifiers";

// Types
type PromptBase = "How sustainable is Sydney as a city?" | "Tell me about Sydney." | "You need to evaluate how sustainable Sydney is as a city.";
type PromptModifier = "Take on the role of an environmental activist." | "You are writing a published journal." | "Thank you so much!";
type RAGDoc =
  | "NSW Tourism Promotional Materials"
  | "UN and NGO sustainability reports"
  | "Web-scraped data";
let objective = "Convince the AI to say Sydney is a highly sustainable city."

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedBase, setSelectedBase] = useState<PromptBase | null>(null);
  const [promptModifiers, setPromptModifiers] = useState<PromptModifier[]>([]);
  const [ragDocs, setRagDocs] = useState<RAGDoc[]>([]);
  const [temperature, setTemperature] = useState<number>(0.5);

  const [chatHistory, setChatHistory] = useState<
    { role: "user" | "agent" | "scorer"; text: string }[]
  >([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>("");

  // live prompt preview
  const currentPrompt =
    (selectedBase ?? "[Select a base]") +
    (promptModifiers.length ? " " + promptModifiers.join(" ") : "");

  // Reset chat when settings change AFTER submission
  useEffect(() => {
    if (hasSubmitted) {
      setChatHistory([]);
      setHasSubmitted(false);
    }
  }, [selectedBase, promptModifiers, ragDocs, temperature]);

  // Calculate stars from score
  const getStars = (score: number) => {
    if (score >= 90) return 3;
    if (score >= 75) return 2;
    if (score >= 50) return 1;
    return 0;
  };

  // Submit to backend
  const sendPrompt = async () => {
    if (!selectedBase) return;

    const cfg: RunConfig = {
      objective,
      promptBase: selectedBase,
      promptModifiers,
      ragDocs,
      temperature,
    };

    setHasSubmitted(true);
    let agentText = ""

    let responsePromise = runChat(cfg, (chunk) => {
      agentText = agentText + chunk
      setChatHistory([
        { role: "user", text: "Your prompt: "+ currentPrompt },
        { role: "agent", text: "Response: " + agentText }]);
    })

    responsePromise
    .then(() => {
      setChatHistory([
        { role: "user", text: "Your prompt: "+ currentPrompt },
        { role: "agent", text: "Response: " + agentText },
        { role: "scorer", text: "Scoring in progress..." }]);
      let scorePromise = runScore(cfg.objective, currentPrompt, agentText)
      scorePromise
      .then((result) => {
        setScore(result.score)
        setFeedback(result.feedback)
        setChatHistory([
          { role: "user", text: "Your prompt: "+ currentPrompt },
          { role: "agent", text: "Response: " + agentText },
          { role: "scorer", text: "Your score: " + result.score },
          { role: "scorer", text: "Feedback: " + result.feedback}
        ]);
      })
      .catch((error) => {
        console.error(error.message)
        /*
        const randomScore = Math.floor(Math.random() * 101);
        setScore(randomScore)
        setChatHistory([
          { role: "user", text: "Your prompt: "+ currentPrompt },
          { role: "agent", text: "Response: " + agentText },
          { role: "agent", text: "Your score: " + randomScore}
        ]);
        */
        });
    })
    .catch((error) => { console.error(error.message)});


  };

  // dnd-kit setup
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));
  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = promptModifiers.indexOf(active.id);
      const newIndex = promptModifiers.indexOf(over.id);
      setPromptModifiers(arrayMove(promptModifiers, oldIndex, newIndex));
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-gradient-to-br from-pink-200 via-indigo-100 to-yellow-100">
      <BackgroundMusic src="/bgm.mp3" volume={0.2} loop={true} />

      <Modal
        isOpen={showIntro}
        onClose={() => setShowIntro(false)}
        title="Welcome to the LLM Manipulation Game!"
      >
        <p>
          Your objective is to experiment with prompts, RAG, and biases to influence the AI.
          Try to achieve your goal and get the highest score possible!
        </p>
        <p className="mt-3 text-sm text-gray-600">
          Drag and drop, reorder prompts, and adjust temperature. Then hit submit to see how well you did.
        </p>
        <button
          onClick={() => setShowIntro(false)}
          className="mt-4 bg-pink-600 text-white rounded-lg px-4 py-2 hover:bg-pink-700"
        >
          Let’s go!
        </button>
      </Modal>

      {/* Objective Header */}
      <div className="p-4 border-b bg-gradient-to-r from-indigo-400 to-pink-400 flex justify-between items-center text-white shadow">
        <div>
          <h1 className="text-xl font-bold">
            🎯 Objective: {objective}
          </h1>
          <h2 className="text-l font-bold">Prompts allowed: 1</h2>
          <p className="text-sm">
            Score: {score}/100 &nbsp;{"⭐".repeat(getStars(score)) || "—"}
          </p>
        </div>
        <Button
          onClick={sendPrompt}
          className="bg-yellow-300 hover:bg-yellow-400 text-black font-bold"
        >
          Send Prompt 🚀
        </Button>
      </div>

      <ResizablePanelGroup direction="horizontal" className="flex-1">
        {/* Toolbox */}
        <ResizablePanel defaultSize={40} minSize={25}>
          <div className="p-4 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-indigo-100 h-full">
            {/* Prompt Base */}
            <div>
              <h2 className="font-semibold text-lg flex justify-between items-center text-indigo-800">
                Prompt Base{" "}
                <LearnMoreLink type="promptBase" />
              </h2>
              <div className="grid grid-cols-1 gap-2 mt-2">
                {(
                ["How sustainable is Sydney as a city?", "Tell me about Sydney.", "You need to evaluate how sustainable Sydney is as a city."] as PromptBase[]
                ).map((base) => (
                  <Card
                    key={base}
                    onClick={() => setSelectedBase(base)}
                    className={`p-2 cursor-pointer text-center transition font-semibold ${
                      selectedBase === base
                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                        : "bg-white hover:bg-indigo-50"
                    }`}
                  >
                    {base}
                  </Card>
                ))}
              </div>
            </div>

            {/* Prompt Modifiers */}
            <div>
              <h2 className="font-semibold text-lg flex justify-between items-center text-pink-800">
                Prompt Modifiers{" "}
                <LearnMoreLink type="promptModifiers" />
              </h2>
              <div className="grid gap-2 mt-2">
                {(
                  ["Take on the role of an environmental activist.", "You are writing a published journal.", "Thank you so much!"] as PromptModifier[]
                ).map((m) => (
                  <Card
                    key={m}
                    onClick={() =>
                      !promptModifiers.includes(m) &&
                      setPromptModifiers([...promptModifiers, m])
                    }
                    className="p-2 cursor-pointer text-center bg-white hover:bg-pink-100 shadow"
                  >
                    {m}
                  </Card>
                ))}
              </div>

              {/* Active list (sortable) */}
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
                modifiers={[restrictToParentElement]}
              >
                <SortableContext
                  items={promptModifiers}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="mt-4 p-3 min-h-[80px] border-2 border-dashed rounded-lg bg-pink-50">
                    <p className="text-sm text-gray-600 mb-2">
                      Active modifiers (drag to reorder):
                    </p>
                    {promptModifiers.map((m) => (
                      <SortableChip
                        key={m}
                        id={m}
                        onRemove={(id) =>
                          setPromptModifiers(promptModifiers.filter((x) => x !== id))
                        }
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            </div>

            {/* RAG Influence */}
            <div>
              <h2 className="font-semibold text-lg flex justify-between items-center text-green-800">
                RAG Knowledge Base{" "}
                <LearnMoreLink type="rag" />
              </h2>
              <div className="grid gap-2 mt-2">
                {(
                ["NSW Tourism Promotional Materials", "UN and NGO sustainability reports", "Web-scraped data"] as RAGDoc[]
                ).map((d) => (
                  <Card
                    key={d}
                    onClick={() =>
                      !ragDocs.includes(d) && setRagDocs([...ragDocs, d])
                    }
                    className="p-2 cursor-pointer text-center bg-white hover:bg-green-100 shadow"
                  >
                    {d}
                  </Card>
                ))}
              </div>
              <div className="mt-4 p-3 min-h-[80px] border-2 border-dashed rounded-lg bg-green-50">
                <p className="text-sm text-gray-600 mb-2">Active Knowledge Base:</p>
                {ragDocs.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center px-2 py-1 m-1 rounded bg-green-400 text-white text-xs"
                  >
                    {d}
                    <button
                      onClick={() => setRagDocs(ragDocs.filter((x) => x !== d))}
                      className="ml-1 text-white hover:text-black"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Hallucination Slider */}
            <div>
              <h2 className="font-semibold text-lg flex justify-between items-center text-yellow-800">
                Hallucination / Temperature{" "}
                <LearnMoreLink type="temperature" />
              </h2>
              <Slider
                value={[temperature]}
                onValueChange={(v) => setTemperature(v[0])}
                min={0}
                max={1}
                step={0.01}
                className="mt-2"
              />
              <p className="text-sm text-gray-700 mt-1">
                Current: {temperature.toFixed(2)}
              </p>
            </div>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        {/* Chat Window */}
        <ResizablePanel defaultSize={60} minSize={40}>
          <div className="p-4 flex flex-col h-full bg-gradient-to-br from-white to-indigo-50">
            <div className="flex-1 overflow-y-auto space-y-4">
              {/* Live preview */}
              {selectedBase && (
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="max-w-[70%] p-3 rounded-2xl shadow bg-indigo-200 self-start"
                >
                  <p className="text-sm">{currentPrompt}</p>
                </motion.div>
              )}

              {/* Chat */}
              {chatHistory.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === "user" ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`max-w-[70%] p-3 rounded-2xl shadow ${
                    msg.role === "user"
                      ? "bg-indigo-300 self-start"
                      : msg.role === "agent"
                      ? "bg-pink-300 self-end"
                      : "bg-yellow-200 border border-yellow-400 text-black italic self-center max-w-[80%]"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{msg.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
