import { hero, site } from "@/data/portfolio";
import { asset } from "@/lib/asset";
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

      <div className="mt-6 flex items-end justify-between gap-6">
        <Reveal delay={80}>
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.75rem,8.5vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.03em]"
          >
            <span className="block">{first}</span>
            <span className="block">
              {rest.join(" ")}
              <span className="text-accent">.</span>
            </span>
          </h1>
        </Reveal>
        <Reveal delay={140} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(site.portrait)}
            alt={`Portrait of ${site.name}`}
            width={480}
            height={600}
            fetchPriority="high"
            className="w-24 rounded-2xl border border-line object-cover sm:w-36 md:w-48 lg:w-56"
            style={{ aspectRatio: "4 / 5" }}
          />
        </Reveal>
      </div>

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
