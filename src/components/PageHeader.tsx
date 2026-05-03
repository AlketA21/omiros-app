import { cn } from "@/lib/utils";

interface PageHeaderProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  accent?: string;
}

export const PageHeader = ({
  icon: Icon,
  title,
  description,
  accent = "from-rose-500 to-red-600",
}: PageHeaderProps) => (
  <header className="mb-8 flex items-start gap-4">
    <div
      className={cn(
        "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-soft",
        accent,
      )}
    >
      <Icon className="h-6 w-6" />
    </div>
    <div className="min-w-0">
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground sm:text-base">{description}</p>
    </div>
  </header>
);

export const PageContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">{children}</div>
);
