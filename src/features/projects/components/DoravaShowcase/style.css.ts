import { style } from "@vanilla-extract/css";

export const showcase = style({
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  containerType: "inline-size",
  background: "#FFDB6F",
});

export const logo = style({
  display: "block",
  width: "24.49cqw",
  height: "24.49cqw",
  flexShrink: 0,
  objectFit: "contain",
  userSelect: "none",
});
