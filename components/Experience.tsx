import { experience } from "@/data/portfolio";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function ExperienceSection() {
  return (
    <Section id="experience" index="02" label="Work experience" title="Where I've shipped code.">
      <ol className="space-y-6">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`}>
            <Reveal>
              <article className="grid gap-6 md:grid-cols-[12rem_1fr] md:gap-8">
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <Logo src={job.logo} alt={`${job.company} logo`} size={56} />
                  <p className="font-mono text-xs text-muted">{job.period}</p>
                </div>
                <div className="card p-6 md:p-8">
                  <header>
                    <h3 className="font-display text-2xl leading-tight md:text-3xl">{job.company}</h3>
                    <p className="mt-1 text-muted">
                      {job.role} · {job.location}
                    </p>
                    <p className="mt-4 text-fg/90">{job.summary}</p>
                  </header>
                  <ul className="mt-6 space-y-3">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-relaxed">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <Tags items={job.tags} />
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
