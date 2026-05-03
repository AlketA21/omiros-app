import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity, Ruler, Weight } from "lucide-react";
import { calculateBmi, type BmiResult } from "@/lib/bmi";

export const BmiCalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<BmiResult | null>(null);

  const onCalc = (e: React.FormEvent) => {
    e.preventDefault();
    const h = Number(height);
    const w = Number(weight);
    if (h > 0 && w > 0) setResult(calculateBmi(h, w));
  };

  return (
    <Card className="w-full overflow-hidden rounded-3xl border-border/60 bg-card/90 p-6 shadow-card backdrop-blur-sm animate-fade-in sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
          <Activity className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-semibold tracking-tight">BMI Calculator</h3>
          <p className="text-xs text-muted-foreground">Check your Body Mass Index</p>
        </div>
      </div>

      <form onSubmit={onCalc} className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="bmi-height">Height (cm)</Label>
          <div className="relative">
            <Ruler className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="bmi-height" type="number" min="50" max="260" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="170" className="h-11 rounded-xl pl-9 shadow-input" required />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="bmi-weight">Weight (kg)</Label>
          <div className="relative">
            <Weight className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="bmi-weight" type="number" min="20" max="400" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" className="h-11 rounded-xl pl-9 shadow-input" required />
          </div>
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" className="h-11 w-full rounded-xl bg-gradient-primary text-primary-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:brightness-105">
            Calculate BMI
          </Button>
        </div>
      </form>

      {result && (
        <div className="mt-6 animate-fade-in rounded-2xl border border-border/60 bg-secondary/40 p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Your BMI</p>
              <p className="text-4xl font-bold tracking-tight">{result.bmi}</p>
            </div>
            <span className={`rounded-full px-3 py-1.5 text-sm font-semibold text-white ${result.color}`}>
              {result.category}
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{result.description}</p>
          <div className="mt-4 flex h-2 overflow-hidden rounded-full">
            <div className="flex-1 bg-sky-500/70" title="Underweight <18.5" />
            <div className="flex-1 bg-emerald-500/70" title="Normal 18.5–24.9" />
            <div className="flex-1 bg-amber-500/70" title="Overweight 25–29.9" />
            <div className="flex-1 bg-primary/80" title="Obese ≥30" />
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
            <span>Under</span><span>Normal</span><span>Over</span><span>Obese</span>
          </div>
        </div>
      )}
    </Card>
  );
};
