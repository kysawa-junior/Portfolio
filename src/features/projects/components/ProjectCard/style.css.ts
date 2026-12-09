import { style } from "@vanilla-extract/css";
import { vars, breakpoints } from "@/styles/theme.css";

export const card = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  gap: vars.space.md,
  height: "100%",
  overflow: "hidden",
  background: "#0B0D10",
  borderRadius: 24,
  cursor: "pointer",
});

export const modalCard = style([
  card,
  {
    width: "min(920px, 100%)",
    height: "auto",
    maxHeight: "calc(100dvh - 48px)",
    flex: "none",
    overflowY: "auto",
    overscrollBehavior: "contain",
    cursor: "default",
    border: "1px solid #2A2D35",
    boxShadow: "0 24px 80px rgba(0, 0, 0, 0.6)",
  },
]);

export const modalCardFull = style([
  modalCard,
  {
    width: "min(1100px, 100%)",
  },
]);

export const cardHidden = style({
  visibility: "hidden",
});

export const modalClose = style({
  position: "absolute",
  top: 16,
  right: 16,
  zIndex: 5,
  width: 40,
  height: 40,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  border: "1px solid rgba(255, 255, 255, 0.16)",
  borderRadius: "50%",
  background: "rgba(11, 13, 16, 0.9)",
  color: vars.color.secondary,
});

export const cardPreview = style({
  position: "relative",
  display: "grid",
  placeItems: "center",
  width: "100%",
  minHeight: 180,
  aspectRatio: "16 / 10",
  margin: 0,
  overflow: "hidden",
  border: `1px solid ${vars.color.borderSubtle}`,
  borderRadius: 12,
  background: "linear-gradient(145deg, #11151B, #080A0D)",
  "@media": {
    [breakpoints.lg]: {
      flex: "1 1 0%",
      minHeight: 140,
      aspectRatio: "auto",
    },
  },
});

export const showcasePreview = style([
  cardPreview,
  {
    aspectRatio: "686 / 460",
    "@media": {
      [breakpoints.lg]: {
        flex: "0 0 auto",
        aspectRatio: "686 / 460",
      },
    },
  },
]);

export const fullShowcasePreview = style([
  cardPreview,
  {
    display: "block",
    minHeight: 0,
    aspectRatio: "auto",
    background: "#0066FF",
    "@media": {
      [breakpoints.lg]: {
        flex: "0 0 auto",
        minHeight: 0,
        aspectRatio: "auto",
      },
    },
  },
]);

export const fixedHeightPreview = style([
  cardPreview,
  {
    height: 350,
    minHeight: 350,
    aspectRatio: "auto",
    "@media": {
      [breakpoints.lg]: {
        flex: "0 0 350px",
        minHeight: 350,
      },
    },
  },
]);

export const cardPreviewImage = style({
  objectFit: "contain",
  padding: vars.space.sm,
});

export const cardPreviewPlaceholder = style({
  padding: vars.space.md,
  color: vars.color.faint,
  fontFamily: vars.font.mono,
  fontSize: 11,
  letterSpacing: "0.08em",
  textAlign: "center",
  textTransform: "uppercase",
});

// barra de acento segmentada: ciano / rosa / cinza — sem gradiente e sem gap
export const cardAccent = style({
  position: "absolute",
  top: -1,
  left: -1,
  right: -1,
  height: 2,
  display: "flex",
  gap: 0,
  opacity: 0.9,
});

export const accentCyan = style({
  background: vars.color.accent,
  flex: 3,
});

export const accentPink = style({
  background: vars.color.pink,
  flex: 1,
});

export const accentGray = style({
  background: vars.color.faint,
  flex: 1,
});

export const cardContent = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space.md,
  padding: `0 ${vars.space.xl} ${vars.space.xl}`,
});

export const cardHead = style({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: vars.space.sm,
});

// same mono face as the section title
export const cardName = style({
  fontFamily: vars.font.mono,
  fontWeight: 700,
  fontSize: 20,
  letterSpacing: "-0.02em",
  color: vars.color.primary,
  lineHeight: 1.2,
});

export const cardArrow = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: vars.color.pink,
  flexShrink: 0,
});

export const cardArrowIcon = style({
  display: "block",
});

export const cardHintGroup = style({
  display: "inline-flex",
  alignItems: "center",
  alignSelf: "center",
  gap: vars.space.xs,
  flexShrink: 0,
});

export const cardHint = style({
  fontFamily: vars.font.mono,
  fontSize: 10,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  whiteSpace: "nowrap",
  // texto com gradiente rosa → rosa claro (animado via backgroundPosition)
  backgroundImage: `linear-gradient(90deg, ${vars.color.pink}, #FFB3D1, ${vars.color.pink})`,
  backgroundSize: "200% 100%",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  color: "transparent",
  WebkitTextFillColor: "transparent",
  "@media": {
    "(max-width: 480px)": { display: "none" },
  },
});

export const cardCategory = style({
  fontFamily: vars.font.mono,
  fontSize: 11,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: vars.color.accent,
});

export const cardDesc = style({
  fontSize: 14,
  lineHeight: 1.7,
  color: vars.color.muted,
  flex: 1,
});

export const cardStack = style({
  display: "flex",
  flexWrap: "wrap",
  gap: vars.space.xs,
});

export const cardTag = style({
  fontFamily: vars.font.mono,
  fontSize: 10,
  letterSpacing: "0.06em",
  color: vars.color.accentDim,
  padding: "3px 8px",
  border: `1px solid ${vars.color.borderSubtle}`,
  borderRadius: 2,
  background: vars.color.bg,
});

export const cardGhost = style({
  position: "absolute",
  inset: 0,
  borderRadius: 24,
  border: "1px solid #FFFFFF",
  opacity: 0,
  pointerEvents: "none",
});

export const cardGhostGlow = style({
  boxShadow: "0 0 32px rgba(255, 255, 255, 0.4)",
});

export const cardGhostFill = style({
  background: "rgba(255, 255, 255, 0.06)",
});
