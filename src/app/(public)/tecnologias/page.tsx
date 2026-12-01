import { technologies } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function TechnologiesPage() {
  return (
    <main className="container page">
      <SectionHeading
        eyebrow="Syscfg // Stack matrix"
        title="Stack tecnológica & proficiências"
        description="Ferramentas, linguagens e ecossistemas utilizados no desenvolvimento de sistemas."
      />
      <div className="technology-grid">
        {technologies.map((technology) => (
          <article className="technology-card" key={technology.name}>
            <span>{technology.category}</span>
            <h3>{technology.name}</h3>
            <p>{technology.level ?? "Em formação"}</p>
            <div className="progress"><i /></div>
          </article>
        ))}
      </div>
    </main>
  );
}
