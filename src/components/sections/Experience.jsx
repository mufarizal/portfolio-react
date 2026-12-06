import Section from "../ui/Section";
import Reveal from "../ui/Reveal";
import { experience } from "../../data/siteData";

export default function Experience() {
  return (
    <Section id="experience" title="Pengalaman" intro="Magang yang menggabungkan backend dan lapangan." tinted>
      <div className="space-y-10 border-l-2 border-line pl-8">
        {experience.map((job) => (
          <Reveal key={job.company} className="relative">
            <span className="absolute -left-[2.6rem] top-1.5 h-4 w-4 rounded-full border-[3px] border-brand bg-card" />
            <p className="text-sm text-brand">{job.period}</p>
            <h3 className="font-display text-2xl font-extrabold">{job.role}</h3>
            <p className="text-ink/60">{job.company}</p>
            <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-ink/80 marker:text-brand">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
