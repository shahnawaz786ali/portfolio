"use client";

import type { MouseEvent } from "react";
import { Cloud, Monitor, Server } from "lucide-react";
import { SkillCategory } from "@/types";
import { AnimatedStaggerItem } from "@/components/shared/animated-section";

const themes = [
  { icon: Server, command: "python manage.py runserver", result: "API ready on :8000" },
  { icon: Monitor, command: "next build", result: "Compiled successfully" },
  { icon: Cloud, command: "docker compose up -d", result: "All services running" },
];

function tint(percent: number) {
  return `color-mix(in srgb, var(--accent) ${percent}%, transparent)`;
}

function trackSpotlight(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export function SkillCategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  const theme = themes[index % themes.length];
  const Icon = theme.icon;

  return (
    <AnimatedStaggerItem className="h-full">
      <div
        onMouseMove={trackSpotlight}
        className="glow-border glass-panel group relative flex h-full flex-col overflow-hidden p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-1.5 hover:shadow-accent sm:p-7"
      >
        {/* Cursor spotlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), ${tint(18)}, transparent 65%)`,
          }}
        />
        {/* Top accent line */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
        />
        {/* Oversized index number */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-1 -top-3 select-none font-mono text-7xl font-bold text-accent opacity-[0.07] transition-opacity duration-200 group-hover:opacity-[0.14]"
        >
          0{index + 1}
        </span>

        <div className="relative flex items-center gap-4 pr-16">
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/15 text-accent"
          >
            <Icon className="size-6 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" />
          </div>
          <div>
            <h3 className="text-lg font-semibold leading-tight">{category.category}</h3>
            <p className="mt-1 font-mono text-xs text-muted">{category.skills.length} technologies</p>
          </div>
        </div>

        <p className="relative mt-4 text-sm leading-relaxed text-muted">{category.description}</p>

        <ul className="relative mt-5 flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface/70 px-2.5 py-1.5 text-xs font-medium text-foreground/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <span className="size-1.5 rounded-full bg-accent" />
              {skill}
            </li>
          ))}
        </ul>

        {/* Terminal snippet */}
        <div className="relative mt-auto pt-6">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0d14] font-mono text-[11px] leading-relaxed">
            <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
              <span className="size-2 rounded-full bg-[#ff5f57]" />
              <span className="size-2 rounded-full bg-[#febc2e]" />
              <span className="size-2 rounded-full bg-[#28c840]" />
              <span className="ml-auto text-[10px] text-white/30">bash</span>
            </div>
            <div className="px-3 py-2.5">
              <p className="truncate text-white/80">
                <span className="text-accent">$</span> {theme.command}
              </p>
              <p className="text-emerald-400/90">
                ✓ {theme.result}
                <span className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-white/60" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedStaggerItem>
  );
}
