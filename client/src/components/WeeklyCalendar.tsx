import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DayData {
  date: string;
  day: string;
  hasSelection: boolean;
  mealCount: number;
}

interface WeeklyCalendarProps {
  selectedDay?: string;
  onDaySelect?: (date: string) => void;
  weekData?: DayData[];
}

export default function WeeklyCalendar({
  selectedDay,
  onDaySelect,
  weekData = [],
}: WeeklyCalendarProps) {
  const defaultWeekData: DayData[] = [
    { date: "2024-01-08", day: "Mon", hasSelection: true, mealCount: 4 },
    { date: "2024-01-09", day: "Tue", hasSelection: true, mealCount: 3 },
    { date: "2024-01-10", day: "Wed", hasSelection: false, mealCount: 0 },
    { date: "2024-01-11", day: "Thu", hasSelection: true, mealCount: 4 },
    { date: "2024-01-12", day: "Fri", hasSelection: false, mealCount: 0 },
    { date: "2024-01-13", day: "Sat", hasSelection: false, mealCount: 0 },
    { date: "2024-01-14", day: "Sun", hasSelection: false, mealCount: 0 },
  ];

  const days = weekData.length > 0 ? weekData : defaultWeekData;

  return (
    <Card className="p-4">
      <div className="mb-4">
        <h3 className="font-semibold">Weekly Overview</h3>
        <p className="text-sm text-muted-foreground">Select a day to manage meals</p>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {days.map((dayData) => {
          const isSelected = selectedDay === dayData.date;
          const isWeekend = dayData.day === "Sat" || dayData.day === "Sun";

          return (
            <Button
              key={dayData.date}
              variant={isSelected ? "default" : "outline"}
              className="flex h-auto flex-col gap-1 p-3"
              onClick={() => onDaySelect?.(dayData.date)}
              data-testid={`button-day-${dayData.date}`}
            >
              <span className="text-xs font-medium">{dayData.day}</span>
              <span className="text-lg font-bold">{dayData.date.split("-")[2]}</span>
              {dayData.hasSelection && (
                <Badge variant="secondary" className="mt-1 h-4 px-1 text-xs">
                  {dayData.mealCount}
                </Badge>
              )}
              {isWeekend && !dayData.hasSelection && (
                <span className="text-xs text-muted-foreground">Off</span>
              )}
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
