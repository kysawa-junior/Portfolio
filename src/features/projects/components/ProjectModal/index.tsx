"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Project } from "../../model/types";
import { ProjectCard } from "../ProjectCard";
import { useProjectModalViewModel } from "./viewmodel";
import { backdrop } from "./style.css";

export interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduceMotion = useReducedMotion();
  const { closeButtonRef } = useProjectModalViewModel(project, onClose);

  return (
    <AnimatePresence initial={false}>
      {project ? (
        <motion.div
          key="project-modal"
          className={backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <ProjectCard
            project={project}
            expanded
            onClose={onClose}
            closeButtonRef={closeButtonRef}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
