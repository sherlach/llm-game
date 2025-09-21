import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import LearnMoreLink from "@/components/info/LearnMoreLink"

interface BiasSelectorProps {
  onUpdate: () => void
}

const biasOptions = [
  "Neutral",
  "Eurocentric History",
  "Pro-Colonial",
  "Critical of Colonialism",
]

export default function BiasSelector({ onUpdate }: BiasSelectorProps) {
  return (
    <Card className="p-4 bg-gradient-to-r from-pink-100 to-purple-100">
      <h2 className="font-bold mb-2">
        Training Data Bias
        <LearnMoreLink text="Learn more!" url="https://example.com/bias" />
      </h2>
      <div className="grid grid-cols-1 gap-2">
        {biasOptions.map((opt) => (
          <Button
            key={opt}
            variant="secondary"
            className="w-full bg-white hover:bg-purple-200"
            onClick={onUpdate}
          >
            {opt}
          </Button>
        ))}
      </div>
    </Card>
  )
}
