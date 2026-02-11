"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface SkyProps {
  className?: string;
  compact?: boolean;
}

function getTimePhase(): "morning" | "afternoon" | "evening" | "night" {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "evening";
  return "night";
}

function getSunProgress(): number {
  const hour = new Date().getHours();
  const minute = new Date().getMinutes();
  const totalMinutes = hour * 60 + minute;
  // Sun rises at 5am, sets at 9pm
  if (totalMinutes < 300 || totalMinutes > 1260) return 0;
  return (totalMinutes - 300) / (1260 - 300);
}

const PHASE_COLORS = {
  morning: {
    sky1: "#fef3c7",
    sky2: "#bae6fd",
    sky3: "#dbeafe",
    darkSky1: "#1e1b4b",
    darkSky2: "#1e3a5f",
    darkSky3: "#0f172a",
  },
  afternoon: {
    sky1: "#bae6fd",
    sky2: "#e0f2fe",
    sky3: "#fef3c7",
    darkSky1: "#0f172a",
    darkSky2: "#1e293b",
    darkSky3: "#1e1b4b",
  },
  evening: {
    sky1: "#fed7aa",
    sky2: "#fecaca",
    sky3: "#c7d2fe",
    darkSky1: "#1e1b4b",
    darkSky2: "#312e81",
    darkSky3: "#0f172a",
  },
  night: {
    sky1: "#c7d2fe",
    sky2: "#e0e7ff",
    sky3: "#dbeafe",
    darkSky1: "#020617",
    darkSky2: "#0f172a",
    darkSky3: "#1e1b4b",
  },
};

export function Sky({ className, compact }: SkyProps) {
  const [phase, setPhase] = useState<ReturnType<typeof getTimePhase>>("morning");
  const [sunProgress, setSunProgress] = useState(0.5);

  useEffect(() => {
    setPhase(getTimePhase());
    setSunProgress(getSunProgress());
    const interval = setInterval(() => {
      setPhase(getTimePhase());
      setSunProgress(getSunProgress());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const colors = PHASE_COLORS[phase];
  const showSun = phase !== "night";
  const showMoon = phase === "night" || phase === "evening";
  const height = compact ? 100 : 180;

  // Sun arc
  const sunAngle = -Math.PI + sunProgress * Math.PI;
  const sunX = 50 + Math.cos(sunAngle) * 38;
  const sunY = 80 + Math.sin(sunAngle) * -45;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl transition-all duration-1000",
        compact ? "h-[100px]" : "h-[180px] md:h-[200px]",
        className
      )}
    >
      <svg
        viewBox={`0 0 100 ${height > 150 ? 90 : 50}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          {/* Light mode gradient */}
          <linearGradient id="sky-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.sky1} />
            <stop offset="50%" stopColor={colors.sky2} />
            <stop offset="100%" stopColor={colors.sky3} />
          </linearGradient>
          {/* Dark mode gradient */}
          <linearGradient id="sky-dark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.darkSky1} />
            <stop offset="50%" stopColor={colors.darkSky2} />
            <stop offset="100%" stopColor={colors.darkSky3} />
          </linearGradient>
          {/* Sun glow */}
          <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky background */}
        <rect
          width="100"
          height="90"
          className="fill-[url(#sky-light)] dark:fill-[url(#sky-dark)]"
        />

        {/* Clouds */}
        <g opacity="0.35" className="dark:opacity-15">
          <ellipse cx="20" cy="18" rx="12" ry="4" fill="white" />
          <ellipse cx="15" cy="16" rx="7" ry="5" fill="white" />
          <ellipse cx="25" cy="15" rx="8" ry="5" fill="white" />
        </g>
        <g opacity="0.25" className="dark:opacity-10">
          <ellipse cx="72" cy="25" rx="10" ry="3.5" fill="white" />
          <ellipse cx="68" cy="23" rx="6" ry="4" fill="white" />
          <ellipse cx="76" cy="22" rx="7" ry="4" fill="white" />
        </g>

        {/* Sun */}
        {showSun && (
          <g className="transition-all duration-1000">
            {/* Glow */}
            <circle
              cx={sunX}
              cy={sunY}
              r="10"
              fill="url(#sun-glow)"
              className="transition-all duration-1000"
            />
            {/* Sun rays */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
              const rad = (a * Math.PI) / 180;
              return (
                <line
                  key={a}
                  x1={sunX + Math.cos(rad) * 4.5}
                  y1={sunY + Math.sin(rad) * 4.5}
                  x2={sunX + Math.cos(rad) * 7}
                  y2={sunY + Math.sin(rad) * 7}
                  stroke="#fbbf24"
                  strokeWidth="0.4"
                  strokeLinecap="round"
                  opacity="0.5"
                  className="dark:opacity-70"
                />
              );
            })}
            {/* Sun body */}
            <circle
              cx={sunX}
              cy={sunY}
              r="4"
              fill="#fbbf24"
              className="transition-all duration-1000"
            >
              <animate
                attributeName="r"
                values="3.8;4.2;3.8"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx={sunX} cy={sunY} r="2.5" fill="#fcd34d" opacity="0.6" />
          </g>
        )}

        {/* Moon */}
        {showMoon && (
          <g className="transition-all duration-1000">
            <circle cx="78" cy="15" r="6" fill="url(#moon-glow)" />
            <circle cx="78" cy="15" r="4" fill="#e0e7ff" className="dark:fill-slate-200" />
            <circle
              cx="76"
              cy="14"
              r="3.5"
              className="fill-[#bae6fd] dark:fill-[#0f172a]"
            />
            {/* Moon craters */}
            <circle cx="79" cy="14" r="0.5" fill="#c7d2fe" opacity="0.4" />
            <circle cx="77.5" cy="16.5" r="0.3" fill="#c7d2fe" opacity="0.3" />
          </g>
        )}

        {/* Stars (night) */}
        {phase === "night" &&
          Array.from({ length: 20 }).map((_, i) => (
            <circle
              key={i}
              cx={5 + (i * 37) % 90}
              cy={5 + ((i * 23) % 50)}
              r={i % 3 === 0 ? 0.4 : 0.25}
              className="fill-foreground/10 dark:fill-foreground/50"
            >
              <animate
                attributeName="opacity"
                values="0.3;0.8;0.3"
                dur={`${2 + (i % 3)}s`}
                begin={`${(i * 0.4) % 3}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}

        {/* Ground / horizon */}
        <path
          d="M 0 85 Q 25 78 50 82 Q 75 86 100 80 L 100 90 L 0 90 Z"
          className="fill-primary/15 dark:fill-primary/10"
        />
        {/* Grass tufts */}
        {[8, 22, 35, 48, 62, 78, 90].map((x) => (
          <g key={x} opacity="0.4">
            <line
              x1={x}
              y1="85"
              x2={x - 1}
              y2="81"
              className="stroke-primary"
              strokeWidth="0.5"
              strokeLinecap="round"
            />
            <line
              x1={x + 1}
              y1="85"
              x2={x + 2}
              y2="80.5"
              className="stroke-primary"
              strokeWidth="0.5"
              strokeLinecap="round"
            />
            <line
              x1={x + 0.5}
              y1="85"
              x2={x + 0.5}
              y2="79.5"
              className="stroke-primary"
              strokeWidth="0.5"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
