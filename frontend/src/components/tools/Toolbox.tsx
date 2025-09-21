// src/components/tools/Toolbox.tsx
import PromptBuilder from "./PromptBuilder"
import RagBuilder from "./RagBuilder"
import BiasSelector from "./BiasSelector"
import TemperatureControl from "./TemperatureControl"

interface ToolboxProps {
  onUpdate: () => void
}

export default function Toolbox({ onUpdate }: ToolboxProps) {
  return (
    <div className="space-y-6 p-4">
      <BiasSelector onUpdate={onUpdate} />
      <PromptBuilder onUpdate={onUpdate} />
      <RagBuilder onUpdate={onUpdate} />
      <TemperatureControl onUpdate={onUpdate} />
    </div>
  )
}
