import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function ProjectsPage() {
  return (
    <main className="container page">
      <p className="catalog-status"><span />SYS.RUN // CATÁLOGO DE PROJETOS</p>
      <SectionHeading
        eyebrow="Engenharia de sistemas"
        title="Projetos selecionados"
        description="Projetos acadêmicos e práticos voltados à infraestrutura, desenvolvimento web e APIs."
      />
      <div className="project-grid projects-page-grid">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </main>
  );
}
