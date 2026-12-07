import { contact, site, socials } from "@/data/portfolio";
import { asset } from "@/lib/asset";
import { ArrowUpRight, CodeforcesIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const rows = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: MailIcon, external: false },
  { label: "GitHub", value: socials.github.href.replace(/^https?:\/\/(www\.)?/, ""), href: socials.github.href, Icon: GitHubIcon, external: true },
  { label: "LinkedIn", value: socials.linkedin.href.replace(/^https?:\/\/(www\.)?/, ""), href: socials.linkedin.href, Icon: LinkedInIcon, external: true },
  { label: "Codeforces", value: socials.codeforces.href.replace(/^https?:\/\/(www\.)?/, ""), href: socials.codeforces.href, Icon: CodeforcesIcon, external: true },
];

export function Contact() {
  return (
    <Section id="contact" index="06" label={contact.label} title={contact.title}>
      <div className="grid gap-12 md:grid-cols-[12rem_1fr] md:gap-8">
        <Reveal className="flex md:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(site.avatar)}
            alt={`Portrait of ${site.name}`}
            width={128}
            height={128}
            loading="lazy"
            className="h-24 w-24 rounded-full border border-line object-cover md:h-32 md:w-32"
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal delay={80}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-xs">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {contact.badge}
            </p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-fg/90">{contact.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={asset(site.resume)} target="_blank" rel="noopener" className="btn-primary">
                <DownloadIcon />
                Resume PDF
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={`mailto:${site.email}`} className="btn-ghost">
                <MailIcon />
                Email me
              </a>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <ul className="border-t border-line">
              {rows.map(({ label, value, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 border-b border-line py-4 transition-colors hover:text-accent"
                  >
                    <Icon className="text-muted transition-colors group-hover:text-accent" />
                    <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-muted">{label}</span>
                    <span className="min-w-0 flex-1 truncate">{value}</span>
                    <ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
