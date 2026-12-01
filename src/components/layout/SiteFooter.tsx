import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>© 2026 Gustavo da Rocha Viana</span>
        <nav aria-label="Links do rodapé">
          <Link href="/">Início</Link>
          <Link href="/projetos">Projetos</Link>
          <Link href="/tecnologias">Stack</Link>
          <Link href="/contato">Contato</Link>
        </nav>
      </div>
    </footer>
  );
}
