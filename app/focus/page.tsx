"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Navigation, PageShell } from "@/components/navigation";
import { Flower, FallingPetal } from "@/components/bloom/flower";
import { Sky } from "@/components/bloom/sky";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore } from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  Play,
  Pause,
  RotateCcw,
  Check,
  Coffee,
  Volume2,
  VolumeX,
  Star,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

type FocusState = "idle" | "running" | "paused" | "completed" | "break";

function SunProgress({ progress }: { progress: number }) {
  const angle = -Math.PI + progress * Math.PI;
  const sunX = 50 + Math.cos(angle) * 38;
  const sunY = 82 + Math.sin(angle) * 42;

  return (
    <svg viewBox="0 0 100 88" className="w-full max-w-[260px] mx-auto" aria-hidden="true">
      <defs>
        <linearGradient id="arc-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="hsl(var(--sun))" stopOpacity="0.2" />
          <stop offset="100%" stopColor="hsl(var(--sun))" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      {/* Dashed arc path */}
      <path
        d="M 12 82 Q 50 5 88 82"
        fill="none"
        stroke="hsl(var(--muted))"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        opacity="0.4"
      />
      {/* Ground */}
      <line
        x1="6"
        y1="82"
        x2="94"
        y2="82"
        stroke="hsl(var(--border))"
        strokeWidth="0.8"
      />
      {/* Progress arc */}
      <path
        d="M 12 82 Q 50 5 88 82"
        fill="none"
        stroke="url(#arc-grad)"
        strokeWidth="2.5"
        strokeDasharray={`${progress * 135} 200`}
        strokeLinecap="round"
        className="transition-all duration-500"
      />
      {/* Sun glow */}
      <circle
        cx={sunX}
        cy={sunY}
        r="10"
        fill="hsl(var(--sun))"
        opacity="0.12"
        className="transition-all duration-500"
      />
      {/* Sun body */}
      <circle
        cx={sunX}
        cy={sunY}
        r="5.5"
        fill="hsl(var(--sun))"
        className="transition-all duration-500"
      >
        <animate
          attributeName="r"
          values="5.2;5.8;5.2"
          dur="3s"
          repeatCount="indefinite"
        />
      </circle>
      <circle
        cx={sunX}
        cy={sunY}
        r="3"
        fill="hsl(var(--sun))"
        opacity="0.4"
        className="transition-all duration-500"
      />
      {/* Sun rays */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const rad = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={sunX + Math.cos(rad) * 7}
            y1={sunY + Math.sin(rad) * 7}
            x2={sunX + Math.cos(rad) * 9.5}
            y2={sunY + Math.sin(rad) * 9.5}
            stroke="hsl(var(--sun))"
            strokeWidth="0.6"
            strokeLinecap="round"
            opacity="0.35"
            className="transition-all duration-500"
          />
        );
      })}
      {/* Ground vegetation */}
      {[12, 28, 42, 58, 72, 88].map((x) => (
        <g key={x} opacity="0.3">
          <line
            x1={x}
            y1="82"
            x2={x - 0.5}
            y2="78"
            stroke="hsl(var(--primary))"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          <line
            x1={x + 1.5}
            y1="82"
            x2={x + 2}
            y2="77"
            stroke="hsl(var(--primary))"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

export default function FocusPage() {
  const {
    tasks,
    focusTaskId,
    setFocusTask,
    completeTask,
    updateTask,
    breakReminderMinutes,
    addFocusPoints,
  } = useStore();
  const { t, isRTL, tArray } = useLocale();

  const [focusState, setFocusState] = useState<FocusState>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [fallingPetals, setFallingPetals] = useState<number[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [pointsGained, setPointsGained] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const breakAlertRef = useRef(false);

  const activeTasks = tasks.filter((tt) => !tt.completed);
  const selectedTask = tasks.find((tt) => tt.id === focusTaskId);
  const duration = selectedTask ? selectedTask.duration * 60 : 25 * 60;
  const progress = Math.min(elapsed / duration, 1);
  const petalsRemaining = Math.max(1, 8 - Math.floor(progress * 8));
  const minutesLeft = Math.max(0, Math.ceil((duration - elapsed) / 60));

  const dropPetal = useCallback(() => {
    setFallingPetals((prev) => [...prev, Date.now()]);
    setTimeout(() => {
      setFallingPetals((prev) => prev.slice(1));
    }, 2500);
  }, []);

  useEffect(() => {
    if (focusState === "running") {
      intervalRef.current = setInterval(() => {
        setElapsed((prev) => {
          const next = prev + 1;
          if (next % Math.floor(duration / 8) === 0 && next < duration) {
            dropPetal();
          }
          if (
            !breakAlertRef.current &&
            next >= breakReminderMinutes * 60 &&
            breakReminderMinutes > 0
          ) {
            breakAlertRef.current = true;
            toast(t("breakSuggestion"), {
              description: t("breakDescription"),
              action: {
                label: t("takeBreak"),
                onClick: () => {
                  setFocusState("break");
                  if (intervalRef.current) clearInterval(intervalRef.current);
                },
              },
            });
          }
          if (next >= duration) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setFocusState("completed");
            const mins = Math.floor(duration / 60);
            addFocusPoints(mins);
            setPointsGained(Math.floor(mins / 5) * 3);
            if (selectedTask) {
              completeTask(selectedTask.id);
            }
            const messages = tArray("motivational");
            toast.success(
              messages[Math.floor(Math.random() * messages.length)]
            );
            return duration;
          }
          return next;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [focusState, duration, dropPetal, breakReminderMinutes, selectedTask, completeTask, t, tArray, addFocusPoints]);

  function handleStart() {
    setFocusState("running");
    breakAlertRef.current = false;
    setPointsGained(0);
  }

  function handlePause() {
    setFocusState("paused");
    if (selectedTask) {
      updateTask(selectedTask.id, {
        paused: true,
        elapsedMinutes: Math.floor(elapsed / 60),
      });
    }
  }

  function handleResume() {
    setFocusState("running");
    if (selectedTask) {
      updateTask(selectedTask.id, { paused: false });
    }
  }

  function handleReset() {
    setFocusState("idle");
    setElapsed(0);
    setFallingPetals([]);
    breakAlertRef.current = false;
    setPointsGained(0);
    if (selectedTask) {
      updateTask(selectedTask.id, { paused: false, elapsedMinutes: 0 });
    }
  }

  function handleComplete() {
    const mins = Math.floor(elapsed / 60);
    addFocusPoints(mins);
    setPointsGained(Math.floor(mins / 5) * 3);
    if (selectedTask) {
      completeTask(selectedTask.id);
    }
    setFocusState("completed");
    toast.success(t("beautifully"));
  }

  function formatTime(seconds: number) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  return (
    <>
      <Navigation />
      <PageShell>
        <main
          className="max-w-lg mx-auto px-4 pt-4 pb-6 flex flex-col gap-5"
          dir={isRTL ? "rtl" : "ltr"}
        >
          <h1 className="font-serif text-2xl font-semibold text-foreground text-center">
            {t("focusTitle")}
          </h1>

          {/* Task selector */}
          {focusState === "idle" && (
            <Card className="p-4 bg-card flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">
                {t("chooseFocusTask")}
              </p>
              <Select
                value={focusTaskId || "free"}
                onValueChange={(v: string | null) => setFocusTask(v === "free" ? null : v)}
              >
                <SelectTrigger className="min-h-[44px]">
                  <SelectValue placeholder={t("freeSession")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="free">{t("freeSession")}</SelectItem>
                  {activeTasks.map((tt) => (
                    <SelectItem key={tt.id} value={tt.id}>
                      {tt.title} ({tt.duration}min)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Card>
          )}

          {/* Focus Area */}
          <div className="relative">
            <Sky compact />

            <div className="relative -mt-6 z-10 flex flex-col items-center gap-3">
              {/* Flower */}
              <div className="relative">
                <Flower
                  type={selectedTask?.flowerType ?? 0}
                  size="xl"
                  petalsRemaining={
                    focusState === "completed" ? 8 : petalsRemaining
                  }
                  animated={focusState === "completed"}
                  wilted={
                    focusState === "paused" || focusState === "break"
                  }
                />
                {fallingPetals.map((id) => (
                  <FallingPetal key={id} delay={0} />
                ))}
              </div>

              {/* Sun progress */}
              <SunProgress progress={progress} />

              {/* Timer display */}
              <div className="text-center">
                <p className="text-5xl font-bold text-foreground tabular-nums tracking-wider">
                  {focusState === "completed"
                    ? formatTime(duration)
                    : formatTime(elapsed)}
                </p>
                {focusState !== "completed" && focusState !== "idle" && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {minutesLeft}{" "}
                    {minutesLeft === 1
                      ? t("minuteRemaining")
                      : t("minutesRemaining")}
                  </p>
                )}
                {focusState === "completed" && (
                  <div className="animate-fade-up mt-2">
                    <p className="text-sm text-primary font-medium">
                      {t("sessionComplete")}
                    </p>
                    {pointsGained > 0 && (
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Zap className="w-4 h-4 text-sun" />
                        <span className="text-sm font-bold text-sun">
                          +{pointsGained} {t("points")}
                        </span>
                      </div>
                    )}
                  </div>
                )}
                {focusState === "break" && (
                  <p className="text-sm text-accent font-medium mt-1 animate-fade-up flex items-center gap-1 justify-center">
                    <Coffee className="w-4 h-4" />
                    {t("takingBreak")}
                  </p>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3">
                {focusState === "idle" && (
                  <Button
                    size="lg"
                    className="min-h-[52px] min-w-[160px] gap-2 rounded-2xl text-base"
                    onClick={handleStart}
                  >
                    <Play className="w-5 h-5" />
                    {t("start")}
                  </Button>
                )}
                {focusState === "running" && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="min-h-[52px] min-w-[160px] gap-2 bg-transparent rounded-2xl text-base"
                    onClick={handlePause}
                  >
                    <Pause className="w-5 h-5" />
                    {t("pause")}
                  </Button>
                )}
                {(focusState === "paused" || focusState === "break") && (
                  <>
                    <Button
                      size="lg"
                      className="min-h-[52px] gap-2 rounded-2xl"
                      onClick={handleResume}
                    >
                      <Play className="w-5 h-5" />
                      {t("resume")}
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="min-h-[52px] gap-2 bg-transparent rounded-2xl"
                      onClick={handleComplete}
                    >
                      <Check className="w-5 h-5" />
                      {t("done")}
                    </Button>
                  </>
                )}
                {focusState === "completed" && (
                  <Button
                    size="lg"
                    className="min-h-[52px] min-w-[160px] gap-2 rounded-2xl text-base"
                    onClick={handleReset}
                  >
                    <RotateCcw className="w-5 h-5" />
                    {t("newSession")}
                  </Button>
                )}
              </div>

              {focusState !== "idle" && focusState !== "completed" && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-[44px] text-muted-foreground"
                  onClick={handleReset}
                >
                  <RotateCcw className="w-4 h-4 mr-1" />
                  {t("reset")}
                </Button>
              )}

              {/* Sound toggle */}
              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-muted/50 text-muted-foreground hover:bg-muted transition-colors"
                aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Tips */}
          {focusState === "running" && (
            <Card className="p-4 bg-primary/5 border-primary/10 animate-fade-up">
              <p className="text-sm text-foreground/70 text-center leading-relaxed">
                {t("focusTip")}
              </p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Star className="w-3.5 h-3.5 text-sun" />
                <span className="text-xs text-muted-foreground">
                  {t("focusBonus")}: +3 {t("points")} / 5min
                </span>
              </div>
            </Card>
          )}
        </main>
      </PageShell>
    </>
  );
}
