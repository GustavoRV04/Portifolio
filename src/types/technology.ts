export type TechnologyCategory = "languages" | "frontend" | "backend" | "database" | "devops" | "tools";

export type Technology = {
  name: string;
  category: TechnologyCategory;
  description: string;
  context: string;
  level?: "fundamental" | "intermediário" | "avançado";
};
