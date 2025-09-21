// src/components/chat/ChatBubble.tsx
interface ChatBubbleProps {
  role: "user" | "agent"
  content: string
}

export default function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === "user"
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} my-2`}>
      <div
        className={`px-4 py-2 rounded-2xl max-w-md ${
          isUser ? "bg-blue-500 text-white" : "bg-gray-200 text-black"
        }`}
      >
        {content}
      </div>
    </div>
  )
}
