"use client";

import React from "react"

import { useState, useMemo } from "react";
import { useTheme } from "next-themes";
import { Navigation, PageShell } from "@/components/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStore, MOTIVATIONAL_MESSAGES } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  Sun,
  Moon,
  Bell,
  Coffee,
  Palette,
  BookOpen,
  Users,
  Heart,
  Star,
  Sparkles,
  Send,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

function ThemeSection() {
  const { theme, setTheme } = useTheme();

  return (
    <Card className="p-4 bg-card flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Palette className="w-5 h-5 text-primary" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          Appearance
        </h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setTheme("light")}
          className={cn(
            "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all min-h-[80px]",
            theme === "light"
              ? "border-primary bg-primary/5"
              : "border-border hover:border-muted-foreground/30"
          )}
        >
          <Sun className="w-6 h-6 text-sun" />
          <span className="text-sm font-medium text-foreground">Light</span>
          <span className="text-[10px] text-muted-foreground">Bright & Energetic</span>
        </button>
        <button
          type="button"
          onClick={() => setTheme("dark")}
          className={cn(
            "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all min-h-[80px]",
            theme === "dark"
              ? "border-primary bg-primary/5"
              : "border-border hover:border-muted-foreground/30"
          )}
        >
          <Moon className="w-6 h-6 text-moon" />
          <span className="text-sm font-medium text-foreground">Dark</span>
          <span className="text-[10px] text-muted-foreground">Calm & Relaxing</span>
        </button>
      </div>
    </Card>
  );
}

function BreakReminderSection() {
  const { breakReminderMinutes, setBreakReminder } = useStore();

  return (
    <Card className="p-4 bg-card flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Coffee className="w-5 h-5 text-accent" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          Break Reminders
        </h3>
      </div>
      <p className="text-sm text-muted-foreground">
        {"Get a gentle reminder to take a break during focus sessions. It's a nudge, not a demand."}
      </p>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm text-foreground">
            Remind after {breakReminderMinutes} minutes
          </Label>
          <span className="text-xs text-muted-foreground">
            {breakReminderMinutes === 0 ? "Off" : `${breakReminderMinutes}m`}
          </span>
        </div>
        <Slider
          value={[breakReminderMinutes]}
          onValueChange={([v]) => setBreakReminder(v)}
          min={0}
          max={60}
          step={5}
          className="min-h-[44px]"
        />
      </div>
    </Card>
  );
}

function NotificationsSection() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Card className="p-4 bg-card flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Bell className="w-5 h-5 text-primary" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          Notifications
        </h3>
      </div>
      <p className="text-sm text-muted-foreground">
        Gentle reminders to help you stay on track. Always kind, never nagging.
      </p>
      <div className="flex items-center justify-between py-1">
        <Label htmlFor="notif-toggle" className="text-sm text-foreground">
          Enable soft notifications
        </Label>
        <Switch
          id="notif-toggle"
          checked={enabled}
          onCheckedChange={(checked) => {
            setEnabled(checked);
            toast(
              checked
                ? "Soft notifications enabled. We will gently remind you."
                : "Notifications turned off."
            );
          }}
        />
      </div>
    </Card>
  );
}

function ReflectionSection() {
  const { addReflection, reflections } = useStore();
  const today = new Date().toISOString().split("T")[0];
  const todayReflection = reflections.find((r) => r.date === today);

  const [mood, setMood] = useState(todayReflection?.mood ?? 3);
  const [note, setNote] = useState(todayReflection?.note ?? "");
  const [win, setWin] = useState("");
  const [wins, setWins] = useState<string[]>(todayReflection?.wins ?? []);

  const moods = [
    { value: 1, label: "Tough", color: "text-muted-foreground" },
    { value: 2, label: "Okay", color: "text-accent" },
    { value: 3, label: "Good", color: "text-sun" },
    { value: 4, label: "Great", color: "text-primary" },
    { value: 5, label: "Amazing", color: "text-bloom" },
  ];

  function handleSave() {
    addReflection({ date: today, mood, note, wins });
    toast.success("Reflection saved. Thank you for being thoughtful.");
  }

  function addWin() {
    if (win.trim()) {
      setWins([...wins, win.trim()]);
      setWin("");
    }
  }

  return (
    <Card className="p-4 bg-card flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-primary" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          End-of-Day Reflection
        </h3>
      </div>
      <p className="text-sm text-muted-foreground">
        Take a moment to reflect on your day. No judgment, just awareness.
      </p>

      {/* Mood */}
      <div className="flex flex-col gap-2">
        <Label className="text-sm text-foreground">How are you feeling?</Label>
        <div className="flex items-center justify-between">
          {moods.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMood(m.value)}
              className={cn(
                "flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-all min-w-[48px] min-h-[48px]",
                mood === m.value
                  ? "bg-primary/10 ring-1 ring-primary/30"
                  : "hover:bg-muted"
              )}
            >
              <Star
                className={cn(
                  "w-5 h-5 transition-all",
                  m.color,
                  mood >= m.value ? "fill-current" : ""
                )}
              />
              <span className="text-[10px] text-muted-foreground">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Wins */}
      <div className="flex flex-col gap-2">
        <Label className="text-sm text-foreground">{"Today's wins (big or small)"}</Label>
        <div className="flex gap-2">
          <Input
            value={win}
            onChange={(e) => setWin(e.target.value)}
            placeholder="e.g. Finished chapter 3"
            className="min-h-[44px] text-base flex-1"
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addWin())}
          />
          <Button
            type="button"
            size="icon"
            variant="outline"
            onClick={addWin}
            className="min-h-[44px] min-w-[44px] bg-transparent"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        {wins.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {wins.map((w, i) => (
              <span
                key={i}
                className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
              >
                {w}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Note */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="reflection-note" className="text-sm text-foreground">
          Any thoughts or feelings?
        </Label>
        <Textarea
          id="reflection-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="How did today go? What are you grateful for?"
          className="min-h-[80px] text-base resize-none"
          rows={3}
        />
      </div>

      <Button onClick={handleSave} className="min-h-[44px]">
        Save Reflection
      </Button>
    </Card>
  );
}

function RecommendationsSection() {
  const { tasks, streak, totalStudyMinutes, completedFlowers } = useStore();
  const recentTasks = tasks.filter((t) => {
    const d = new Date(t.date);
    const now = new Date();
    return now.getTime() - d.getTime() < 7 * 86400000;
  });

  const recommendations = useMemo(() => {
    const recs: { icon: React.ElementType; text: string }[] = [];

    const avgDuration =
      recentTasks.length > 0
        ? recentTasks.reduce((a, t) => a + t.duration, 0) / recentTasks.length
        : 0;

    if (streak === 0) {
      recs.push({
        icon: Sparkles,
        text: "Start a small study session today to begin your streak. Even 10 minutes counts.",
      });
    }
    if (streak >= 3) {
      recs.push({
        icon: Heart,
        text: "Beautiful streak! Consider adding a short break between sessions to stay fresh.",
      });
    }
    if (avgDuration > 45) {
      recs.push({
        icon: Coffee,
        text: "Your sessions are quite long. Try breaking them into 25-minute focused bursts.",
      });
    }
    if (recentTasks.length === 0) {
      recs.push({
        icon: Sparkles,
        text: "Your garden is quiet. Plant a small task to get things growing again.",
      });
    }
    if (completedFlowers > 10 && totalStudyMinutes / completedFlowers < 15) {
      recs.push({
        icon: Star,
        text: "You complete many quick tasks. Try a longer deep focus session for variety.",
      });
    }

    if (recs.length === 0) {
      recs.push({
        icon: Sparkles,
        text: "You are doing wonderfully. Keep nurturing your garden at your own pace.",
      });
    }

    return recs;
  }, [recentTasks, streak, completedFlowers, totalStudyMinutes]);

  return (
    <Card className="p-4 bg-card flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-sun" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          Gentle Suggestions
        </h3>
      </div>
      <div className="flex flex-col gap-2">
        {recommendations.map((rec, i) => (
          <div key={i} className="flex items-start gap-3 py-2">
            <rec.icon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-foreground/80 leading-relaxed">{rec.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function StudyBuddySection() {
  return (
    <Card className="p-4 bg-card flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Users className="w-5 h-5 text-primary" />
        <h3 className="font-serif text-base font-semibold text-foreground">
          Study Buddies
        </h3>
      </div>
      <p className="text-sm text-muted-foreground">
        Share your garden with friends and study together. Growing is better in company.
      </p>
      <div className="flex items-center gap-3 py-2 px-3 bg-muted/50 rounded-lg">
        <div className="flex -space-x-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-full bg-primary/15 border-2 border-card flex items-center justify-center"
            >
              <span className="text-xs text-primary font-medium">
                {["A", "B", "C"][i]}
              </span>
            </div>
          ))}
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">Invite friends</p>
          <p className="text-[10px] text-muted-foreground">
            Coming soon - study together virtually
          </p>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </div>
    </Card>
  );
}

export default function SettingsPage() {
  return (
    <>
      <Navigation />
      <PageShell>
        <main className="max-w-2xl mx-auto px-4 pt-4 pb-6 flex flex-col gap-5">
          <h1 className="font-serif text-2xl font-semibold text-foreground">
            Settings & Reflections
          </h1>

          <Tabs defaultValue="settings" className="w-full">
            <TabsList className="w-full grid grid-cols-3 min-h-[44px]">
              <TabsTrigger value="settings" className="min-h-[40px]">
                Settings
              </TabsTrigger>
              <TabsTrigger value="reflection" className="min-h-[40px]">
                Reflect
              </TabsTrigger>
              <TabsTrigger value="social" className="min-h-[40px]">
                Social
              </TabsTrigger>
            </TabsList>

            <TabsContent value="settings" className="flex flex-col gap-4 mt-4">
              <ThemeSection />
              <BreakReminderSection />
              <NotificationsSection />
            </TabsContent>

            <TabsContent value="reflection" className="flex flex-col gap-4 mt-4">
              <ReflectionSection />
              <RecommendationsSection />
            </TabsContent>

            <TabsContent value="social" className="flex flex-col gap-4 mt-4">
              <StudyBuddySection />
              <Card className="p-4 bg-card flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-bloom" />
                  <h3 className="font-serif text-base font-semibold text-foreground">
                    About BloomTime
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  BloomTime was made for students who want to study in a calm,
                  supportive way. Time should feel like it is growing, not running
                  away. Be gentle with yourself and enjoy the journey.
                </p>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </PageShell>
    </>
  );
}
