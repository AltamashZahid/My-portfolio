import { hero, site } from "@/data/portfolio";
import { ArrowRight, MailIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Hero() {
  const [first, ...rest] = site.name.split(" ");
  return (
    <section id="top" aria-labelledby="hero-title" className="container pb-20 pt-14 md:pb-32 md:pt-24">
      <Reveal>
        <p className="eyebrow flex items-center gap-3 text-muted">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {hero.eyebrow}
        </p>
      </Reveal>

      <Reveal delay={80}>
        <h1
          id="hero-title"
          className="mt-6 font-display text-[clamp(3.25rem,12vw,9.5rem)] font-medium leading-[0.92] tracking-[-0.035em]"
        >
          <span className="block">{first}</span>
          <span className="block">
            {rest.join(" ")}
            <span className="text-accent">.</span>
          </span>
        </h1>
      </Reveal>

      <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[12rem_1fr] md:gap-8">
        <div className="hidden md:block" aria-hidden="true" />
        <div>
          <Reveal delay={160}>
            <p className="max-w-2xl text-xl leading-snug sm:text-2xl md:text-[1.75rem]">
              {hero.intro}
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-4 font-mono text-xs text-muted sm:text-sm">{hero.subline}</p>
          </Reveal>
          <Reveal delay={280} className="mt-10 flex flex-wrap gap-3">
            <a href={hero.primaryCta.href} className="btn-primary group">
              {hero.primaryCta.label}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={hero.secondaryCta.href} className="btn-ghost">
              <MailIcon />
              {hero.secondaryCta.label}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
