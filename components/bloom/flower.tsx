"use client";

import { cn } from "@/lib/utils";

interface FlowerProps {
  type?: number;
  size?: "sm" | "md" | "lg" | "xl";
  petalsRemaining?: number; // 0-8
  className?: string;
  animated?: boolean;
  wilted?: boolean;
}

const SIZES = {
  sm: { w: 36, h: 36, petal: 10, center: 5, stemH: 8 },
  md: { w: 64, h: 72, petal: 16, center: 8, stemH: 16 },
  lg: { w: 100, h: 112, petal: 24, center: 12, stemH: 24 },
  xl: { w: 160, h: 180, petal: 38, center: 18, stemH: 36 },
};

// 8 beautiful flower palettes
const FLOWER_PALETTES = [
  { petals: ["#f9a8c9", "#f48fb1", "#ec407a"], center: "#ffca28", stem: "#66bb6a" },
  { petals: ["#ce93d8", "#ba68c8", "#ab47bc"], center: "#ffa726", stem: "#4caf50" },
  { petals: ["#90caf9", "#64b5f6", "#42a5f5"], center: "#ffee58", stem: "#66bb6a" },
  { petals: ["#80deea", "#4dd0e1", "#26c6da"], center: "#fff176", stem: "#4caf50" },
  { petals: ["#ffab91", "#ff8a65", "#ff7043"], center: "#fff59d", stem: "#81c784" },
  { petals: ["#a5d6a7", "#81c784", "#66bb6a"], center: "#ffca28", stem: "#43a047" },
  { petals: ["#ffe082", "#ffd54f", "#ffca28"], center: "#ff8a65", stem: "#66bb6a" },
  { petals: ["#ef9a9a", "#e57373", "#ef5350"], center: "#ffd54f", stem: "#4caf50" },
];

function PetalShape({
  cx,
  cy,
  angle,
  size,
  colors,
  visible,
  wilted,
  index,
}: {
  cx: number;
  cy: number;
  angle: number;
  size: number;
  colors: string[];
  visible: boolean;
  wilted: boolean;
  index: number;
}) {
  const gradientId = `petal-grad-${angle}-${index}`;
  const rx = size * 0.72;
  const ry = size * 0.38;

  if (!visible) return null;

  return (
    <g
      className="transition-all duration-700 ease-in-out"
      style={{
        opacity: wilted ? 0.4 : 1,
        transformOrigin: `${cx}px ${cy}px`,
        transform: wilted ? `rotate(${angle + 10}deg) scale(0.85)` : "none",
      }}
    >
      <defs>
        <radialGradient id={gradientId} cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="60%" stopColor={colors[1]} />
          <stop offset="100%" stopColor={colors[2]} />
        </radialGradient>
      </defs>
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        transform={`rotate(${angle}, ${cx}, ${cy})`}
        fill={`url(#${gradientId})`}
        stroke={colors[2]}
        strokeWidth="0.5"
        strokeOpacity="0.3"
        style={{
          filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.08))",
        }}
      />
      {/* Inner petal line for detail */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx * 0.5}
        ry={ry * 0.3}
        transform={`rotate(${angle}, ${cx}, ${cy})`}
        fill="none"
        stroke={colors[0]}
        strokeWidth="0.5"
        opacity="0.4"
      />
    </g>
  );
}

export function Flower({
  type = 0,
  size = "md",
  petalsRemaining = 8,
  className,
  animated = false,
  wilted = false,
}: FlowerProps) {
  const s = SIZES[size];
  const palette = FLOWER_PALETTES[type % FLOWER_PALETTES.length];
  const totalPetals = 8;
  const midX = s.w / 2;
  const flowerY = s.w / 2;
  const showStem = size !== "sm";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center shrink-0",
        animated && "animate-bloom-in",
        className
      )}
      style={{ width: s.w, height: s.h }}
    >
      <svg
        viewBox={`0 0 ${s.w} ${s.h}`}
        className={cn("w-full h-full")}
        aria-hidden="true"
      >
        {/* Stem */}
        {showStem && (
          <g>
            <path
              d={`M ${midX} ${flowerY + s.center} Q ${midX - 2} ${flowerY + s.center + s.stemH * 0.5} ${midX} ${flowerY + s.center + s.stemH}`}
              stroke={palette.stem}
              strokeWidth={size === "xl" ? 3 : size === "lg" ? 2.5 : 1.5}
              fill="none"
              strokeLinecap="round"
              opacity={wilted ? 0.5 : 0.8}
            />
            {/* Left leaf */}
            {(size === "lg" || size === "xl") && (
              <ellipse
                cx={midX - s.petal * 0.5}
                cy={flowerY + s.center + s.stemH * 0.45}
                rx={s.petal * 0.3}
                ry={s.petal * 0.15}
                transform={`rotate(-30, ${midX - s.petal * 0.5}, ${flowerY + s.center + s.stemH * 0.45})`}
                fill={palette.stem}
                opacity={wilted ? 0.3 : 0.6}
              />
            )}
            {/* Right leaf */}
            {size === "xl" && (
              <ellipse
                cx={midX + s.petal * 0.5}
                cy={flowerY + s.center + s.stemH * 0.65}
                rx={s.petal * 0.25}
                ry={s.petal * 0.12}
                transform={`rotate(25, ${midX + s.petal * 0.5}, ${flowerY + s.center + s.stemH * 0.65})`}
                fill={palette.stem}
                opacity={wilted ? 0.3 : 0.6}
              />
            )}
          </g>
        )}

        {/* Petals */}
        {Array.from({ length: totalPetals }).map((_, i) => {
          const angle = (i * 360) / totalPetals - 90;
          const rad = ((angle + 90) * Math.PI) / 180;
          const cx = midX + Math.cos(rad) * s.petal * 0.55;
          const cy = flowerY + Math.sin(rad) * s.petal * 0.55;
          const visible = i < petalsRemaining;
          return (
            <PetalShape
              key={i}
              index={i}
              cx={cx}
              cy={cy}
              angle={angle + 90}
              size={s.petal}
              colors={palette.petals}
              visible={visible}
              wilted={wilted}
            />
          );
        })}

        {/* Center */}
        <circle
          cx={midX}
          cy={flowerY}
          r={s.center}
          fill={palette.center}
          className="transition-all duration-500"
          style={{
            filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.12))",
          }}
        />
        {/* Center detail - inner circle */}
        <circle
          cx={midX}
          cy={flowerY}
          r={s.center * 0.55}
          fill="none"
          stroke={palette.center}
          strokeWidth="0.5"
          opacity="0.4"
          style={{ filter: "brightness(0.85)" }}
        />
        {/* Center dots */}
        {size !== "sm" &&
          [0, 90, 180, 270].map((a) => {
            const r2 = s.center * 0.35;
            const rad2 = (a * Math.PI) / 180;
            return (
              <circle
                key={a}
                cx={midX + Math.cos(rad2) * r2}
                cy={flowerY + Math.sin(rad2) * r2}
                r={s.center * 0.08}
                fill={palette.petals[2]}
                opacity="0.35"
              />
            );
          })}
      </svg>
    </div>
  );
}

export function FallingPetal({
  delay = 0,
  color,
}: {
  delay?: number;
  color?: string;
}) {
  const left = 25 + Math.random() * 50;
  const top = 5 + Math.random() * 25;
  return (
    <svg
      viewBox="0 0 20 14"
      className="absolute w-5 h-4 animate-petal-fall pointer-events-none"
      style={{
        animationDelay: `${delay}ms`,
        left: `${left}%`,
        top: `${top}%`,
      }}
      aria-hidden="true"
    >
      <ellipse
        cx={10}
        cy={7}
        rx={9}
        ry={5}
        fill={color || "#f48fb1"}
        opacity={0.75}
      />
      <ellipse
        cx={8}
        cy={6}
        rx={4}
        ry={2.5}
        fill={color || "#f9a8c9"}
        opacity={0.5}
      />
    </svg>
  );
}

export function MiniFlower({
  completed,
  type = 0,
}: {
  completed: boolean;
  type?: number;
}) {
  return (
    <Flower
      type={type}
      size="sm"
      petalsRemaining={completed ? 8 : 3}
      wilted={!completed}
    />
  );
}
