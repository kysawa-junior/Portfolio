import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

const blue = "#0066FF";
const onSurface = "#191B24";
const muted = "#424656";
const homeSurface = "#F2F0F1";

export const showcase = style({
  position: "absolute",
  inset: 0,
  display: "grid",
  gridTemplateColumns: "5fr 7fr",
  alignItems: "center",
  padding: "0 4.66%",
  overflow: "hidden",
  containerType: "inline-size",
  background: blue,
  color: onSurface,
  fontFamily: vars.font.body,
});

export const logoSide = style({
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const logo = style({
  display: "block",
  width: "50%",
  height: "auto",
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
  background: homeSurface,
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
  background: homeSurface,
});

export const screenContent = style({
  display: "flex",
  flexDirection: "column",
  gap: "4.1cqw",
  padding: "2.05cqw 5.13cqw 4.1cqw",
  color: onSurface,
});

export const header = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4.1cqw",
});

export const userInfo = style({
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
});

export const greeting = style({
  color: onSurface,
  fontSize: "5.13cqw",
  fontWeight: 600,
  lineHeight: 1.3,
  whiteSpace: "nowrap",
});

export const enrollment = style({
  color: muted,
  fontSize: "3.08cqw",
  fontWeight: 500,
  lineHeight: 1.33,
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap",
});

export const headerActions = style({
  display: "flex",
  alignItems: "center",
  gap: "1.02cqw",
  flexShrink: 0,
});

export const headerAction = style({
  width: "10.25cqw",
  height: "10.25cqw",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
});

export const headerIcon = style({
  width: "6.15cqw",
  height: "6.15cqw",
});

export const invoice = style({
  display: "flex",
  flexDirection: "column",
  gap: "2.05cqw",
  padding: "4.1cqw",
  borderRadius: "7.18cqw",
  background: blue,
  color: "#FFFFFF",
});

export const invoiceTop = style({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "2.05cqw",
});

export const invoicePeriodGroup = style({
  display: "flex",
  flexDirection: "column",
  gap: "1.02cqw",
});

export const invoiceLabel = style({
  color: "#F8F7FF",
  fontSize: "3.59cqw",
  lineHeight: 1.43,
});

export const invoicePeriod = style({
  fontSize: "3.59cqw",
  fontWeight: 600,
  lineHeight: 1.28,
  fontVariantNumeric: "tabular-nums",
});

export const invoiceCalendar = style({
  width: "5.13cqw",
  height: "5.13cqw",
  flexShrink: 0,
});

export const invoiceValueGroup = style({
  display: "flex",
  flexDirection: "column",
  gap: "1.02cqw",
});

export const invoiceAmount = style({
  fontSize: "8.21cqw",
  fontWeight: 700,
  lineHeight: 1.18,
  letterSpacing: "-0.02em",
  fontVariantNumeric: "tabular-nums",
});

export const invoiceDue = style({
  color: "#F8F7FF",
  fontSize: "3.59cqw",
  lineHeight: 1.43,
  fontVariantNumeric: "tabular-nums",
});

export const invoiceActions = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "2.05cqw",
});

export const invoiceButton = style({
  minWidth: 0,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "1.02cqw",
  padding: "4.1cqw 2.05cqw",
  borderRadius: "4.1cqw",
  fontSize: "3.59cqw",
  fontWeight: 600,
  lineHeight: 1.28,
  whiteSpace: "nowrap",
});

export const payInvoiceButton = style([
  invoiceButton,
  { background: "#FFFFFF", color: "#0050CB" },
]);

export const duplicateInvoiceButton = style([
  invoiceButton,
  { background: "#0050CB", color: "#FFFFFF" },
]);

export const payIcon = style({
  width: "5.13cqw",
  height: "5.13cqw",
  flexShrink: 0,
});

export const services = style({
  display: "flex",
  flexDirection: "column",
  gap: "2.05cqw",
});

export const servicesTitle = style({
  color: onSurface,
  fontSize: "4.1cqw",
  fontWeight: 600,
  lineHeight: 1.38,
});

export const serviceGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "4.1cqw",
});

export const serviceCard = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "2.05cqw",
  padding: "8.2cqw 4.1cqw",
  borderRadius: "5.13cqw",
  background: "#FFFFFF",
  textAlign: "center",
});

export const serviceIcon = style({
  width: "6.65cqw",
  height: "6.65cqw",
  color: blue,
});

export const serviceLabel = style({
  color: "#2E313D",
  fontSize: "3.59cqw",
  fontWeight: 600,
  lineHeight: 1.28,
});

export const consumption = style({
  display: "flex",
  flexDirection: "column",
  gap: "2.05cqw",
  padding: "4.1cqw",
  borderRadius: "5.13cqw",
  background: blue,
  color: "#FFFFFF",
});

export const consumptionHeader = style({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "2.05cqw",
});

export const consumptionTitleGroup = style({
  display: "flex",
  flexDirection: "column",
});

export const consumptionTitle = style({
  fontSize: "4.1cqw",
  fontWeight: 600,
  lineHeight: 1.38,
});

export const consumptionUnit = style({
  color: "#F8F7FF",
  fontSize: "3.08cqw",
  fontWeight: 500,
  lineHeight: 1.33,
});

export const consumptionDetails = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.02cqw",
  flexShrink: 0,
  fontSize: "3.59cqw",
  fontWeight: 600,
  lineHeight: 1.28,
  whiteSpace: "nowrap",
});

export const consumptionChevron = style({
  width: "4.1cqw",
  height: "4.1cqw",
});
