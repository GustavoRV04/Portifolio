import { SectionHeading } from "@/components/ui/SectionHeading";

export default function AboutPage() {
  return (
    <main className="container page">
      <div className="about-grid">
        <aside className="profile-card">
          <div className="avatar">GRV</div>
          <p className="eyebrow">Perfil acadêmico &amp; profissional</p>
          <h1>Gustavo da Rocha Viana</h1>
          <p>Análise e Desenvolvimento de Sistemas • Senac-RS, Porto Alegre</p>
          <div className="profile-tags"><span>Infraestrutura</span><span>C# / .NET</span><span>Python</span><span>TypeScript</span></div>
        </aside>
        <section className="manifest">
          <p className="eyebrow">Manifesto pessoal</p>
          <h2>Desenvolvimento de software é meu objetivo desde antes da faculdade.</h2>
          <p>
            Desde 2023, curso Análise e Desenvolvimento de Sistemas no Senac-RS, em Porto Alegre. Ao longo da
            graduação, desenvolvo projetos acadêmicos regularmente; neste portfólio, apresento uma seleção dos
            mais complexos e representativos.
          </p>
          <p>
            Desde o início de 2026, atuo profissionalmente na área de redes — a melhor oportunidade que recebi
            até aqui. Essa experiência amplia minha visão sobre infraestrutura, diagnóstico e confiabilidade,
            enquanto sigo me preparando para trabalhar com desenvolvimento.
          </p>
        </section>
      </div>
      <SectionHeading eyebrow="Cronologia" title="Jornada acadêmica & experiência" />
      <div className="timeline">
        <article><time>2026 — presente</time><div><h3>Atuação profissional em redes</h3><p>Minha principal oportunidade profissional até aqui foi na área de redes, onde atuo desde o início de 2026.</p></div></article>
        <article><time>2023 — presente</time><div><h3>Projetos acadêmicos contínuos</h3><p>Desenvolvo projetos acadêmicos regularmente desde o início da graduação; aqui, seleciono os mais complexos e representativos.</p></div></article>
        <article><time>2023 — 2027/1</time><div><h3>Graduação em ADS • Senac-RS</h3><p>Formação em análise e desenvolvimento de sistemas, no Senac-RS de Porto Alegre.</p></div></article>
      </div>
    </main>
  );
}
