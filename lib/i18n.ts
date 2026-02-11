"use client";

import { useSyncExternalStore, useCallback } from "react";

export type Locale = "en" | "ar";

const translations = {
  en: {
    // App
    appName: "BloomTime",
    appTagline: "Where time grows, not runs away",
    // Nav
    home: "Home",
    calendar: "Calendar",
    focus: "Focus",
    progress: "Progress",
    settings: "Settings",
    // Stats
    dayStreak: "Day Streak",
    totalHours: "Total Hours",
    blooms: "Blooms",
    points: "Points",
    level: "Level",
    // Home
    todaysGarden: "Today's Garden",
    gardenEmpty: "Your garden is empty today. Plant your first task to start growing.",
    plantATask: "Plant a Task",
    newTask: "New Task",
    viewAll: "View all",
    tasks: "tasks",
    quickActions: "Quick Actions",
    viewSchedule: "View schedule",
    focusMode: "Focus Mode",
    deepStudy: "Deep study",
    rewards: "Rewards",
    viewRewards: "View rewards",
    // Calendar
    today: "Today",
    noTasksPlanted: "No tasks planted for this day yet.",
    // Task Dialog
    plantNewTask: "Plant a New Task",
    whatWorking: "What are you working on?",
    category: "Category",
    duration: "Duration (min)",
    startTime: "Start Time",
    repeat: "Repeat",
    oneTime: "One-time",
    daily: "Daily",
    weekdays: "Weekdays",
    weekly: "Weekly",
    plantThisTask: "Plant This Task",
    priority: "Priority",
    low: "Low",
    medium: "Medium",
    high: "High",
    notes: "Notes",
    addNotes: "Add notes or details...",
    // Categories
    study: "Study",
    revision: "Revision",
    reading: "Reading",
    break: "Break",
    exercise: "Exercise",
    creative: "Creative",
    other: "Other",
    // Focus
    focusTitle: "Focus Mode",
    chooseFocusTask: "Choose a task to focus on, or start a free session.",
    freeSession: "Free Focus (25 min)",
    start: "Start",
    pause: "Pause",
    resume: "Resume",
    done: "Done",
    newSession: "New Session",
    reset: "Reset",
    minutesRemaining: "minutes remaining",
    minuteRemaining: "minute remaining",
    sessionComplete: "Session complete! Your flower is blooming.",
    takingBreak: "Taking a break...",
    focusTip: "Your flower is gently blooming. Stay present and focused.",
    breakSuggestion: "Time for a gentle break?",
    breakDescription: "Stretch, breathe, and come back refreshed.",
    takeBreak: "Take a break",
    // Progress
    yourGrowth: "Your Growth",
    streakTitle: "Day Streak",
    categoryBreakdown: "Category Breakdown",
    achievementGarden: "Achievement Garden",
    yourGarden: "Your Garden",
    moreBloomsInGarden: "more blooms in your garden",
    gardenQuietProgress: "Complete tasks to grow your garden.",
    // Points & Rewards
    pointsEarned: "Points Earned",
    dailyBonus: "Daily Bonus",
    weeklyGoal: "Weekly Goal",
    rewardShop: "Reward Shop",
    unlocked: "Unlocked",
    locked: "Locked",
    claim: "Claim",
    claimed: "Claimed",
    levelUp: "Level Up!",
    currentLevel: "Current Level",
    nextLevel: "Next Level",
    pointsToNext: "points to next level",
    taskComplete: "Task Complete",
    streakBonus: "Streak Bonus",
    focusBonus: "Focus Session Bonus",
    perfectDay: "Perfect Day Bonus",
    // Settings
    settingsTitle: "Settings & Reflections",
    appearance: "Appearance",
    light: "Light",
    dark: "Dark",
    brightEnergetic: "Bright & Energetic",
    calmRelaxing: "Calm & Relaxing",
    breakReminders: "Break Reminders",
    breakRemindersDesc: "Get a gentle reminder to take a break during focus sessions.",
    remindAfter: "Remind after",
    minutes: "minutes",
    off: "Off",
    notifications: "Notifications",
    notificationsDesc: "Gentle reminders to help you stay on track.",
    enableSoft: "Enable soft notifications",
    language: "Language",
    languageDesc: "Choose your preferred language.",
    // Reflection
    endOfDayReflection: "End-of-Day Reflection",
    reflectionDesc: "Take a moment to reflect on your day.",
    howFeeling: "How are you feeling?",
    todaysWins: "Today's wins (big or small)",
    anyThoughts: "Any thoughts or feelings?",
    reflectionPlaceholder: "How did today go? What are you grateful for?",
    saveReflection: "Save Reflection",
    reflectionSaved: "Reflection saved. Thank you for being thoughtful.",
    // Moods
    tough: "Tough",
    okay: "Okay",
    good: "Good",
    great: "Great",
    amazing: "Amazing",
    // Social
    studyBuddies: "Study Buddies",
    studyBuddiesDesc: "Share your garden with friends and study together.",
    inviteFriends: "Invite friends",
    comingSoon: "Coming soon - study together virtually",
    aboutBloomTime: "About BloomTime",
    aboutDesc: "BloomTime was made for students who want to study in a calm, supportive way.",
    // Tabs
    settingsTab: "Settings",
    reflectTab: "Reflect",
    socialTab: "Social",
    rewardsTab: "Rewards",
    // Gentle Suggestions
    gentleSuggestions: "Gentle Suggestions",
    // Motivational
    motivational: [
      "Every petal counts. You are growing beautifully.",
      "Small steps still move you forward.",
      "Your garden of knowledge is blooming.",
      "Rest is part of growth. Be gentle with yourself.",
      "You showed up today, and that matters.",
      "Progress is not always visible, but it is always happening.",
      "Like a flower, you bloom at your own pace.",
      "The best time to start was yesterday. The next best time is now.",
      "Consistency is the water that helps your garden grow.",
      "You are doing better than you think.",
      "Even on cloudy days, the sun is still there.",
      "Your effort today is tomorrow's harvest.",
    ],
    taskPlanted: "Task planted! Your flower is ready to bloom.",
    beautifully: "Beautifully done! Your flower is in full bloom.",
  },
  ar: {
    appName: "BloomTime",
    appTagline: "\u0627\u0644\u0648\u0642\u062a \u064a\u0646\u0645\u0648\u060c \u0644\u0627 \u064a\u0647\u0631\u0628",
    home: "\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629",
    calendar: "\u0627\u0644\u062a\u0642\u0648\u064a\u0645",
    focus: "\u0627\u0644\u062a\u0631\u0643\u064a\u0632",
    progress: "\u0627\u0644\u062a\u0642\u062f\u0645",
    settings: "\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a",
    dayStreak: "\u0623\u064a\u0627\u0645 \u0645\u062a\u062a\u0627\u0644\u064a\u0629",
    totalHours: "\u0633\u0627\u0639\u0627\u062a \u0627\u0644\u062f\u0631\u0627\u0633\u0629",
    blooms: "\u0627\u0644\u0632\u0647\u0648\u0631",
    points: "\u0627\u0644\u0646\u0642\u0627\u0637",
    level: "\u0627\u0644\u0645\u0633\u062a\u0648\u0649",
    todaysGarden: "\u062d\u062f\u064a\u0642\u0629 \u0627\u0644\u064a\u0648\u0645",
    gardenEmpty: "\u062d\u062f\u064a\u0642\u062a\u0643 \u0641\u0627\u0631\u063a\u0629 \u0627\u0644\u064a\u0648\u0645. \u0627\u0632\u0631\u0639 \u0623\u0648\u0644 \u0645\u0647\u0645\u0629 \u0644\u062a\u0628\u062f\u0623 \u0627\u0644\u0646\u0645\u0648.",
    plantATask: "\u0627\u0632\u0631\u0639 \u0645\u0647\u0645\u0629",
    newTask: "\u0645\u0647\u0645\u0629 \u062c\u062f\u064a\u062f\u0629",
    viewAll: "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644",
    tasks: "\u0645\u0647\u0627\u0645",
    quickActions: "\u0625\u062c\u0631\u0627\u0621\u0627\u062a \u0633\u0631\u064a\u0639\u0629",
    viewSchedule: "\u0639\u0631\u0636 \u0627\u0644\u062c\u062f\u0648\u0644",
    focusMode: "\u0648\u0636\u0639 \u0627\u0644\u062a\u0631\u0643\u064a\u0632",
    deepStudy: "\u062f\u0631\u0627\u0633\u0629 \u0639\u0645\u064a\u0642\u0629",
    rewards: "\u0627\u0644\u0645\u0643\u0627\u0641\u0622\u062a",
    viewRewards: "\u0639\u0631\u0636 \u0627\u0644\u0645\u0643\u0627\u0641\u0622\u062a",
    today: "\u0627\u0644\u064a\u0648\u0645",
    noTasksPlanted: "\u0644\u0627 \u062a\u0648\u062c\u062f \u0645\u0647\u0627\u0645 \u0645\u0632\u0631\u0648\u0639\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u064a\u0648\u0645 \u0628\u0639\u062f.",
    plantNewTask: "\u0627\u0632\u0631\u0639 \u0645\u0647\u0645\u0629 \u062c\u062f\u064a\u062f\u0629",
    whatWorking: "\u0645\u0627\u0630\u0627 \u0633\u062a\u0639\u0645\u0644 \u0639\u0644\u064a\u0647\u061f",
    category: "\u0627\u0644\u0641\u0626\u0629",
    duration: "\u0627\u0644\u0645\u062f\u0629 (\u062f\u0642\u064a\u0642\u0629)",
    startTime: "\u0648\u0642\u062a \u0627\u0644\u0628\u062f\u0621",
    repeat: "\u0627\u0644\u062a\u0643\u0631\u0627\u0631",
    oneTime: "\u0645\u0631\u0629 \u0648\u0627\u062d\u062f\u0629",
    daily: "\u064a\u0648\u0645\u064a",
    weekdays: "\u0623\u064a\u0627\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639",
    weekly: "\u0623\u0633\u0628\u0648\u0639\u064a",
    plantThisTask: "\u0627\u0632\u0631\u0639 \u0647\u0630\u0647 \u0627\u0644\u0645\u0647\u0645\u0629",
    priority: "\u0627\u0644\u0623\u0648\u0644\u0648\u064a\u0629",
    low: "\u0645\u0646\u062e\u0641\u0636\u0629",
    medium: "\u0645\u062a\u0648\u0633\u0637\u0629",
    high: "\u0639\u0627\u0644\u064a\u0629",
    notes: "\u0645\u0644\u0627\u062d\u0638\u0627\u062a",
    addNotes: "\u0623\u0636\u0641 \u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0623\u0648 \u062a\u0641\u0627\u0635\u064a\u0644...",
    study: "\u062f\u0631\u0627\u0633\u0629",
    revision: "\u0645\u0631\u0627\u062c\u0639\u0629",
    reading: "\u0642\u0631\u0627\u0621\u0629",
    break: "\u0627\u0633\u062a\u0631\u0627\u062d\u0629",
    exercise: "\u0631\u064a\u0627\u0636\u0629",
    creative: "\u0625\u0628\u062f\u0627\u0639",
    other: "\u0623\u062e\u0631\u0649",
    focusTitle: "\u0648\u0636\u0639 \u0627\u0644\u062a\u0631\u0643\u064a\u0632",
    chooseFocusTask: "\u0627\u062e\u062a\u0631 \u0645\u0647\u0645\u0629 \u0644\u0644\u062a\u0631\u0643\u064a\u0632\u060c \u0623\u0648 \u0627\u0628\u062f\u0623 \u062c\u0644\u0633\u0629 \u062d\u0631\u0629.",
    freeSession: "\u062a\u0631\u0643\u064a\u0632 \u062d\u0631 (25 \u062f\u0642\u064a\u0642\u0629)",
    start: "\u0627\u0628\u062f\u0623",
    pause: "\u0625\u064a\u0642\u0627\u0641",
    resume: "\u0627\u0633\u062a\u0645\u0631\u0627\u0631",
    done: "\u062a\u0645",
    newSession: "\u062c\u0644\u0633\u0629 \u062c\u062f\u064a\u062f\u0629",
    reset: "\u0625\u0639\u0627\u062f\u0629",
    minutesRemaining: "\u062f\u0642\u0627\u0626\u0642 \u0645\u062a\u0628\u0642\u064a\u0629",
    minuteRemaining: "\u062f\u0642\u064a\u0642\u0629 \u0645\u062a\u0628\u0642\u064a\u0629",
    sessionComplete: "\u0627\u0643\u062a\u0645\u0644\u062a \u0627\u0644\u062c\u0644\u0633\u0629! \u0632\u0647\u0631\u062a\u0643 \u062a\u062a\u0641\u062a\u062d.",
    takingBreak: "\u0648\u0642\u062a \u0627\u0633\u062a\u0631\u0627\u062d\u0629...",
    focusTip: "\u0632\u0647\u0631\u062a\u0643 \u062a\u062a\u0641\u062a\u062d \u0628\u0631\u0641\u0642. \u0627\u0628\u0642 \u062d\u0627\u0636\u0631\u064b\u0627 \u0648\u0645\u0631\u0643\u0632\u064b\u0627.",
    breakSuggestion: "\u0648\u0642\u062a \u0644\u0627\u0633\u062a\u0631\u0627\u062d\u0629 \u0644\u0637\u064a\u0641\u0629\u061f",
    breakDescription: "\u062a\u0645\u062f\u062f\u060c \u062a\u0646\u0641\u0633\u060c \u0648\u0639\u062f \u0645\u0646\u062a\u0639\u0634\u064b\u0627.",
    takeBreak: "\u062e\u0630 \u0627\u0633\u062a\u0631\u0627\u062d\u0629",
    yourGrowth: "\u0646\u0645\u0648\u0651\u0643",
    streakTitle: "\u0623\u064a\u0627\u0645 \u0645\u062a\u062a\u0627\u0644\u064a\u0629",
    categoryBreakdown: "\u062a\u0648\u0632\u064a\u0639 \u0627\u0644\u0641\u0626\u0627\u062a",
    achievementGarden: "\u062d\u062f\u064a\u0642\u0629 \u0627\u0644\u0625\u0646\u062c\u0627\u0632\u0627\u062a",
    yourGarden: "\u062d\u062f\u064a\u0642\u062a\u0643",
    moreBloomsInGarden: "\u0632\u0647\u0648\u0631 \u0625\u0636\u0627\u0641\u064a\u0629 \u0641\u064a \u062d\u062f\u064a\u0642\u062a\u0643",
    gardenQuietProgress: "\u0623\u0643\u0645\u0644 \u0627\u0644\u0645\u0647\u0627\u0645 \u0644\u062a\u0646\u0645\u064a\u0629 \u062d\u062f\u064a\u0642\u062a\u0643.",
    pointsEarned: "\u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u0643\u062a\u0633\u0628\u0629",
    dailyBonus: "\u0645\u0643\u0627\u0641\u0623\u0629 \u064a\u0648\u0645\u064a\u0629",
    weeklyGoal: "\u0647\u062f\u0641 \u0623\u0633\u0628\u0648\u0639\u064a",
    rewardShop: "\u0645\u062a\u062c\u0631 \u0627\u0644\u0645\u0643\u0627\u0641\u0622\u062a",
    unlocked: "\u0645\u0641\u062a\u0648\u062d",
    locked: "\u0645\u063a\u0644\u0642",
    claim: "\u0627\u0637\u0644\u0628",
    claimed: "\u062a\u0645 \u0627\u0644\u0637\u0644\u0628",
    levelUp: "\u0627\u0631\u062a\u0642\u064a\u062a!",
    currentLevel: "\u0627\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u062d\u0627\u0644\u064a",
    nextLevel: "\u0627\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u062a\u0627\u0644\u064a",
    pointsToNext: "\u0646\u0642\u0627\u0637 \u0644\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u062a\u0627\u0644\u064a",
    taskComplete: "\u0625\u0643\u0645\u0627\u0644 \u0645\u0647\u0645\u0629",
    streakBonus: "\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u062a\u062a\u0627\u0628\u0639",
    focusBonus: "\u0645\u0643\u0627\u0641\u0623\u0629 \u062c\u0644\u0633\u0629 \u0627\u0644\u062a\u0631\u0643\u064a\u0632",
    perfectDay: "\u0645\u0643\u0627\u0641\u0623\u0629 \u064a\u0648\u0645 \u0645\u062b\u0627\u0644\u064a",
    settingsTitle: "\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0648\u0627\u0644\u062a\u0623\u0645\u0644\u0627\u062a",
    appearance: "\u0627\u0644\u0645\u0638\u0647\u0631",
    light: "\u0641\u0627\u062a\u062d",
    dark: "\u062f\u0627\u0643\u0646",
    brightEnergetic: "\u0645\u0634\u0631\u0642 \u0648\u0645\u0646\u0639\u0634",
    calmRelaxing: "\u0647\u0627\u062f\u0626 \u0648\u0645\u0631\u064a\u062d",
    breakReminders: "\u062a\u0630\u0643\u064a\u0631 \u0627\u0644\u0627\u0633\u062a\u0631\u0627\u062d\u0629",
    breakRemindersDesc: "\u062a\u0630\u0643\u064a\u0631 \u0644\u0637\u064a\u0641 \u0644\u0644\u0627\u0633\u062a\u0631\u0627\u062d\u0629 \u0623\u062b\u0646\u0627\u0621 \u062c\u0644\u0633\u0627\u062a \u0627\u0644\u062a\u0631\u0643\u064a\u0632.",
    remindAfter: "\u062a\u0630\u0643\u064a\u0631 \u0628\u0639\u062f",
    minutes: "\u062f\u0642\u0627\u0626\u0642",
    off: "\u0645\u063a\u0644\u0642",
    notifications: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062a",
    notificationsDesc: "\u062a\u0630\u0643\u064a\u0631\u0627\u062a \u0644\u0637\u064a\u0641\u0629 \u0644\u0644\u0628\u0642\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0631.",
    enableSoft: "\u062a\u0641\u0639\u064a\u0644 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062a \u0627\u0644\u0644\u0637\u064a\u0641\u0629",
    language: "\u0627\u0644\u0644\u063a\u0629",
    languageDesc: "\u0627\u062e\u062a\u0631 \u0644\u063a\u062a\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629.",
    endOfDayReflection: "\u062a\u0623\u0645\u0644 \u0646\u0647\u0627\u064a\u0629 \u0627\u0644\u064a\u0648\u0645",
    reflectionDesc: "\u062e\u0630 \u0644\u062d\u0638\u0629 \u0644\u0644\u062a\u0623\u0645\u0644 \u0641\u064a \u064a\u0648\u0645\u0643.",
    howFeeling: "\u0643\u064a\u0641 \u062a\u0634\u0639\u0631\u061f",
    todaysWins: "\u0625\u0646\u062c\u0627\u0632\u0627\u062a \u0627\u0644\u064a\u0648\u0645 (\u0643\u0628\u064a\u0631\u0629 \u0623\u0648 \u0635\u063a\u064a\u0631\u0629)",
    anyThoughts: "\u0623\u064a \u0623\u0641\u0643\u0627\u0631 \u0623\u0648 \u0645\u0634\u0627\u0639\u0631\u061f",
    reflectionPlaceholder: "\u0643\u064a\u0641 \u0643\u0627\u0646 \u064a\u0648\u0645\u0643\u061f \u0645\u0627\u0630\u0627 \u062a\u0634\u0643\u0631 \u0639\u0644\u064a\u0647\u061f",
    saveReflection: "\u062d\u0641\u0638 \u0627\u0644\u062a\u0623\u0645\u0644",
    reflectionSaved: "\u062a\u0645 \u062d\u0641\u0638 \u0627\u0644\u062a\u0623\u0645\u0644. \u0634\u0643\u0631\u064b\u0627 \u0644\u062a\u0641\u0643\u064a\u0631\u0643.",
    tough: "\u0635\u0639\u0628",
    okay: "\u0645\u0642\u0628\u0648\u0644",
    good: "\u062c\u064a\u062f",
    great: "\u0631\u0627\u0626\u0639",
    amazing: "\u0645\u0630\u0647\u0644",
    studyBuddies: "\u0631\u0641\u0627\u0642 \u0627\u0644\u062f\u0631\u0627\u0633\u0629",
    studyBuddiesDesc: "\u0634\u0627\u0631\u0643 \u062d\u062f\u064a\u0642\u062a\u0643 \u0645\u0639 \u0627\u0644\u0623\u0635\u062f\u0642\u0627\u0621.",
    inviteFriends: "\u062f\u0639\u0648\u0629 \u0627\u0644\u0623\u0635\u062f\u0642\u0627\u0621",
    comingSoon: "\u0642\u0631\u064a\u0628\u064b\u0627 - \u0627\u062f\u0631\u0633\u0648\u0627 \u0645\u0639\u064b\u0627",
    aboutBloomTime: "\u0639\u0646 BloomTime",
    aboutDesc: "BloomTime \u0635\u064f\u0646\u0639 \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0630\u064a\u0646 \u064a\u0631\u064a\u062f\u0648\u0646 \u0627\u0644\u062f\u0631\u0627\u0633\u0629 \u0628\u0647\u062f\u0648\u0621.",
    settingsTab: "\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a",
    reflectTab: "\u062a\u0623\u0645\u0644",
    socialTab: "\u0627\u062c\u062a\u0645\u0627\u0639\u064a",
    rewardsTab: "\u0645\u0643\u0627\u0641\u0622\u062a",
    gentleSuggestions: "\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a \u0644\u0637\u064a\u0641\u0629",
    motivational: [
      "\u0643\u0644 \u0648\u0631\u0642\u0629 \u062a\u0647\u0645. \u0623\u0646\u062a \u062a\u0646\u0645\u0648 \u0628\u062c\u0645\u0627\u0644.",
      "\u0627\u0644\u062e\u0637\u0648\u0627\u062a \u0627\u0644\u0635\u063a\u064a\u0631\u0629 \u0644\u0627 \u062a\u0632\u0627\u0644 \u062a\u062f\u0641\u0639\u0643 \u0644\u0644\u0623\u0645\u0627\u0645.",
      "\u062d\u062f\u064a\u0642\u0629 \u0645\u0639\u0631\u0641\u062a\u0643 \u062a\u062a\u0641\u062a\u062d.",
      "\u0627\u0644\u0631\u0627\u062d\u0629 \u062c\u0632\u0621 \u0645\u0646 \u0627\u0644\u0646\u0645\u0648. \u0643\u0646 \u0644\u0637\u064a\u0641\u064b\u0627 \u0645\u0639 \u0646\u0641\u0633\u0643.",
      "\u0644\u0642\u062f \u062d\u0636\u0631\u062a \u0627\u0644\u064a\u0648\u0645\u060c \u0648\u0647\u0630\u0627 \u064a\u0647\u0645.",
      "\u0627\u0644\u062a\u0642\u062f\u0645 \u0644\u064a\u0633 \u062f\u0627\u0626\u0645\u064b\u0627 \u0645\u0631\u0626\u064a\u064b\u0627\u060c \u0644\u0643\u0646\u0647 \u064a\u062d\u062f\u062b \u062f\u0627\u0626\u0645\u064b\u0627.",
      "\u0645\u062b\u0644 \u0627\u0644\u0632\u0647\u0631\u0629\u060c \u0623\u0646\u062a \u062a\u062a\u0641\u062a\u062d \u0628\u0648\u062a\u064a\u0631\u062a\u0643 \u0627\u0644\u062e\u0627\u0635\u0629.",
      "\u0623\u0641\u0636\u0644 \u0648\u0642\u062a \u0644\u0644\u0628\u062f\u0621 \u0643\u0627\u0646 \u0627\u0644\u0628\u0627\u0631\u062d\u0629. \u0627\u0644\u0648\u0642\u062a \u0627\u0644\u062a\u0627\u0644\u064a \u0647\u0648 \u0627\u0644\u0622\u0646.",
      "\u0627\u0644\u0627\u0633\u062a\u0645\u0631\u0627\u0631\u064a\u0629 \u0647\u064a \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0630\u064a \u064a\u0633\u0642\u064a \u062d\u062f\u064a\u0642\u062a\u0643.",
      "\u0623\u0646\u062a \u062a\u0628\u0644\u064a \u0623\u0641\u0636\u0644 \u0645\u0645\u0627 \u062a\u0638\u0646.",
      "\u062d\u062a\u0649 \u0641\u064a \u0627\u0644\u0623\u064a\u0627\u0645 \u0627\u0644\u063a\u0627\u0626\u0645\u0629\u060c \u0627\u0644\u0634\u0645\u0633 \u0645\u0648\u062c\u0648\u062f\u0629.",
      "\u062c\u0647\u062f\u0643 \u0627\u0644\u064a\u0648\u0645 \u0647\u0648 \u062d\u0635\u0627\u062f \u0627\u0644\u063a\u062f.",
    ],
    taskPlanted: "\u062a\u0645\u062a \u0632\u0631\u0627\u0639\u0629 \u0627\u0644\u0645\u0647\u0645\u0629! \u0632\u0647\u0631\u062a\u0643 \u062c\u0627\u0647\u0632\u0629 \u0644\u0644\u062a\u0641\u062a\u062d.",
    beautifully: "\u0623\u062d\u0633\u0646\u062a! \u0632\u0647\u0631\u062a\u0643 \u0641\u064a \u0623\u0648\u062c \u062a\u0641\u062a\u062d\u0647\u0627.",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

// --- Locale store ---
let currentLocale: Locale = "en";
const localeListeners = new Set<() => void>();

function emitLocaleChange() {
  for (const l of localeListeners) l();
}

function loadLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = localStorage.getItem("bloomtime-locale");
    if (saved === "ar" || saved === "en") return saved;
  } catch {}
  return "en";
}

if (typeof window !== "undefined") {
  currentLocale = loadLocale();
}

export function useLocale() {
  const locale = useSyncExternalStore(
    (listener) => {
      localeListeners.add(listener);
      return () => localeListeners.delete(listener);
    },
    () => currentLocale,
    () => "en" as Locale
  );

  const setLocale = useCallback((newLocale: Locale) => {
    currentLocale = newLocale;
    if (typeof window !== "undefined") {
      localStorage.setItem("bloomtime-locale", newLocale);
      document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = newLocale;
    }
    emitLocaleChange();
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => {
      const val = translations[locale]?.[key] ?? translations.en[key];
      if (Array.isArray(val)) return val[Math.floor(Math.random() * val.length)];
      return val as string;
    },
    [locale]
  );

  const tArray = useCallback(
    (key: TranslationKey): string[] => {
      const val = translations[locale]?.[key] ?? translations.en[key];
      if (Array.isArray(val)) return val as string[];
      return [val as string];
    },
    [locale]
  );

  const isRTL = locale === "ar";

  return { locale, setLocale, t, tArray, isRTL };
}
