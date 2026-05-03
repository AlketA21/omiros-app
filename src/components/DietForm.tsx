import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Salad,
  Calendar,
  Users,
  Ruler,
  Weight,
  Activity as ActivityIcon,
  Target,
  Sparkles,
} from "lucide-react";
import type { Activity, DietInput, Gender, Goal } from "@/lib/diet";

interface Props {
  onCalculate: (input: DietInput) => void;
}

export const DietForm = ({ onCalculate }: Props) => {
  const [age, setAge] = useState("28");
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState("175");
  const [weight, setWeight] = useState("70");
  const [activity, setActivity] = useState<Activity>("medium");
  const [goal, setGoal] = useState<Goal>("maintain");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate({
      age: Number(age),
      gender,
      height: Number(height),
      weight: Number(weight),
      activity,
      goal,
    });
  };

  const inputCls =
    "h-12 rounded-xl border-border/70 bg-background pl-11 shadow-input transition-smooth focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";
  const triggerCls =
    "h-12 rounded-xl border-border/70 bg-background pl-11 shadow-input transition-smooth focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <Card className="w-full max-w-xl rounded-3xl border-border/60 bg-card/90 p-6 shadow-card backdrop-blur-sm sm:p-10">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft">
          <Salad className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Your details</h2>
          <p className="text-sm text-muted-foreground">We'll tailor your plan instantly.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Age" icon={Calendar}>
          <Input
            type="number"
            min={1}
            max={120}
            required
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Gender" icon={Users}>
          <Select value={gender} onValueChange={(v) => setGender(v as Gender)}>
            <SelectTrigger className={triggerCls}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field label="Height (cm)" icon={Ruler}>
          <Input
            type="number"
            min={50}
            max={260}
            required
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Weight (kg)" icon={Weight}>
          <Input
            type="number"
            min={20}
            max={400}
            required
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Activity level" icon={ActivityIcon}>
          <Select value={activity} onValueChange={(v) => setActivity(v as Activity)}>
            <SelectTrigger className={triggerCls}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low — little exercise</SelectItem>
              <SelectItem value="medium">Medium — 3–5x / week</SelectItem>
              <SelectItem value="high">High — daily / intense</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Field label="Goal" icon={Target}>
          <Select value={goal} onValueChange={(v) => setGoal(v as Goal)}>
            <SelectTrigger className={triggerCls}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="lose">Lose weight</SelectItem>
              <SelectItem value="maintain">Maintain weight</SelectItem>
              <SelectItem value="gain">Gain weight</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <Button
          type="submit"
          className="group sm:col-span-2 mt-2 h-14 rounded-2xl bg-gradient-primary text-base font-semibold text-primary-foreground shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-lg hover:brightness-105 active:translate-y-0 active:scale-[0.98]"
        >
          <Sparkles className="mr-2 h-5 w-5 transition-transform group-hover:rotate-12" />
          Calculate my plan
        </Button>
      </form>
    </Card>
  );
};

interface FieldProps {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}

const Field = ({ label, icon: Icon, children }: FieldProps) => (
  <div className="space-y-2">
    <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
      {label}
    </Label>
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      {children}
    </div>
  </div>
);
