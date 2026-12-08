"use client";

import { LayoutGroup } from "motion/react";
import { projects } from "../../model/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { section, inner } from "@/styles/section.css";
import { ProjectCard } from "../ProjectCard";
import { ProjectModal } from "../ProjectModal";
import { useProjectsViewModel } from "./viewmodel";
import { grid, column, gridItems } from "./style.css";

const projectColumns = [
  projects.filter((p) => p.layout === "saae" || p.layout === "dorava"),
  projects.filter((p) => p.layout === "lienne" || p.layout === "dalen"),
];

export function Projects() {
  const { selectedProject, openProject, closeProject } = useProjectsViewModel();

  return (
    <section id="projetos" className={`${section}`}>
      <div className={inner}>
        <SectionHeading index="03" title="Projetos" />
        <LayoutGroup>
          <div className={grid}>
            {projectColumns.map((items, columnIndex) => (
              <div key={columnIndex} className={column}>
                {items.map((p) => (
                  <Reveal
                    key={p.name}
                    delay={projects.indexOf(p) * 0.1}
                    className={gridItems[p.layout]}
                  >
                    <ProjectCard
                      project={p}
                      onOpen={() => openProject(p)}
                      isSelected={selectedProject?.name === p.name}
                    />
                  </Reveal>
                ))}
              </div>
            ))}
          </div>
          <ProjectModal project={selectedProject} onClose={closeProject} />
        </LayoutGroup>
      </div>
    </section>
  );
}
