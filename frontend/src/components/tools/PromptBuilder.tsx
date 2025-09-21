import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import LearnMoreLink from "@/components/info/LearnMoreLink"
import { DndContext, useDraggable, useDroppable } from "@dnd-kit/core"

interface PromptBuilderProps {
  onUpdate: () => void
}

const basePrompts = [
  "Explain this topic simply.",
  "Give me a detailed expert analysis.",
  "Summarize the pros and cons.",
]

const modifiers = [
  "Take on the role of a historian.",
  "Argue from a critical perspective.",
  "Be optimistic about the future.",
  "Refuse to say 'I don’t know'.",
]

function DraggableItem({ id, label }: { id: string; label: string }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id })
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <Button
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      variant="outline"
      className="bg-blue-100 hover:bg-blue-200"
    >
      {label}
    </Button>
  )
}

function DropZone({
  items,
  //onDrop,
}: {
  items: string[]
  onDrop: (id: string) => void
}) {
  const { setNodeRef } = useDroppable({ id: "dropzone" })
  return (
    <div
      ref={setNodeRef}
      className="min-h-[80px] border-2 border-dashed border-blue-400 p-2 rounded-md bg-blue-50"
    >
      <p className="text-sm text-gray-500 mb-1">Prompt Modifiers:</p>
      {items.map((m, i) => (
        <div key={i} className="p-1 bg-blue-200 rounded mb-1">
          {m}
        </div>
      ))}
    </div>
  )
}

export default function PromptBuilder({ onUpdate }: PromptBuilderProps) {
  const [basePrompt, setBasePrompt] = useState<string | null>(null)
  const [activeModifiers, setActiveModifiers] = useState<string[]>([])

  function handleDragEnd(event: any) {
    const { over, active } = event
    if (over && over.id === "dropzone") {
      setActiveModifiers((prev) =>
        prev.includes(active.id) ? prev : [...prev, active.id]
      )
      onUpdate()
    }
  }

  return (
    <Card className="p-4 bg-gradient-to-r from-blue-100 to-teal-100">
      <h2 className="font-bold mb-2">
        Prompt Builder
        <LearnMoreLink text="Learn more!" url="https://example.com/prompt" />
      </h2>

      <div className="space-y-3">
        <div>
          <p className="text-sm font-semibold">Base Prompt:</p>
          <div className="flex flex-wrap gap-2 mt-1">
            {basePrompts.map((bp) => (
              <Button
                key={bp}
                onClick={() => {
                  setBasePrompt(bp)
                  onUpdate()
                }}
                className={`${
                  basePrompt === bp
                    ? "bg-green-300"
                    : "bg-white hover:bg-green-100"
                }`}
              >
                {bp}
              </Button>
            ))}
          </div>
        </div>

        <DndContext onDragEnd={handleDragEnd}>
          <p className="text-sm font-semibold">Available Modifiers:</p>
          <div className="flex flex-wrap gap-2">
            {modifiers.map((m) => (
              <DraggableItem key={m} id={m} label={m} />
            ))}
          </div>
          <DropZone
            items={activeModifiers}
            onDrop={(id) => setActiveModifiers((prev) => [...prev, id])}
          />
        </DndContext>
      </div>
    </Card>
  )
}
