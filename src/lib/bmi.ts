export type BmiCategory = "Underweight" | "Normal" | "Overweight" | "Obese";

export interface BmiResult {
  bmi: number;
  category: BmiCategory;
  color: string; // tailwind text/bg helper class suffix using semantic tokens
  description: string;
}

export function calculateBmi(heightCm: number, weightKg: number): BmiResult {
  const m = heightCm / 100;
  const bmi = weightKg / (m * m);
  const rounded = Math.round(bmi * 10) / 10;

  if (bmi < 18.5)
    return {
      bmi: rounded,
      category: "Underweight",
      color: "bg-sky-500",
      description: "You may need to gain some weight. Focus on nutrient-dense foods.",
    };
  if (bmi < 25)
    return {
      bmi: rounded,
      category: "Normal",
      color: "bg-emerald-500",
      description: "Great! Your weight is in a healthy range. Keep it up.",
    };
  if (bmi < 30)
    return {
      bmi: rounded,
      category: "Overweight",
      color: "bg-amber-500",
      description: "Consider a balanced diet and regular activity to reach a healthy weight.",
    };
  return {
    bmi: rounded,
    category: "Obese",
    color: "bg-primary",
    description: "Consult a healthcare professional and focus on sustainable lifestyle changes.",
  };
}
