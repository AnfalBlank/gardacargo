"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CITIES, type City } from "@/data/coverage";

const ROUTES: [string, string][] = [
  ["CGK", "UPG"],
  ["CGK", "DJJ"],
  ["CGK", "MES"],
  ["CGK", "BPN"],
  ["UPG", "DJJ"],
  ["UPG", "MDC"],
  ["SUB", "DPS"],
  ["BDO", "CGK"],
  ["MES", "BTH"],
  ["BPN", "MDC"],
  ["UPG", "AMQ"],
  ["AMQ", "DJJ"],
];

function findHub(code: string) {
  return CITIES.find((h) => h.code === code)!;
}

export function CoverageMap({
  activeCode,
  onActiveChange,
  showStats = true,
  interactive = true,
  linkCity = false,
}: {
  activeCode: string | null;
  onActiveChange: (code: string | null) => void;
  showStats?: boolean;
  interactive?: boolean;
  linkCity?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-stadium)] bg-[var(--color-ink)] p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative aspect-[2/1] w-full"
      >
        <svg
          viewBox="0 0 1000 500"
          className="h-full w-full"
          fill="none"
          role="img"
          aria-label="Peta cakupan Indonesia"
        >
          <DottedIndonesia />

          {ROUTES.map(([from, to], i) => {
            const a = findHub(from);
            const b = findHub(to);
            const cx = (a.x + b.x) / 2;
            const cy = Math.min(a.y, b.y) - 50;
            const isActiveRoute =
              activeCode && (activeCode === from || activeCode === to);
            return (
              <motion.path
                key={`${from}-${to}-${i}`}
                d={`M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`}
                stroke={isActiveRoute ? "#F37338" : "rgba(255,255,255,0.25)"}
                strokeWidth={isActiveRoute ? 1.5 : 1}
                strokeDasharray={isActiveRoute ? "0" : "4 6"}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.2 + i * 0.06,
                  duration: 1.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            );
          })}

          {CITIES.map((h, i) => (
            <HubMarker
              key={h.code}
              hub={h}
              index={i}
              active={activeCode === h.code}
              onActive={onActiveChange}
              interactive={interactive}
              linkCity={linkCity}
            />
          ))}
        </svg>
      </motion.div>

      {showStats ? (
        <div className="mt-6 grid grid-cols-2 gap-4 text-[var(--color-canvas)] sm:grid-cols-4">
          {[
            { k: "75+", v: "Kota terjangkau" },
            { k: "16", v: "Hub utama" },
            { k: "12", v: "Rute same-day" },
            { k: "24/7", v: "Operasional" },
          ].map((s) => (
            <div
              key={s.k}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
            >
              <div className="font-display text-[28px] tracking-tight">
                {s.k}
              </div>
              <div className="text-[12px] uppercase tracking-[0.18em] text-white/60">
                {s.v}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function HubMarker({
  hub,
  index,
  active,
  onActive,
  interactive,
  linkCity,
}: {
  hub: City;
  index: number;
  active: boolean;
  onActive: (code: string | null) => void;
  interactive: boolean;
  linkCity: boolean;
}) {
  const inner = (
    <motion.g
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.6 + index * 0.04, duration: 0.4 }}
      onMouseEnter={() => interactive && onActive(hub.code)}
      onFocus={() => interactive && onActive(hub.code)}
      tabIndex={interactive ? 0 : -1}
      style={{ cursor: interactive ? "pointer" : "default" }}
    >
      {active ? (
        <circle cx={hub.x} cy={hub.y} r="14" fill="rgba(243,115,56,0.25)">
          <animate
            attributeName="r"
            values="6;18;6"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.6;0;0.6"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      ) : null}
      <circle
        cx={hub.x}
        cy={hub.y}
        r={active ? 6 : 4}
        fill={active ? "#F37338" : "#FCFBFA"}
      />
      <text
        x={hub.x + 10}
        y={hub.y + 4}
        fill="white"
        fontSize="11"
        fontWeight="500"
        style={{ pointerEvents: "none" }}
      >
        {hub.city}
        {hub.badge ? (
          <tspan
            x={hub.x + 10}
            dy="14"
            fontSize="9"
            fill="rgba(243,115,56,0.95)"
          >
            {hub.badge.toUpperCase()}
          </tspan>
        ) : null}
      </text>
    </motion.g>
  );

  if (linkCity) {
    return (
      <Link href={`/coverage/${hub.slug}`} aria-label={hub.city}>
        {inner}
      </Link>
    );
  }
  return inner;
}

function DottedIndonesia() {
  const dots: { x: number; y: number; o: number }[] = [];
  const islands = [
    { cx: 220, cy: 230, rx: 110, ry: 70, rot: -25 },
    { cx: 430, cy: 350, rx: 120, ry: 22, rot: -5 },
    { cx: 540, cy: 250, rx: 95, ry: 70, rot: 0 },
    { cx: 660, cy: 260, rx: 50, ry: 70, rot: 10 },
    { cx: 880, cy: 280, rx: 100, ry: 60, rot: -5 },
    { cx: 790, cy: 290, rx: 30, ry: 25, rot: 0 },
    { cx: 555, cy: 385, rx: 70, ry: 14, rot: 0 },
  ];
  for (let x = 60; x <= 960; x += 14) {
    for (let y = 130; y <= 430; y += 14) {
      let inside = false;
      for (const isl of islands) {
        const rad = (isl.rot * Math.PI) / 180;
        const dx = x - isl.cx;
        const dy = y - isl.cy;
        const xr = dx * Math.cos(rad) + dy * Math.sin(rad);
        const yr = -dx * Math.sin(rad) + dy * Math.cos(rad);
        if (
          (xr * xr) / (isl.rx * isl.rx) + (yr * yr) / (isl.ry * isl.ry) <=
          1
        ) {
          inside = true;
          break;
        }
      }
      if (inside) {
        const seed = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
        const o = 0.4 + Math.abs(seed) * 0.4;
        dots.push({ x, y, o });
      }
    }
  }
  return (
    <g>
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r="1.4"
          fill={`rgba(255,255,255,${d.o.toFixed(2)})`}
        />
      ))}
    </g>
  );
}
