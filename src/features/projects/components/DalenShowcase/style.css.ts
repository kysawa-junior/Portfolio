import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

const obsidian = "#05070E";
const elevated = "#121316";
const elevatedHigh = "#1A1B20";
const onObsidian = "#FAF9F5";
const muted = "#9A9CA2";
const primary = "#24A194";

export const showcase = style({
  position: "absolute",
  inset: 0,
  display: "grid",
  gridTemplateColumns: "5fr 7fr",
  alignItems: "center",
  padding: "0 4.66%",
  overflow: "hidden",
  containerType: "inline-size",
  background: "#0F766E",
  color: onObsidian,
  fontFamily: vars.font.body,
});

export const logoSide = style({
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const logoMark = style({
  display: "block",
  width: "50%",
  height: "auto",
  color: "#000000",
});

export const phoneSide = style({
  height: "100%",
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
  paddingTop: "3.5cqw",
});

export const phone = style({
  height: "100%",
  maxWidth: "100%",
  aspectRatio: "262 / 432",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  background: "#0B0E16",
  border: "0.88cqw solid #191B24",
  borderBottom: 0,
  borderRadius: "4.96cqw 4.96cqw 0 0",
  boxShadow: "0 16px 32px rgba(0, 0, 0, 0.24)",
});

export const statusBar = style({
  height: "4.63%",
  flexShrink: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: obsidian,
});

export const speaker = style({
  width: "19.35%",
  height: "30%",
  maxHeight: 6,
  borderRadius: 999,
  background: "rgba(194, 198, 216, 0.6)",
});

export const screen = style({
  flex: 1,
  minHeight: 0,
  width: "100%",
  overflow: "hidden",
  containerType: "inline-size",
  background: obsidian,
});

export const topHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3.08cqw",
  padding: "4.1cqw 4.1cqw 3.08cqw",
});

export const accountInfo = style({
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
});

export const accountLabel = style({
  color: muted,
  fontSize: "3.08cqw",
  fontWeight: 500,
  lineHeight: 1.33,
  letterSpacing: "0.01em",
});

export const greeting = style({
  color: onObsidian,
  fontSize: "4.36cqw",
  fontWeight: 600,
  lineHeight: 1.41,
  letterSpacing: "-0.01em",
  whiteSpace: "nowrap",
});

export const headerActions = style({
  display: "flex",
  alignItems: "center",
  gap: "2.05cqw",
  flexShrink: 0,
});

export const headerAction = style({
  position: "relative",
  width: "10.26cqw",
  height: "10.26cqw",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  borderRadius: "50%",
  background: elevated,
  color: onObsidian,
});

export const headerIcon = style({
  width: "5.13cqw",
  height: "5.13cqw",
});

export const notificationDot = style({
  position: "absolute",
  top: "2.56cqw",
  right: "2.56cqw",
  width: "2.05cqw",
  height: "2.05cqw",
  borderRadius: "50%",
  background: primary,
});

export const mainContent = style({
  display: "flex",
  flexDirection: "column",
  gap: "8.21cqw",
  padding: "0 4.1cqw 4.1cqw",
});

export const balanceCard = style({
  display: "flex",
  flexDirection: "column",
  gap: "4.1cqw",
  padding: "5.13cqw",
  borderRadius: "6.16cqw",
  background: elevated,
  color: onObsidian,
});

export const balanceHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2.05cqw",
});

export const balanceLabelGroup = style({
  display: "flex",
  alignItems: "center",
  gap: "2.05cqw",
  minWidth: 0,
});

export const balanceMark = style({
  width: "5.13cqw",
  height: "5.13cqw",
  flexShrink: 0,
  color: onObsidian,
});

export const mutedLabel = style({
  color: muted,
  fontSize: "3.08cqw",
  fontWeight: 500,
  lineHeight: 1.33,
  letterSpacing: "0.01em",
});

export const addressBadge = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.03cqw",
  flexShrink: 0,
  padding: "1.03cqw 2.05cqw",
  borderRadius: 999,
  background: elevatedHigh,
  color: muted,
});

export const addressText = style({
  fontFamily: vars.font.mono,
  fontSize: "3.08cqw",
  fontWeight: 500,
  lineHeight: 1.33,
  whiteSpace: "nowrap",
});

export const copyIcon = style({
  width: "3.59cqw",
  height: "3.59cqw",
});

export const balanceContent = style({
  display: "flex",
  flexDirection: "column",
  gap: "1.03cqw",
});

export const balanceAmount = style({
  display: "flex",
  alignItems: "center",
  color: onObsidian,
  fontSize: "8.21cqw",
  fontWeight: 700,
  lineHeight: 1.18,
  letterSpacing: "-0.02em",
  fontVariantNumeric: "tabular-nums",
});

export const balanceCurrency = style({
  width: "0.8em",
  height: "0.8em",
  flexShrink: 0,
  marginRight: "0.08em",
  transform: "translateY(0.06em)",
});

export const fiatRow = style({
  display: "flex",
  alignItems: "center",
  gap: "2.05cqw",
});

export const bodySmall = style({
  color: muted,
  fontSize: "3.33cqw",
  lineHeight: 1.38,
  fontVariantNumeric: "tabular-nums",
});

export const changeBadge = style({
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0,
  padding: "0.51cqw 2.05cqw",
  borderRadius: 999,
  background: elevatedHigh,
  color: primary,
  fontSize: "3.08cqw",
  fontWeight: 500,
  lineHeight: 1.33,
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap",
});

export const balanceActions = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "2.05cqw",
  paddingTop: "1.03cqw",
});

export const balanceAction = style({
  minWidth: 0,
  minHeight: "11.29cqw",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "1.03cqw",
  padding: "2.05cqw 4.1cqw",
  borderRadius: "4.1cqw",
  fontSize: "3.59cqw",
  fontWeight: 600,
  lineHeight: 1.43,
  whiteSpace: "nowrap",
});

export const sendAction = style([
  balanceAction,
  { background: "#0F766E", color: "#FFFFFF" },
]);

export const receiveAction = style([
  balanceAction,
  { background: elevatedHigh, color: onObsidian },
]);

export const actionIcon = style({
  width: "4.62cqw",
  height: "4.62cqw",
  flexShrink: 0,
});

export const quickActions = style({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: "2.05cqw",
});

export const quickAction = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "2.05cqw",
});

export const quickActionCircle = style({
  width: "16.41cqw",
  height: "16.41cqw",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "50%",
  background: elevated,
  color: onObsidian,
});

export const quickActionIcon = style({
  width: "6.16cqw",
  height: "6.16cqw",
});

export const quickActionLabel = style({
  color: onObsidian,
  fontSize: "3.08cqw",
  fontWeight: 500,
  lineHeight: 1.2,
  textAlign: "center",
  whiteSpace: "nowrap",
});

export const creditSection = style({
  display: "flex",
  flexDirection: "column",
  gap: "3.08cqw",
});

export const sectionHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2.05cqw",
});

export const sectionTitle = style({
  color: onObsidian,
  fontSize: "4.36cqw",
  fontWeight: 600,
  lineHeight: 1.41,
  letterSpacing: "-0.01em",
});

export const sectionAction = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.03cqw",
  flexShrink: 0,
  color: primary,
  fontSize: "3.59cqw",
  fontWeight: 600,
  lineHeight: 1.43,
  whiteSpace: "nowrap",
});

export const sectionActionIcon = style({
  width: "4.1cqw",
  height: "4.1cqw",
});

export const cardsCard = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3.08cqw",
  padding: "4.1cqw",
  borderRadius: "6.16cqw",
  background: elevated,
});

export const cardInfo = style({
  display: "flex",
  alignItems: "center",
  gap: "3.08cqw",
  minWidth: 0,
});

export const creditCardIconCircle = style({
  width: "11.29cqw",
  height: "11.29cqw",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  borderRadius: "50%",
  background: elevatedHigh,
  color: primary,
});

export const creditCardIcon = style({
  width: "5.13cqw",
  height: "5.13cqw",
});

export const cardTextGroup = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.51cqw",
  minWidth: 0,
});

export const cardTitle = style({
  color: onObsidian,
  fontSize: "3.85cqw",
  fontWeight: 500,
  lineHeight: 1.47,
  whiteSpace: "nowrap",
});

export const cardDescription = style({
  color: muted,
  fontSize: "3.33cqw",
  lineHeight: 1.38,
  whiteSpace: "nowrap",
});

export const cardChevron = style({
  width: "5.13cqw",
  height: "5.13cqw",
  flexShrink: 0,
  color: muted,
});

export const invoiceCard = style({
  display: "flex",
  flexDirection: "column",
  gap: "2.05cqw",
  padding: "4.1cqw",
  borderRadius: "6.16cqw",
  background: elevated,
});

export const invoiceHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2.05cqw",
});

export const statusBadge = style({
  display: "inline-flex",
  alignItems: "center",
  padding: "0.51cqw 2.05cqw",
  borderRadius: 999,
  background: elevatedHigh,
  color: "#E5DEFF",
  fontSize: "3.08cqw",
  fontWeight: 500,
  lineHeight: 1.33,
});

export const invoiceAmountGroup = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.51cqw",
});

export const invoiceAmount = style({
  display: "flex",
  alignItems: "center",
  color: onObsidian,
  fontSize: "5.64cqw",
  fontWeight: 700,
  lineHeight: 1.27,
  letterSpacing: "-0.01em",
  fontVariantNumeric: "tabular-nums",
});

export const invoiceCurrency = style({
  width: "0.8em",
  height: "0.8em",
  flexShrink: 0,
  marginRight: "0.08em",
});

export const invoiceFooter = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "2.05cqw",
});

export const availableLimit = style([
  bodySmall,
  { display: "inline-flex", alignItems: "center" },
]);

export const availableCurrency = style({
  width: "0.88em",
  height: "0.88em",
  flexShrink: 0,
  marginLeft: "0.3em",
  marginRight: "0.06em",
});

export const closingDate = style([
  bodySmall,
  { flexShrink: 0, whiteSpace: "nowrap" },
]);
