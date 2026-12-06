import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import Badge from "../ui/Badge";
import { skills } from "../../data/siteData";

export default function Skills() {
  return (
    <Section id="skills" title="Skill" intro="Teknologi yang pernah saya pakai di proyek nyata." tinted>
      <dl className="space-y-6">
        {Object.entries(skills).map(([group, items], i) => (
          <Reveal key={group} delay={i * 0.06} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:items-baseline">
            <dt className="font-display text-lg font-extrabold">{group}</dt>
            <dd className="flex flex-wrap gap-2">
              {items.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
