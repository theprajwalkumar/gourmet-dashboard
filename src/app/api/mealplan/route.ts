import { NextRequest, NextResponse } from "next/server";
import { getMealPlan, aggregateGroceryList, aggregateSubstitutions, computeBudget } from "@/lib/foodDataset";

const VIBES = ["hectic", "easy", "office"] as const;
type Vibe = (typeof VIBES)[number];

export async function POST(request: NextRequest) {
  const body = await request.json();
  let vibe: string = body.dayType;

  if (vibe === "relaxed") vibe = "easy";

  if (!vibe || !VIBES.includes(vibe as Vibe)) {
    return NextResponse.json(
      { error: "Invalid dayType. Must be 'hectic', 'easy', or 'office'." },
      { status: 400 }
    );
  }

  const { breakfast, lunch, dinner } = getMealPlan(vibe as Vibe);
  const selected = [breakfast, lunch, dinner];

  const groceryList = aggregateGroceryList(selected);
  const substitutions = aggregateSubstitutions(selected);
  const { budgetFeasibility } = computeBudget(selected);

  return NextResponse.json({
    dayType: vibe,
    meals: {
      breakfast: { name: breakfast.name, prep: breakfast.prepTime },
      lunch: { name: lunch.name, prep: lunch.prepTime },
      dinner: { name: dinner.name, prep: dinner.prepTime },
    },
    instructions: {
      breakfast: breakfast.instructions,
      lunch: lunch.instructions,
      dinner: dinner.instructions,
    },
    groceryList,
    substitutions,
    budgetFeasibility,
  });
}
