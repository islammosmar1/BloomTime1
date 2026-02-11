"use client";

import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { useStore, type TaskCategory, type Priority } from "@/lib/store";
import { useLocale } from "@/lib/i18n";
import { toast } from "sonner";

interface TaskDialogProps {
  date?: string;
  trigger?: React.ReactNode;
}

const CATEGORY_KEYS: TaskCategory[] = [
  "study",
  "revision",
  "reading",
  "break",
  "exercise",
  "creative",
  "other",
];

const PRIORITY_KEYS: Priority[] = ["low", "medium", "high"];

function getCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function TaskDialog({ date, trigger }: TaskDialogProps) {
  const { addTask } = useStore();
  const { t, isRTL } = useLocale();

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<TaskCategory>("study");
  const [duration, setDuration] = useState("25");
  const [startTime, setStartTime] = useState(getCurrentTime());
  const [recurring, setRecurring] = useState<string>("none");
  const [priority, setPriority] = useState<Priority>("medium");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];
  const selectedDate = date || today;

  const parsedDuration = useMemo(() => {
    const value = parseInt(duration);
    if (isNaN(value)) return 0;
    return Math.min(Math.max(value, 2), 240);
  }, [duration]);

  const isValid = title.trim().length > 0 && parsedDuration >= 2;

  function resetForm() {
    setTitle("");
    setDuration("25");
    setRecurring("none");
    setPriority("medium");
    setNotes("");
    setError(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) {
      setError(t("titleRequired") || "Title is required");
      return;
    }

    if (parsedDuration < 2) {
      setError(
        t("durationInvalid") || "Duration must be at least 2 minutes"
      );
      return;
    }

    addTask({
      title: title.trim(),
      category,
      duration: parsedDuration,
      startTime: `${selectedDate}T${startTime}:00`,
      date: selectedDate,
      recurring:
        recurring === "none"
          ? null
          : (recurring as "daily" | "weekdays" | "weekly"),
      priority,
      notes: notes.trim(),
    });

    toast.success(t("taskPlanted"));
    resetForm();
    setOpen(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (v) {
          setStartTime(getCurrentTime());
        } else {
          resetForm();
        }
      }}
    >
      <DialogTrigger asChild>
        {trigger || (
          <Button size="sm" className="gap-1.5 min-h-[44px]">
            <Plus className="w-4 h-4" />
            {t("newTask")}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-md bg-card"
        dir={isRTL ? "rtl" : "ltr"}
      >
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">
            {t("plantNewTask")}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
          {error && (
            <div className="text-sm text-red-500 bg-red-50 p-2 rounded-md">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="task-title">{t("whatWorking")}</Label>
            <Input
              id="task-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(null);
              }}
              placeholder={
                isRTL
                  ? "مثال: دراسة الفصل 5"
                  : "e.g. Study Chapter 5"
              }
              className="min-h-[44px]"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label>{t("category")}</Label>
              <Select
                value={category}
                onValueChange={(v) => setCategory(v as TaskCategory)}
              >
                <SelectTrigger className="min-h-[44px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_KEYS.map((key) => (
                    <SelectItem key={key} value={key}>
                      {t(key)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label>{t("duration")} (min)</Label>
              <Input
                type="number"
                min={2}
                max={240}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="min-h-[44px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label>{t("startTime")}</Label>
              <Input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="min-h-[44px]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>{t("priority")}</Label>
              <Select
                value={priority}
                onValueChange={(v) => setPriority(v as Priority)}
              >
                <SelectTrigger className="min-h-[44px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRIORITY_KEYS.map((key) => (
                    <SelectItem key={key} value={key}>
                      {t(key)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label>{t("repeat")}</Label>
            <Select value={recurring} onValueChange={setRecurring}>
              <SelectTrigger className="min-h-[44px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">{t("oneTime")}</SelectItem>
                <SelectItem value="daily">{t("daily")}</SelectItem>
                <SelectItem value="weekdays">{t("weekdays")}</SelectItem>
                <SelectItem value="weekly">{t("weekly")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label>{t("notes")}</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t("addNotes")}
              className="min-h-[70px] resize-none"
              rows={3}
            />
          </div>

          <Button
            type="submit"
            disabled={!isValid}
            className="min-h-[46px] mt-2 font-medium"
          >
            {t("plantThisTask")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}