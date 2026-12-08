export type ProjectLayout = "saae" | "lienne" | "dalen" | "dorava";

export interface Project {
  layout: ProjectLayout;
  name: string;
  category: string;
  description: string;
  stack: string[];
  preview?: string;
}
