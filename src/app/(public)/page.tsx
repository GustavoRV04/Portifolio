import Link from "next/link";
import { ArrowRight, Download, Rocket } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-inner">
          <div className="availability"><span />Disponível para estágio ou júnior <b>|</b> {profile.location}</div>
          <p className="hero-eyebrow">// ARQUITETURA DE SISTEMAS &amp; ENGENHARIA MODERNA</p>
          <h1>{profile.role}</h1>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <Link href="/projetos" className="button button-primary">
              <Rocket size={18} /> Explorar projetos
            </Link>
            <Link href="/sobre" className="button button-secondary">
              <Download size={18} /> Conhecer trajetória
            </Link>
          </div>
        </div>
      </section>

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
