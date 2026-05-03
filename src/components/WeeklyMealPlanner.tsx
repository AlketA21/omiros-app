import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarDays, Coffee, RefreshCw, Soup, UtensilsCrossed, Cookie } from "lucide-react";
import { generateWeeklyPlan, type DayMeals } from "@/lib/weeklyPlan";
import type { Goal } from "@/lib/diet";

const GOAL_LABEL: Record<Goal, string> = { lose: "Lose weight", maintain: "Maintain", gain: "Gain weight" };

export const WeeklyMealPlanner = ({ initialGoal = "maintain" as Goal }) => {
  const [goal, setGoal] = useState<Goal>(initialGoal);
  const [plan, setPlan] = useState<DayMeals[]>(() => generateWeeklyPlan(initialGoal));

  const regenerate = (g: Goal = goal) => {
    setGoal(g);
    setPlan(generateWeeklyPlan(g));
  };

  return (
    <Card className="w-full overflow-hidden rounded-3xl border-border/60 bg-card/90 p-6 shadow-card backdrop-blur-sm animate-fade-in sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
            <CalendarDays className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-tight">7-Day Meal Planner</h3>
            <p className="text-xs text-muted-foreground">A different plan for every day of the week</p>
          </div>
        </div>
        <Button onClick={() => regenerate()} variant="outline" className="h-9 rounded-xl">
          <RefreshCw className="mr-2 h-3.5 w-3.5" /> Regenerate
        </Button>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {(["lose", "maintain", "gain"] as Goal[]).map((g) => (
          <button
            key={g}
            onClick={() => regenerate(g)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-smooth ${
              goal === g
                ? "border-primary bg-gradient-primary text-primary-foreground shadow-soft"
                : "border-border bg-secondary/60 text-foreground hover:border-primary/40"
            }`}
          >
            {GOAL_LABEL[g]}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {plan.map((d, i) => (
          <div
            key={d.day}
            className="animate-fade-in rounded-2xl border border-border/60 bg-secondary/40 p-4"
            style={{ animationDelay: `${i * 0.05}s`, animationFillMode: "both" }}
          >
            <p className="mb-3 text-sm font-semibold text-primary">{d.day}</p>
            <Row icon={<Coffee className="h-3.5 w-3.5" />} label="Breakfast" text={d.breakfast} />
            <Row icon={<Soup className="h-3.5 w-3.5" />} label="Lunch" text={d.lunch} />
            <Row icon={<UtensilsCrossed className="h-3.5 w-3.5" />} label="Dinner" text={d.dinner} />
            <Row icon={<Cookie className="h-3.5 w-3.5" />} label="Snacks" text={d.snacks} />
          </div>
        ))}
      </div>
    </Card>
  );
};

const Row = ({ icon, label, text }: { icon: React.ReactNode; label: string; text: string }) => (
  <div className="mb-2 last:mb-0">
    <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
      {icon} {label}
    </div>
    <p className="text-sm leading-snug text-foreground">{text}</p>
  </div>
);
