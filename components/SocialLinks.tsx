import { socials } from "@/data/portfolio";
import { CodeforcesIcon, GitHubIcon, LinkedInIcon } from "./Icons";

const items = [
  { ...socials.github, Icon: GitHubIcon },
  { ...socials.linkedin, Icon: LinkedInIcon },
  { ...socials.codeforces, Icon: CodeforcesIcon },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-fg"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
