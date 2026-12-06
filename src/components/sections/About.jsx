import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { profile } from "../../data/siteData";

export default function About() {
  return (
    <Section id="about" title="Tentang saya">
      <Reveal className="space-y-4 text-lg leading-relaxed text-ink/80">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {profile.areas.map((area, i) => (
          <Reveal key={area.title} delay={i * 0.12} className="rounded-2xl border border-line bg-card p-6">
            <h3 className="font-display text-lg font-extrabold">{area.title}</h3>
            <ul className="mt-3 space-y-2 text-ink/75">
              {area.items.map((it) => (
                <li key={it} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
