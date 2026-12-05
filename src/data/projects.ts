import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "rocha-advocacia",
    title: "Rocha Advocacia",
    summary: "Site institucional para escritório de advocacia, com áreas de atuação e canais de contato.",
    description:
      "Experiência web institucional responsiva para apresentar o escritório, suas áreas de atuação e canais de contato.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    repositoryUrl: "https://github.com/GustavoRV04/rocha-adv",
    liveUrl: "https://rocha-adv.vercel.app",
    coverImage: "/images/projects/rocha-adv-01.png",
    detailVideo: "/videos/rocha-adv.mp4",
    featured: true,
  },
  {
    slug: "lucro-certo",
    title: "Lucro Certo",
    summary: "Aplicação para acompanhar compras, receitas e custos de um comércio.",
    description:
      "Ferramenta web para organizar compras, receitas e custos e acompanhar a operação de um comércio.",
    technologies: ["React", "JavaScript", "Vite", "Python"],
    repositoryUrl: "https://github.com/GustavoRV04/calculadora-precos",
    liveUrl: "https://calculadora-precos-nine.vercel.app",
    coverImage: "/images/projects/lucro-certo-01.png",
    detailVideo: "/videos/lucro-certo.mp4",
    featured: true,
  },
  {
    slug: "gestao-quadras-beach-tennis",
    title: "Gestão de Quadras | BeachTennis",
    summary: "Frontend de gestão de quadras e reservas para um projeto acadêmico de beach tennis.",
    description:
      "Interface web para consultar quadras e reservas, integrada a uma API desenvolvida em ASP.NET Core.",
    technologies: ["React", "TypeScript", "Vite", "ASP.NET Core"],
    repositoryUrl: "https://github.com/GustavoRV04/BeachTennis-Front",
    liveUrl: "https://beach-tennis-front-pink.vercel.app",
    coverImage: "/images/projects/beach-tennis-01.png",
    detailVideo: "/videos/beach-tennis.mp4",
    featured: true,
  },
];
