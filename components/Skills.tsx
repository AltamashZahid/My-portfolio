import { skills } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" index="05" label="Technical skills" title="The toolkit.">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 80}>
            <h3 className="eyebrow border-b border-fg pb-3 text-fg">
              <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="ml-3">{group.title}</span>
            </h3>
            <ul>
              {group.items.map((item) => (
                <li key={item} className="border-b border-line py-3 text-[0.95rem]">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
