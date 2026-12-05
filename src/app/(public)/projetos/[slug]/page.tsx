import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type ProjectDetailsProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailsPage({ params }: ProjectDetailsProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="project-detail">
      <section className="project-detail-hero" aria-labelledby="project-title">
        {project.detailVideo ? (
          <>
            <video
              className="project-detail-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={project.coverImage}
              aria-hidden="true"
            >
              <source src={project.detailVideo} type="video/mp4" />
            </video>
            <div className="project-detail-overlay" aria-hidden="true" />
          </>
        ) : null}
        <div className="container project-detail-content">
          <Link href="/projetos">← Todos os projetos</Link>
          <p className="eyebrow">Projeto selecionado</p>
          <h1 id="project-title">{project.title}</h1>
          <p className="project-detail-summary">{project.description}</p>
          <div className="tag-list">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="detail-actions">
            {project.liveUrl ? <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Abrir aplicação</a> : null}
            {project.repositoryUrl ? <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">Ver repositório</a> : null}
          </div>
        </div>
      </section>
    </main>
  );
}
