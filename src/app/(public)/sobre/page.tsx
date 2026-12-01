import { SectionHeading } from "@/components/ui/SectionHeading";

export default function AboutPage() {
  return (
    <main className="container page">
      <div className="about-grid">
        <aside className="profile-card">
          <div className="avatar">GRV</div>
          <p className="eyebrow">Perfil acadêmico &amp; profissional</p>
          <h1>Gustavo da Rocha Viana</h1>
          <p>Análise e Desenvolvimento de Sistemas • Porto Alegre, RS</p>
          <div className="profile-tags"><span>Infraestrutura</span><span>C# / .NET</span><span>Python</span><span>TypeScript</span></div>
        </aside>
        <section className="manifest">
          <p className="eyebrow">Manifesto pessoal</p>
          <h2>Da infraestrutura de redes à engenharia e desenvolvimento de software.</h2>
          <p>
            Minha experiência com suporte e infraestrutura moldou uma visão prática sobre disponibilidade,
            diagnóstico e confiabilidade. Hoje direciono esse conhecimento para o desenvolvimento de aplicações.
          </p>
          <p>
            Desenvolvo sistemas com atenção à organização do código, estruturas de dados, integração e
            facilidade de manutenção.
          </p>
        </section>
      </div>
      <SectionHeading eyebrow="Cronologia" title="Jornada acadêmica & experiência" />
      <div className="timeline">
        <article><time>2024 — presente</time><div><h3>Suporte técnico e infraestrutura</h3><p>Atuação com ativos de rede e sustentação de ambientes corporativos.</p></div></article>
        <article><time>2024 — 2025</time><div><h3>Projetos acadêmicos de sistemas</h3><p>Desenvolvimento de aplicações, dados e fundamentos de engenharia de software.</p></div></article>
        <article><time>2022 — 2027/1</time><div><h3>Graduação em ADS</h3><p>Formação em análise e desenvolvimento de sistemas, algoritmos e arquitetura.</p></div></article>
      </div>
    </main>
  );
}
