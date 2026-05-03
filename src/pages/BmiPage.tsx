import { Activity } from "lucide-react";
import { BmiCalculator } from "@/components/BmiCalculator";
import { PageContainer, PageHeader } from "@/components/PageHeader";

export default function BmiPage() {
  return (
    <PageContainer>
      <PageHeader
        icon={Activity}
        title="BMI Calculator"
        description="Check your Body Mass Index in seconds and understand your baseline."
        accent="from-rose-500 to-red-600"
      />
      <BmiCalculator />
    </PageContainer>
  );
}
