// src/components/ui/LearnMoreLink.tsx
interface LearnMoreLinkProps {
  text: string
  url?: string
}

export default function LearnMoreLink({ text, url }: LearnMoreLinkProps) {
  return (
    <a href={url ?? "#"} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 underline ml-2">
      {text}
    </a>
  )
}
