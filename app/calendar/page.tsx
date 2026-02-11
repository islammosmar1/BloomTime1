"use client";

import { useState, useMemo } from "react";
import { Navigation, PageShell } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TaskDialog } from "@/components/task-dialog";
import { Flower } from "@/components/bloom/flower";
import { useStore, CATEGORY_COLORS, PRIORITY_COLORS } from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  Trash2,
  Focus,
  Repeat,
  Star,
} from "lucide-react";
import Link from "next/link";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isToday,
} from "date-fns";

function CalendarGrid({
  selectedDate,
  onSelect,
  currentMonth,
  tasksPerDay,
}: {
  selectedDate: Date;
  onSelect: (d: Date) => void;
  currentMonth: Date;
  tasksPerDay: Map<string, { total: number; completed: number }>;
}) {
  const { isRTL } = useLocale();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const days = eachDayOfInterval({ start: calStart, end: calEnd });
  const weekdays = isRTL
    ? ["\u0623\u062d\u062f", "\u0627\u062b\u0646\u064a\u0646", "\u062b\u0644\u0627\u062b\u0627\u0621", "\u0623\u0631\u0628\u0639\u0627\u0621", "\u062e\u0645\u064a\u0633", "\u062c\u0645\u0639\u0629", "\u0633\u0628\u062a"]
    : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="flex flex-col gap-1">
      <div className="grid grid-cols-7 gap-1">
        {weekdays.map((d) => (
          <div
            key={d}
            className="text-center text-[10px] font-medium text-muted-foreground py-1"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const key = format(day, "yyyy-MM-dd");
          const inMonth = isSameMonth(day, currentMonth);
          const selected = isSameDay(day, selectedDate);
          const isCurrentDay = isToday(day);
          const dayTasks = tasksPerDay.get(key);

          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelect(day)}
              className={cn(
                "relative flex flex-col items-center justify-center py-2 rounded-xl transition-all min-h-[44px]",
                !inMonth && "opacity-25",
                selected
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : isCurrentDay
                    ? "bg-primary/10 text-foreground"
                    : "hover:bg-muted text-foreground"
              )}
            >
              <span className="text-sm font-medium">{format(day, "d")}</span>
              {dayTasks && dayTasks.total > 0 && (
                <div className="flex items-center gap-0.5 mt-0.5">
                  {Array.from({
                    length: Math.min(dayTasks.total, 4),
                  }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-1 h-1 rounded-full",
                        i < dayTasks.completed
                          ? selected
                            ? "bg-primary-foreground"
                            : "bg-primary"
                          : selected
                            ? "bg-primary-foreground/50"
                            : "bg-muted-foreground/40"
                      )}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DayTaskList({ date }: { date: string }) {
  const { getTasksForDate, completeTask, deleteTask, setFocusTask } =
    useStore();
  const { t } = useLocale();
  const tasks = getTasksForDate(date);

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-8">
        <Flower type={1} size="lg" petalsRemaining={8} animated />
        <p className="text-muted-foreground text-sm text-center">
          {t("noTasksPlanted")}
        </p>
        <TaskDialog date={date} />
      </div>
    );
  }

  const sorted = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority])
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    return a.startTime.localeCompare(b.startTime);
  });

  return (
    <div className="flex flex-col gap-2">
      {sorted.map((task) => (
        <Card
          key={task.id}
          className={cn(
            "flex items-center gap-3 p-3 bg-card transition-all",
            task.completed && "opacity-55"
          )}
        >
          <button
            type="button"
            onClick={() => !task.completed && completeTask(task.id)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0"
            aria-label={task.completed ? "Completed" : "Mark complete"}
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
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full border",
                  CATEGORY_COLORS[task.category]
                )}
              >
                {t(task.category)}
              </span>
              <span
                className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full",
                  PRIORITY_COLORS[task.priority]
                )}
              >
                {t(task.priority)}
              </span>
              <span className="text-[10px] text-muted-foreground">
                {task.duration}min
              </span>
              {task.startTime && (
                <span className="text-[10px] text-muted-foreground">
                  {format(new Date(task.startTime), "h:mm a")}
                </span>
              )}
              {task.recurring && (
                <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                  <Repeat className="w-3 h-3" />
                  {t(task.recurring)}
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
                      Math.floor(task.elapsedMinutes / (task.duration / 8))
                  )
            }
            wilted={task.paused}
          />

          <div className="flex flex-col gap-1">
            {!task.completed && (
              <Link href="/focus" onClick={() => setFocusTask(task.id)}>
                <button
                  type="button"
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg hover:bg-muted"
                  aria-label="Focus"
                >
                  <Focus className="w-4 h-4 text-muted-foreground" />
                </button>
              </Link>
            )}
            <button
              type="button"
              onClick={() => deleteTask(task.id)}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg hover:bg-destructive/10"
              aria-label="Delete task"
            >
              <Trash2 className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </Card>
      ))}
      {/* Points earned today */}
      <div className="flex items-center justify-center gap-1 py-2">
        <Star className="w-3.5 h-3.5 text-sun" />
        <span className="text-xs text-muted-foreground">
          {sorted.filter((s) => s.completed).length * 10}+ {t("points")} {t("today").toLowerCase()}
        </span>
      </div>
    </div>
  );
}

export default function CalendarPage() {
  const { tasks, getTasksForDate } = useStore();
  const { t, isRTL } = useLocale();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const selectedKey = format(selectedDate, "yyyy-MM-dd");

  const tasksPerDay = useMemo(() => {
    const map = new Map<string, { total: number; completed: number }>();
    const monthStart2 = startOfMonth(currentMonth);
    const monthEnd2 = endOfMonth(currentMonth);
    const calStart2 = startOfWeek(monthStart2, { weekStartsOn: 0 });
    const calEnd2 = endOfWeek(monthEnd2, { weekStartsOn: 0 });
    const allDays = eachDayOfInterval({ start: calStart2, end: calEnd2 });

    for (const day of allDays) {
      const key = format(day, "yyyy-MM-dd");
      const dayTasks = getTasksForDate(key);
      if (dayTasks.length > 0) {
        map.set(key, {
          total: dayTasks.length,
          completed: dayTasks.filter((tt) => tt.completed).length,
        });
      }
    }
    return map;
  }, [tasks, currentMonth, getTasksForDate]);

  return (
    <>
      <Navigation />
      <PageShell>
        <main
          className="max-w-2xl mx-auto px-4 pt-4 pb-6 flex flex-col gap-5"
          dir={isRTL ? "rtl" : "ltr"}
        >
          {/* Month header */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              className="min-h-[44px] min-w-[44px]"
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h1 className="font-serif text-xl font-semibold text-foreground">
              {format(currentMonth, "MMMM yyyy")}
            </h1>
            <Button
              variant="ghost"
              size="icon"
              className="min-h-[44px] min-w-[44px]"
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              aria-label="Next month"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Calendar */}
          <Card className="p-3 bg-card">
            <CalendarGrid
              selectedDate={selectedDate}
              onSelect={setSelectedDate}
              currentMonth={currentMonth}
              tasksPerDay={tasksPerDay}
            />
          </Card>

          {/* Selected day tasks */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold text-foreground">
                {isToday(selectedDate)
                  ? t("today")
                  : format(selectedDate, "EEEE, MMM d")}
              </h2>
              <TaskDialog date={selectedKey} />
            </div>

            <DayTaskList date={selectedKey} />
          </div>
        </main>
      </PageShell>
    </>
  );
}
