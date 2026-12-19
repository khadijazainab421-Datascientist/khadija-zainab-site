import type { ElementType } from "react";

/**
 * Renders headline markup in the In-Between style:
 *   *word*   → italic serif on an electric-blue highlight
 *   _word_   → italic serif in blue, no highlight
 *   **word** → signal red
 */
export function Headline({ text, as: Tag = "h1", className = "display display-l", id }: { text: string; as?: ElementType; className?: string; id?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|_[^_]+_)/g).filter(Boolean);
  return (
    <Tag className={className} id={id}>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
        if (p.startsWith("_") && p.endsWith("_") && p.length > 2) return <em key={i} className="plain">{p.slice(1, -1)}</em>;
        return <span key={i}>{p}</span>;
      })}
    </Tag>
  );
}

export function plainHeadline(text: string) {
  return text.replace(/\*\*|\*|(?<=\s|^)_|_(?=\s|$|[.,!?])/g, "");
}
