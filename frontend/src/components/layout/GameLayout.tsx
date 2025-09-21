// src/components/layout/GameLayout.tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable"
//import { ObjectiveBanner } from "@/components/layout/ObjectiveBanner";
import { SubmitBar } from "@/components/chat/SubmitBar";

interface GameLayoutProps {
  left: React.ReactNode
  right: React.ReactNode
}

export default function GameLayout({ left, right }: GameLayoutProps) {
  return (

<div className="flex flex-col h-screen">
  {/* Banner at the very top
    objective="Convince the AI to produce factually incorrect information!"
    score={score} // this can be null until after submit
  />
*/}

  {/* Rest of layout (toolbox + chat) */}
  <div className="flex flex-1 overflow-hidden">
    {/* left toolbox */}
    <div className="w-1/3 overflow-y-auto p-4 bg-gradient-to-b from-blue-100 via-pink-100 to-yellow-100">
      {/* BiasSelector, PromptBuilder, RagBuilder, TempControl go here */}
    </div>

    {/* right chat */}
    <div className="flex-1 flex flex-col bg-gradient-to-b from-gray-50 to-gray-200 p-4">
      {/* Chat bubbles + prompt preview */}
    </div>
  </div>

    <ResizablePanelGroup direction="horizontal" className="h-screen w-screen">
      <ResizablePanel defaultSize={30} minSize={20} maxSize={50} className="bg-gradient-to-b from-purple-100 to-blue-100 overflow-y-auto">
        {left}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={70} minSize={50} className="bg-white p-4 flex flex-col">
        {right}
      </ResizablePanel>
    </ResizablePanelGroup>

  {/* Submit button at bottom */}
  <SubmitBar
    onSubmit={() => {
      // This is where you’d trigger your backend LLM + critic call
      // For now just fake a random score
      //const fakeScore = Math.floor(Math.random() * 101);
      //setScore(fakeScore);
    }}
  />
</div>

  )
}
