import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type ProjectDetailsProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailsPage({ params }: ProjectDetailsProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="container page project-detail">
      <Link href="/projetos">← Todos os projetos</Link>
      <p className="eyebrow">Projeto selecionado</p>
      <h1>{project.title}</h1>
      <p className="project-detail-summary">{project.description}</p>
      <div className="tag-list">
        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
      </div>
      <div className="detail-actions">
        {project.liveUrl ? <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Abrir aplicação</a> : null}
        {project.repositoryUrl ? <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">Ver repositório</a> : null}
      </div>
    </main>
  );
}
