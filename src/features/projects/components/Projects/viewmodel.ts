"use client";

import { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import type { Project } from "../../model/types";

export function useProjectsViewModel() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lenis = useLenis();

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [selectedProject, lenis]);

  return {
    selectedProject,
    openProject,
    closeProject,
  };
}
