export type Gender = "male" | "female";
export type Activity = "low" | "medium" | "high";
export type Goal = "lose" | "maintain" | "gain";

export interface DietInput {
  age: number;
  gender: Gender;
  height: number;
  weight: number;
  activity: Activity;
  goal: Goal;
}

export interface MealOption {
  title: string;
  detail: string;
}

export interface MealPlan {
  breakfast: MealOption[];
  lunch: MealOption[];
  dinner: MealOption[];
  snacks: MealOption[];
}

export interface ExerciseItem {
  name: string;
  duration: string;
  frequency: string;
}

export interface ExercisePlan {
  headline: string;
  items: ExerciseItem[];
}

export interface DietResult {
  bmr: number;
  calories: number;
  goal: Goal;
  meals: MealPlan;
  exercise: ExercisePlan;
}

const ACTIVITY_FACTOR: Record<Activity, number> = {
  low: 1.2,
  medium: 1.55,
  high: 1.9,
};

const GOAL_ADJUSTMENT: Record<Goal, number> = {
  lose: -400,
  maintain: 0,
  gain: 300,
};

export function calculateDiet(input: DietInput): DietResult {
  const { age, gender, height, weight, activity, goal } = input;
  const base = 10 * weight + 6.25 * height - 5 * age;
  const bmr = gender === "male" ? base + 5 : base - 161;
  const calories = Math.round(bmr * ACTIVITY_FACTOR[activity] + GOAL_ADJUSTMENT[goal]);

  return {
    bmr: Math.round(bmr),
    calories,
    goal,
    meals: buildMealPlan(goal),
    exercise: buildExercisePlan(goal),
  };
}

function buildMealPlan(goal: Goal): MealPlan {
  if (goal === "lose") {
    return {
      breakfast: [
        { title: "Greek yogurt bowl", detail: "Greek yogurt, mixed berries, chia seeds, drizzle of honey" },
        { title: "Veggie omelet", detail: "2 eggs + spinach, tomato, feta, slice of rye toast" },
        { title: "Overnight oats", detail: "Rolled oats, almond milk, banana, cinnamon" },
      ],
      lunch: [
        { title: "Protein", detail: "Grilled chicken breast (150g) or tofu" },
        { title: "Carbs", detail: "½ cup quinoa or brown rice" },
        { title: "Vegetables", detail: "Mixed greens, cucumber, peppers, lemon vinaigrette" },
      ],
      dinner: [
        { title: "Light & lean", detail: "Baked white fish with steamed broccoli & roasted sweet potato" },
      ],
      snacks: [
        { title: "Apple + almonds", detail: "1 apple with a small handful of raw almonds" },
        { title: "Carrot sticks + hummus", detail: "Crunchy, fiber-rich, low calorie" },
      ],
    };
  }
  if (goal === "gain") {
    return {
      breakfast: [
        { title: "Power oats", detail: "Oats with peanut butter, banana, almonds, whole milk" },
        { title: "Egg & avocado toast", detail: "3 eggs, avocado, whole-grain toast, cheese" },
        { title: "Protein smoothie", detail: "Whey, oats, peanut butter, banana, milk" },
      ],
      lunch: [
        { title: "Protein", detail: "Grilled steak or salmon (200g)" },
        { title: "Carbs", detail: "1 cup brown rice or whole-wheat pasta" },
        { title: "Vegetables", detail: "Roasted veg + olive oil + side salad" },
      ],
      dinner: [
        { title: "Balanced & filling", detail: "Whole-wheat pasta with turkey meatballs, parmesan, side salad" },
      ],
      snacks: [
        { title: "Trail mix", detail: "Nuts, seeds, dried fruit, dark chocolate" },
        { title: "Greek yogurt + granola", detail: "High protein + carbs for recovery" },
      ],
    };
  }
  return {
    breakfast: [
      { title: "Eggs & avocado toast", detail: "Scrambled eggs on whole-grain toast with avocado" },
      { title: "Smoothie bowl", detail: "Berries, banana, yogurt, granola topping" },
      { title: "Oatmeal", detail: "Oats with milk, walnuts, fruit" },
    ],
    lunch: [
      { title: "Protein", detail: "Grilled chicken, hummus or chickpeas" },
      { title: "Carbs", detail: "Couscous or whole-grain pita" },
      { title: "Vegetables", detail: "Cucumber, tomato, olives, leafy greens" },
    ],
    dinner: [
      { title: "Light Mediterranean", detail: "Stir-fried tofu or shrimp with mixed vegetables and jasmine rice" },
    ],
    snacks: [
      { title: "Mixed nuts", detail: "Small handful of almonds & walnuts" },
      { title: "Fruit + cheese", detail: "Apple slices with a piece of cheese" },
    ],
  };
}

function buildExercisePlan(goal: Goal): ExercisePlan {
  if (goal === "lose") {
    return {
      headline: "Cardio-focused fat loss plan",
      items: [
        { name: "Brisk walking", duration: "30–45 min", frequency: "5–6x / week" },
        { name: "HIIT intervals", duration: "20 min", frequency: "2–3x / week" },
        { name: "Cycling or rowing", duration: "30–40 min", frequency: "2x / week" },
        { name: "Bodyweight circuit", duration: "20–30 min", frequency: "2x / week" },
        { name: "Yoga / mobility", duration: "20 min", frequency: "2x / week" },
      ],
    };
  }
  if (goal === "gain") {
    return {
      headline: "Strength-focused muscle building plan",
      items: [
        { name: "Compound lifts (squat, bench, deadlift)", duration: "45–60 min", frequency: "3–4x / week" },
        { name: "Upper body accessory work", duration: "30 min", frequency: "2x / week" },
        { name: "Light cardio (incline walking)", duration: "20 min", frequency: "2x / week" },
        { name: "Core training", duration: "15 min", frequency: "3x / week" },
      ],
    };
  }
  return {
    headline: "Balanced strength + cardio plan",
    items: [
      { name: "Full-body strength training", duration: "40 min", frequency: "3x / week" },
      { name: "Moderate cardio (jog/bike)", duration: "30 min", frequency: "2–3x / week" },
      { name: "Mobility / stretching", duration: "15 min", frequency: "Daily" },
      { name: "Active recovery walk", duration: "30 min", frequency: "2x / week" },
    ],
  };
}
