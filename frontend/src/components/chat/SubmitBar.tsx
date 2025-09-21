import { Button } from "@/components/ui/button";

interface SubmitBarProps {
  onSubmit: () => void;
}

export function SubmitBar({ onSubmit }: SubmitBarProps) {
  return (
    <div className="w-full p-4 bg-gradient-to-r from-green-400 via-blue-500 to-indigo-500 flex justify-center shadow-inner">
      <Button
        onClick={onSubmit}
        className="px-6 py-3 text-lg font-bold rounded-xl bg-white text-indigo-600 hover:bg-indigo-100 shadow-lg"
      >
        🚀 Submit
      </Button>
    </div>
  );
}
