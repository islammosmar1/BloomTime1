"use client";

import React, { useMemo, useEffect } from "react";
import { Navigation, PageShell } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flower } from "@/components/bloom/flower";
import {
  useStore,
  ACHIEVEMENTS,
  REWARDS,
  getLevelInfo,
  type TaskCategory,
} from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  Flame,
  Clock,
  Trophy,
  TrendingUp,
  Flower2,
  Sprout,
  Leaf,
  TreePine,
  Mountain,
  Sunrise,
  Moon,
  BookOpen,
  GalleryVerticalEnd,
  Lock,
  Star,
  Zap,
  Gift,
  Target,
  Sparkles,
  Diamond,
  Palette,
  Check,
} from "lucide-react";

const ACHIEVEMENT_ICONS: Record<string, React.ElementType> = {
  flower: Flower2,
  sprout: Sprout,
  leaf: Leaf,
  tree: TreePine,
  clock: Clock,
  mountain: Mountain,
  sunrise: Sunrise,
  moon: Moon,
  journal: BookOpen,
  garden: GalleryVerticalEnd,
  focus: Target,
  star: Star,
};

const REWARD_ICONS: Record<string, React.ElementType> = {
  sparkle: Sparkles,
  palette: Palette,
  diamond: Diamond,
  moon: Moon,
  leaf: Leaf,
  star: Star,
};

function StatCard({
  icon: Icon,
  value,
  label,
  accent,
}: {
  icon: React.ElementType;
  value: string | number;
  label: string;
  accent?: string;
}) {
  return (
    <Card className="flex flex-col items-center gap-1.5 p-3 bg-card">
      <Icon className={cn("w-5 h-5", accent || "text-primary")} />
      <span className="text-xl font-bold text-foreground">{value}</span>
      <span className="text-[10px] text-muted-foreground text-center leading-none">
        {label}
      </span>
    </Card>
  );
}

function LevelDisplay() {
  const { level, totalPointsEarned, points } = useStore();
  const { t, locale } = useLocale();
  const currentInfo = getLevelInfo(level);
  const nextInfo = getLevelInfo(level + 1);
  const progress = Math.min(
    (totalPointsEarned / nextInfo.pointsNeeded) * 100,
    100
  );

  return (
    <Card className="p-4 bg-card">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sun/20 to-primary/20 flex items-center justify-center">
          <span className="text-xl font-bold text-foreground">{level}</span>
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">
            {locale === "ar" ? currentInfo.title.ar : currentInfo.title.en}
          </p>
          <p className="text-xs text-muted-foreground">
            {totalPointsEarned} / {nextInfo.pointsNeeded} {t("pointsToNext")}
          </p>
        </div>
        <div className="flex items-center gap-1 px-3 py-1.5 bg-sun/10 rounded-full">
          <Star className="w-3.5 h-3.5 text-sun" />
          <span className="text-sm font-bold text-sun">{points}</span>
        </div>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-sun/60 to-sun rounded-full transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>
    </Card>
  );
}

function StreakDisplay({ streak }: { streak: number }) {
  const { t } = useLocale();
  const last7 = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const dayName = d.toLocaleDateString("en", { weekday: "short" });
      days.push({ dayName, active: i < streak });
    }
    return days;
  }, [streak]);

  return (
    <Card className="p-4 bg-card">
      <div className="flex items-center gap-2 mb-3">
        <Flame className="w-5 h-5 text-accent" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          {streak} {t("streakTitle")}
        </h3>
      </div>
      <div className="flex items-center justify-between">
        {last7.map((day, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center transition-all",
                day.active
                  ? "bg-primary/15"
                  : "bg-muted"
              )}
            >
              {day.active ? (
                <Flower type={i % 8} size="sm" petalsRemaining={8} />
              ) : (
                <div className="w-2 h-2 rounded-full bg-muted-foreground/25" />
              )}
            </div>
            <span className="text-[10px] text-muted-foreground">
              {day.dayName}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CategoryBreakdown({
  tasks,
}: {
  tasks: { category: TaskCategory; completed: boolean }[];
}) {
  const { t } = useLocale();
  const breakdown = useMemo(() => {
    const counts: Partial<
      Record<TaskCategory, { total: number; completed: number }>
    > = {};
    for (const tt of tasks) {
      if (!counts[tt.category])
        counts[tt.category] = { total: 0, completed: 0 };
      counts[tt.category]!.total++;
      if (tt.completed) counts[tt.category]!.completed++;
    }
    return Object.entries(counts) as [
      TaskCategory,
      { total: number; completed: number },
    ][];
  }, [tasks]);

  if (breakdown.length === 0) return null;

  const max = Math.max(...breakdown.map(([, v]) => v.total));

  return (
    <Card className="p-4 bg-card">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          {t("categoryBreakdown")}
        </h3>
      </div>
      <div className="flex flex-col gap-3">
        {breakdown.map(([cat, { total, completed }]) => (
          <div key={cat} className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">
                {t(cat)}
              </span>
              <span className="text-xs text-muted-foreground">
                {completed}/{total}
              </span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-700"
                style={{ width: `${(completed / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function RewardShop() {
  const { points, claimedRewards, claimReward } = useStore();
  const { t, locale } = useLocale();

  return (
    <Card className="p-4 bg-card">
      <div className="flex items-center gap-2 mb-3">
        <Gift className="w-5 h-5 text-bloom" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          {t("rewardShop")}
        </h3>
        <div className="flex-1" />
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <Star className="w-3 h-3 text-sun" /> {points}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {REWARDS.map((reward) => {
          const claimed = claimedRewards.includes(reward.id);
          const canAfford = points >= reward.cost;
          const Icon = REWARD_ICONS[reward.icon] || Gift;
          return (
            <div
              key={reward.id}
              className={cn(
                "flex flex-col gap-2 p-3 rounded-xl border transition-all",
                claimed
                  ? "bg-primary/5 border-primary/20"
                  : canAfford
                    ? "border-sun/25 hover:border-sun/50"
                    : "border-border opacity-60"
              )}
            >
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    claimed ? "bg-primary/15" : "bg-muted"
                  )}
                >
                  {claimed ? (
                    <Check className="w-4 h-4 text-primary" />
                  ) : (
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-foreground truncate">
                    {locale === "ar" ? reward.titleAr : reward.titleEn}
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate">
                    {locale === "ar" ? reward.descAr : reward.descEn}
                  </p>
                </div>
              </div>
              {claimed ? (
                <span className="text-[10px] text-primary font-medium text-center">
                  {t("claimed")}
                </span>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  className={cn(
                    "min-h-[32px] text-xs bg-transparent",
                    canAfford && "border-sun/40 text-sun hover:bg-sun/10"
                  )}
                  disabled={!canAfford}
                  onClick={() => claimReward(reward.id)}
                >
                  <Star className="w-3 h-3 mr-1" />
                  {reward.cost} {t("points")}
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function AchievementGrid() {
  const {
    achievements,
    completedFlowers,
    streak,
    totalStudyMinutes,
    reflections,
    unlockAchievement,
    totalPointsEarned,
  } = useStore();
  const { t, locale } = useLocale();

  useEffect(() => {
    if (completedFlowers >= 1 && !achievements.includes("first-bloom"))
      unlockAchievement("first-bloom");
    if (completedFlowers >= 5 && !achievements.includes("garden-starter"))
      unlockAchievement("garden-starter");
    if (completedFlowers >= 25 && !achievements.includes("bloom-master"))
      unlockAchievement("bloom-master");
    if (completedFlowers >= 100 && !achievements.includes("century"))
      unlockAchievement("century");
    if (streak >= 3 && !achievements.includes("steady-grower"))
      unlockAchievement("steady-grower");
    if (streak >= 7 && !achievements.includes("deep-roots"))
      unlockAchievement("deep-roots");
    if (totalStudyMinutes >= 60 && !achievements.includes("hour-power"))
      unlockAchievement("hour-power");
    if (reflections.length >= 3 && !achievements.includes("reflective-soul"))
      unlockAchievement("reflective-soul");
    if (totalPointsEarned >= 500 && !achievements.includes("point-collector"))
      unlockAchievement("point-collector");
  }, [
    completedFlowers,
    streak,
    totalStudyMinutes,
    reflections.length,
    totalPointsEarned,
    achievements,
    unlockAchievement,
  ]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Trophy className="w-5 h-5 text-sun" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          {t("achievementGarden")}
        </h3>
        <span className="text-xs text-muted-foreground">
          {achievements.length}/{ACHIEVEMENTS.length}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = achievements.includes(ach.id);
          const Icon = ACHIEVEMENT_ICONS[ach.icon] || Flower2;
          return (
            <Card
              key={ach.id}
              className={cn(
                "flex items-center gap-2.5 p-3 transition-all",
                unlocked
                  ? "bg-primary/8 border-primary/20"
                  : "bg-muted/30 opacity-55"
              )}
            >
              <div
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                  unlocked ? "bg-primary/15" : "bg-muted"
                )}
              >
                {unlocked ? (
                  <Icon className="w-4.5 h-4.5 text-primary" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-xs font-medium truncate",
                    unlocked ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {locale === "ar" ? ach.titleAr : ach.titleEn}
                </p>
                <p className="text-[10px] text-muted-foreground truncate">
                  {locale === "ar" ? ach.descAr : ach.descEn}
                </p>
                {unlocked && (
                  <p className="text-[10px] text-sun font-medium flex items-center gap-0.5 mt-0.5">
                    <Zap className="w-2.5 h-2.5" />+{ach.pointsReward}
                  </p>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function GardenVisualization() {
  const { completedFlowers } = useStore();
  const { t } = useLocale();
  const flowerCount = Math.min(completedFlowers, 30);

  if (flowerCount === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 py-8 px-4 bg-card">
        <Sprout className="w-10 h-10 text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground text-center">
          {t("gardenQuietProgress")}
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-4 bg-card">
      <h3 className="font-serif text-base font-semibold text-foreground mb-3">
        {t("yourGarden")} ({completedFlowers} {t("blooms")})
      </h3>
      <div className="flex flex-wrap items-end justify-center gap-0.5">
        {Array.from({ length: flowerCount }).map((_, i) => (
          <div
            key={i}
            className="animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <Flower type={i % 8} size="sm" petalsRemaining={8} />
          </div>
        ))}
      </div>
      {completedFlowers > 30 && (
        <p className="text-xs text-muted-foreground text-center mt-2">
          +{completedFlowers - 30} {t("moreBloomsInGarden")}
        </p>
      )}
    </Card>
  );
}

function PointsHistory() {
  const { pointsLog } = useStore();
  const { t } = useLocale();

  if (pointsLog.length === 0) return null;

  return (
    <Card className="p-4 bg-card">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-5 h-5 text-sun" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          {t("pointsEarned")}
        </h3>
      </div>
      <div className="flex flex-col gap-1.5 max-h-[200px] overflow-y-auto">
        {pointsLog.slice(0, 15).map((log) => (
          <div
            key={log.id}
            className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-muted/50"
          >
            <span className="text-xs text-foreground truncate flex-1">
              {log.reason}
            </span>
            <span className="text-xs font-bold text-sun shrink-0">
              +{log.amount}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function ProgressPage() {
  const { streak, totalStudyMinutes, completedFlowers, tasks, points } =
    useStore();
  const { t, isRTL } = useLocale();

  return (
    <>
      <Navigation />
      <PageShell>
        <main
          className="max-w-2xl mx-auto px-4 pt-4 pb-6 flex flex-col gap-4"
          dir={isRTL ? "rtl" : "ltr"}
        >
          <h1 className="font-serif text-2xl font-semibold text-foreground">
            {t("yourGrowth")}
          </h1>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-2">
            <StatCard
              icon={Flame}
              value={streak}
              label={t("dayStreak")}
              accent="text-accent"
            />
            <StatCard
              icon={Clock}
              value={`${Math.round(totalStudyMinutes / 60)}h`}
              label={t("totalHours")}
            />
            <StatCard
              icon={Flower2}
              value={completedFlowers}
              label={t("blooms")}
              accent="text-bloom"
            />
            <StatCard
              icon={Star}
              value={points}
              label={t("points")}
              accent="text-sun"
            />
          </div>

          <LevelDisplay />
          <StreakDisplay streak={streak} />
          <RewardShop />
          <GardenVisualization />
          <CategoryBreakdown tasks={tasks} />
          <AchievementGrid />
          <PointsHistory />
        </main>
      </PageShell>
    </>
  );
}
