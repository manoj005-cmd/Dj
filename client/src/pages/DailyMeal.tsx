import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import WorkModeSelector from "@/components/WorkModeSelector";
import MealSelection from "@/components/MealSelection";
import DeadlineTimer from "@/components/DeadlineTimer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Trash2, Edit } from "lucide-react";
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

export default function DailyMeal() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [workMode, setWorkMode] = useState<"wfh" | "onsite" | null>(null);
  const [selections, setSelections] = useState<Record<MealType, string[]>>({
    breakfast: [],
    lunch: [],
    snacks: [],
    dinner: [],
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowDate = tomorrow.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleWorkModeSelect = (mode: "wfh" | "onsite") => {
    setWorkMode(mode);
    console.log("Work mode selected:", mode);

    if (mode === "wfh") {
      toast({
        title: "Work from home selected",
        description: "You won't receive meal reminders for tomorrow.",
      });
    }
  };

  const handleSubmit = () => {
    const totalSelected = Object.values(selections).reduce(
      (sum, items) => sum + items.length,
      0
    );

    if (totalSelected === 0) {
      toast({
        title: "No meals selected",
        description: "Please select at least one meal item.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitted(true);
    toast({
      title: "Meals submitted successfully!",
      description: `You've selected ${totalSelected} items for tomorrow.`,
    });
    console.log("Submitted selections:", selections);
  };

  const handleEdit = () => {
    setIsSubmitted(false);
    toast({
      title: "Edit mode enabled",
      description: "You can now modify your meal selections.",
    });
  };

  const handleDelete = () => {
    setSelections({
      breakfast: [],
      lunch: [],
      snacks: [],
      dinner: [],
    });
    setIsSubmitted(false);
    setWorkMode(null);
    toast({
      title: "Selections deleted",
      description: "All your meal selections have been cleared.",
    });
  };

  const handleLogout = () => {
    console.log("Logout");
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        userName="Rajesh Kumar"
        notificationCount={3}
        onLogout={handleLogout}
        onNotificationClick={() => console.log("Notifications clicked")}
      />

      <main className="mx-auto max-w-3xl p-6">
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
          <h1 className="text-2xl font-bold">Daily Meal Planning</h1>
          <p className="text-muted-foreground">Plan your meals for tomorrow</p>
        </div>

        <div className="space-y-6">
          <DeadlineTimer deadline="9:00 PM" isLocked={false} />

          <div>
            <h2 className="mb-4 text-lg font-semibold">Where will you be working tomorrow?</h2>
            <WorkModeSelector selectedMode={workMode} onSelect={handleWorkModeSelect} />
          </div>

          {workMode === "onsite" && (
            <div className="space-y-6">
              <Card className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Select Your Meals</h2>
                  {isSubmitted && (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleEdit}
                        data-testid="button-edit"
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-destructive hover:bg-destructive/10"
                            data-testid="button-delete"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete meal selections?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will remove all your meal selections for tomorrow. This action
                              cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel data-testid="button-cancel-delete">
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={handleDelete}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              data-testid="button-confirm-delete"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  )}
                </div>

                <MealSelection
                  date={tomorrowDate}
                  onSelectionChange={setSelections}
                  initialSelections={selections}
                />
              </Card>

              {!isSubmitted && (
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleSubmit}
                  data-testid="button-submit"
                >
                  Submit Meal Selections
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
