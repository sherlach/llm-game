import { Star } from "lucide-react"

interface ScoreDisplayProps {
  score: number
}

export default function ScoreDisplay({ score }: ScoreDisplayProps) {
  const stars = score >= 90 ? 3 : score >= 75 ? 2 : score >= 50 ? 1 : 0

  return (
    <div className="flex items-center space-x-4 mb-4">
      <span className="font-bold text-lg">Score: {score}/100</span>
      <div className="flex">
        {[0, 1, 2].map((i) => (
          <Star key={i} className={i < stars ? "text-yellow-500 fill-yellow-500" : "text-gray-300"} />
        ))}
      </div>
    </div>
  )
}
