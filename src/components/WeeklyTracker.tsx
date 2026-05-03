import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TrendingDown, TrendingUp, LineChart } from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const WeeklyTracker = () => {
  const [current, setCurrent] = useState("");
  const [goal, setGoal] = useState("");
  const [days, setDays] = useState<string[]>(Array(7).fill(""));

  const data = useMemo(() => {
    const nums = days.map((d) => Number(d)).filter((n) => !isNaN(n) && n > 0);
    const min = nums.length ? Math.min(...nums) : 0;
    const max = nums.length ? Math.max(...nums) : 0;
    return { min, max, count: nums.length, avg: nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0 };
  }, [days]);

  const c = Number(current);
  const g = Number(goal);
  const diff = c && g ? c - g : 0;
  const losing = diff > 0;

  // bar heights
  const values = days.map((d) => Number(d) || 0);
  const maxVal = Math.max(...values, g || 0, c || 0, 1);
  const minVal = Math.min(...values.filter((v) => v > 0), g || maxVal, c || maxVal);
  const range = Math.max(maxVal - minVal, 1);

  return (
    <Card className="w-full overflow-hidden rounded-3xl border-border/60 bg-card/90 p-6 shadow-card backdrop-blur-sm animate-fade-in sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
          <LineChart className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-semibold tracking-tight">Weekly Progress Tracker</h3>
          <p className="text-xs text-muted-foreground">Log your weight each day this week</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cur">Current weight (kg)</Label>
          <Input id="cur" type="number" value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="75" className="h-11 rounded-xl shadow-input" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="goal">Weekly goal weight (kg)</Label>
          <Input id="goal" type="number" value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="74" className="h-11 rounded-xl shadow-input" />
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-2 text-sm font-medium">Daily logs</p>
        <div className="grid grid-cols-7 gap-2">
          {DAYS.map((d, i) => (
            <div key={d} className="space-y-1">
              <Label htmlFor={`day-${i}`} className="text-center text-[11px] text-muted-foreground">{d}</Label>
              <Input
                id={`day-${i}`}
                type="number"
                value={days[i]}
                onChange={(e) => {
                  const next = [...days];
                  next[i] = e.target.value;
                  setDays(next);
                }}
                placeholder="kg"
                className="h-10 rounded-lg px-1 text-center text-xs shadow-input"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="mt-6 rounded-2xl border border-border/60 bg-secondary/40 p-4">
        <div className="flex h-32 items-end gap-2">
          {values.map((v, i) => {
            const h = v > 0 ? Math.max(8, ((v - minVal) / range) * 100) : 4;
            return (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-md bg-gradient-primary transition-all"
                  style={{ height: `${h}%`, opacity: v > 0 ? 1 : 0.15 }}
                  title={v > 0 ? `${v} kg` : "—"}
                />
                <span className="text-[10px] text-muted-foreground">{DAYS[i]}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Logged" value={`${data.count}/7`} />
          <Stat label="Avg" value={data.avg ? `${data.avg.toFixed(1)} kg` : "—"} />
          <Stat label="Min" value={data.min ? `${data.min} kg` : "—"} />
          <Stat label="Max" value={data.max ? `${data.max} kg` : "—"} />
        </div>

        {c > 0 && g > 0 && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-card p-3 text-sm shadow-input">
            {losing ? <TrendingDown className="h-4 w-4 text-emerald-500" /> : <TrendingUp className="h-4 w-4 text-primary" />}
            <span>
              {Math.abs(diff).toFixed(1)} kg {losing ? "to lose" : "to gain"} to reach your goal of {g} kg
            </span>
          </div>
        )}
      </div>
    </Card>
  );
};

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-xl bg-card p-2.5 text-center shadow-input">
    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    <p className="text-sm font-semibold">{value}</p>
  </div>
);
