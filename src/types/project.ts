export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  technologies: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  coverImage?: string;
  detailVideo?: string;
  featured: boolean;
};
