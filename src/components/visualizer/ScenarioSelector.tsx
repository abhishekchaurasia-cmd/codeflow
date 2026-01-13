import { cn } from "@/lib/utils";
import { scenarioList, type ScenarioKey } from "@/data/scenarios";

interface ScenarioSelectorProps {
  selectedScenario: ScenarioKey;
  onSelect: (key: ScenarioKey) => void;
  compact?: boolean;
}

export default function ScenarioSelector({ selectedScenario, onSelect, compact }: ScenarioSelectorProps) {
  if (compact) {
    return (
      <div className="flex gap-2 overflow-x-auto">
        {scenarioList.map(s => (
          <button
            key={s.key}
            onClick={() => onSelect(s.key)}
            className={cn(
              "px-3 py-1.5 rounded-full text-sm whitespace-nowrap border transition-colors",
              selectedScenario === s.key ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
            )}
          >
            {s.icon} {s.title}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h2 className="font-semibold text-foreground mb-4">Scenarios</h2>
      {scenarioList.map(s => (
        <button
          key={s.key}
          onClick={() => onSelect(s.key)}
          className={cn(
            "w-full text-left p-3 rounded-lg border transition-all",
            selectedScenario === s.key ? "bg-primary/10 border-primary" : "hover:bg-muted"
          )}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">{s.icon}</span>
            <span className="font-medium text-sm">{s.title}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">{s.description}</p>
        </button>
      ))}
    </div>
  );
}
