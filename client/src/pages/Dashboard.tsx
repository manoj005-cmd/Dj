import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import ModeSelector from "@/components/ModeSelector";
import { Card } from "@/components/ui/card";
import { Calendar, Clock, CheckCircle } from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [selectedMode, setSelectedMode] = useState<"daily" | "weekly" | null>(null);

  const handleModeSelect = (mode: "daily" | "weekly") => {
    setSelectedMode(mode);
    console.log("Mode selected:", mode);
    if (mode === "daily") {
      setLocation("/daily");
    } else {
      setLocation("/weekly");
    }
  };

  const handleLogout = () => {
    console.log("Logout");
    setLocation("/");
  };

  const today = new Date().toLocaleDateString("en-IN", {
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

      <main className="mx-auto max-w-4xl p-6">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold">Welcome back, Rajesh! 👋</h1>
          <p className="text-muted-foreground">{today}</p>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold">5 days</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
                <CheckCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Submitted</p>
                <p className="text-2xl font-bold">12 meals</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Deadline</p>
                <p className="text-2xl font-bold">9:00 PM</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <div>
            <h2 className="mb-2 text-xl font-semibold">Select Planning Mode</h2>
            <p className="text-sm text-muted-foreground">
              Choose how you'd like to plan your meals
            </p>
          </div>

          <ModeSelector selectedMode={selectedMode} onSelect={handleModeSelect} />
        </div>
      </main>
    </div>
  );
}
