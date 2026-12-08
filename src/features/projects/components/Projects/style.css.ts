import { style } from "@vanilla-extract/css";
import { vars, breakpoints } from "@/styles/theme.css";

export const grid = style({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: vars.space.lg,
  "@media": {
    [breakpoints.lg]: {
      gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)",
      alignItems: "start",
    },
  },
});

export const column = style({
  display: "contents",
  "@media": {
    [breakpoints.lg]: {
      display: "flex",
      flexDirection: "column",
      gap: vars.space.lg,
      minWidth: 0,
    },
  },
});

export const gridItems = {
  saae: style({ minWidth: 0, order: 1 }),
  lienne: style({ minWidth: 0, order: 2 }),
  dalen: style({ minWidth: 0, order: 3 }),
  dorava: style({ minWidth: 0, order: 4 }),
};
