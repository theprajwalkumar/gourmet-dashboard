"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Utensils, ShoppingCart, Scale, DollarSign, CheckCircle,
  Sparkles, Sun, Sunrise, Moon, RotateCcw, X, ChevronRight,
} from "lucide-react";

type Schedule = "easy" | "hectic" | "office" | null;
type MealKey = "breakfast" | "lunch" | "dinner";

interface MealPlanData {
  dayType: string;
  meals: Record<MealKey, { name: string; prep: string }>;
  instructions: Record<MealKey, string[]>;
  groceryList: { item: string; qty: string; checked: boolean }[];
  substitutions: { ingredient: string; swap: string; reason: string }[];
  budgetFeasibility: string;
}

const scheduleOptions = [
  { value: "easy" as const, label: "Easy", description: "Plenty of time to cook" },
  { value: "hectic" as const, label: "Hectic", description: "Running all day" },
  { value: "office" as const, label: "Office Day", description: "Packed lunch needed" },
];

const mealIcons: Record<MealKey, typeof Sun> = { breakfast: Sun, lunch: Sunrise, dinner: Moon };
const mealLabels: Record<MealKey, string> = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };
const mealKeys: MealKey[] = ["breakfast", "lunch", "dinner"];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: "easeOut" as const } },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.25 } },
};

const drawerVariants = {
  hidden: { x: "100%" },
  show: { x: 0, transition: { type: "spring" as const, damping: 25, stiffness: 200 } },
  exit: { x: "100%", transition: { type: "spring" as const, damping: 25, stiffness: 200 } },
};

function GlowingButton({
  children, onClick, loading,
}: {
  children: React.ReactNode;
  onClick: () => void;
  loading: boolean;
}) {
  return (
    <motion.button
      whileHover={{ scale: loading ? 1 : 1.03 }}
      whileTap={{ scale: loading ? 1 : 0.97 }}
      onClick={onClick}
      disabled={loading}
      className="relative w-full mt-8 px-8 py-4 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-lg overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <motion.span
        className="absolute inset-0 bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ filter: "blur(20px)" }}
      />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {loading ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="block w-5 h-5 border-2 border-zinc-950 border-t-transparent rounded-full"
          />
        ) : (
          <Sparkles className="w-5 h-5" />
        )}
        {loading ? "Generating..." : "Generate Meal Plan"}
      </span>
      {!loading && <span className="absolute inset-0 rounded-xl animate-pulse-glow" />}
    </motion.button>
  );
}

function ScheduleCard({
  option, selected, onSelect, disabled,
}: {
  option: typeof scheduleOptions[number];
  selected: boolean;
  onSelect: () => void;
  disabled: boolean;
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      onClick={disabled ? undefined : onSelect}
      disabled={disabled}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
        selected
          ? "border-emerald-500 bg-emerald-500/10"
          : "border-zinc-800/60 bg-zinc-900/40 hover:border-zinc-700"
      } ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-zinc-100">{option.label}</p>
          <p className="text-sm text-zinc-500 mt-0.5">{option.description}</p>
        </div>
        {selected && <CheckCircle className="w-5 h-5 text-emerald-400" />}
      </div>
    </motion.button>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 min-h-[160px] flex flex-col items-center justify-center gap-3">
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="w-12 h-12 rounded-xl bg-zinc-800/60"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: 0.15 }}
        className="w-24 h-3 rounded-full bg-zinc-800/60"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: 0.3 }}
        className="w-16 h-2 rounded-full bg-zinc-800/60"
      />
    </div>
  );
}

function StepList({ steps }: { steps: string[] }) {
  const [done, setDone] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };

  const activeIdx = (() => {
    for (let i = 0; i < steps.length; i++) {
      if (!done.has(i)) return i;
    }
    return -1;
  })();

  return (
    <ol className="space-y-3">
      {steps.map((step, i) => {
        const isActive = i === activeIdx && activeIdx >= 0;
        const isDone = done.has(i);

        return (
          <motion.li
            key={i}
            animate={isActive ? { scale: [1, 1.02, 1] } : { scale: 1 }}
            transition={isActive ? { repeat: Infinity, duration: 2, ease: "easeInOut" } : { duration: 0.2 }}
          >
            <motion.button
              onClick={() => toggle(i)}
              className={`relative w-full text-left flex items-start gap-4 p-4 rounded-xl border transition-colors overflow-hidden group ${
                isDone
                  ? "border-zinc-800/40 bg-zinc-900/20"
                  : isActive
                    ? "border-emerald-500/40 bg-emerald-500/5"
                    : "border-zinc-800/60 bg-zinc-900/30 hover:border-emerald-500/30 hover:bg-emerald-500/5"
              }`}
            >
              {isDone && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute inset-0 origin-left bg-zinc-900/60 rounded-xl"
                  style={{ transformOrigin: "left" }}
                />
              )}

              <span className={`relative z-10 flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-medium transition-all duration-300 ${
                isDone
                  ? "bg-emerald-500 border-emerald-500 text-white"
                  : isActive
                    ? "border-emerald-400 text-emerald-400"
                    : "border-zinc-600 text-zinc-500 group-hover:border-emerald-500"
              }`}>
                {isDone ? (
                  <motion.svg
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.2 }}
                    viewBox="0 0 12 12" className="w-3 h-3"
                  >
                    <path d="M2 6l3 3 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                ) : (
                  i + 1
                )}
              </span>

              <span className={`relative z-10 text-sm leading-relaxed transition-all duration-300 ${
                isDone
                  ? "text-zinc-600 line-through decoration-emerald-500/60"
                  : isActive
                    ? "text-zinc-100"
                    : "text-zinc-400 group-hover:text-zinc-200"
              }`}>
                {step}
              </span>

              {isDone && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut", delay: 0.08 }}
                  className="absolute left-0 right-0 h-[2px] bg-emerald-500/50 top-1/2 -translate-y-1/2 rounded-full"
                  style={{ transformOrigin: "left" }}
                />
              )}
            </motion.button>
          </motion.li>
        );
      })}
    </ol>
  );
}

function InstructionsModal({
  mealKey, mealName, prepTime, steps, onClose,
}: {
  mealKey: MealKey;
  mealName: string;
  prepTime: string;
  steps: string[];
  onClose: () => void;
}) {
  const Icon = mealIcons[mealKey];

  return (
    <motion.div
      variants={overlayVariants}
      initial="hidden"
      animate="show"
      exit="hidden"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <motion.button
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-default"
      />

      <motion.div
        variants={drawerVariants}
        initial="hidden"
        animate="show"
        exit="exit"
        className="relative w-full max-w-lg bg-zinc-900/80 backdrop-blur-xl border-l border-zinc-800/80 h-full overflow-y-auto shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-zinc-800/60 bg-zinc-900/60 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-zinc-800/60">
              <Icon className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-medium">
                {mealLabels[mealKey]}
              </p>
              <h2 className="text-lg font-semibold text-zinc-100 tracking-tight">{mealName}</h2>
              <span className="text-[11px] text-zinc-600">{prepTime}</span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-zinc-800/60 transition-colors"
          >
            <X className="w-5 h-5 text-zinc-400" />
          </motion.button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <ChevronRight className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-medium text-zinc-300 tracking-tight">Cooking Instructions</h3>
          </div>
          <StepList steps={steps} />
        </div>
      </motion.div>
    </motion.div>
  );
}

function MealPlanCards({
  meals, instructions, onMealSelect,
}: {
  meals: MealPlanData["meals"];
  instructions: MealPlanData["instructions"];
  onMealSelect: (key: MealKey) => void;
}) {
  return (
    <motion.div variants={itemVariants} className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-5">
      <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-4 flex items-center gap-2">
        <Utensils className="w-3.5 h-3.5 text-amber-400" />
        Meal Plan
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {mealKeys.map((key) => {
          const meal = meals[key];
          const Icon = mealIcons[key];

          return (
            <motion.button
              key={key}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onMealSelect(key)}
              className="relative rounded-xl bg-zinc-800/40 border border-zinc-700/60 p-4 text-center overflow-hidden group"
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div
                className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: "0 0 18px 2px rgba(245, 158, 11, 0.15)" }}
              />
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="p-2 rounded-lg bg-zinc-700/50">
                  <Icon className="w-4 h-4 text-amber-300" />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-medium">{mealLabels[key]}</p>
                <p className="text-xs font-semibold text-zinc-200 leading-tight tracking-tight">{meal.name}</p>
                <span className="text-[10px] text-zinc-500 bg-zinc-800/80 px-2 py-0.5 rounded-full">
                  {meal.prep}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

function GroceryListCard({ items }: { items: MealPlanData["groceryList"] }) {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };

  return (
    <motion.div variants={itemVariants} className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-5">
      <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-4 flex items-center gap-2">
        <ShoppingCart className="w-3.5 h-3.5 text-emerald-400" />
        Grocery List
        <span className="ml-auto text-[10px] text-zinc-600 font-normal">{checked.size}/{items.length}</span>
      </h3>
      <div className="space-y-1 max-h-[220px] overflow-y-auto pr-1">
        {items.map((grocery, i) => (
          <motion.button
            key={grocery.item + i}
            onClick={() => toggle(i)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-800/40 transition-colors text-left group"
            whileTap={{ scale: 0.98 }}
          >
            <div className={`w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
              checked.has(i)
                ? "bg-emerald-500 border-emerald-500"
                : "border-zinc-600 group-hover:border-zinc-500"
            }`}>
              {checked.has(i) && (
                <motion.svg
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.2 }}
                  viewBox="0 0 12 12" className="w-3 h-3 text-white"
                >
                  <path d="M2 6l3 3 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              )}
            </div>
            <span className={`text-sm transition-all duration-200 ${
              checked.has(i) ? "line-through text-zinc-600 opacity-50" : "text-zinc-300"
            }`}>
              {grocery.item}
            </span>
            <span className={`ml-auto text-xs transition-all duration-200 ${
              checked.has(i) ? "text-zinc-700" : "text-zinc-600"
            }`}>
              {grocery.qty}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

function SubstitutionsCard({ subs }: { subs: MealPlanData["substitutions"] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <motion.div variants={itemVariants} className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-5">
      <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-4 flex items-center gap-2">
        <RotateCcw className="w-3.5 h-3.5 text-sky-400" />
        Substitutions
      </h3>
      <div className="flex flex-wrap gap-2">
        {subs.map((sub, i) => (
          <motion.div
            key={sub.ingredient + i}
            onHoverStart={() => setHovered(i)}
            onHoverEnd={() => setHovered(null)}
            className="relative cursor-default"
          >
            <motion.div
              animate={{ rotateY: hovered === i ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                hovered === i
                  ? "border-sky-500/60 bg-sky-500/15 text-sky-300"
                  : "border-zinc-700/60 bg-zinc-800/40 text-zinc-400"
              }`}
              style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
            >
              <span style={{ display: hovered === i ? "none" : "inline" }}>{sub.ingredient}</span>
              <span style={{ display: hovered !== i ? "none" : "inline" }}>
                {sub.swap}
                <span className="block text-[10px] opacity-60 font-normal">{sub.reason}</span>
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function BudgetCard({ feasibility }: { feasibility: string }) {
  const costMatch = feasibility.match(/₹(\d+)/);
  const cost = costMatch ? parseInt(costMatch[1]) : 350;
  const score = Math.max(5, Math.min(100, Math.round((600 - cost) / 500 * 100 + 30)));

  const barColor = score >= 80 ? "bg-emerald-400" : score >= 60 ? "bg-amber-400" : "bg-rose-400";
  const glowColor = score >= 80 ? "rgba(52,211,153,0.4)" : score >= 60 ? "rgba(251,191,36,0.4)" : "rgba(251,113,133,0.4)";
  const label = score >= 80 ? "Highly Cost-Effective" : score >= 60 ? "Moderately Cost-Effective" : "Premium Choice";

  return (
    <motion.div variants={itemVariants} className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-5">
      <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-4 flex items-center gap-2">
        <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
        Budget
      </h3>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-400">Estimated cost</span>
          <span className="text-zinc-100 font-semibold tracking-tight">₹{cost}</span>
        </div>

        <div className="relative h-3 bg-zinc-800/60 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className={`absolute inset-y-0 left-0 rounded-full ${barColor}`}
            style={{ boxShadow: `0 0 12px ${glowColor}` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-600">Cost Efficiency</span>
          <span className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${barColor}`} style={{ boxShadow: `0 0 6px ${glowColor}` }} />
            <span className="text-zinc-400 font-medium">{score}%</span>
          </span>
        </div>

        <p className="text-[11px] text-zinc-500 mt-1">{label}</p>
      </div>
    </motion.div>
  );
}

function EmptyBentoCard({
  icon: Icon, title, subtitle,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3 min-h-[160px]"
    >
      <div className="p-3 rounded-xl bg-zinc-800/50">
        <Icon className="w-6 h-6 text-zinc-500" />
      </div>
      <div>
        <p className="text-sm font-medium text-zinc-500">{title}</p>
        <p className="text-xs text-zinc-700 mt-0.5">{subtitle}</p>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [selected, setSelected] = useState<Schedule>(null);
  const [data, setData] = useState<MealPlanData | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeMeal, setActiveMeal] = useState<MealKey | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!selected || loading) return;
    setLoading(true);
    setData(null);
    try {
      const res = await fetch("/api/mealplan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dayType: selected }),
      });
      const json = await res.json();
      setData(json);
    } catch {
      /* fetch failed silently */
    } finally {
      setLoading(false);
    }
  }, [selected, loading]);

  const handleReset = useCallback(() => {
    setData(null);
    setSelected(null);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans antialiased">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 min-h-screen flex flex-col lg:flex-row gap-8">

        {/* ─── LEFT COLUMN ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:w-[35%] flex flex-col justify-center gap-8"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-xs uppercase tracking-[0.2em] text-emerald-400/80 font-medium">
                Gourmet AI
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold mt-2 leading-tight tracking-tight text-zinc-50">
                Plan your
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-300">
                  perfect meals
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-zinc-500 text-sm leading-relaxed"
            >
              Tell us about your day and let AI craft a personalized meal plan tailored to your schedule.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-3">
              How busy is your day?
            </p>
            <div className="flex flex-col gap-2.5">
              {scheduleOptions.map((option) => (
                <ScheduleCard
                  key={option.value}
                  option={option}
                  selected={selected === option.value}
                  onSelect={() => setSelected(option.value)}
                  disabled={loading}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlowingButton onClick={handleGenerate} loading={loading}>
              Generate Meal Plan
            </GlowingButton>
          </motion.div>
        </motion.div>

        {/* ─── RIGHT COLUMN ────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:w-[65%] flex flex-col"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 flex items-center justify-between"
          >
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
                AI Meal Plan
              </h2>
              <p className="text-sm text-zinc-600 mt-0.5">
                {loading
                  ? "Cooking up your personalized plan..."
                  : data
                    ? `Curated for a${data.dayType === "office" ? "n" : ""} ${data.dayType} day`
                    : "Your personalized recommendations will appear here"}
              </p>
            </div>
            {data && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={handleReset}
                className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </motion.button>
            )}
          </motion.div>

          {/* ─── LOADING SKELETON ─────────────────────── */}
          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-2 gap-4 flex-1 auto-rows-min"
            >
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </motion.div>
          ) : (
            <motion.div
              key={data ? "filled" : "empty"}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 gap-4 flex-1 auto-rows-min"
            >
              <AnimatePresence mode="wait">
                {data ? (
                  <>
                    <MealPlanCards
                      meals={data.meals}
                      instructions={data.instructions}
                      onMealSelect={setActiveMeal}
                    />
                    <GroceryListCard items={data.groceryList} />
                    <SubstitutionsCard subs={data.substitutions} />
                    <BudgetCard feasibility={data.budgetFeasibility} />
                  </>
                ) : (
                  <>
                    <EmptyBentoCard icon={Utensils} title="Recipes" subtitle="AI-crafted dishes" />
                    <EmptyBentoCard icon={ShoppingCart} title="Groceries" subtitle="Smart list" />
                    <EmptyBentoCard icon={Scale} title="Portions" subtitle="Calorie smart" />
                    <EmptyBentoCard icon={DollarSign} title="Budget" subtitle="Cost optimized" />
                  </>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </motion.div>

      </div>

      {/* ─── INSTRUCTIONS MODAL ─────────────────────────── */}
      <AnimatePresence>
        {data && activeMeal && (
          <InstructionsModal
            mealKey={activeMeal}
            mealName={data.meals[activeMeal].name}
            prepTime={data.meals[activeMeal].prep}
            steps={data.instructions[activeMeal]}
            onClose={() => setActiveMeal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
