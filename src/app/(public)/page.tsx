import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSection } from "@/components/sections/HeroSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <section className="container content-section">
        <div className="metrics-grid">
          <div><small>REPOSITÓRIOS</small><strong>GitHub</strong><span>@GustavoRV04</span></div>
          <div><small>LINGUAGENS EM FOCO</small><strong>C# &amp; TS</strong><span>+ Python</span></div>
          <div><small>INFRA &amp; REDES</small><strong>Ativos CEF</strong><span>Produção</span></div>
          <div><small>ESTRUTURAS DE DADOS</small><strong>Pilhas &amp; listas</strong><span>Qualidade</span></div>
        </div>

        <div className="heading-row">
          <SectionHeading eyebrow="Produção & Código Fonte" title="Destaques em Tempo Real" />
          <Link className="text-link" href="/projetos">Ver todos os projetos <ArrowRight size={16} /></Link>
        </div>
        <div className="project-grid">
          {projects.filter((project) => project.featured).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
