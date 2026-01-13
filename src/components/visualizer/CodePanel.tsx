import { cn } from "@/lib/utils";

interface CodePanelProps {
  code: string;
  highlightedLines: number[];
}

export default function CodePanel({ code, highlightedLines }: CodePanelProps) {
  const lines = code.split("\n");

  return (
    <div className="h-full overflow-auto p-4">
      <h3 className="font-semibold text-foreground mb-3">Code</h3>
      <pre className="text-sm font-mono bg-code-bg rounded-lg p-4 overflow-x-auto">
        {lines.map((line, i) => (
          <div
            key={i}
            className={cn(
              "px-2 -mx-2 transition-colors",
              highlightedLines.includes(i + 1) && "bg-code-highlight rounded"
            )}
          >
            <span className="inline-block w-8 text-muted-foreground select-none">{i + 1}</span>
            <span>{line || " "}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}
