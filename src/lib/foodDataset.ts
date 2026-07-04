export interface Meal {
  id: string;
  name: string;
  type: "breakfast" | "lunch" | "dinner";
  prepTime: string;
  vibe: "hectic" | "easy" | "office";
  groceryList: string[];
  substitutions: Record<string, { swap: string; reason: string }>;
  budgetScore: number;
  priceString: string;
  instructions: string[];
}

export const meals: Meal[] = [
  // ── HECTIC ──────────────────────────────────────────
  {
    id: "h-b-1",
    name: "Overnight Oats + Banana",
    type: "breakfast",
    prepTime: "5 min",
    vibe: "hectic",
    groceryList: ["Rolled Oats", "Milk", "Banana", "Honey"],
    substitutions: {
      "Rolled Oats": { swap: "Cornflakes", reason: "Not a fan of oats" },
      Milk: { swap: "Almond Milk", reason: "Lactose intolerant" },
      Honey: { swap: "Maple Syrup", reason: "Vegan" },
    },
    budgetScore: 92,
    priceString: "₹45",
    instructions: [
      "Combine rolled oats and milk in a jar.",
      "Slice banana and add on top.",
      "Drizzle honey, cover, and refrigerate overnight.",
      "Enjoy cold in the morning.",
    ],
  },
  {
    id: "h-b-2",
    name: "Avocado Toast",
    type: "breakfast",
    prepTime: "5 min",
    vibe: "hectic",
    groceryList: ["Bread", "Avocado", "Lemon", "Chilli Flakes", "Salt"],
    substitutions: {
      Bread: { swap: "Gluten-free toast", reason: "Gluten allergy" },
      Avocado: { swap: "Mashed banana", reason: "Budget-friendly swap" },
    },
    budgetScore: 88,
    priceString: "₹60",
    instructions: [
      "Toast bread until golden.",
      "Mash avocado with lemon juice and salt.",
      "Spread on toast and sprinkle chilli flakes.",
    ],
  },
  {
    id: "h-l-1",
    name: "Veg Wrap + Juice",
    type: "lunch",
    prepTime: "10 min",
    vibe: "hectic",
    groceryList: ["Tortilla", "Mixed Veg (capsicum, onion, corn)", "Mayonnaise", "Juice Tetra Pack"],
    substitutions: {
      Tortilla: { swap: "Lettuce cups", reason: "Low-carb option" },
      Mayonnaise: { swap: "Hummus", reason: "Healthier option" },
    },
    budgetScore: 90,
    priceString: "₹80",
    instructions: [
      "Sauté mixed veggies for 2-3 minutes.",
      "Warm tortilla and spread mayonnaise.",
      "Layer veggies and roll tightly.",
      "Slice in half and serve with juice.",
    ],
  },
  {
    id: "h-l-2",
    name: "Quinoa Salad Bowl",
    type: "lunch",
    prepTime: "10 min",
    vibe: "hectic",
    groceryList: ["Cooked Quinoa", "Cherry Tomatoes", "Cucumber", "Olive Oil", "Lemon"],
    substitutions: {
      Quinoa: { swap: "Couscous", reason: "More affordable" },
      "Olive Oil": { swap: "Yogurt dressing", reason: "Creamy preference" },
    },
    budgetScore: 86,
    priceString: "₹90",
    instructions: [
      "Chop cherry tomatoes and cucumber.",
      "Toss with cooked quinoa.",
      "Drizzle olive oil and lemon juice.",
      "Mix well and serve chilled.",
    ],
  },
  {
    id: "h-d-1",
    name: "Instant Noodles + Egg Drop Soup",
    type: "dinner",
    prepTime: "10 min",
    vibe: "hectic",
    groceryList: ["Instant Noodles", "Eggs", "Spring Onion", "Soy Sauce"],
    substitutions: {
      "Instant Noodles": { swap: "Rice noodles", reason: "Healthier choice" },
      Eggs: { swap: "Tofu crumble", reason: "Vegan" },
    },
    budgetScore: 91,
    priceString: "₹55",
    instructions: [
      "Boil water and cook instant noodles.",
      "Beat eggs and slowly drizzle into boiling broth.",
      "Garnish with chopped spring onion and soy sauce.",
      "Serve hot.",
    ],
  },
  {
    id: "h-d-2",
    name: "Quick Stir-fry Rice",
    type: "dinner",
    prepTime: "10 min",
    vibe: "hectic",
    groceryList: ["Cooked Rice", "Mixed Veg (peas, carrot, corn)", "Soy Sauce", "Sesame Oil"],
    substitutions: {
      Rice: { swap: "Cauliflower rice", reason: "Low-carb diet" },
      "Sesame Oil": { swap: "Regular cooking oil", reason: "Not available" },
    },
    budgetScore: 87,
    priceString: "₹65",
    instructions: [
      "Heat sesame oil in a pan.",
      "Toss mixed veggies and stir-fry for 2 minutes.",
      "Add cooked rice and soy sauce.",
      "Mix thoroughly and serve.",
    ],
  },

  // ── EASY ────────────────────────────────────────────
  {
    id: "e-b-1",
    name: "Masala Omelette + Toast",
    type: "breakfast",
    prepTime: "10 min",
    vibe: "easy",
    groceryList: ["Eggs", "Onion", "Green Chilli", "Bread", "Butter"],
    substitutions: {
      Eggs: { swap: "Besan (chickpea flour) omelette", reason: "Egg allergy" },
      Bread: { swap: "Roti", reason: "Whole wheat option" },
    },
    budgetScore: 85,
    priceString: "₹50",
    instructions: [
      "Chop onion and green chilli finely.",
      "Beat eggs and mix in chopped veggies with salt.",
      "Heat butter in a pan and pour the egg mixture.",
      "Cook until golden on both sides.",
      "Toast bread and serve together.",
    ],
  },
  {
    id: "e-b-2",
    name: "Pancake Stack + Honey",
    type: "breakfast",
    prepTime: "15 min",
    vibe: "easy",
    groceryList: ["Flour", "Eggs", "Milk", "Honey", "Butter"],
    substitutions: {
      Flour: { swap: "Whole wheat flour", reason: "Healthier" },
      Milk: { swap: "Oat milk", reason: "Lactose intolerant" },
    },
    budgetScore: 78,
    priceString: "₹70",
    instructions: [
      "Mix flour, eggs, and milk into a smooth batter.",
      "Heat a pan and melt butter.",
      "Pour batter and cook until bubbles form, then flip.",
      "Stack pancakes and drizzle honey on top.",
    ],
  },
  {
    id: "e-l-1",
    name: "Dal Khichdi + Raita",
    type: "lunch",
    prepTime: "30 min",
    vibe: "easy",
    groceryList: ["Rice", "Moong Dal", "Curd", "Cucumber", "Ghee", "Turmeric"],
    substitutions: {
      "Moong Dal": { swap: "Masoor Dal", reason: "Different dal preference" },
      Rice: { swap: "Quinoa", reason: "Higher protein" },
    },
    budgetScore: 82,
    priceString: "₹100",
    instructions: [
      "Wash rice and moong dal thoroughly.",
      "Cook in a pressure cooker with turmeric, ghee, and salt.",
      "Whisk curd and mix in grated cucumber for raita.",
      "Serve khichdi hot with a dollop of raita.",
    ],
  },
  {
    id: "e-l-2",
    name: "Veg Biryani + Raita",
    type: "lunch",
    prepTime: "35 min",
    vibe: "easy",
    groceryList: ["Basmati Rice", "Mixed Veg (beans, carrot, peas, potato)", "Curd", "Biryani Masala", "Ghee", "Onion"],
    substitutions: {
      "Basmati Rice": { swap: "Brown rice", reason: "Healthier grain" },
      "Biryani Masala": { swap: "Garam masala + turmeric", reason: "DIY spice mix" },
    },
    budgetScore: 76,
    priceString: "₹120",
    instructions: [
      "Slice onions and fry in ghee until golden.",
      "Layer parboiled rice over sautéed veggies.",
      "Add biryani masala and water, then seal the pot.",
      "Cook on low flame for 15 minutes.",
      "Serve with chilled raita.",
    ],
  },
  {
    id: "e-d-1",
    name: "Paneer Butter Masala + Naan",
    type: "dinner",
    prepTime: "40 min",
    vibe: "easy",
    groceryList: ["Paneer", "Tomato", "Onion", "Butter", "Cream", "Naan", "Spices"],
    substitutions: {
      Paneer: { swap: "Chicken (boneless)", reason: "Non-veg preference" },
      Naan: { swap: "Roti", reason: "Whole wheat option" },
    },
    budgetScore: 72,
    priceString: "₹160",
    instructions: [
      "Blanch tomatoes and blend into puree.",
      "Sauté onions in butter, add tomato puree and spices.",
      "Add cream and cubed paneer, simmer for 10 minutes.",
      "Warm naan on a tawa and serve with the gravy.",
    ],
  },
  {
    id: "e-d-2",
    name: "Thai Green Curry + Rice",
    type: "dinner",
    prepTime: "30 min",
    vibe: "easy",
    groceryList: ["Coconut Milk", "Green Curry Paste", "Mixed Veg (broccoli, bell pepper, bamboo shoot)", "Rice", "Soy Sauce"],
    substitutions: {
      "Coconut Milk": { swap: "Cashew cream", reason: "Nutty flavour" },
      Rice: { swap: "Rice noodles", reason: "More authentic" },
    },
    budgetScore: 70,
    priceString: "₹150",
    instructions: [
      "Cook rice and set aside.",
      "Heat a pan with curry paste and coconut milk.",
      "Add mixed veggies and simmer until tender.",
      "Season with soy sauce and serve over rice.",
    ],
  },

  // ── OFFICE ──────────────────────────────────────────
  {
    id: "o-b-1",
    name: "Poha + Chai",
    type: "breakfast",
    prepTime: "5 min",
    vibe: "office",
    groceryList: ["Poha (Flattened Rice)", "Onion", "Peanuts", "Lemon", "Tea Bags"],
    substitutions: {
      Poha: { swap: "Upma (Sooji)", reason: "Variety" },
      Peanuts: { swap: "Cashews", reason: "Premium taste" },
    },
    budgetScore: 93,
    priceString: "₹30",
    instructions: [
      "Wash poha and drain well.",
      "Temper mustard seeds, curry leaves, and peanuts in oil.",
      "Sauté onions, add poha, salt, and lemon juice.",
      "Garnish with coriander and serve with hot chai.",
    ],
  },
  {
    id: "o-b-2",
    name: "Granola + Yogurt",
    type: "breakfast",
    prepTime: "3 min",
    vibe: "office",
    groceryList: ["Granola", "Yogurt", "Mixed Berries"],
    substitutions: {
      Granola: { swap: "Muesli", reason: "Lower sugar option" },
      Yogurt: { swap: "Coconut yogurt", reason: "Dairy-free" },
    },
    budgetScore: 90,
    priceString: "₹55",
    instructions: [
      "Scoop yogurt into a bowl.",
      "Top with granola and mixed berries.",
      "Enjoy immediately.",
    ],
  },
  {
    id: "o-l-1",
    name: "Bento Box — Rice + Dal + Sabzi",
    type: "lunch",
    prepTime: "30 min (meal prep)",
    vibe: "office",
    groceryList: ["Rice", "Toor Dal", "Mixed Veg (beans, carrot, peas)", "Ghee", "Spices"],
    substitutions: {
      "Toor Dal": { swap: "Chole (canned)", reason: "Faster option" },
      Rice: { swap: "Millet", reason: "Gluten-free grain" },
    },
    budgetScore: 85,
    priceString: "₹75",
    instructions: [
      "Cook rice and toor dal separately.",
      "Prepare sabzi by sautéing mixed veg with spices.",
      "Temper dal with ghee, garlic, and cumin.",
      "Pack rice, dal, and sabzi in a bento box.",
      "Reheat at office and enjoy.",
    ],
  },
  {
    id: "o-l-2",
    name: "Chicken Sandwich + Apple",
    type: "lunch",
    prepTime: "10 min",
    vibe: "office",
    groceryList: ["Bread", "Cooked Chicken", "Lettuce", "Mayonnaise", "Apple"],
    substitutions: {
      Chicken: { swap: "Grilled Paneer", reason: "Vegetarian" },
      Mayonnaise: { swap: "Mustard sauce", reason: "Low-cal option" },
    },
    budgetScore: 83,
    priceString: "₹90",
    instructions: [
      "Shred cooked chicken and mix with mayonnaise.",
      "Layer lettuce and chicken mix on bread.",
      "Close sandwich and cut diagonally.",
      "Pack with a fresh apple.",
    ],
  },
  {
    id: "o-d-1",
    name: "Mixed Veg Soup + Grilled Sandwich",
    type: "dinner",
    prepTime: "15 min",
    vibe: "office",
    groceryList: ["Tomato Soup Packet", "Mixed Veg (carrot, beans, corn)", "Bread", "Cheese Slices", "Butter"],
    substitutions: {
      "Tomato Soup Packet": { swap: "Fresh tomato puree", reason: "No packaged food" },
      "Cheese Slices": { swap: "Hummus spread", reason: "Vegan" },
    },
    budgetScore: 84,
    priceString: "₹80",
    instructions: [
      "Prepare soup as per packet instructions, adding chopped veggies.",
      "Butter bread slices and place cheese between them.",
      "Grill sandwich until golden and crispy.",
      "Serve hot soup with grilled sandwich.",
    ],
  },
  {
    id: "o-d-2",
    name: "Egg Fried Rice",
    type: "dinner",
    prepTime: "10 min",
    vibe: "office",
    groceryList: ["Cooked Rice", "Eggs", "Soy Sauce", "Spring Onion", "Sesame Oil"],
    substitutions: {
      Eggs: { swap: "Crumbled tofu", reason: "Vegan alternative" },
      Rice: { swap: "Cauliflower rice", reason: "Low-carb diet" },
    },
    budgetScore: 86,
    priceString: "₹60",
    instructions: [
      "Scramble eggs in sesame oil and set aside.",
      "Stir-fry spring onions in the same pan.",
      "Add rice, soy sauce, and scrambled eggs.",
      "Toss well and serve hot.",
    ],
  },
];

function pickByVibe<T>(items: T[], vibe: string): T {
  const pool = (items as unknown as Meal[]).filter((m) => m.vibe === vibe);
  const idx = Math.floor(Math.random() * pool.length);
  return items[items.indexOf(pool[idx] as unknown as T)];
}

export function getMealPlan(vibe: "hectic" | "easy" | "office") {
  const breakfasts = meals.filter((m) => m.type === "breakfast" && m.vibe === vibe);
  const lunches = meals.filter((m) => m.type === "lunch" && m.vibe === vibe);
  const dinners = meals.filter((m) => m.type === "dinner" && m.vibe === vibe);

  const rand = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

  return {
    breakfast: rand(breakfasts),
    lunch: rand(lunches),
    dinner: rand(dinners),
  };
}

export function aggregateGroceryList(selected: Meal[]): { item: string; qty: string; checked: boolean }[] {
  const seen = new Set<string>();
  const list: { item: string; qty: string; checked: boolean }[] = [];

  for (const meal of selected) {
    for (const item of meal.groceryList) {
      if (!seen.has(item)) {
        seen.add(item);
        list.push({ item, qty: "1 unit", checked: false });
      }
    }
  }

  return list;
}

export function aggregateSubstitutions(selected: Meal[]) {
  const map = new Map<string, { swap: string; reason: string }>();

  for (const meal of selected) {
    for (const [ingredient, val] of Object.entries(meal.substitutions)) {
      if (!map.has(ingredient)) {
        map.set(ingredient, val);
      }
    }
  }

  return Array.from(map.entries()).map(([ingredient, val]) => ({
    ingredient,
    ...val,
  }));
}

export function computeBudget(selected: Meal[]): { budgetScore: number; budgetFeasibility: string } {
  const scores = selected.map((m) => m.budgetScore);
  const prices = selected.map((m) => parseInt(m.priceString.replace("₹", "")));
  const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const totalCost = prices.reduce((a, b) => a + b, 0);
  const label =
    avgScore >= 85
      ? "Highly Cost-Effective"
      : avgScore >= 70
        ? "Moderately Cost-Effective"
        : "Premium Choice";
  return {
    budgetScore: avgScore,
    budgetFeasibility: `Estimated cost: ₹${totalCost}. ${label}`,
  };
}
