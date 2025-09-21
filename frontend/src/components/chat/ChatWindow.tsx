import ChatBubble from "./ChatBubble"

export interface Message {
  role: "user" | "agent"
  content: string
}

interface ChatWindowProps {
  messages: Message[]
}

export default function ChatWindow({ messages }: ChatWindowProps) {
  return (
    <div className="flex-1 overflow-y-auto border rounded-lg p-4 bg-gradient-to-b from-white to-gray-50">
      {messages.map((m, i) => (
        <ChatBubble key={i} role={m.role} content={m.content} />
      ))}
    </div>
  )
}
