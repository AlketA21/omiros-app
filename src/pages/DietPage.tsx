import { useState } from "react";
import { Utensils } from "lucide-react";
import { DietForm } from "@/components/DietForm";
import { DietResult } from "@/components/DietResult";
import { WeeklyMealPlanner } from "@/components/WeeklyMealPlanner";
import { PageContainer, PageHeader } from "@/components/PageHeader";
import { calculateDiet, type DietInput, type DietResult as DietResultType } from "@/lib/diet";

export default function DietPage() {
  const [result, setResult] = useState<DietResultType | null>(null);
  return (
    <PageContainer>
      <PageHeader
        icon={Utensils}
        title="AI Diet Generator"
        description="Get a daily calorie target and a meal plan tailored to your goal."
        accent="from-orange-500 to-rose-600"
      />
      <div className="space-y-6">
        <DietForm onCalculate={(input: DietInput) => setResult(calculateDiet(input))} />
        {result && <DietResult result={result} />}
        <WeeklyMealPlanner initialGoal={result?.goal ?? "maintain"} />
      </div>
    </PageContainer>
  );
}
