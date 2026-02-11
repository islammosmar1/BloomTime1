"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/i18n";
import { useStore, getLevelInfo } from "@/lib/store";
import {
  Home,
  CalendarDays,
  Focus,
  BarChart3,
  Settings,
  Star,
} from "lucide-react";

export function Navigation() {
  const pathname = usePathname();
  const { t, isRTL } = useLocale();
  const { points, level } = useStore();
  const levelInfo = getLevelInfo(level);

  const NAV_ITEMS = [
    { href: "/", icon: Home, label: t("home") },
    { href: "/calendar", icon: CalendarDays, label: t("calendar") },
    { href: "/focus", icon: Focus, label: t("focus") },
    { href: "/progress", icon: BarChart3, label: t("progress") },
    { href: "/settings", icon: Settings, label: t("settings") },
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <nav
        className={cn(
          "hidden md:flex fixed top-0 h-full w-16 lg:w-60 flex-col bg-card/80 backdrop-blur-sm border-border z-40",
          isRTL ? "right-0 border-l" : "left-0 border-r"
        )}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="flex items-center gap-3 px-4 h-16 border-b border-border">
          <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
              <circle cx="12" cy="12" r="3.5" fill="hsl(var(--primary))" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                return (
                  <ellipse
                    key={angle}
                    cx={12 + Math.cos(rad) * 6}
                    cy={12 + Math.sin(rad) * 6}
                    rx="2.5"
                    ry="1.5"
                    transform={`rotate(${angle}, ${12 + Math.cos(rad) * 6}, ${12 + Math.sin(rad) * 6})`}
                    fill="hsl(var(--bloom))"
                    opacity="0.85"
                  />
                );
              })}
            </svg>
          </div>
          <span className="hidden lg:block font-serif text-lg font-semibold text-foreground">
            {t("appName")}
          </span>
        </div>

        {/* Points & Level */}
        <div className="hidden lg:flex items-center gap-2 mx-3 mt-3 px-3 py-2 bg-primary/8 rounded-xl border border-primary/15">
          <Star className="w-4 h-4 text-sun shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-foreground">{points} {t("points")}</p>
            <p className="text-[10px] text-muted-foreground">
              {t("level")} {level} - {levelInfo.title.en}
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-1 py-4 px-2">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all min-h-[44px]",
                  active
                    ? "bg-primary/12 text-primary shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", active && "stroke-[2.5px]")} />
                <span className="hidden lg:block">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border z-40">
        <div className="flex items-center justify-around px-1 py-1" dir={isRTL ? "rtl" : "ltr"}>
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 py-2 px-2 rounded-xl transition-all min-h-[44px] min-w-[44px]",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                <item.icon
                  className={cn("w-5 h-5", active && "stroke-[2.5px]")}
                />
                <span className="text-[10px] font-medium leading-none">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export function PageShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isRTL } = useLocale();

  return (
    <div
      className={cn(
        "pb-20 md:pb-6",
        isRTL ? "md:mr-16 lg:mr-60" : "md:ml-16 lg:ml-60",
        className
      )}
    >
      {children}
    </div>
  );
}
