import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

export const showcase = style({
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  containerType: "inline-size",
  background: "#F3F6FA",
  color: "#080808",
  fontFamily: vars.font.body,
});

export const texture = style({
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  backgroundImage:
    "radial-gradient(rgba(8, 8, 8, 0.08) 1px, transparent 1px)",
  backgroundSize: "4.08cqw 4.08cqw",
  WebkitMaskImage:
    "radial-gradient(ellipse 72% 72% at 50% 50%, rgba(0, 0, 0, 0.85) 0%, transparent 100%)",
  maskImage:
    "radial-gradient(ellipse 72% 72% at 50% 50%, rgba(0, 0, 0, 0.85) 0%, transparent 100%)",
});

export const brand = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "-2.45cqw",
  padding: "0 6.53cqw",
  textAlign: "center",
});

export const logo = style({
  display: "block",
  width: "29.39cqw",
  height: "29.39cqw",
  color: "#080808",
  opacity: 0.96,
  userSelect: "none",
});

export const wordmark = style({
  marginTop: "-4.08cqw",
  color: "#080808",
  fontSize: "10.2cqw",
  fontWeight: 600,
  letterSpacing: "-0.04em",
  lineHeight: 1,
});

export const tagline = style({
  marginTop: "2.45cqw",
  color: "#526071",
  fontSize: "2.76cqw",
  fontWeight: 500,
  letterSpacing: "0.01em",
  lineHeight: 1.4,
  whiteSpace: "nowrap",
});
