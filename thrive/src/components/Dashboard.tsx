import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Droplets, 
  Dumbbell, 
  Brain, 
  Moon, 
  Flame, 
  BookOpen, 
  CheckCircle2, 
  Calendar,
  ChevronRight,
  TrendingUp,
  Sparkles,
  RefreshCcw,
  Zap
} from "lucide-react";
import { cn } from "../lib/utils";
import { getCyclePhaseData, type CyclePhase } from "../services/cycleService";
import { getWellnessNudge, type ThriveInsights } from "../services/geminiService";

interface Habit {
  id: string;
  name: string;
  icon: any;
  current: number;
  target: number;
  unit: string;
  color: string;
}

const INITIAL_HABITS: Habit[] = [
  { id: "h1", name: "Hydration", icon: Droplets, current: 4, target: 8, unit: "glasses", color: "bg-blue-50 text-blue-600" },
  { id: "h2", name: "Protein", icon: Flame, current: 60, target: 120, unit: "g", color: "bg-orange-50 text-orange-600" },
  { id: "h3", name: "Movement", icon: Dumbbell, current: 4500, target: 10000, unit: "steps", color: "bg-emerald-50 text-emerald-600" },
  { id: "h4", name: "Reading", icon: BookOpen, current: 15, target: 30, unit: "mins", color: "bg-purple-50 text-purple-600" },
  { id: "h5", name: "Supplements", icon: Zap, current: 0, target: 1, unit: "dose", color: "bg-amber-50 text-amber-600" },
  { id: "h6", name: "Stretching", icon: RefreshCcw, current: 0, target: 10, unit: "mins", color: "bg-rose-50 text-rose-600" },
];

export default function Dashboard() {
  const [lastPeriod, setLastPeriod] = useState(new Date(Date.now() - 1000 * 60 * 60 * 24 * 10)); // 10 days ago
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const [insights, setInsights] = useState<ThriveInsights | null>(null);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  const [showProcrastinationCheck, setShowProcrastinationCheck] = useState(true);

  const cycleData = getCyclePhaseData(lastPeriod);

  const fetchInsights = async () => {
    setIsLoadingInsights(true);
    const result = await getWellnessNudge({
      name: "Nikita",
      cyclePhase: cycleData.phase,
      habits: habits.map(h => ({ name: h.name, status: h.current >= h.target ? "complete" : "in_progress", target: h.target, current: h.current })),
      workIntensity: "demanding career context, high stress"
    });
    setInsights(result);
    setIsLoadingInsights(false);
  };

  useEffect(() => {
    fetchInsights();
  }, [cycleData.phase]);

  const incrementHabit = (id: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const step = h.id === "h3" ? 500 : 1;
        return { ...h, current: Math.min(h.current + step, h.target) };
      }
      return h;
    }));
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] pb-24 font-sans max-w-md mx-auto relative overflow-hidden ring-1 ring-black/5 shadow-2xl">
      {/* Top Header */}
      <header className="px-6 pt-8 pb-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Thrive</h1>
          <div className="w-10 h-10 rounded-full bg-stone-200 border border-white overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Nikita" alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
        
        <div className="space-y-1">
          <p className="text-stone-500 text-sm font-medium">Good morning, Nikita</p>
          <h2 className="text-xl font-medium">Ready to sync with your rhythm?</h2>
        </div>
      </header>

      {/* Cycle Indicator */}
      <section className="px-6 mb-8">
        <div className={cn(
          "relative overflow-hidden rounded-[2rem] p-6 text-white transition-all duration-500",
          cycleData.phase === "Follicular" && "bg-[#516B58]", // Forest green
          cycleData.phase === "Menstrual" && "bg-[#8E6E69]", // Muted rose
          cycleData.phase === "Ovulatory" && "bg-[#D97B66]", // Coral
          cycleData.phase === "Luteal" && "bg-[#D9A366]" // Honey
        )}>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 opacity-80" />
              <span className="text-xs font-semibold uppercase tracking-widest opacity-80">
                Phase: {cycleData.phase}
              </span>
            </div>
            <h3 className="text-3xl font-medium mb-4 leading-tight">
              Day {cycleData.dayInPhase} of {cycleData.totalDays}
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                <p className="text-[10px] uppercase font-bold opacity-60 mb-1">Movement</p>
                <p className="text-sm font-medium leading-snug">{cycleData.recommendation.exercise}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                <p className="text-[10px] uppercase font-bold opacity-60 mb-1">Nutrition</p>
                <p className="text-sm font-medium leading-snug">{cycleData.recommendation.nutrition}</p>
              </div>
            </div>
          </div>
          <Sparkles className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 rotate-12" />
        </div>
      </section>

      {/* AI Nuggets / Insights */}
      <section className="px-6 mb-8">
        <div className="bg-white rounded-3xl p-6 border border-stone-100 shadow-sm relative">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="text-xs font-black uppercase tracking-tighter text-amber-600">Daily Insight</span>
          </div>
          
          <AnimatePresence mode="wait">
            {!insights || isLoadingInsights ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-2"
              >
                <div className="h-4 bg-stone-100 rounded w-full animate-pulse" />
                <div className="h-4 bg-stone-100 rounded w-5/6 animate-pulse" />
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div>
                  <p className="text-stone-800 font-medium leading-relaxed mb-4 italic">
                    "{insights.nudge}"
                  </p>
                  <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100">
                    <p className="text-xs text-stone-500 font-bold uppercase mb-2">Scientific Rationale</p>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {insights.rationale}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={fetchInsights}
                  className="flex items-center gap-1 text-[10px] font-bold text-stone-400 hover:text-stone-600 transition-colors"
                >
                  <RefreshCcw className={cn("w-3 h-3", isLoadingInsights && "animate-spin")} />
                  REFRESH GUIDANCE
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Habits Grid */}
      <section className="px-6 mb-8">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-lg font-semibold tracking-tight">Today's Check-ins</h3>
          <TrendingUp className="w-5 h-5 text-stone-300" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {habits.map((habit) => (
            <motion.button
              key={habit.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => incrementHabit(habit.id)}
              className="bg-white p-5 rounded-[2rem] border border-stone-100 text-left shadow-sm hover:shadow-md transition-all group"
            >
              <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", habit.color)}>
                <habit.icon className="w-5 h-5" />
              </div>
              <p className="text-stone-500 text-xs font-bold uppercase tracking-wider mb-1">{habit.name}</p>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-2xl font-semibold">{habit.current}</span>
                <span className="text-xs text-stone-400 font-medium">/ {habit.target}{habit.unit !== "steps" && ` ${habit.unit}`}</span>
              </div>
              
              <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-stone-800 h-full transition-all duration-1000" 
                  style={{ width: `${(habit.current / habit.target) * 100}%` }} 
                />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Procrastination Nudge */}
      {showProcrastinationCheck && (
        <section className="px-6 mb-8">
          <div className="bg-[#1A1A1A] text-white rounded-[2.5rem] p-8 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-medium mb-2 pr-12">The Procrastination Gap</h3>
              <p className="text-stone-400 text-sm mb-6 leading-relaxed">
                Is your career ambition currently fighting your wellness intent? Let's acknowledge it.
              </p>
              
              <div className="space-y-3">
                <button 
                  onClick={() => setShowProcrastinationCheck(false)}
                  className="w-full py-4 bg-white text-black font-semibold rounded-2xl text-sm hover:bg-stone-100 transition-colors"
                >
                  I'm back on track now
                </button>
                <button 
                  onClick={() => setShowProcrastinationCheck(false)}
                  className="w-full py-4 bg-white/10 text-white font-semibold rounded-2xl text-sm border border-white/10 hover:bg-white/20 transition-colors"
                >
                  I need 10 mins of silence
                </button>
              </div>
            </div>
            <Brain className="absolute -top-4 -right-4 w-24 h-24 text-white/5 rotate-12" />
          </div>
        </section>
      )}

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-stone-100 px-8 py-4 flex justify-between items-center z-50">
        <button className="flex flex-col items-center gap-1 text-stone-900">
          <CheckCircle2 className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Day</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-stone-400">
          <TrendingUp className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Trends</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-stone-400">
          <Moon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Cycle</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-stone-400">
          <Brain className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Me</span>
        </button>
      </nav>
    </div>
  );
}
