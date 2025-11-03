import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DeadlineTimerProps {
  deadline?: string;
  isLocked?: boolean;
}

export default function DeadlineTimer({ deadline = "9:00 PM", isLocked = false }: DeadlineTimerProps) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-lg bg-muted p-4">
      <Clock className="h-5 w-5 text-muted-foreground" />
      <div className="flex-1 text-center">
        {isLocked ? (
          <div>
            <p className="text-sm font-medium text-destructive">Submission Locked</p>
            <p className="text-xs text-muted-foreground">Deadline has passed</p>
          </div>
        ) : (
          <div>
            <p className="text-sm text-muted-foreground">Deadline to submit</p>
            <p className="font-semibold">{deadline} today</p>
          </div>
        )}
      </div>
      <Badge variant={isLocked ? "destructive" : "default"} data-testid="badge-deadline-status">
        {isLocked ? "Locked" : "Active"}
      </Badge>
    </div>
  );
}
