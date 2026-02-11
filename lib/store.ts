"use client";

import { useCallback, useSyncExternalStore } from "react";

// ── Types ──────────────────────────────────────────────
export type TaskCategory =
  | "study"
  | "revision"
  | "reading"
  | "break"
  | "exercise"
  | "creative"
  | "other";

export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  duration: number; // minutes
  startTime: string; // ISO
  date: string; // YYYY-MM-DD
  completed: boolean;
  paused: boolean;
  elapsedMinutes: number;
  recurring?: "daily" | "weekdays" | "weekly" | null;
  flowerType: number; // 0-7
  priority: Priority;
  notes: string;
}

export interface Reflection {
  date: string;
  mood: number; // 1-5
  note: string;
  wins: string[];
}

export interface Achievement {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  icon: string;
  pointsReward: number;
  unlockedAt: string | null;
}

export interface Reward {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  cost: number;
  icon: string;
  type: "theme" | "badge" | "feature";
}

export interface PointsLog {
  id: string;
  amount: number;
  reason: string;
  date: string;
}

export interface AppState {
  tasks: Task[];
  reflections: Reflection[];
  streak: number;
  lastActiveDate: string;
  totalStudyMinutes: number;
  completedFlowers: number;
  achievements: string[];
  focusTaskId: string | null;
  breakReminderMinutes: number;
  // Points & Rewards
  points: number;
  totalPointsEarned: number;
  level: number;
  claimedRewards: string[];
  pointsLog: PointsLog[];
  dailyBonusClaimed: string; // date string
  weeklyTaskGoal: number;
  weeklyTasksCompleted: number;
  weekStartDate: string;
}

const DEFAULT_STATE: AppState = {
  tasks: [],
  reflections: [],
  streak: 0,
  lastActiveDate: "",
  totalStudyMinutes: 0,
  completedFlowers: 0,
  achievements: [],
  focusTaskId: null,
  breakReminderMinutes: 25,
  points: 0,
  totalPointsEarned: 0,
  level: 1,
  claimedRewards: [],
  pointsLog: [],
  dailyBonusClaimed: "",
  weeklyTaskGoal: 10,
  weeklyTasksCompleted: 0,
  weekStartDate: "",
};

// ── Level System ──────────────────────────────────────
export function getLevelInfo(level: number) {
  const pointsForLevel = level * 100 + (level - 1) * 50;
  const titles = [
    { en: "Seedling", ar: "\u0628\u0630\u0631\u0629" },
    { en: "Sprout", ar: "\u0628\u0631\u0639\u0645" },
    { en: "Sapling", ar: "\u0634\u062a\u0644\u0629" },
    { en: "Bloom", ar: "\u0632\u0647\u0631\u0629" },
    { en: "Garden", ar: "\u062d\u062f\u064a\u0642\u0629" },
    { en: "Meadow", ar: "\u0645\u0631\u062c" },
    { en: "Forest", ar: "\u063a\u0627\u0628\u0629" },
    { en: "Oasis", ar: "\u0648\u0627\u062d\u0629" },
    { en: "Paradise", ar: "\u062c\u0646\u0629" },
    { en: "Legend", ar: "\u0623\u0633\u0637\u0648\u0631\u0629" },
  ];
  const idx = Math.min(level - 1, titles.length - 1);
  return { pointsNeeded: pointsForLevel, title: titles[idx] };
}

// ── Store ──────────────────────────────────────────────
let state: AppState = DEFAULT_STATE;
const listeners = new Set<() => void>();

function emitChange() {
  for (const l of listeners) l();
}

function persist() {
  if (typeof window !== "undefined") {
    localStorage.setItem("bloomtime-state", JSON.stringify(state));
  }
}

function load(): AppState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem("bloomtime-state");
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_STATE;
}

if (typeof window !== "undefined") {
  state = load();
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  if (state.lastActiveDate !== today && state.lastActiveDate !== yesterday) {
    state.streak = 0;
  }
  // Reset weekly counter if needed
  const weekStart = getWeekStart();
  if (state.weekStartDate !== weekStart) {
    state.weeklyTasksCompleted = 0;
    state.weekStartDate = weekStart;
  }
}

function getWeekStart(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day;
  const weekStart = new Date(now.setDate(diff));
  return weekStart.toISOString().split("T")[0];
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

function getServerSnapshot() {
  return DEFAULT_STATE;
}

function setState(updater: (prev: AppState) => AppState) {
  state = updater(state);
  persist();
  emitChange();
}

// ── Points helpers ──────────────────────────────────
function addPoints(s: AppState, amount: number, reason: string): AppState {
  const newTotal = s.totalPointsEarned + amount;
  let newLevel = s.level;
  // Check level up
  while (newTotal >= getLevelInfo(newLevel + 1).pointsNeeded) {
    newLevel++;
  }
  return {
    ...s,
    points: s.points + amount,
    totalPointsEarned: newTotal,
    level: newLevel,
    pointsLog: [
      { id: crypto.randomUUID(), amount, reason, date: new Date().toISOString() },
      ...s.pointsLog.slice(0, 49),
    ],
  };
}

// ── Hook ──────────────────────────────────────────────
export function useStore() {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addTask = useCallback(
    (
      task: Omit<Task, "id" | "completed" | "paused" | "elapsedMinutes" | "flowerType">
    ) => {
      const newTask: Task = {
        ...task,
        id: crypto.randomUUID(),
        completed: false,
        paused: false,
        elapsedMinutes: 0,
        flowerType: Math.floor(Math.random() * 8),
      };
      setState((s) => ({ ...s, tasks: [...s.tasks, newTask] }));
      return newTask.id;
    },
    []
  );

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setState((s) => ({
      ...s,
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      tasks: s.tasks.filter((t) => t.id !== id),
    }));
  }, []);

  const completeTask = useCallback((id: string) => {
    const today = new Date().toISOString().split("T")[0];
    setState((s) => {
      const task = s.tasks.find((t) => t.id === id);
      if (!task || task.completed) return s;
      const mins = task.duration;
      const newStreak =
        s.lastActiveDate === today ? s.streak : s.streak + 1;

      // Calculate points
      let basePoints = 10;
      if (task.priority === "high") basePoints = 20;
      else if (task.priority === "medium") basePoints = 15;

      // Duration bonus
      const durationBonus = Math.floor(mins / 15) * 2;
      const streakMultiplier = Math.min(newStreak, 7);
      const totalPoints = basePoints + durationBonus + streakMultiplier;

      let updated: AppState = {
        ...s,
        tasks: s.tasks.map((t) =>
          t.id === id
            ? { ...t, completed: true, elapsedMinutes: t.duration }
            : t
        ),
        totalStudyMinutes: s.totalStudyMinutes + mins,
        completedFlowers: s.completedFlowers + 1,
        streak: newStreak,
        lastActiveDate: today,
        weeklyTasksCompleted: s.weeklyTasksCompleted + 1,
      };
      updated = addPoints(updated, totalPoints, `Task: ${task.title}`);
      return updated;
    });
  }, []);

  const setFocusTask = useCallback((id: string | null) => {
    setState((s) => ({ ...s, focusTaskId: id }));
  }, []);

  const addReflection = useCallback((reflection: Reflection) => {
    setState((s) => {
      let updated: AppState = {
        ...s,
        reflections: [
          ...s.reflections.filter((r) => r.date !== reflection.date),
          reflection,
        ],
      };
      updated = addPoints(updated, 5, "Daily reflection");
      return updated;
    });
  }, []);

  const unlockAchievement = useCallback((achievementId: string) => {
    setState((s) => {
      if (s.achievements.includes(achievementId)) return s;
      const ach = ACHIEVEMENTS.find((a) => a.id === achievementId);
      let updated: AppState = {
        ...s,
        achievements: [...s.achievements, achievementId],
      };
      if (ach) {
        updated = addPoints(updated, ach.pointsReward, `Achievement: ${ach.titleEn}`);
      }
      return updated;
    });
  }, []);

  const setBreakReminder = useCallback((minutes: number) => {
    setState((s) => ({ ...s, breakReminderMinutes: minutes }));
  }, []);

  const claimDailyBonus = useCallback(() => {
    const today = new Date().toISOString().split("T")[0];
    setState((s) => {
      if (s.dailyBonusClaimed === today) return s;
      let updated: AppState = { ...s, dailyBonusClaimed: today };
      const bonus = 5 + Math.min(s.streak, 7) * 2;
      updated = addPoints(updated, bonus, "Daily login bonus");
      return updated;
    });
  }, []);

  const claimReward = useCallback((rewardId: string) => {
    setState((s) => {
      const reward = REWARDS.find((r) => r.id === rewardId);
      if (!reward || s.claimedRewards.includes(rewardId) || s.points < reward.cost)
        return s;
      return {
        ...s,
        points: s.points - reward.cost,
        claimedRewards: [...s.claimedRewards, rewardId],
      };
    });
  }, []);

  const addFocusPoints = useCallback((minutes: number) => {
    setState((s) => {
      const pts = Math.floor(minutes / 5) * 3;
      return addPoints(s, pts, `Focus: ${minutes}min session`);
    });
  }, []);

  const getTasksForDate = useCallback(
    (date: string) => {
      return snap.tasks.filter((t) => {
        if (t.date === date) return true;
        if (!t.recurring) return false;
        const taskDate = new Date(t.date);
        const targetDate = new Date(date);
        if (targetDate < taskDate) return false;
        if (t.recurring === "daily") return true;
        if (t.recurring === "weekdays") {
          const day = targetDate.getDay();
          return day > 0 && day < 6;
        }
        if (t.recurring === "weekly") {
          return taskDate.getDay() === targetDate.getDay();
        }
        return false;
      });
    },
    [snap.tasks]
  );

  return {
    ...snap,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    setFocusTask,
    addReflection,
    unlockAchievement,
    setBreakReminder,
    getTasksForDate,
    claimDailyBonus,
    claimReward,
    addFocusPoints,
  };
}

// ── Achievements data ──────────────────────────────────
export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-bloom", titleEn: "First Bloom", titleAr: "\u0623\u0648\u0644 \u0632\u0647\u0631\u0629", descEn: "Complete your first task", descAr: "\u0623\u0643\u0645\u0644 \u0623\u0648\u0644 \u0645\u0647\u0645\u0629", icon: "flower", pointsReward: 15, unlockedAt: null },
  { id: "garden-starter", titleEn: "Garden Starter", titleAr: "\u0628\u062f\u0627\u064a\u0629 \u0627\u0644\u062d\u062f\u064a\u0642\u0629", descEn: "Complete 5 tasks", descAr: "\u0623\u0643\u0645\u0644 5 \u0645\u0647\u0627\u0645", icon: "sprout", pointsReward: 25, unlockedAt: null },
  { id: "steady-grower", titleEn: "Steady Grower", titleAr: "\u0646\u0627\u0645\u064a \u062b\u0627\u0628\u062a", descEn: "Reach a 3-day streak", descAr: "\u062d\u0642\u0642 3 \u0623\u064a\u0627\u0645 \u0645\u062a\u062a\u0627\u0644\u064a\u0629", icon: "leaf", pointsReward: 30, unlockedAt: null },
  { id: "bloom-master", titleEn: "Bloom Master", titleAr: "\u0633\u064a\u062f \u0627\u0644\u062a\u0641\u062a\u062d", descEn: "Complete 25 tasks", descAr: "\u0623\u0643\u0645\u0644 25 \u0645\u0647\u0645\u0629", icon: "tree", pointsReward: 50, unlockedAt: null },
  { id: "hour-power", titleEn: "Hour Power", titleAr: "\u0642\u0648\u0629 \u0627\u0644\u0633\u0627\u0639\u0629", descEn: "Study for 60 minutes total", descAr: "\u0627\u062f\u0631\u0633 60 \u062f\u0642\u064a\u0642\u0629", icon: "clock", pointsReward: 20, unlockedAt: null },
  { id: "deep-roots", titleEn: "Deep Roots", titleAr: "\u062c\u0630\u0648\u0631 \u0639\u0645\u064a\u0642\u0629", descEn: "Reach a 7-day streak", descAr: "\u062d\u0642\u0642 7 \u0623\u064a\u0627\u0645 \u0645\u062a\u062a\u0627\u0644\u064a\u0629", icon: "mountain", pointsReward: 75, unlockedAt: null },
  { id: "sunrise-scholar", titleEn: "Sunrise Scholar", titleAr: "\u0637\u0627\u0644\u0628 \u0627\u0644\u0641\u062c\u0631", descEn: "Complete a task before 9 AM", descAr: "\u0623\u0643\u0645\u0644 \u0645\u0647\u0645\u0629 \u0642\u0628\u0644 9 \u0635\u0628\u0627\u062d\u064b\u0627", icon: "sunrise", pointsReward: 20, unlockedAt: null },
  { id: "night-owl", titleEn: "Night Owl", titleAr: "\u0628\u0648\u0645\u0629 \u0627\u0644\u0644\u064a\u0644", descEn: "Complete a task after 9 PM", descAr: "\u0623\u0643\u0645\u0644 \u0645\u0647\u0645\u0629 \u0628\u0639\u062f 9 \u0645\u0633\u0627\u0621\u064b", icon: "moon", pointsReward: 20, unlockedAt: null },
  { id: "reflective-soul", titleEn: "Reflective Soul", titleAr: "\u0631\u0648\u062d \u0645\u062a\u0623\u0645\u0644\u0629", descEn: "Write 3 reflections", descAr: "\u0627\u0643\u062a\u0628 3 \u062a\u0623\u0645\u0644\u0627\u062a", icon: "journal", pointsReward: 30, unlockedAt: null },
  { id: "century", titleEn: "Century Garden", titleAr: "\u062d\u062f\u064a\u0642\u0629 \u0627\u0644\u0645\u0626\u0629", descEn: "Complete 100 tasks", descAr: "\u0623\u0643\u0645\u0644 100 \u0645\u0647\u0645\u0629", icon: "garden", pointsReward: 200, unlockedAt: null },
  { id: "focus-champion", titleEn: "Focus Champion", titleAr: "\u0628\u0637\u0644 \u0627\u0644\u062a\u0631\u0643\u064a\u0632", descEn: "Complete 10 focus sessions", descAr: "\u0623\u0643\u0645\u0644 10 \u062c\u0644\u0633\u0627\u062a \u062a\u0631\u0643\u064a\u0632", icon: "focus", pointsReward: 40, unlockedAt: null },
  { id: "point-collector", titleEn: "Point Collector", titleAr: "\u062c\u0627\u0645\u0639 \u0627\u0644\u0646\u0642\u0627\u0637", descEn: "Earn 500 total points", descAr: "\u0627\u062c\u0645\u0639 500 \u0646\u0642\u0637\u0629", icon: "star", pointsReward: 50, unlockedAt: null },
];

export const REWARDS: Reward[] = [
  { id: "golden-petals", titleEn: "Golden Petals", titleAr: "\u0628\u062a\u0644\u0627\u062a \u0630\u0647\u0628\u064a\u0629", descEn: "Unlock golden flower petals", descAr: "\u0627\u0641\u062a\u062d \u0628\u062a\u0644\u0627\u062a \u0630\u0647\u0628\u064a\u0629", cost: 50, icon: "sparkle", type: "badge" },
  { id: "rainbow-garden", titleEn: "Rainbow Garden", titleAr: "\u062d\u062f\u064a\u0642\u0629 \u0642\u0648\u0633 \u0642\u0632\u062d", descEn: "Add rainbow colors to your garden", descAr: "\u0623\u0636\u0641 \u0623\u0644\u0648\u0627\u0646 \u0642\u0648\u0633 \u0642\u0632\u062d", cost: 100, icon: "palette", type: "theme" },
  { id: "crystal-flower", titleEn: "Crystal Flower", titleAr: "\u0632\u0647\u0631\u0629 \u0643\u0631\u064a\u0633\u062a\u0627\u0644\u064a\u0629", descEn: "Unlock crystal flower type", descAr: "\u0627\u0641\u062a\u062d \u0632\u0647\u0631\u0629 \u0643\u0631\u064a\u0633\u062a\u0627\u0644\u064a\u0629", cost: 150, icon: "diamond", type: "badge" },
  { id: "night-sky", titleEn: "Night Sky Theme", titleAr: "\u0645\u0648\u0636\u0648\u0639 \u0633\u0645\u0627\u0621 \u0627\u0644\u0644\u064a\u0644", descEn: "Unlock starry night theme", descAr: "\u0627\u0641\u062a\u062d \u0645\u0648\u0636\u0648\u0639 \u0633\u0645\u0627\u0621 \u0627\u0644\u0644\u064a\u0644", cost: 200, icon: "moon", type: "theme" },
  { id: "zen-garden", titleEn: "Zen Garden", titleAr: "\u062d\u062f\u064a\u0642\u0629 \u0632\u0646", descEn: "Unlock zen garden visualization", descAr: "\u0627\u0641\u062a\u062d \u062d\u062f\u064a\u0642\u0629 \u0632\u0646", cost: 300, icon: "leaf", type: "feature" },
  { id: "double-points", titleEn: "Double Points Day", titleAr: "\u064a\u0648\u0645 \u0646\u0642\u0627\u0637 \u0645\u0636\u0627\u0639\u0641\u0629", descEn: "Earn double points for one day", descAr: "\u0627\u0643\u0633\u0628 \u0646\u0642\u0627\u0637 \u0645\u0636\u0627\u0639\u0641\u0629 \u0644\u064a\u0648\u0645", cost: 75, icon: "star", type: "feature" },
];

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  study: "bg-primary/15 text-primary border-primary/25",
  revision: "bg-bloom/15 text-bloom-foreground border-bloom/25",
  reading: "bg-sun/15 text-sun-foreground border-sun/25",
  break: "bg-success/15 text-foreground border-success/25",
  exercise: "bg-chart-4/15 text-foreground border-chart-4/25",
  creative: "bg-moon/15 text-foreground border-moon/25",
  other: "bg-muted text-muted-foreground border-border",
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-sun/15 text-sun-foreground",
  high: "bg-accent/15 text-accent-foreground",
};
