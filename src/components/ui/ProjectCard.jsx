import { ArrowUpRight } from "lucide-react";
import Badge from "./Badge";
import FlowDiagram from "./FlowDiagram";
import Reveal from "./Reveal";

export default function ProjectCard({ title, meta, summary, stack, flow, links = [], note }) {
  return (
    <Reveal>
      <article className="rounded-3xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10 md:p-8">
        <p className="text-sm text-brand">{meta}</p>
        <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight">{title}</h3>
        <p className="mt-3 max-w-prose leading-relaxed text-ink/75">{summary}</p>

        {flow && <FlowDiagram steps={flow} />}

        <div className="mt-5 flex flex-wrap gap-2">
          {stack.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>

        {(links.length > 0 || note) && (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                {l.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
            {note && <span className="text-ink/55">{note}</span>}
          </div>
        )}
      </article>
    </Reveal>
  );
}
