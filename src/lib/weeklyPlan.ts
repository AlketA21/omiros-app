import type { Goal } from "./diet";

export interface DayMeals {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string;
}

const POOLS: Record<Goal, Omit<DayMeals, "day">[]> = {
  lose: [
    { breakfast: "Greek yogurt with berries & chia", lunch: "Grilled chicken salad with quinoa", dinner: "Baked cod, broccoli & sweet potato", snacks: "Apple + 10 almonds" },
    { breakfast: "Veggie omelet & rye toast", lunch: "Turkey wrap with hummus & greens", dinner: "Zucchini noodles with shrimp", snacks: "Carrot sticks + hummus" },
    { breakfast: "Overnight oats with banana", lunch: "Lentil soup & mixed salad", dinner: "Grilled salmon, asparagus & rice", snacks: "Cottage cheese + cucumber" },
    { breakfast: "Smoothie: spinach, berries, whey", lunch: "Tuna & white bean salad", dinner: "Stir-fry chicken with veggies", snacks: "Boiled egg + orange" },
    { breakfast: "Egg whites & avocado toast", lunch: "Grilled tofu bowl with quinoa", dinner: "Turkey chili with beans", snacks: "Greek yogurt + walnuts" },
    { breakfast: "Chia pudding with mango", lunch: "Chicken & veggie soup", dinner: "Baked white fish with ratatouille", snacks: "Pear + string cheese" },
    { breakfast: "Oatmeal with peanut butter", lunch: "Roasted veggie & chickpea bowl", dinner: "Grilled steak (lean) & salad", snacks: "Berries + dark chocolate (10g)" },
  ],
  maintain: [
    { breakfast: "Eggs, avocado & whole-grain toast", lunch: "Mediterranean chicken bowl", dinner: "Salmon, jasmine rice & veggies", snacks: "Mixed nuts + fruit" },
    { breakfast: "Smoothie bowl with granola", lunch: "Grain bowl with falafel", dinner: "Pasta primavera with grilled chicken", snacks: "Yogurt + honey" },
    { breakfast: "Pancakes with berries & yogurt", lunch: "Sushi or poke bowl", dinner: "Stir-fried beef with vegetables", snacks: "Hummus + pita" },
    { breakfast: "Oatmeal with walnuts & banana", lunch: "Chicken Caesar wrap", dinner: "Baked trout with potatoes", snacks: "Apple + cheese" },
    { breakfast: "Breakfast burrito (eggs, beans)", lunch: "Quinoa salad with feta", dinner: "Turkey burger with sweet potato fries", snacks: "Trail mix" },
    { breakfast: "French toast with fruit", lunch: "Soup + grilled cheese", dinner: "Shrimp tacos with slaw", snacks: "Edamame" },
    { breakfast: "Bagel with smoked salmon", lunch: "Pasta salad with vegetables", dinner: "Roast chicken with veggies", snacks: "Banana + peanut butter" },
  ],
  gain: [
    { breakfast: "Power oats: PB, banana, milk", lunch: "Steak, rice & roasted veggies", dinner: "Pasta with meatballs & parmesan", snacks: "Protein shake + bagel" },
    { breakfast: "3-egg omelet, cheese, toast", lunch: "Chicken burrito with rice & beans", dinner: "Salmon with mashed potatoes", snacks: "Trail mix + Greek yogurt" },
    { breakfast: "Protein pancakes with syrup", lunch: "Beef stir-fry with noodles", dinner: "Lasagna + side salad", snacks: "Peanut butter sandwich" },
    { breakfast: "Bagel, eggs & avocado", lunch: "Tuna pasta salad", dinner: "Grilled chicken thighs, rice & veg", snacks: "Smoothie: oats, milk, banana" },
    { breakfast: "Granola with whole milk & fruit", lunch: "Burger with sweet potato fries", dinner: "Pork tenderloin with quinoa", snacks: "Cottage cheese + granola" },
    { breakfast: "Breakfast wrap (eggs, cheese, beans)", lunch: "Chicken Alfredo pasta", dinner: "Steak fajitas with rice", snacks: "Protein bar + milk" },
    { breakfast: "Waffles with yogurt & nuts", lunch: "Salmon poke bowl with rice", dinner: "Roast chicken, potatoes & gravy", snacks: "Cheese, crackers & nuts" },
  ],
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function generateWeeklyPlan(goal: Goal): DayMeals[] {
  const pool = [...POOLS[goal]];
  // shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return DAYS.map((day, i) => ({ day, ...pool[i % pool.length] }));
}
