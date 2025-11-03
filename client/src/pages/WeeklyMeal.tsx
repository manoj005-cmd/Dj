import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import WeeklyCalendar from "@/components/WeeklyCalendar";
import MealSelection from "@/components/MealSelection";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Trash2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type MealType = "breakfast" | "lunch" | "snacks" | "dinner";

interface DayData {
  date: string;
  day: string;
  hasSelection: boolean;
  mealCount: number;
}

export default function WeeklyMeal() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedDay, setSelectedDay] = useState<string>("2024-01-08");
  const [weekData, setWeekData] = useState<DayData[]>([
    { date: "2024-01-08", day: "Mon", hasSelection: false, mealCount: 0 },
    { date: "2024-01-09", day: "Tue", hasSelection: false, mealCount: 0 },
    { date: "2024-01-10", day: "Wed", hasSelection: false, mealCount: 0 },
    { date: "2024-01-11", day: "Thu", hasSelection: false, mealCount: 0 },
    { date: "2024-01-12", day: "Fri", hasSelection: false, mealCount: 0 },
    { date: "2024-01-13", day: "Sat", hasSelection: false, mealCount: 0 },
    { date: "2024-01-14", day: "Sun", hasSelection: false, mealCount: 0 },
  ]);

  const [daySelections, setDaySelections] = useState<
    Record<string, Record<MealType, string[]>>
  >({});

  const currentDaySelections = daySelections[selectedDay] || {
    breakfast: [],
    lunch: [],
    snacks: [],
    dinner: [],
  };

  const handleSelectionChange = (selections: Record<MealType, string[]>) => {
    setDaySelections((prev) => ({
      ...prev,
      [selectedDay]: selections,
    }));

    const mealCount = Object.values(selections).reduce((sum, items) => sum + items.length, 0);
    setWeekData((prev) =>
      prev.map((day) =>
        day.date === selectedDay
          ? { ...day, hasSelection: mealCount > 0, mealCount }
          : day
      )
    );
  };

  const handleSaveWeek = () => {
    const totalDays = Object.keys(daySelections).length;
    const totalMeals = Object.values(daySelections).reduce((sum, day) => {
      return sum + Object.values(day).reduce((daySum, items) => daySum + items.length, 0);
    }, 0);

    toast({
      title: "Weekly meals saved!",
      description: `You've planned ${totalMeals} meals across ${totalDays} days.`,
    });
    console.log("Saved weekly selections:", daySelections);
  };

  const handleDeleteWeek = () => {
    setDaySelections({});
    setWeekData((prev) =>
      prev.map((day) => ({ ...day, hasSelection: false, mealCount: 0 }))
    );
    toast({
      title: "Weekly plan deleted",
      description: "All your meal selections for this week have been cleared.",
    });
  };

  const handleLogout = () => {
    console.log("Logout");
    setLocation("/");
  };

  const selectedDayData = weekData.find((d) => d.date === selectedDay);
  const selectedDayFormatted = new Date(selectedDay).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background">
      <Header
        userName="Rajesh Kumar"
        notificationCount={3}
        onLogout={handleLogout}
        onNotificationClick={() => console.log("Notifications clicked")}
      />

      <main className="mx-auto max-w-5xl p-6">
        <Button
          variant="ghost"
          className="mb-6 gap-2"
          onClick={() => setLocation("/dashboard")}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>

        <div className="mb-6 space-y-2">
          <h1 className="text-2xl font-bold">Weekly Meal Planning</h1>
          <p className="text-muted-foreground">Plan your meals for the entire week</p>
        </div>

        <div className="space-y-6">
          <WeeklyCalendar
            selectedDay={selectedDay}
            onDaySelect={setSelectedDay}
            weekData={weekData}
          />

          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  {selectedDayData?.day} - Meal Selection
                </h2>
                <p className="text-sm text-muted-foreground">{selectedDayFormatted}</p>
              </div>
            </div>

            <MealSelection
              date={selectedDayFormatted}
              onSelectionChange={handleSelectionChange}
              initialSelections={currentDaySelections}
            />
          </Card>

          <div className="flex gap-3">
            <Button
              className="flex-1"
              size="lg"
              onClick={handleSaveWeek}
              data-testid="button-save-week"
            >
              <Save className="mr-2 h-5 w-5" />
              Save Weekly Plan
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-destructive hover:bg-destructive/10"
                  data-testid="button-delete-week"
                >
                  <Trash2 className="mr-2 h-5 w-5" />
                  Delete Week
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete entire week?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will remove all your meal selections for the entire week. This action
                    cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel data-testid="button-cancel-delete-week">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDeleteWeek}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    data-testid="button-confirm-delete-week"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </main>
    </div>
  );
}
