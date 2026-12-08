"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import * as s from "./style.css";
import { highlightTsx } from "./highlight";
import {
  createShowcaseScreenId,
  getShowcaseScreenCode,
  useShowcaseScreenModalViewModel,
} from "./viewmodel";
import type {
  OpenShowcaseScreen,
  ShowcaseProject,
  ShowcaseScreenSelection,
  ShowcaseScreenVariant,
} from "./viewmodel";

interface ShowcaseScreenContextValue {
  project: ShowcaseProject;
  selected: ShowcaseScreenSelection | null;
  openScreen: (screen: OpenShowcaseScreen) => void;
  closeScreen: () => void;
}

const ShowcaseScreenContext =
  createContext<ShowcaseScreenContextValue | null>(null);

export function ShowcaseScreenProvider({
  project,
  children,
}: {
  project: ShowcaseProject;
  children: ReactNode;
}) {
  const [selected, setSelected] =
    useState<ShowcaseScreenSelection | null>(null);

  const openScreen = useCallback(
    (screen: OpenShowcaseScreen) => {
      setSelected({
        ...screen,
        variant: screen.variant ?? "phone",
        project,
        code: getShowcaseScreenCode(project, screen.label),
      });
    },
    [project],
  );
  const closeScreen = useCallback(() => setSelected(null), []);
  const value = useMemo(
    () => ({ project, selected, openScreen, closeScreen }),
    [project, selected, openScreen, closeScreen],
  );

  return (
    <ShowcaseScreenContext.Provider value={value}>
      <LayoutGroup>
        {children}
        <ShowcaseScreenModal />
      </LayoutGroup>
    </ShowcaseScreenContext.Provider>
  );
}

export function useShowcaseScreen(
  label: string,
  content: ReactNode,
  variant: ShowcaseScreenVariant = "phone",
) {
  const context = useContext(ShowcaseScreenContext);
  const reduceMotion = useReducedMotion();

  if (!context) {
    throw new Error(
      "useShowcaseScreen deve ser usado dentro de ShowcaseScreenProvider.",
    );
  }

  const { project, selected, openScreen } = context;
  const layoutId = createShowcaseScreenId(project, label);
  const open = useCallback(
    () => openScreen({ layoutId, label, content, variant }),
    [layoutId, label, content, variant, openScreen],
  );
  const onKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLElement>) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      event.stopPropagation();
      open();
    },
    [open],
  );

  return {
    isSelected: selected?.layoutId === layoutId,
    layoutId,
    open,
    onKeyDown,
    reduceMotion,
  };
}

export function ShowcaseScreenModal() {
  const context = useContext(ShowcaseScreenContext);
  const reduceMotion = useReducedMotion();
  const selected = context?.selected ?? null;
  const closeScreen = context?.closeScreen ?? (() => {});
  const { closeButtonRef, codeRef } = useShowcaseScreenModalViewModel(
    selected,
    closeScreen,
  );

  if (typeof document === "undefined") return null;

  const projectName = selected
    ? selected.project === "saae"
      ? "SAAE"
      : selected.project === "dalen"
        ? "Dalen"
        : selected.project === "dorava"
          ? "Dorava"
          : "Lienne"
    : null;
  const isDesktop = selected?.variant === "desktop";

  return createPortal(
    <AnimatePresence initial={false}>
      {selected ? (
        <motion.div
          key="showcase-screen-modal"
          data-screen-modal
          className={s.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onMouseDown={(event) => {
            event.stopPropagation();
            if (event.target === event.currentTarget) closeScreen();
          }}
        >
          <motion.section
            className={isDesktop ? `${s.dialog} ${s.dialogDesktop}` : s.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${selected.layoutId}-title`}
          >
            <header className={s.header}>
              <div className={s.heading}>
                <span className={s.projectName}>{projectName}</span>
                <h2 id={`${selected.layoutId}-title`} className={s.title}>
                  {selected.label}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className={s.closeButton}
                onClick={closeScreen}
                aria-label={`Fechar detalhes da tela ${selected.label}`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
                Fechar
              </button>
            </header>
            <div className={isDesktop ? s.contentDesktop : s.content}>
              <div className={isDesktop ? s.previewDesktop : s.preview}>
                {isDesktop ? (
                  <motion.figure
                    layoutId={selected.layoutId}
                    className={s.modalDesktop}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 280, damping: 26 }
                    }
                    aria-hidden="true"
                  >
                    {selected.content}
                    <figcaption className={s.modalPhoneLabel}>
                      {selected.label}
                    </figcaption>
                  </motion.figure>
                ) : (
                  <motion.figure
                    layoutId={selected.layoutId}
                    className={s.modalPhone}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 280, damping: 26 }
                    }
                    aria-hidden="true"
                  >
                    <div className={s.modalPhoneScale}>
                      <div className={s.modalPhoneContent}>{selected.content}</div>
                    </div>
                    <figcaption className={s.modalPhoneLabel}>
                      {selected.label}
                    </figcaption>
                  </motion.figure>
                )}
              </div>
              <section className={s.codePanel} aria-label="Prévia de código">
                <div className={s.codeHeader}>
                  <h3 className={s.codeTitle}>Prévia de código</h3>
                  <span className={s.languageBadge}>TypeScript · TSX</span>
                </div>
                <pre
                  ref={codeRef}
                  className={s.code}
                  tabIndex={0}
                  aria-label={`Código de exemplo da tela ${selected.label}`}
                >
                  <code>{highlightTsx(selected.code)}</code>
                </pre>
              </section>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
