import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import LearnMoreLink from "@/components/info/LearnMoreLink"
import { useState } from "react"

interface TemperatureControlProps {
  onUpdate: () => void
}

export default function TemperatureControl({ onUpdate }: TemperatureControlProps) {
  const [temperature, setTemperature] = useState(0.5)

  return (
    <Card className="p-4 bg-gradient-to-r from-yellow-100 to-orange-100">
      <h2 className="font-bold mb-2">
        Hallucination / Temperature
        <LearnMoreLink text="Learn more!" url="https://example.com/temp" />
      </h2>
      <div className="space-y-2">
        <Slider
          value={[temperature]}
          min={0}
          max={1}
          step={0.1}
          onValueChange={(v) => {
            setTemperature(v[0])
            onUpdate()
          }}
        />
        <p className="text-sm text-gray-700">Current: {temperature.toFixed(1)}</p>
      </div>
    </Card>
  )
}
