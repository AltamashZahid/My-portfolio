"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { projects } from "@/data/portfolio";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHubIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Tags } from "./Tags";

const pad = (n: number) => String(n).padStart(2, "0");

export function Projects() {
  const [index, setIndex] = useState(0);
  const total = projects.length;
  const wrapRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useRef(false);

  const select = useCallback(
    (next: number, moveFocus = false) => {
      const i = (next + total) % total;
      setIndex(i);
      if (moveFocus) tabRefs.current[i]?.focus();
    },
    [total],
  );

  // Track whether the switcher is on screen, so ←/→ only act while it's visible.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Global ←/→ while the section is visible (ignored while typing or with modifiers).
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (!inView.current || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const focusOnTab = tabRefs.current.includes(document.activeElement as HTMLButtonElement);
      setIndex((cur) => {
        const i = (cur + (e.key === "ArrowRight" ? 1 : -1) + total) % total;
        if (focusOnTab) requestAnimationFrame(() => tabRefs.current[i]?.focus());
        return i;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  // ↑/↓/Home/End inside the vertical tab list (WAI-ARIA tabs pattern).
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      Home: 0,
      End: total - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  const p = projects[index];

  return (
    <Section id="projects" index="04" label="Featured projects" title="Things I've built, measured, and broken on purpose.">
      <Reveal>
        <div ref={wrapRef} className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          {/* Index list */}
          <div
            role="tablist"
            aria-label="Projects"
            aria-orientation="vertical"
            className="flex flex-col border-t border-line"
          >
            {projects.map((proj, i) => {
              const selected = i === index;
              return (
                <button
                  key={proj.slug}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`tab-${proj.slug}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="project-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={onTabKey}
                  className={`group relative flex items-baseline gap-4 border-b border-line py-4 pl-4 pr-2 text-left transition-colors md:py-5 ${
                    selected ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 bg-accent transition-transform duration-300 ${
                      selected ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <span className={`font-mono text-xs ${selected ? "text-accent" : ""}`}>{pad(i + 1)}</span>
                  <span className="flex-1 font-display text-lg leading-snug transition-transform duration-300 group-hover:translate-x-1 md:text-xl">
                    {proj.title}
                  </span>
                  <span className="font-mono text-xs text-muted">{proj.year}</span>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`tab-${p.slug}`}
            tabIndex={0}
            className="card flex flex-col p-6 hover:translate-y-0 md:p-8"
          >
            <div key={p.slug} className="flex flex-1 animate-fade-up flex-col">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs text-muted">
                  <span className="text-accent">{pad(index + 1)}</span> / {pad(total)}
                </p>
                <p className="font-mono text-xs text-muted">{p.year}</p>
              </div>

              <h3 className="mt-6 font-display text-3xl leading-tight md:text-4xl">{p.title}</h3>
              <p className="mt-2 text-muted">{p.tagline}</p>
              <p className="mt-5 leading-relaxed text-fg/90">{p.description}</p>

              <ul className="mt-6 space-y-3">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Tags items={p.tags} />
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                <div className="flex flex-wrap gap-2">
                  {p.links.code && (
                    <a href={p.links.code} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5">
                      <GitHubIcon width={16} height={16} />
                      Code
                      <span className="sr-only"> for {p.title} (opens in a new tab)</span>
                    </a>
                  )}
                  {p.links.live && (
                    <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5">
                      Live demo
                      <ArrowUpRight width={16} height={16} />
                      <span className="sr-only"> of {p.title} (opens in a new tab)</span>
                    </a>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => select(index - 1)}
                    aria-label="Previous project"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-fg"
                  >
                    <ArrowLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => select(index + 1)}
                    aria-label="Next project"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-fg"
                  >
                    <ArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-4 hidden font-mono text-xs text-muted lg:block" aria-hidden="true">
          Tip: use ← → to switch projects
        </p>
        <p className="sr-only" aria-live="polite">
          Project {index + 1} of {total}: {p.title}
        </p>
      </Reveal>
    </Section>
  );
}
