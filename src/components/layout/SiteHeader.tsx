import Link from "next/link";
import { Terminal } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { href: "/", label: "Início", exact: true },
  { href: "/projetos", label: "Projetos" },
  { href: "/tecnologias", label: "Tecnologias" },
  { href: "/sobre", label: "Sobre Mim" },
  { href: "/contato", label: "Contato" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Ir para a página inicial">
          <Terminal size={20} />
          <strong>GUSTAVO<span>.DEV</span></strong>
        </Link>
        <nav className="main-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        <a className="github-button" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </header>
  );
}
