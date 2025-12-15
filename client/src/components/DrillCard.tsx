import { ChevronRight } from "lucide-react";

interface DrillCardProps {
  name: string;
  description?: string | null;
  difficulty?: string | null;
  duration?: number | null;
  onClick?: () => void;
}

export default function DrillCard({
  name,
  description,
  difficulty,
  duration,
  onClick,
}: DrillCardProps) {
  const getDifficultyColor = (diff: string | null | undefined) => {
    switch (diff) {
      case "beginner":
        return "bg-green-500/20 text-green-400";
      case "intermediate":
        return "bg-yellow-500/20 text-yellow-400";
      case "advanced":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getDifficultyLabel = (diff: string | null | undefined) => {
    switch (diff) {
      case "beginner":
        return "초급";
      case "intermediate":
        return "중급";
      case "advanced":
        return "고급";
      default:
        return "";
    }
  };

  const formatDuration = (seconds: number | null | undefined) => {
    if (!seconds) return "";
    const mins = Math.floor(seconds / 60);
    return `${mins}분`;
  };

  return (
    <div
      className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg cursor-pointer hover-elevate active-elevate-2"
      onClick={onClick}
      data-testid={`card-drill-${name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex-1">
        <h3 
          className="text-base font-semibold text-foreground mb-1"
          data-testid={`text-drill-name-${name.toLowerCase().replace(/\s+/g, "-")}`}
        >
          {name}
        </h3>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          {difficulty && (
            <span className={`text-xs px-2 py-0.5 rounded-full ${getDifficultyColor(difficulty)}`}>
              {getDifficultyLabel(difficulty)}
            </span>
          )}
          {duration && (
            <span className="text-xs text-muted-foreground">
              {formatDuration(duration)}
            </span>
          )}
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-2" />
    </div>
  );
}
