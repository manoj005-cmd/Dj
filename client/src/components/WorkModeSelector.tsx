import { Home, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";

interface WorkModeSelectorProps {
  onSelect: (mode: "wfh" | "onsite") => void;
  selectedMode?: "wfh" | "onsite" | null;
}

export default function WorkModeSelector({ onSelect, selectedMode }: WorkModeSelectorProps) {
  const modes = [
    {
      id: "wfh" as const,
      title: "Work From Home",
      description: "No meal selection needed",
      icon: Home,
    },
    {
      id: "onsite" as const,
      title: "On-Site",
      description: "Select your meals",
      icon: Building2,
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
            data-testid={`card-workmode-${mode.id}`}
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
