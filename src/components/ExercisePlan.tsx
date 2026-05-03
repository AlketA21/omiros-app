import { Card } from "@/components/ui/card";
import { Dumbbell, Clock, Repeat } from "lucide-react";
import type { ExercisePlan as ExercisePlanType } from "@/lib/diet";

const EXERCISE_VIDEOS: Record<string, string> = {
  "Full-body strength training": "https://youtu.be/bQSgG9wuc8Y?si=jR1uNMUSbQ6ME96p",
  "Moderate cardio (jog/bike)": "https://www.youtube.com/watch?v=CBpnQoXzFKY",
  "Mobility / stretching": "https://www.youtube.com/watch?v=qULTwquOuT4",
  "Active recovery walk": "https://www.youtube.com/watch?v=njeZ29umqVE",
  "Brisk walking": "https://www.youtube.com/watch?v=njeZ29umqVE",
  "HIIT intervals": "https://www.youtube.com/watch?v=ml6cT4AZdqI",
  "Cycling or rowing": "https://www.youtube.com/watch?v=CBpnQoXzFKY",
  "Bodyweight circuit": "https://www.youtube.com/watch?v=UBMk30rjy0o",
  "Yoga / mobility": "https://www.youtube.com/watch?v=qULTwquOuT4",
  "Compound lifts (squat, bench, deadlift)": "https://www.youtube.com/watch?v=1ZXobu7JvvE",
  "Upper body accessory work": "https://www.youtube.com/watch?v=UBMk30rjy0o",
  "Light cardio (incline walking)": "https://www.youtube.com/watch?v=njeZ29umqVE",
  "Core training": "https://www.youtube.com/watch?v=DHD1-2P94DI",
};

interface Props {
  plan: ExercisePlanType;
}

export const ExercisePlan = ({ plan }: Props) => {
  return (
    <Card
      className="rounded-3xl border-border/60 bg-card/90 p-6 shadow-card backdrop-blur-sm sm:p-8 animate-fade-in"
      style={{ animationDuration: "0.5s", animationDelay: "0.2s", animationFillMode: "both" }}
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
          <Dumbbell className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Recommended Physical Activity</h3>
          <p className="text-xs text-muted-foreground">{plan.headline}</p>
        </div>
      </div>
      <div className="space-y-3">
        {plan.items.map((item, i) => {
          const videoUrl = EXERCISE_VIDEOS[item.name];
          return (
            <div
              key={item.name}
              className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-secondary/40 p-4 transition-smooth hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent hover:shadow-card sm:flex-row sm:items-center sm:justify-between animate-fade-in"
              style={{
                animationDuration: "0.5s",
                animationDelay: `${0.3 + i * 0.1}s`,
                animationFillMode: "both",
              }}
            >
              <div className="text-sm font-semibold text-foreground">{item.name}</div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {item.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Repeat className="h-3.5 w-3.5" /> {item.frequency}
                </span>
                {videoUrl && (
                  <a
                    href={videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground hover:brightness-110 transition-all"
                  >
                    Watch
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};