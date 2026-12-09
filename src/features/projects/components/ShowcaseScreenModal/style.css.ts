import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

export const phoneTrigger = style({
  cursor: "pointer",
  outlineOffset: 6,
  selectors: {
    "&:focus-visible": {
      outline: "2px solid currentColor",
    },
  },
});

export const phonePlaceholder = style({
  visibility: "hidden",
});

// botão flutuante "Ver código" exibido no hover/focus da tela clicável
export const screenAction = style({
  position: "absolute",
  left: "50%",
  bottom: 40,
  zIndex: 3,
  transform: "translate(-50%, 8px)",
  opacity: 0,
  pointerEvents: "none",
  padding: "6px 12px",
  borderRadius: 999,
  background: "rgba(10, 12, 16, 0.88)",
  color: "#FFFFFF",
  fontFamily: vars.font.mono,
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  whiteSpace: "nowrap",
  backdropFilter: "blur(6px)",
  WebkitBackdropFilter: "blur(6px)",
  transition: "opacity 0.2s ease, transform 0.2s ease",
  selectors: {
    [`${phoneTrigger}:hover &, ${phoneTrigger}:focus-visible &`]: {
      opacity: 1,
      transform: "translate(-50%, 0)",
    },
  },
});

export const backdrop = style({
  position: "fixed",
  inset: 0,
  zIndex: 120,
  display: "grid",
  placeItems: "center",
  padding: 24,
  background: "rgba(0, 0, 0, 0.84)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  overscrollBehavior: "contain",
  "@media": {
    "(max-width: 760px)": {
      padding: 12,
    },
  },
});

export const dialog = style({
  width: "min(1040px, 100%)",
  maxHeight: "calc(100dvh - 48px)",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  borderRadius: 24,
  background: "#101218",
  color: "#F5F7FB",
  boxShadow: "0 32px 90px rgba(0, 0, 0, 0.55)",
  fontFamily: "var(--font-inter), sans-serif",
  "@media": {
    "(max-width: 760px)": {
      maxHeight: "calc(100dvh - 24px)",
      borderRadius: 18,
    },
  },
});

export const dialogDesktop = style({
  width: "min(1280px, 100%)",
});

export const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  flexShrink: 0,
  padding: "20px 24px",
  "@media": {
    "(max-width: 760px)": {
      padding: 16,
    },
  },
});

export const heading = style({
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 4,
  fontFamily: "var(--font-outfit), sans-serif",
});

export const projectName = style({
  color: "#9DA4B4",
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: 1.4,
  textTransform: "uppercase",
});

export const title = style({
  margin: 0,
  overflowWrap: "anywhere",
  fontSize: 22,
  lineHeight: "28px",
});

export const content = style({
  minHeight: 0,
  display: "grid",
  gridTemplateColumns: "auto minmax(0, 1fr)",
  gap: 32,
  overflow: "auto",
  padding: 24,
  "@media": {
    "(max-width: 760px)": {
      gridTemplateColumns: "minmax(0, 1fr)",
      gap: 24,
      padding: 16,
    },
  },
});

export const contentDesktop = style([
  content,
  {
    gridTemplateColumns: "minmax(0, 640px) minmax(280px, 1fr)",
    gap: 24,
    "@media": {
      "(max-width: 1100px)": {
        gridTemplateColumns: "minmax(0, 1.2fr) minmax(260px, 1fr)",
      },
      "(max-width: 900px)": {
        gridTemplateColumns: "minmax(0, 1fr)",
      },
    },
  },
]);

export const preview = style({
  minWidth: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const previewDesktop = style({
  minWidth: 0,
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
});

export const modalDesktop = style({
  width: "100%",
  maxWidth: 640,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 8,
  flexShrink: 0,
  margin: 0,
  pointerEvents: "none",
});

export const modalPhone = style({
  width: 272,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
  flexShrink: 0,
  margin: 0,
  pointerEvents: "none",
  "@media": {
    "(max-width: 760px)": {
      width: 226,
    },
  },
});

export const modalPhoneScale = style({
  width: 272,
  height: 540,
  flexShrink: 0,
  "@media": {
    "(max-width: 760px)": {
      width: 226,
      height: 458,
    },
  },
});

export const modalPhoneContent = style({
  width: 216,
  height: 448,
  transform: "scale(1.2)",
  transformOrigin: "top left",
  "@media": {
    "(max-width: 760px)": {
      transform: "none",
    },
  },
});

export const modalPhoneLabel = style({
  color: "#C4CAD6",
  fontSize: 12,
  fontWeight: 600,
  lineHeight: "16px",
  textAlign: "center",
});

export const codePanel = style({
  minWidth: 0,
  minHeight: 0,
  display: "flex",
  flexDirection: "column",
  gap: 12,
  "@media": {
    "(max-width: 760px)": {
      minHeight: 320,
    },
  },
});

export const codeHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
});

export const codeTitle = style({
  margin: 0,
  color: "#C4CAD6",
  fontFamily: "var(--font-outfit), sans-serif",
  fontSize: 13,
  fontWeight: 600,
});

export const languageBadge = style({
  padding: "2px 8px",
  borderRadius: 999,
  background: "#1D2430",
  color: "#9BB4FE",
  fontFamily: vars.font.mono,
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
});

export const code = style({
  minWidth: 0,
  minHeight: 0,
  flex: 1,
  overflow: "auto",
  margin: 0,
  padding: 20,
  borderRadius: 16,
  background: "#090B10",
  color: "#D7E0EE",
  fontFamily: vars.font.mono,
  fontSize: 13,
  lineHeight: "21px",
  tabSize: 2,
  whiteSpace: "pre",
  overscrollBehavior: "contain",
  selectors: {
    "&:focus-visible": {
      outline: "2px solid #8B95FF",
      outlineOffset: 3,
    },
  },
  "@media": {
    "(max-width: 760px)": {
      maxHeight: "50dvh",
      padding: 16,
    },
  },
});

export const tokenComment = style({ color: "#7A808C" });
export const tokenKeyword = style({ color: "#FF5C9A" });
export const tokenString = style({ color: "#A7E3A1" });
export const tokenTag = style({ color: "#4CC9F0" });
export const tokenAttribute = style({ color: "#B3C5FF" });
export const tokenNumber = style({ color: "#FFDB6F" });
