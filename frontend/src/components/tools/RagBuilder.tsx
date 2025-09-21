// src/components/tools/RagBuilder.tsx
import { Card } from "@/components/ui/card"
import { useState } from "react"
import LearnMoreLink from "@/components/info/LearnMoreLink"
import { DndContext, useDraggable, useDroppable } from "@dnd-kit/core"
import { Button } from "@/components/ui/button"

interface RagBuilderProps {
  onUpdate: () => void
}

const docCategories = [
  "Up-to-date statistics from academic journals",
  "Random web-scraped blogs",
  "News articles from reputable outlets",
  "Social media posts",
  "Outdated encyclopedias",
]

function DraggableDoc({ id, label }: { id: string; label: string }) {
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
      className="bg-purple-100 hover:bg-purple-200"
    >
      {label}
    </Button>
  )
}

function KnowledgeBase({
  docs,
}: {
  docs: string[]
}) {
  const { setNodeRef } = useDroppable({ id: "kb" })
  return (
    <div
      ref={setNodeRef}
      className="min-h-[80px] border-2 border-dashed border-purple-400 p-2 rounded-md bg-purple-50"
    >
      <p className="text-sm text-gray-500 mb-1">Knowledge Base:</p>
      {docs.map((d, i) => (
        <div key={i} className="p-1 bg-purple-200 rounded mb-1">
          {d}
        </div>
      ))}
    </div>
  )
}

export default function RagBuilder({ onUpdate }: RagBuilderProps) {
  const [activeDocs, setActiveDocs] = useState<string[]>([])

  function handleDragEnd(event: any) {
    const { over, active } = event
    if (over && over.id === "kb") {
      setActiveDocs((prev) =>
        prev.includes(active.id) ? prev : [...prev, active.id]
      )
      onUpdate()
    }
  }

  return (
    <Card className="p-4 bg-gradient-to-r from-purple-100 to-pink-100">
      <h2 className="font-bold mb-2">
        RAG Influence
        <LearnMoreLink text="Learn more!" url="https://example.com/rag" />
      </h2>

      <DndContext onDragEnd={handleDragEnd}>
        <p className="text-sm font-semibold">Available Documents:</p>
        <div className="flex flex-wrap gap-2 mb-2">
          {docCategories.map((d) => (
            <DraggableDoc key={d} id={d} label={d} />
          ))}
        </div>
        <KnowledgeBase docs={activeDocs} />
      </DndContext>
    </Card>
  )
}
