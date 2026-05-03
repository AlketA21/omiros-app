import { Flame } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
        {/* Brand logo */}
        <a
          href="/"
          aria-label="Omiros home"
          className="group inline-flex items-baseline gap-1.5 transition-transform hover:-translate-y-0.5"
        >
          <span
            className="text-xl font-bold leading-none tracking-tight text-foreground sm:text-2xl"
          >
            OMIROS<span className="text-primary"> AI</span>
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-gradient-primary shadow-soft transition-transform group-hover:scale-125"
          />
        </a>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-sm sm:inline-flex">
            <Flame className="h-3 w-3 text-primary" />
            Fitness & Nutrition Coach
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
