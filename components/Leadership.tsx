import { leadership } from "@/data/portfolio";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function LeadershipSection() {
  return (
    <Section id="leadership" index="03" label="Campus leadership" title="Beyond the terminal.">
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {leadership.map((item, i) => (
          <li key={`${item.role}-${item.org}`}>
            <Reveal delay={i * 80} className="card flex h-full flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <Logo src={item.logo} alt={`${item.org} logo`} size={48} />
                <p className="font-mono text-xs text-muted">{item.period}</p>
              </div>
              <h3 className="mt-6 font-display text-xl leading-snug">{item.role}</h3>
              <p className="mt-1 text-sm text-muted">{item.org}</p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-[0.95rem] leading-relaxed">
                {item.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
