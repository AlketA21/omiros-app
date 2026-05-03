import { Card } from "@/components/ui/card";
import { Flame, Sun, UtensilsCrossed, Moon, Apple } from "lucide-react";
import type { DietResult as DietResultType, MealOption } from "@/lib/diet";

interface Props {
  result: DietResultType;
}

const sections = [
  { key: "breakfast" as const, label: "Breakfast", icon: Sun, time: "7:00 – 9:00 AM", hint: "Pick one" },
  { key: "lunch" as const, label: "Lunch", icon: UtensilsCrossed, time: "12:00 – 2:00 PM", hint: "Build your plate" },
  { key: "dinner" as const, label: "Dinner", icon: Moon, time: "6:30 – 8:30 PM", hint: "Lighter meal" },
  { key: "snacks" as const, label: "Snacks", icon: Apple, time: "Between meals", hint: "Healthy options" },
];

export const DietResult = ({ result }: Props) => {
  return (
    <div key={result.calories} className="w-full space-y-5">
      <Card
        className="overflow-hidden rounded-3xl border-0 bg-gradient-primary p-8 text-primary-foreground shadow-soft animate-fade-in"
        style={{ animationDuration: "0.5s" }}
      >
        <div className="flex items-center gap-2 text-sm/6 opacity-90">
          <Flame className="h-4 w-4" />
          Daily calorie target
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-6xl font-bold tracking-tight tabular-nums">
            {result.calories.toLocaleString()}
          </span>
          <span className="text-lg opacity-80">kcal / day</span>
        </div>
        <p className="mt-3 text-sm opacity-80">
          Based on a BMR of {result.bmr.toLocaleString()} kcal.
        </p>
      </Card>

      <Card
        className="rounded-3xl border-border/60 bg-card/90 p-6 shadow-card backdrop-blur-sm sm:p-8 animate-fade-in"
        style={{ animationDuration: "0.5s", animationDelay: "0.1s", animationFillMode: "both" }}
      >
        <h3 className="mb-5 text-lg font-semibold tracking-tight">Your meal plan</h3>
        <div className="space-y-4">
          {sections.map(({ key, label, icon: Icon, time, hint }, i) => (
            <div
              key={key}
              className="rounded-2xl border border-border/60 bg-secondary/40 p-4 transition-smooth hover:border-primary/40 hover:bg-accent animate-fade-in"
              style={{
                animationDuration: "0.5s",
                animationDelay: `${0.15 + i * 0.1}s`,
                animationFillMode: "both",
              }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-foreground">{label}</div>
                    <div className="text-xs text-muted-foreground">{time}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{hint}</div>
                </div>
              </div>

              <ul className="mt-3 space-y-2 pl-14">
                {(Array.isArray(result.meals?.[key]) ? result.meals[key] : []).map((opt: MealOption) => (
                  <li key={opt.title} className="text-sm">
                    <span className="font-medium text-foreground">{opt.title}:</span>{" "}
                    <span className="text-muted-foreground">{opt.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
