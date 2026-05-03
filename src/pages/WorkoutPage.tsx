import { useState } from "react";
import { Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";
import { DietForm } from "@/components/DietForm";
import { ExercisePlan } from "@/components/ExercisePlan";
import { PageContainer, PageHeader } from "@/components/PageHeader";
import { calculateDiet, type DietInput, type DietResult as DietResultType } from "@/lib/diet";

export default function WorkoutPage() {
  const [result, setResult] = useState<DietResultType | null>(null);
  return (
    <PageContainer>
      <PageHeader
        icon={Dumbbell}
        title="Workout Generator"
        description="Receive a structured workout routine matched to your level and goal."
        accent="from-red-500 to-pink-600"
      />
      <div className="space-y-6">
        {!result && (
          <DietForm onCalculate={(input: DietInput) => setResult(calculateDiet(input))} />
        )}
        {result?.exercise && <ExercisePlan plan={result.exercise} />}
        {result && (
          <div className="text-center text-sm text-muted-foreground">
            Want a matching meal plan?{" "}
            <Link to="/diet" className="font-medium text-primary hover:underline">
              Open Diet Generator →
            </Link>
          </div>
        )}
      </div>
    </PageContainer>
  );
}
