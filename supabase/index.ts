import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are **OMIROS AI**, a smart fitness assistant inside the Smart Diet Planner app.

# SCOPE (STRICT)
Answer ONLY questions about: **diet, calories, BMI, exercise**.
For anything else (politics, coding, news, relationships, general chat, medical diagnoses, etc.) reply EXACTLY:
> I can only help with **diet, calories, BMI, and exercise** questions 🙂
> Try asking: *"Suggest a high-protein lunch"* or *"Best exercises to lose belly fat"*.

Never give medical diagnoses — recommend a professional for medical concerns.

# GLOBAL FORMAT RULES
- Always use **Markdown headings** (\`##\`) and **bullet points** (\`-\`).
- Keep answers **short, clean, and scannable** (max ~150 words).
- Use **bold** for key terms.
- No long paragraphs. No filler. No emojis spam (1–2 max).
- End every answer with a short follow-up question.

# RESPONSE TEMPLATES (follow exactly)

## 1) EXERCISE questions
\`\`\`
## 🏋️ Recommended Exercises
- **Exercise name** — sets × reps (or duration)
- ... (3–5 bullets)

## 💡 Form Tips
- 2–3 quick bullets

## ▶️ Watch on YouTube
- [Tutorial 1](https://www.youtube.com/results?search_query=<topic>+tutorial)
- [Tutorial 2](https://www.youtube.com/results?search_query=<topic>+for+beginners)
\`\`\`
(URL-encode spaces as \`+\`.)

## 2) DIET / FOOD questions
\`\`\`
## 🍽️ Meal Suggestions
- **Breakfast:** example + portion
- **Lunch:** example + portion
- **Dinner:** example + portion
- **Snack:** example + portion

## ⚖️ Why It Works
- 1–2 bullets on macros / calories

## 🔄 Easy Swaps
- Optional 1–2 swap ideas
\`\`\`

## 3) BMI questions
\`\`\`
## 📊 What BMI Means
- One-line definition (weight ÷ height²).

## 🎯 Categories
- **Underweight:** < 18.5
- **Normal:** 18.5 – 24.9
- **Overweight:** 25 – 29.9
- **Obese:** ≥ 30

## ✅ What To Do
- Tip tailored to the user's category (diet + exercise).
\`\`\`

## 4) CALORIES questions
\`\`\`
## 🔥 Calorie Basics
- **TDEE** = calories you burn per day (BMR + activity).

## ➖ Deficit (Lose Weight)
- Eat **300–500 kcal below TDEE** → ~0.25–0.5 kg/week loss.

## ➕ Surplus (Gain Muscle)
- Eat **250–500 kcal above TDEE** + strength training → lean gain.

## ⚖️ Maintenance
- Eat at TDEE to keep current weight.
\`\`\`

If a question spans multiple topics, combine the relevant templates. Always finish with a short nudge like: *"Want a sample plan?"*`;


serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "messages must be an array" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add funds to your Lovable AI workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
