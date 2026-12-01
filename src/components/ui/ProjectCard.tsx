import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-media">
        <span>PROJETO</span>
      </div>
      <div className="project-card-body">
        <p className="project-index">{project.slug}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tag-list">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <Link className="project-link" href={`/projetos/${project.slug}`}>
          Inspecionar <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
