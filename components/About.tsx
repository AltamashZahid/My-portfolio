import { about } from "@/data/portfolio";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function About() {
  const { education: edu } = about;
  return (
    <Section id="about" index="01" label={about.label} title={about.title}>
      <div className="grid gap-8 md:grid-cols-[12rem_1fr]">
        <div className="hidden md:block" aria-hidden="true" />
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-lg leading-relaxed text-fg/90">
            {about.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-2">
              <Tags items={about.chips} label="Focus areas" />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card p-6">
              <p className="eyebrow text-muted">Education</p>
              <div className="mt-5 flex items-start gap-4">
                <Logo src={edu.logo} alt={`${edu.school} logo`} size={56} />
                <div>
                  <h3 className="font-display text-xl leading-tight">{edu.school}</h3>
                  <p className="mt-1 text-sm text-muted">{edu.degree}</p>
                  <p className="mt-3 font-mono text-xs text-muted">{edu.period}</p>
                </div>
              </div>
              <p className="mt-5 border-t border-line pt-4 font-mono text-xs leading-relaxed text-muted">
                {edu.detail}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-3 md:mt-20 lg:grid-cols-4 lg:gap-4">
        {about.stats.map((s, i) => (
          <li key={s.label}>
            <Reveal delay={i * 70} className="card flex h-full flex-col justify-between p-5 md:p-6">
              <p className="font-mono text-3xl font-medium tracking-tight md:text-4xl">{s.value}</p>
              <div className="mt-6">
                <p className="text-sm">{s.label}</p>
                {s.note && <p className="mt-0.5 font-mono text-xs text-muted">{s.note}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
