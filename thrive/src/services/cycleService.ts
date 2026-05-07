import { addDays, differenceInDays, format, startOfToday } from "date-fns";

export type CyclePhase = "Menstrual" | "Follicular" | "Ovulatory" | "Luteal";

interface PhaseData {
  phase: CyclePhase;
  dayInPhase: number;
  totalDays: number;
  recommendation: {
    exercise: string;
    nutrition: string;
    focus: string;
  };
}

export const getCyclePhaseData = (lastPeriodDate: Date, cycleLength: number = 28): PhaseData => {
  const today = startOfToday();
  const daysSinceStart = differenceInDays(today, lastPeriodDate) % cycleLength;
  
  // Basic distribution for a 28-day cycle
  if (daysSinceStart < 5) {
    return {
      phase: "Menstrual",
      dayInPhase: daysSinceStart + 1,
      totalDays: 5,
      recommendation: {
        exercise: "Rest / Gentle Yoga",
        nutrition: "Iron-rich foods & Hydration",
        focus: "Recovery & Introspection"
      }
    };
  } else if (daysSinceStart < 12) {
    return {
      phase: "Follicular",
      dayInPhase: daysSinceStart - 4,
      totalDays: 7,
      recommendation: {
        exercise: "High Intensity / Strength",
        nutrition: "Fresh, light foods",
        focus: "Problem Solving & New Projects"
      }
    };
  } else if (daysSinceStart < 16) {
    return {
      phase: "Ovulatory",
      dayInPhase: daysSinceStart - 11,
      totalDays: 4,
      recommendation: {
        exercise: "Social Workouts / Performance",
        nutrition: "Anti-inflammatory foods",
        focus: "Communication & Collaboration"
      }
    };
  } else {
    return {
      phase: "Luteal",
      dayInPhase: daysSinceStart - 15,
      totalDays: 12,
      recommendation: {
        exercise: "LISS / Moderate Strength",
        nutrition: "Complex carbs & Magnesium",
        focus: "Admin & Detail-oriented tasks"
      }
    };
  }
};
