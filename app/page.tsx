"use client";

import { Navigation, PageShell } from "@/components/navigation";
import { Sky } from "@/components/bloom/sky";
import { Flower } from "@/components/bloom/flower";
import { useStore, CATEGORY_COLORS, getLevelInfo } from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { TaskDialog } from "@/components/task-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import {
  CalendarDays,
  Focus,
  Flame,
  Clock,
  ArrowRight,
  CheckCircle2,
  Circle,
  Star,
  Gift,
  Trophy,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function MotivationalBanner() {
  const { tArray } = useLocale();
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const messages = tArray("motivational");
    setMsg(messages[Math.floor(Math.random() * messages.length)]);
  }, [tArray]);

  if (!msg) return null;

  return (
    <div className="bg-primary/8 border border-primary/15 rounded-2xl px-4 py-3 text-sm text-foreground/80 animate-fade-up">
      <p className="text-pretty leading-relaxed">{msg}</p>
    </div>
  );
}

function PointsBanner() {
  const { points, level, claimDailyBonus, dailyBonusClaimed, streak } = useStore();
  const { t } = useLocale();
  const levelInfo = getLevelInfo(level);
  const nextLevelInfo = getLevelInfo(level + 1);
  const progressToNext = Math.min(
    ((points) / (nextLevelInfo.pointsNeeded - levelInfo.pointsNeeded)) * 100,
    100
  );
  const today = new Date().toISOString().split("T")[0];
  const canClaimDaily = dailyBonusClaimed !== today;

  return (
    <Card className="p-4 bg-card overflow-hidden relative">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-sun/15 flex items-center justify-center">
            <Star className="w-5 h-5 text-sun" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">
              {points} {t("points")}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {t("level")} {level} - {levelInfo.title.en}
            </p>
          </div>
        </div>
        {canClaimDaily && (
          <Button
            size="sm"
            variant="outline"
            className="gap-1 min-h-[36px] bg-transparent border-sun/30 text-sun hover:bg-sun/10"
            onClick={claimDailyBonus}
          >
            <Gift className="w-3.5 h-3.5" />
            <span className="text-xs">{t("dailyBonus")}</span>
          </Button>
        )}
      </div>
      {/* Level progress bar */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sun/70 to-sun rounded-full transition-all duration-700"
            style={{ width: `${progressToNext}%` }}
          />
        </div>
        <span className="text-[10px] text-muted-foreground font-medium">
          {t("level")} {level + 1}
        </span>
      </div>
    </Card>
  );
}

function TodayOverview() {
  const {
    getTasksForDate,
    completeTask,
    streak,
    totalStudyMinutes,
    completedFlowers,
    setFocusTask,
    points,
  } = useStore();
  const { t } = useLocale();
  const today = new Date().toISOString().split("T")[0];
  const tasks = getTasksForDate(today);
  const completedCount = tasks.filter((tt) => tt.completed).length;

  return (
    <div className="flex flex-col gap-4">
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-2">
        <Card className="flex flex-col items-center gap-1 p-3 bg-card">
          <Flame className="w-4 h-4 text-accent" />
          <span className="text-base font-bold text-foreground">{streak}</span>
          <span className="text-[9px] text-muted-foreground leading-none text-center">
            {t("dayStreak")}
          </span>
        </Card>
        <Card className="flex flex-col items-center gap-1 p-3 bg-card">
          <Clock className="w-4 h-4 text-primary" />
          <span className="text-base font-bold text-foreground">
            {Math.round(totalStudyMinutes / 60)}h
          </span>
          <span className="text-[9px] text-muted-foreground leading-none text-center">
            {t("totalHours")}
          </span>
        </Card>
        <Card className="flex flex-col items-center gap-1 p-3 bg-card">
          <div className="w-4 h-4 flex items-center justify-center">
            <Flower type={0} size="sm" petalsRemaining={8} />
          </div>
          <span className="text-base font-bold text-foreground">
            {completedFlowers}
          </span>
          <span className="text-[9px] text-muted-foreground leading-none text-center">
            {t("blooms")}
          </span>
        </Card>
        <Card className="flex flex-col items-center gap-1 p-3 bg-card">
          <Zap className="w-4 h-4 text-sun" />
          <span className="text-base font-bold text-foreground">{points}</span>
          <span className="text-[9px] text-muted-foreground leading-none text-center">
            {t("points")}
          </span>
        </Card>
      </div>

      {/* Today's Tasks */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-foreground">
            {t("todaysGarden")}
          </h2>
          <TaskDialog date={today} />
        </div>

        {tasks.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 py-8 px-4 bg-card">
            <Flower type={2} size="lg" petalsRemaining={8} animated />
            <p className="text-muted-foreground text-center text-sm">
              {t("gardenEmpty")}
            </p>
            <TaskDialog
              date={today}
              trigger={
                <Button
                  variant="outline"
                  size="sm"
                  className="min-h-[44px] bg-transparent"
                >
                  {t("plantATask")}
                </Button>
              }
            />
          </Card>
        ) : (
          <div className="flex flex-col gap-2">
            {/* Progress bar */}
            <div className="flex items-center gap-3 px-1">
              <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary/70 to-primary rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${
                      tasks.length > 0
                        ? (completedCount / tasks.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
              <span className="text-xs text-muted-foreground font-medium">
                {completedCount}/{tasks.length}
              </span>
            </div>

            {/* Task list */}
            {tasks.slice(0, 5).map((task) => (
              <Card
                key={task.id}
                className={cn(
                  "flex items-center gap-3 p-3 bg-card transition-all",
                  task.completed && "opacity-60"
                )}
              >
                <button
                  type="button"
                  onClick={() => !task.completed && completeTask(task.id)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label={
                    task.completed ? "Task completed" : "Complete task"
                  }
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-sm font-medium truncate text-foreground",
                      task.completed && "line-through text-muted-foreground"
                    )}
                  >
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded-full border",
                        CATEGORY_COLORS[task.category]
                      )}
                    >
                      {t(task.category)}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {task.duration}min
                    </span>
                    {task.priority === "high" && (
                      <span className="text-[10px] text-accent font-medium">
                        !
                      </span>
                    )}
                  </div>
                </div>
                <Flower
                  type={task.flowerType}
                  size="sm"
                  petalsRemaining={
                    task.completed
                      ? 8
                      : Math.max(
                          1,
                          8 -
                            Math.floor(
                              task.elapsedMinutes / (task.duration / 8)
                            )
                        )
                  }
                  wilted={task.paused}
                />
                {!task.completed && (
                  <Link
                    href="/focus"
                    onClick={() => setFocusTask(task.id)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Focus on this task"
                  >
                    <Focus className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                  </Link>
                )}
              </Card>
            ))}
            {tasks.length > 5 && (
              <Link
                href="/calendar"
                className="text-sm text-primary font-medium flex items-center gap-1 px-1 min-h-[44px]"
              >
                {t("viewAll")} {tasks.length} {t("tasks")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function QuickActions() {
  const { t } = useLocale();

  return (
    <div className="grid grid-cols-3 gap-2">
      <Link href="/calendar">
        <Card className="flex flex-col items-center gap-2 p-3 bg-card hover:bg-muted/50 transition-colors cursor-pointer min-h-[80px] justify-center">
          <CalendarDays className="w-5 h-5 text-primary" />
          <p className="text-xs font-medium text-foreground text-center">
            {t("calendar")}
          </p>
        </Card>
      </Link>
      <Link href="/focus">
        <Card className="flex flex-col items-center gap-2 p-3 bg-card hover:bg-muted/50 transition-colors cursor-pointer min-h-[80px] justify-center">
          <Focus className="w-5 h-5 text-accent" />
          <p className="text-xs font-medium text-foreground text-center">
            {t("focusMode")}
          </p>
        </Card>
      </Link>
      <Link href="/progress">
        <Card className="flex flex-col items-center gap-2 p-3 bg-card hover:bg-muted/50 transition-colors cursor-pointer min-h-[80px] justify-center">
          <Trophy className="w-5 h-5 text-sun" />
          <p className="text-xs font-medium text-foreground text-center">
            {t("rewards")}
          </p>
        </Card>
      </Link>
    </div>
  );
}

export default function HomePage() {
  const { t, isRTL } = useLocale();

  return (
    <>
      <Navigation />
      <PageShell>
        <main
          className="max-w-2xl mx-auto px-4 pt-4 pb-6 flex flex-col gap-4"
          dir={isRTL ? "rtl" : "ltr"}
        >
          {/* Sky Banner */}
          <div className="relative">
            <Sky />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h1 className="font-serif text-2xl md:text-3xl font-bold text-foreground drop-shadow-sm text-balance">
                {t("appName")}
              </h1>
              <p className="text-sm text-foreground/70 mt-1">
                {t("appTagline")}
              </p>
            </div>
          </div>

          <MotivationalBanner />
          <PointsBanner />
          <TodayOverview />
          <QuickActions />
        </main>
      </PageShell>
    </>
  );
}  