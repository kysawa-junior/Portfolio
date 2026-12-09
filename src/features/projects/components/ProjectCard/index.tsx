"use client";

import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent, Ref } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { Project } from "../../model/types";
import { SaaeShowcase } from "../SaaeShowcase";
import { SaaeShowcaseFull } from "../SaaeShowcaseFull";
import { DalenShowcase } from "../DalenShowcase";
import { DalenShowcaseFull } from "../DalenShowcaseFull";
import { LienneShowcase } from "../LienneShowcase";
import { LienneShowcaseFull } from "../LienneShowcaseFull";
import { DoravaShowcase } from "../DoravaShowcase";
import { DoravaShowcaseFull } from "../DoravaShowcaseFull";
import { glitchSliceA, glitchSliceB } from "@/lib/glitchVariants";
import { focusRing } from "@/lib/motionStates";
import {
  card,
  modalCard,
  modalCardFull,
  cardHidden,
  modalClose,
  cardAccent,
  accentCyan,
  accentPink,
  accentGray,
  cardHead,
  cardName,
  cardArrow,
  cardArrowIcon,
  cardHintGroup,
  cardHint,
  cardCategory,
  cardDesc,
  cardStack,
  cardTag,
  cardPreview,
  showcasePreview,
  fullShowcasePreview,
  fixedHeightPreview,
  cardPreviewImage,
  cardPreviewPlaceholder,
  cardContent,
  cardGhost,
  cardGhostFill,
  cardGhostGlow,
} from "./style.css";

export interface ProjectCardProps {
  project: Project;
  onOpen?: () => void;
  onClose?: () => void;
  expanded?: boolean;
  isSelected?: boolean;
  closeButtonRef?: Ref<HTMLButtonElement>;
}

export function ProjectCard({
  project: p,
  onOpen,
  onClose,
  expanded = false,
  isSelected = false,
  closeButtonRef,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const isOriginalHidden = isSelected && !expanded;
  const titleId = `project-title-${p.layout}${expanded ? "-modal" : ""}`;
  const hasWideShowcase = p.layout === "saae" || p.layout === "dorava";
  const isFullShowcase =
    expanded && (hasWideShowcase || p.layout === "dalen" || p.layout === "lienne");
  const previewStyle =
    isFullShowcase
      ? fullShowcasePreview
      : p.layout === "lienne" || p.layout === "dalen"
        ? fixedHeightPreview
        : hasWideShowcase
          ? showcasePreview
          : cardPreview;
  const previewSizes =
    p.layout === "saae" || p.layout === "dorava"
      ? "(max-width: 1023px) 92vw, 58vw"
      : "(max-width: 1023px) 92vw, 42vw";

  const handleOpenKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (!onOpen) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen();
    }
  };

  const handleOpenClick = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.focus();
    onOpen?.();
  };

  const content = (
    <>
      <span className={cardAccent} aria-hidden="true">
        <span className={accentCyan} />
        <span className={accentPink} />
        <span className={accentGray} />
      </span>
      {expanded ? (
        <motion.button
          ref={closeButtonRef}
          type="button"
          className={modalClose}
          onClick={onClose}
          aria-label={`Fechar detalhes do projeto ${p.name}`}
          whileHover={{ backgroundColor: "#1A1D24", color: "#FFFFFF" }}
          whileFocus={focusRing}
          whileTap={{ scale: reduceMotion ? 1 : 0.94 }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </motion.button>
      ) : null}
      <figure className={previewStyle}>
        {p.layout === "saae" ? (
          expanded ? <SaaeShowcaseFull /> : <SaaeShowcase />
        ) : p.layout === "dorava" ? (
          expanded ? <DalenShowcaseFull /> : <DalenShowcase />
        ) : p.layout === "lienne" ? (
          expanded ? <LienneShowcaseFull /> : <LienneShowcase />
        ) : p.layout === "dalen" ? (
          expanded ? <DoravaShowcaseFull /> : <DoravaShowcase />
        ) : p.preview ? (
          <Image
            src={p.preview}
            alt={`Interface do projeto ${p.name}`}
            fill
            sizes={previewSizes}
            className={cardPreviewImage}
          />
        ) : (
          <figcaption className={cardPreviewPlaceholder}>
            Design da interface em breve
          </figcaption>
        )}
      </figure>
      <div className={cardContent}>
        <div className={cardHead}>
          <h3 id={titleId} className={cardName}>
            {p.name}
          </h3>
          {!expanded ? (
            <span className={cardHintGroup}>
              <motion.span
                className={cardHint}
                animate={
                  reduceMotion
                    ? undefined
                    : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                }
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              >
                Clique para expandir o Card
              </motion.span>
              <motion.span
                className={cardArrow}
                variants={{ hover: { x: 4, y: -4 } }}
              >
                <svg className={cardArrowIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </motion.span>
            </span>
          ) : null}
        </div>
        <span className={cardCategory}>{p.category}</span>
        <p className={cardDesc}>{p.description}</p>
        <div className={cardStack}>
          {p.stack.map((t) => (
            <span key={t} className={cardTag}>
              {t}
            </span>
          ))}
        </div>
      </div>
      {!reduceMotion ? (
        <>
          <motion.span
            aria-hidden="true"
            className={`${cardGhost} ${cardGhostGlow}`}
            initial="rest"
            variants={glitchSliceA}
          />
          <motion.span
            aria-hidden="true"
            className={`${cardGhost} ${cardGhostFill}`}
            initial="rest"
            variants={glitchSliceB}
          />
        </>
      ) : null}
    </>
  );

  if (isOriginalHidden) {
    return (
      <article className={`${card} ${cardHidden}`} aria-hidden="true">
        {content}
      </article>
    );
  }

  return (
    <motion.article
      layoutId={`project-${p.name}`}
      id={expanded ? "project-dialog" : `project-card-${p.layout}`}
      className={
        expanded ? (isFullShowcase ? modalCardFull : modalCard) : card
      }
      initial="rest"
      whileHover={expanded ? undefined : "hover"}
      variants={{
        rest: { y: 0 },
        hover: {
          y: reduceMotion ? 0 : -6,
          backgroundColor: "#12151A",
          boxShadow:
            "0 16px 40px rgba(0, 0, 0, 0.45), 0 0 36px rgba(255, 92, 154, 0.18)",
        },
      }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 260, damping: 20 }
      }
      role={expanded ? "dialog" : "button"}
      tabIndex={expanded ? -1 : 0}
      aria-modal={expanded || undefined}
      aria-labelledby={expanded ? titleId : undefined}
      aria-label={expanded ? undefined : `Abrir detalhes do projeto ${p.name}`}
      aria-haspopup={expanded ? undefined : "dialog"}
      onClick={expanded ? undefined : handleOpenClick}
      onKeyDown={expanded ? undefined : handleOpenKeyDown}
    >
      {content}
    </motion.article>
  );
}
