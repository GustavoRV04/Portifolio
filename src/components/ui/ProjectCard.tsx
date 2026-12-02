import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-media">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={`Captura de tela do projeto ${project.title}`}
            fill
            sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 33vw"
            className="project-card-image"
          />
        ) : null}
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
        <div className="project-card-actions">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Acessar projeto <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
          {project.repositoryUrl ? (
            <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
              Código-fonte <Github size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>
        <Link className="project-link" href={`/projetos/${project.slug}`}>
          Detalhes <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
