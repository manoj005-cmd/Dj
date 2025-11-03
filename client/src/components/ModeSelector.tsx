import { Calendar, CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ModeSelectorProps {
  onSelect: (mode: "daily" | "weekly") => void;
  selectedMode?: "daily" | "weekly" | null;
}

export default function ModeSelector({ onSelect, selectedMode }: ModeSelectorProps) {
  const modes = [
    {
      id: "daily" as const,
      title: "Daily",
      description: "Plan your meals for tomorrow",
      icon: Calendar,
    },
    {
      id: "weekly" as const,
      title: "Weekly",
      description: "Plan your meals for the week",
      icon: CalendarDays,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isSelected = selectedMode === mode.id;

        return (
          <Card
            key={mode.id}
            className={`cursor-pointer transition-all hover-elevate active-elevate-2 ${
              isSelected ? "border-primary ring-2 ring-primary ring-offset-2" : ""
            }`}
            onClick={() => onSelect(mode.id)}
            data-testid={`card-mode-${mode.id}`}
          >
            <div className="flex min-h-32 flex-col items-center justify-center gap-3 p-6 text-center">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full ${
                  isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}
              >
                <Icon className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{mode.title}</h3>
                <p className="text-sm text-muted-foreground">{mode.description}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
