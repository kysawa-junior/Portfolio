"use client";

import { useEffect, useRef } from "react";
import type { Project } from "../../model/types";

export function useProjectModalViewModel(
  project: Project | null,
  onClose: () => void,
) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const focusFrame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector("[data-screen-modal]")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.getElementById(`project-card-${project.layout}`)?.focus();
    };
  }, [project, onClose]);

  return { closeButtonRef };
}
