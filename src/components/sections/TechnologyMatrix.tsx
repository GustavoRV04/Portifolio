"use client";

import { useState } from "react";
import {
  Braces,
  Code2,
  Database,
  Globe2,
  Layers3,
  Network,
  Server,
  Workflow,
} from "lucide-react";
import type { Technology, TechnologyCategory } from "@/types/technology";

const filters: { label: string; value: TechnologyCategory | "all" }[] = [
  { label: "Todas", value: "all" },
  { label: "Linguagens", value: "languages" },
  { label: "Backend & Sistemas", value: "backend" },
  { label: "Frontend & Web", value: "frontend" },
  { label: "Dados", value: "database" },
  { label: "DevOps & Infra", value: "devops" },
  { label: "Ferramentas", value: "tools" },
];

const categoryDetails: Record<TechnologyCategory, { label: string; icon: typeof Code2 }> = {
  languages: { label: "Linguagens", icon: Braces },
  frontend: { label: "Frontend & Web", icon: Globe2 },
  backend: { label: "Backend & Fundamentos", icon: Braces },
  database: { label: "Dados", icon: Database },
  devops: { label: "DevOps & Infra", icon: Network },
  tools: { label: "Ferramentas", icon: Workflow },
};

const levelLabels = {
  fundamental: "Em formação",
  intermediário: "Intermediário / prática",
  avançado: "Experiência prática",
};

export function TechnologyMatrix({ technologies }: { technologies: Technology[] }) {
  const [activeFilter, setActiveFilter] = useState<TechnologyCategory | "all">("all");
  const visibleTechnologies = technologies.filter(
    (technology) => activeFilter === "all" || technology.category === activeFilter,
  );

  return (
    <div className="technology-matrix">
      <div className="technology-matrix-heading">
        <div>
          <p className="eyebrow">Registro de arquitetura</p>
          <h2>Matriz Estruturada de Habilidades</h2>
        </div>
        <div className="technology-filters" aria-label="Filtrar tecnologias">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={activeFilter === filter.value}
              className={activeFilter === filter.value ? "active" : ""}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
      <div className="technology-grid">
        {visibleTechnologies.map((technology) => {
          const Icon = categoryDetails[technology.category].icon;
          return (
            <article className="technology-card" key={technology.name}>
              <div className="technology-card-top">
                <span className="technology-icon"><Icon size={22} aria-hidden="true" /></span>
                <span className="technology-context">{technology.context}</span>
              </div>
              <h3>{technology.name}</h3>
              <p>{technology.description}</p>
              <div className="technology-card-footer">
                <small>Nível / domínio</small>
                <span>{technology.level ? levelLabels[technology.level] : "Em formação"}</span>
                <div
                  className="technology-level-meter"
                  data-level={technology.level ?? "fundamental"}
                  aria-hidden="true"
                >
                  <span />
                </div>
                <div className="technology-category">
                  <Layers3 size={13} aria-hidden="true" />
                  {categoryDetails[technology.category].label}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function TechnologyTerminal() {
  return (
    <section className="technology-terminal" aria-label="Resumo técnico">
      <div className="terminal-topbar">
        <div className="terminal-lights" aria-hidden="true"><i /><i /><i /></div>
        <span><Server size={13} /> powershell - portfolio --status</span>
        <small>PROFILE // READY</small>
      </div>
      <div className="terminal-content">
        <p><b>gustavo@dev-workstation:~$</b> portfolio --inspect-stack</p>
        <p className="terminal-muted">[+] Carregando competências e áreas de atuação...</p>
        <p className="terminal-success">[✓] Perfil técnico carregado.</p>
        <pre><code>{`{
  "foco": ["Desenvolvimento de Software", "Infraestrutura"],
  "linguagens": ["C#", "TypeScript", "JavaScript", "Python"],
  "fundamentos": ["APIs REST", "Estruturas de Dados", "SQL"],
  "infraestrutura": ["TCP/IP", "DNS", "Monitoramento"],
  "aprendizado": "Em evolução contínua"
}`}</code></pre>
        <p className="terminal-prompt"><b>gustavo@dev-workstation:~$</b> <span /></p>
      </div>
      <Code2 className="terminal-decoration" size={18} aria-hidden="true" />
    </section>
  );
}
