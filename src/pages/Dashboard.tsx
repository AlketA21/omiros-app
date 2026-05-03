import { Link } from "react-router-dom";
import {
  Activity,
  Utensils,
  Dumbbell,
  MessageCircle,
  LineChart,
  ArrowRight,
  Flame,
  Target,
  TrendingUp,
  Trophy,
  Heart,
  Zap,
  Play,
  Sparkles,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const tools = [
  {
    title: "BMI Calculator",
    description: "Check your Body Mass Index in seconds",
    url: "/bmi",
    icon: Activity,
    accent: "from-rose-500 to-red-600",
    tag: "Health",
  },
  {
    title: "AI Diet Generator",
    description: "Personalized meal plans tailored to you",
    url: "/diet",
    icon: Utensils,
    accent: "from-orange-500 to-rose-600",
    tag: "Nutrition",
  },
  {
    title: "Workout Generator",
    description: "Smart routines built for your goals",
    url: "/workout",
    icon: Dumbbell,
    accent: "from-red-500 to-pink-600",
    tag: "Training",
  },
  {
    title: "AI Chat Coach",
    description: "Ask anything, anytime — your 24/7 coach",
    url: "/chat",
    icon: MessageCircle,
    accent: "from-fuchsia-500 to-rose-600",
    tag: "Coach",
  },
  {
    title: "Progress Tracker",
    description: "Log milestones and stay accountable",
    url: "/tracker",
    icon: LineChart,
    accent: "from-amber-500 to-red-600",
    tag: "Progress",
  },
];

// Mock weekly progress (Mon–Sun)
const weeklyProgress = [
  { day: "Mon", calories: 2100, target: 2200 },
  { day: "Tue", calories: 2350, target: 2200 },
  { day: "Wed", calories: 1980, target: 2200 },
  { day: "Thu", calories: 2240, target: 2200 },
  { day: "Fri", calories: 2150, target: 2200 },
  { day: "Sat", calories: 2480, target: 2200 },
  { day: "Sun", calories: 2050, target: 2200 },
];

export default function Dashboard() {
  const avg = Math.round(
    weeklyProgress.reduce((s, d) => s + d.calories, 0) / weeklyProgress.length,
  );
  const max = Math.max(...weeklyProgress.map((d) => Math.max(d.calories, d.target)));

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Hero */}
      <section className="relative mb-10 overflow-hidden rounded-3xl bg-gradient-primary p-6 shadow-soft sm:p-10">
        {/* Decorative blurs */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-black/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]" />

        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="text-primary-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Powered by OMIROS AI
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Welcome back, champion. <br className="hidden sm:block" />
              <span className="text-white/90">Let's crush today.</span>
            </h1>
            <p className="mt-3 max-w-lg text-base text-white/85 sm:text-lg">
              Your personal fitness & nutrition coach. Build plans, track progress,
              and stay motivated — every single day.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/diet"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                <Play className="h-4 w-4 fill-primary" />
                Start Your Plan
              </Link>
              <Link
                to="/chat"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                Talk to coach
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/85">
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4" /> 12-day streak
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="h-4 w-4" /> 78% weekly goal
              </span>
              <span className="inline-flex items-center gap-2">
                <Trophy className="h-4 w-4" /> Level 4 athlete
              </span>
            </div>
          </div>

          {/* Right side ring stat */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto flex h-56 w-56 items-center justify-center">
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.18)" strokeWidth="10" fill="none" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  stroke="white"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 52}`}
                  strokeDashoffset={`${2 * Math.PI * 52 * (1 - 0.78)}`}
                />
              </svg>
              <div className="text-center text-white">
                <div className="text-5xl font-bold tracking-tight">78%</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-white/80">
                  Weekly goal
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Status stats */}
      <section className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={Flame}
          label="Daily Calories"
          value="2,200"
          unit="kcal"
          trend="On target"
          accent="from-orange-500 to-rose-600"
        />
        <StatCard
          icon={Target}
          label="Current Goal"
          value="Maintain"
          unit=""
          trend="Active"
          accent="from-rose-500 to-red-600"
        />
        <StatCard
          icon={TrendingUp}
          label="Weekly Avg"
          value={avg.toLocaleString()}
          unit="kcal"
          trend="+2.4%"
          accent="from-fuchsia-500 to-pink-600"
        />
        <StatCard
          icon={Trophy}
          label="Streak"
          value="12"
          unit="days"
          trend="🔥 On fire"
          accent="from-amber-500 to-red-600"
        />
      </section>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Quick access tools */}
        <section className="lg:col-span-2">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Your toolkit</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Everything you need to reach your goals.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {tools.map((t) => (
              <Link
                key={t.url}
                to={t.url}
                className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-border/60 bg-card p-5 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
              >
                {/* Hover glow */}
                <div
                  className={cn(
                    "pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30",
                    t.accent,
                  )}
                />
                <div
                  className={cn(
                    "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3",
                    t.accent,
                  )}
                >
                  <t.icon className="h-5 w-5" />
                </div>
                <div className="relative min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate font-semibold text-foreground">{t.title}</h3>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                  <span className="mt-3 inline-block rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.tag}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Weekly progress */}
        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold tracking-tight">This week</h2>
            <p className="mt-1 text-sm text-muted-foreground">Calories vs target</p>
          </div>
          <Card className="rounded-2xl border-border/60 bg-card p-6 shadow-card">
            <div className="mb-4 flex items-baseline justify-between">
              <div>
                <div className="text-3xl font-bold tracking-tight">
                  {avg.toLocaleString()}
                  <span className="ml-1 text-sm font-medium text-muted-foreground">kcal</span>
                </div>
                <div className="text-xs text-muted-foreground">Daily average</div>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                On track
              </span>
            </div>

            <div className="flex h-44 items-end justify-between gap-2">
              {weeklyProgress.map((d) => {
                const h = (d.calories / max) * 100;
                const targetH = (d.target / max) * 100;
                const onTarget = d.calories <= d.target * 1.05;
                return (
                  <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                    <div className="relative flex h-full w-full items-end">
                      <div
                        className="absolute left-0 right-0 border-t border-dashed border-muted-foreground/40"
                        style={{ bottom: `${targetH}%` }}
                      />
                      <div
                        className={cn(
                          "w-full rounded-t-lg transition-all duration-300 hover:brightness-110",
                          onTarget
                            ? "bg-gradient-to-t from-primary to-primary-glow"
                            : "bg-gradient-to-t from-amber-500 to-orange-400",
                        )}
                        style={{ height: `${h}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {d.day}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-gradient-to-t from-primary to-primary-glow" />
                On target
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <span className="h-0.5 w-3 border-t border-dashed border-muted-foreground/60" />
                Goal {weeklyProgress[0].target}
              </div>
            </div>
          </Card>

          <Link
            to="/tracker"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-105"
          >
            Open Progress Tracker
            <ArrowRight className="h-4 w-4" />
          </Link>

          {/* Motivational quote */}
          <Card className="mt-4 rounded-2xl border-border/60 bg-gradient-to-br from-card to-accent/40 p-5 shadow-card">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium leading-relaxed text-foreground">
                  "Discipline is choosing between what you want now and what you want most."
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">— Daily motivation</p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}

const StatCard = ({
  icon: Icon,
  label,
  value,
  unit,
  trend,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  unit?: string;
  trend: string;
  accent: string;
}) => (
  <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card p-5 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
    <div
      className={cn(
        "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-15 blur-2xl transition-opacity group-hover:opacity-30",
        accent,
      )}
    />
    <div className="relative flex items-center justify-between">
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-soft",
          accent,
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
        {trend}
      </span>
    </div>
    <div className="relative mt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
      {label}
    </div>
    <div className="relative mt-1 flex items-baseline gap-1.5">
      <span className="text-2xl font-bold tracking-tight text-foreground">{value}</span>
      {unit && <span className="text-xs font-medium text-muted-foreground">{unit}</span>}
    </div>
  </Card>
);
