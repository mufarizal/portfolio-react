import Section from "../ui/Section";
import ProjectCard from "../ui/ProjectCard";
import { projects } from "../../data/siteData";

export default function Projects() {
  return (
    <Section id="projects" title="Project" intro="Dari tugas akhir, magang, sampai aplikasi yang dipakai di produksi.">
      <div className="space-y-8">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </Section>
  );
}
