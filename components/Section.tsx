import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Editorial section shell: "01 — Label" eyebrow + display heading. */
export function Section({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line py-20 md:py-28">
      <div className="container">
        <Reveal className="mb-12 grid gap-4 md:mb-16 md:grid-cols-[12rem_1fr] md:gap-8">
          <p className="eyebrow pt-2 text-muted">
            <span className="text-accent">{index}</span> — {label}
          </p>
          <h2
            id={headingId}
            className="max-w-3xl font-display text-[2rem] leading-[1.05] tracking-tight sm:text-4xl md:text-5xl"
          >
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
