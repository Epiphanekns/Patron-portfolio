"use client";

import { useEffect, useState } from "react";
import { SKILL_AXES } from "@/lib/skills";

const SIZE = 320;
const CENTER = SIZE / 2;
const MAX_R = 118;
const RINGS = [0.25, 0.5, 0.75, 1];

function pointAt(index, total, r) {
  const angle = -90 + index * (360 / total);
  const rad = (angle * Math.PI) / 180;
  return {
    x: CENTER + r * Math.cos(rad),
    y: CENTER + r * Math.sin(rad),
  };
}

function polygonPoints(values) {
  return values
    .map((v, i) => {
      const { x, y } = pointAt(i, values.length, (v / 100) * MAX_R);
      return `${x},${y}`;
    })
    .join(" ");
}

export default function SkillsRadar() {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 120);
    return () => clearTimeout(t);
  }, []);

  const total = SKILL_AXES.length;
  const valuePoints = polygonPoints(SKILL_AXES.map((s) => s.value));

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-10">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="w-full max-w-[340px] shrink-0"
        role="img"
        aria-label="Graphique radar des compétences"
      >
        <defs>
          <linearGradient id="radarFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7A29" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3ECF8E" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* rings */}
        {RINGS.map((r) => (
          <polygon
            key={r}
            points={polygonPoints(SKILL_AXES.map(() => r * 100))}
            fill="none"
            stroke="#232A34"
            strokeWidth="1"
          />
        ))}

        {/* axes */}
        {SKILL_AXES.map((s, i) => {
          const { x, y } = pointAt(i, total, MAX_R);
          return (
            <line
              key={s.label}
              x1={CENTER}
              y1={CENTER}
              x2={x}
              y2={y}
              stroke="#232A34"
              strokeWidth="1"
            />
          );
        })}

        {/* value polygon, animated in from the center */}
        <g
          style={{
            transform: mounted ? "scale(1)" : "scale(0)",
            transformOrigin: `${CENTER}px ${CENTER}px`,
            transition: "transform 900ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <polygon points={valuePoints} fill="url(#radarFill)" stroke="#FF7A29" strokeWidth="2" />
        </g>

        {/* vertices */}
        {SKILL_AXES.map((s, i) => {
          const { x, y } = pointAt(i, total, (s.value / 100) * MAX_R);
          const isActive = active === i;
          return (
            <circle
              key={s.label}
              cx={x}
              cy={y}
              r={isActive ? 6 : 4}
              fill={isActive ? "#3ECF8E" : "#FF7A29"}
              stroke="#0A0C10"
              strokeWidth="1.5"
              className="cursor-pointer transition-all"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              tabIndex={0}
            >
              <title>{`${s.label} — ${s.value}%`}</title>
            </circle>
          );
        })}

        {/* labels */}
        {SKILL_AXES.map((s, i) => {
          const { x, y } = pointAt(i, total, MAX_R + 26);
          const cos = Math.cos(((-90 + i * (360 / total)) * Math.PI) / 180);
          const anchor = cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle";
          return (
            <text
              key={s.label}
              x={x}
              y={y}
              textAnchor={anchor}
              className="hidden font-mono sm:block"
              fill={active === i ? "#EDEFF3" : "#AEB6C2"}
              fontSize="11"
            >
              {s.label}
            </text>
          );
        })}
      </svg>

      <ul className="w-full space-y-3 font-mono text-sm">
        {SKILL_AXES.map((s, i) => (
          <li
            key={s.label}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className={`flex items-center justify-between gap-4 rounded border px-3 py-2 transition-colors ${
              active === i ? "border-amber/40 bg-amber/5" : "border-line"
            }`}
          >
            <div>
              <p className="text-chalk">{s.label}</p>
              <p className="text-xs text-fog">{s.detail}</p>
            </div>
            <span className="text-mint">{s.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
