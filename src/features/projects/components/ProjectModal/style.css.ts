import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

export const backdrop = style({
  position: "fixed",
  inset: 0,
  zIndex: 100,
  display: "grid",
  placeItems: "center",
  padding: vars.space.lg,
  background: "rgba(0, 0, 0, 0.78)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  overscrollBehavior: "contain",
});
