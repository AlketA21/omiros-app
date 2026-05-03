import { LineChart } from "lucide-react";
import { WeeklyTracker } from "@/components/WeeklyTracker";
import { PageContainer, PageHeader } from "@/components/PageHeader";

export default function TrackerPage() {
  return (
    <PageContainer>
      <PageHeader
        icon={LineChart}
        title="Progress Tracker"
        description="Log your weekly progress, build streaks, and stay accountable."
        accent="from-amber-500 to-red-600"
      />
      <WeeklyTracker />
    </PageContainer>
  );
}
