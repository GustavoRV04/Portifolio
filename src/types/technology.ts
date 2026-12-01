export type TechnologyCategory = "frontend" | "backend" | "database" | "devops" | "tools";

export type Technology = {
  name: string;
  category: TechnologyCategory;
  icon?: string;
  level?: "fundamental" | "intermediário" | "avançado";
};
