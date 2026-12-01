import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, ExternalLink, Network, Router, ShieldCheck } from "lucide-react";
import { technologies } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyMatrix, TechnologyTerminal } from "@/components/sections/TechnologyMatrix";

const principles = [
  {
    icon: Network,
    title: "Infraestrutura & Conectividade",
    description: "Experiência prática em redes ajuda a diagnosticar problemas e pensar em disponibilidade e operação.",
    detail: "TCP/IP • DNS • ICMP",
  },
  {
    icon: Code2,
    title: "Estruturas & Algoritmos",
    description: "Estudo de estruturas de dados e complexidade para construir soluções adequadas ao problema.",
    detail: "Pilhas • Listas • Algoritmos",
  },
  {
    icon: ShieldCheck,
    title: "Qualidade & Boas Práticas",
    description: "Organização, legibilidade, validação e versionamento como parte do processo de desenvolvimento.",
    detail: "Código limpo • Git • Validação",
  },
];

export default function TechnologiesPage() {
  return (
    <main className="container page technologies-page">
      <header className="technology-page-header">
        <p className="eyebrow"><span className="status-pulse" /> SYSCFG // TELEMETRY &amp; STACK MATRIX</p>
        <div className="technology-intro">
          <div>
            <h1>Stack Tecnológica <span>&amp;</span><br /> Proficiências</h1>
            <p>
              Ferramentas, linguagens e ecossistemas que estudo e utilizo para desenvolver
              sistemas, aplicações e soluções de infraestrutura.
            </p>
          </div>
          <div className="technology-summary" aria-label="Resumo das áreas de estudo">
            <div><strong>{technologies.length}+</strong><small>Tecnologias<br />no meu stack</small></div>
            <div><strong>Em transição</strong><small>Redes <span>→</span> Software</small></div>
            <div><strong>Em evolução</strong><small>Foco em boas<br />práticas</small></div>
          </div>
        </div>
      </header>

      <TechnologyTerminal />

      <section className="technology-matrix-section">
        <TechnologyMatrix technologies={technologies} />
      </section>

      <section className="learning-section">
        <SectionHeading
          eyebrow="Análise comparativa & metodologia de aprendizado"
          title="Fundamentos & Aprendizado Contínuo"
          description="Conhecimentos construídos na prática, na graduação e em projetos próprios."
        />
        <div className="principle-grid">
          {principles.map(({ icon: Icon, title, description, detail }) => (
            <article className="principle-card" key={title}>
              <div className="principle-heading">
                <span><Icon size={20} aria-hidden="true" /></span>
                <CheckCircle2 size={17} aria-hidden="true" />
              </div>
              <p className="principle-eyebrow">FUNDAMENTO</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <small>{detail}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="convergence-panel">
        <div className="convergence-copy">
          <p className="eyebrow">Integração de conhecimentos</p>
          <h2>Convergência entre Infraestrutura e Software</h2>
          <p>
            A vivência com redes complementa o desenvolvimento de software: compreender
            conectividade e operação ajuda a projetar aplicações mais diagnosticáveis e confiáveis.
          </p>
          <div className="tag-list">
            <span>TCP/IP &amp; DNS</span><span>APIs REST</span><span>SQL</span><span>Git</span>
          </div>
        </div>
        <div className="convergence-visual" aria-hidden="true">
          <div className="network-node node-one"><Router size={21} /></div>
          <div className="network-node node-two"><Code2 size={23} /></div>
          <div className="network-node node-three"><ShieldCheck size={19} /></div>
          <div className="network-line line-one" />
          <div className="network-line line-two" />
          <div className="network-line line-three" />
          <span className="visual-caption">INFRASTRUCTURE × SOFTWARE</span>
        </div>
      </section>

      <section className="technology-cta">
        <h2>Quer ver estas tecnologias em projetos?</h2>
        <p>Explore implementações práticas e conheça o código dos projetos.</p>
        <div>
          <Link className="button button-primary" href="/projetos">Explorar projetos <ArrowRight size={16} /></Link>
          <Link className="button button-secondary" href="/contato">Conversar sobre tecnologia <ExternalLink size={15} /></Link>
        </div>
      </section>
    </main>
  );
}
