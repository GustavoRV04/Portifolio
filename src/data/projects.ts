import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "monitor-ativos-de-rede",
    title: "Sistema de Mapeamento & Monitor de Ativos de Rede",
    summary: "Inventário, diagnóstico e acompanhamento de ativos de rede.",
    description:
      "Projeto voltado ao acompanhamento de dispositivos de rede, testes de conectividade e organização de dados operacionais.",
    technologies: ["Python", "TCP/IP", "ICMP", "Redes"],
    repositoryUrl: "https://github.com/GustavoRV04",
    featured: true,
  },
  {
    slug: "interface-computacional-interativa",
    title: "Interface Computacional Interativa",
    summary: "Experiência web responsiva orientada a dados e operações técnicas.",
    description:
      "Interface desenvolvida para apresentar informações técnicas de forma clara, responsiva e acessível.",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript"],
    repositoryUrl: "https://github.com/GustavoRV04",
    featured: true,
  },
  {
    slug: "api-gestao-academica",
    title: "API de Gestão Acadêmica",
    summary: "API REST com operações CRUD e persistência relacional.",
    description:
      "Aplicação back-end voltada à organização de dados acadêmicos com validação, autenticação e boas práticas.",
    technologies: ["C#", ".NET", "SQL", "API REST"],
    repositoryUrl: "https://github.com/GustavoRV04",
    featured: true,
  },
];
