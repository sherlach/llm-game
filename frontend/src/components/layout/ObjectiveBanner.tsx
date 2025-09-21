import { Star } from "lucide-react";

interface ObjectiveBannerProps {
  objective: string;
  score: number | null;
}

export function ObjectiveBanner({ objective, score }: ObjectiveBannerProps) {
  const getStars = (score: number | null) => {
    if (score === null) return 0;
    if (score >= 90) return 3;
    if (score >= 75) return 2;
    if (score >= 50) return 1;
    return 0;
  };

  const stars = getStars(score);

  return (
    <div className="w-full p-4 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white rounded-b-xl shadow-lg flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-1">🎯 Objective</h1>
      <p className="mb-2 text-lg">{objective}</p>
      {score !== null && (
        <div className="flex flex-col items-center">
          <p className="text-lg font-semibold">Score: {score}/100</p>
          <div className="flex mt-1">
            {[1, 2, 3].map((i) => (
              <Star
                key={i}
                className={`h-6 w-6 ${
                  i <= stars ? "text-yellow-300 fill-yellow-300" : "text-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
