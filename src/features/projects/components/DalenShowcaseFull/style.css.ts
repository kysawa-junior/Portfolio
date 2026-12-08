import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

const obsidian = "#05070E";
const elevated = "#121316";
const high = "#1A1B20";
const onObsidian = "#FAF9F5";
const muted = "#9A9CA2";
const primary = "#24A194";
const teal = "#0F766E";

export const showcase = style({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: 32,
  padding: 32,
  background: teal,
  color: onObsidian,
  fontFamily: vars.font.body,
});
export const header = style({ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center" });
export const headerLogo = style({ gridColumn: 2, width: 64, height: "auto", color: "#FFFFFF" });
export const codePreview = style({
  gridColumn: 3,
  justifySelf: "end",
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  marginRight: 40,
  padding: "8px 16px",
  borderRadius: 999,
  background: "#FFFFFF",
  color: teal,
  fontSize: 12,
  fontWeight: 600,
  whiteSpace: "nowrap",
  "@media": { "(max-width: 600px)": { display: "none" } },
});
export const screensGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, 216px)",
  justifyContent: "center",
  columnGap: 24,
  rowGap: 32,
});
export const phoneItem = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 });
export const phone = style({
  width: 216,
  height: 448,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  border: `5px solid ${elevated}`,
  borderRadius: 28,
  background: obsidian,
  boxShadow: "0 12px 28px rgba(0, 0, 0, 0.28)",
});
export const statusBar = style({ height: 14, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: obsidian });
export const statusSpeaker = style({ width: 40, height: 4, borderRadius: 999, background: "rgba(255,255,255,.25)" });
export const screen = style({ position: "relative", width: 206, flex: 1, overflow: "hidden", background: obsidian });
export const screenScale = style({
  position: "absolute",
  top: 0,
  left: 0,
  width: 390,
  height: 804,
  overflow: "hidden",
  transform: "scale(0.528)",
  transformOrigin: "top left",
  pointerEvents: "none",
  color: onObsidian,
});
export const bottomBar = style({ height: 10, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: elevated });
export const bottomIndicator = style({ width: 56, height: 2, borderRadius: 999, background: "rgba(255,255,255,.3)" });
export const phoneLabel = style({ color: "#FFFFFF", fontSize: 12, fontWeight: 500, lineHeight: "16px", textAlign: "center" });

export const page = style({
  position: "relative",
  width: "100%",
  height: 804,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  paddingBottom: 20,
  background: obsidian,
  color: onObsidian,
});
export const pageNav = style([page, { paddingBottom: 96 }]);
export const pageSheet = style([page, { justifyContent: "flex-end", paddingBottom: 0 }]);
export const splash = style({ flex: 1, display: "grid", placeItems: "center", padding: 24 });
export const splashLogo = style({ width: 80, height: 80, color: onObsidian });
export const content = style({ display: "flex", flexDirection: "column", gap: 16, padding: "0 16px 16px" });
export const contentGrow = style([content, { flex: 1 }]);
export const headerApp = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "16px 16px 12px" });
export const headerScreen = style([headerApp, { paddingBottom: 12 }]);
export const headerGroup = style({ display: "flex", alignItems: "center", gap: 12 });
export const headerText = style({ display: "flex", flexDirection: "column" });
export const headerTitle = style({ color: onObsidian, fontSize: 17, fontWeight: 600, lineHeight: "24px" });
export const headerSubtitle = style({ color: muted, fontSize: 12, fontWeight: 500, lineHeight: "16px" });
export const headerActions = style({ display: "flex", alignItems: "center", gap: 8 });
export const iconButton = style({ position: "relative", width: 40, height: 40, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, borderRadius: "50%", background: elevated, color: onObsidian });
export const markBox = style([iconButton, { borderRadius: 12 }]);
export const notificationDot = style({ position: "absolute", top: 10, right: 10, width: 8, height: 8, borderRadius: "50%", background: primary });
export const icon = style({ width: 20, height: 20, flexShrink: 0 });
export const iconLarge = style({ width: 24, height: 24, flexShrink: 0 });
export const iconSmall = style({ width: 14, height: 14, flexShrink: 0 });
export const markIcon = style({ width: 24, height: 24, flexShrink: 0 });
export const currencyIcon = style({ width: "0.85em", height: "0.85em", flexShrink: 0, marginRight: "0.08em" });

export const stack4 = style({ display: "flex", flexDirection: "column", gap: 4 });
export const stack8 = style({ display: "flex", flexDirection: "column", gap: 8 });
export const stack12 = style({ display: "flex", flexDirection: "column", gap: 12 });
export const stack16 = style({ display: "flex", flexDirection: "column", gap: 16 });
export const row = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 });
export const rowTop = style({ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 });
export const rowStart = style({ display: "flex", alignItems: "center", gap: 8 });
export const center = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" });
export const grid2 = style({ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 8 });
export const grid3 = style({ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 8 });
export const grid4 = style({ display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", gap: 8 });
export const card = style({ display: "flex", flexDirection: "column", gap: 16, padding: 20, borderRadius: 24, background: elevated, color: onObsidian });
export const cardCompact = style([card, { gap: 12, padding: 16 }]);
export const innerCard = style({ display: "flex", flexDirection: "column", gap: 4, padding: 12, borderRadius: 12, background: high });
export const title = style({ color: onObsidian, fontSize: 17, fontWeight: 600, lineHeight: "24px" });
export const body = style({ fontSize: 15, lineHeight: "22px" });
export const bodySmall = style({ fontSize: 13, lineHeight: "18px" });
export const label = style({ fontSize: 14, fontWeight: 600, lineHeight: "20px" });
export const small = style({ fontSize: 12, fontWeight: 500, lineHeight: "16px" });
export const mono = style({ fontFamily: vars.font.mono, fontSize: 12, fontWeight: 500, lineHeight: "16px", fontVariantNumeric: "tabular-nums" });
export const mutedText = style({ color: muted });
export const primaryText = style({ color: primary });
export const amount = style({ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 700, lineHeight: "38px", letterSpacing: "-0.4px", fontVariantNumeric: "tabular-nums" });
export const amountSmall = style([amount, { fontSize: 22, lineHeight: "28px" }]);
export const chip = style({ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 8px", borderRadius: 999, background: high, color: muted, fontSize: 12, fontWeight: 500, lineHeight: "16px", whiteSpace: "nowrap" });
export const chipPrimary = style([chip, { color: primary }]);
export const chipViolet = style([chip, { color: "#E5DEFF" }]);
export const dot = style({ width: 6, height: 6, borderRadius: "50%", background: primary });

export const button = style({ minWidth: 0, minHeight: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 4, padding: "8px 16px", borderRadius: 16, fontSize: 14, fontWeight: 600, lineHeight: "20px", textAlign: "center" });
export const buttonPrimary = style([button, { background: teal, color: "#FFFFFF" }]);
export const buttonSecondary = style([button, { background: high, color: onObsidian }]);
export const buttonDanger = style([buttonSecondary, { color: "#E86A6A" }]);
export const buttonLarge = style([button, { minHeight: 52 }]);
export const buttonSmall = style([button, { minHeight: 0, padding: "8px 12px", borderRadius: 12, fontSize: 12, lineHeight: "16px" }]);
export const chipGroup = style({ display: "inline-flex", padding: 4, borderRadius: 999, background: high });
export const chipGroupActive = style({ padding: "4px 12px", borderRadius: 999, background: teal, color: "#FFFFFF", fontSize: 12, fontWeight: 500 });
export const chipGroupIdle = style({ padding: "4px 12px", borderRadius: 999, color: muted, fontSize: 12, fontWeight: 500 });

export const nav = style({ position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 2, display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 4, padding: 16, borderRadius: "24px 24px 0 0", background: elevated });
export const navItem = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "4px 0", borderRadius: 12, color: muted, fontSize: 12, fontWeight: 500 });
export const navItemActive = style([navItem, { color: primary }]);
export const quickGrid = style({ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 8 });
export const quickItem = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: onObsidian, fontSize: 12, textAlign: "center" });
export const quickCircle = style({ width: 64, height: 64, display: "grid", placeItems: "center", borderRadius: "50%", background: elevated });

export const avatar = style({ width: 56, height: 56, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "50%", background: "#E5DEFF", color: "#1A0064", fontSize: 17, fontWeight: 600 });
export const avatarSmall = style([avatar, { width: 32, height: 32, fontSize: 12 }]);
export const avatarOrchid = style([avatarSmall, { background: "#F8D8FF", color: "#320047" }]);
export const avatarGreen = style([avatarSmall, { background: "#DCFCE7", color: "#14532D" }]);
export const contact = style({ display: "flex", alignItems: "center", gap: 8, minWidth: 0, padding: 8, borderRadius: 12, background: high });
export const listItem = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "4px 0" });
export const listIcon = style({ width: 40, height: 40, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "50%", background: high, color: primary });
export const toggle = style({ width: 48, height: 28, display: "flex", alignItems: "center", justifyContent: "flex-end", flexShrink: 0, padding: 4, borderRadius: 999, background: teal });
export const toggleOff = style([toggle, { justifyContent: "flex-start", background: high }]);
export const toggleKnob = style({ width: 20, height: 20, borderRadius: "50%", background: "#FFFFFF" });

export const qrShell = style({ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", padding: 16, borderRadius: 16, background: "#FFFFFF" });
export const qrCode = style({ width: 176, height: 176, color: obsidian });
export const qrMark = style({ position: "absolute", width: 40, height: 40, display: "grid", placeItems: "center", borderRadius: 12, background: obsidian, color: onObsidian });
export const scanner = style({ position: "relative", width: "100%", maxWidth: 260, aspectRatio: "1", display: "grid", placeItems: "center", padding: 20, borderRadius: 16, background: "#030408" });
export const scannerCorner = style({ position: "absolute", width: 28, height: 28, borderColor: primary, borderStyle: "solid" });
export const scannerTopLeft = style([scannerCorner, { top: 16, left: 16, borderWidth: "2px 0 0 2px" }]);
export const scannerTopRight = style([scannerCorner, { top: 16, right: 16, borderWidth: "2px 2px 0 0" }]);
export const scannerBottomLeft = style([scannerCorner, { bottom: 16, left: 16, borderWidth: "0 0 2px 2px" }]);
export const scannerBottomRight = style([scannerCorner, { bottom: 16, right: 16, borderWidth: "0 2px 2px 0" }]);

export const creditCard = style({ position: "relative", width: "100%", aspectRatio: "8560 / 5398", display: "flex", flexDirection: "column", justifyContent: "space-between", overflow: "hidden", padding: 16, borderRadius: 24, color: onObsidian });
export const creditBlack = style([creditCard, { background: "linear-gradient(135deg,#050D0C,#081715 52%,#040A09)" }]);
export const creditPlatinum = style([creditCard, { background: "linear-gradient(135deg,#1B1D23,#23262E 52%,#16181D)" }]);
export const creditGold = style([creditCard, { background: "linear-gradient(135deg,#1E170D,#2A2011 52%,#16110A)" }]);
export const cardChip = style({ width: 32, height: 24, border: "1px solid #7E8087", borderRadius: 4, background: "#2A2B32" });
export const cardBrand = style({ display: "flex", alignItems: "center", gap: 4, fontSize: 17, fontWeight: 600 });

export const sheetBackdrop = style({ position: "absolute", inset: 0, background: "rgba(5,7,14,.85)" });
export const sheet = style({ position: "relative", zIndex: 1, width: "100%", display: "flex", flexDirection: "column", gap: 16, padding: "16px 16px 20px", borderRadius: "24px 24px 0 0", background: elevated });
export const sheetHandle = style({ alignSelf: "center", width: 40, height: 4, borderRadius: 999, background: "#2A2B32" });
export const successCircle = style({ width: 56, height: 56, display: "grid", placeItems: "center", borderRadius: "50%", background: high, color: primary });
export const progress = style({ width: "100%", height: 8, display: "flex", alignItems: "center", borderRadius: 999, background: high });
export const progressFill = style({ width: "45%", height: 8, borderRadius: 999, background: primary });
export const progressFill21 = style([progressFill, { width: "21%" }]);
export const progressKnob = style({ width: 16, height: 16, marginLeft: -8, borderRadius: "50%", background: primary });

export const chartGrid = style({ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 8, paddingTop: 4 });
export const chartColumn = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 });
export const chartTrack = style({ width: "100%", height: 96, display: "flex", alignItems: "flex-end", padding: "0 4px" });
export const chartBar = style({ width: "100%", borderRadius: "6px 6px 0 0", background: "#38342C" });
export const chartBarActive = style([chartBar, { background: primary }]);
export const bar64 = style([chartBar, { height: "64%" }]);
export const bar100 = style([chartBar, { height: "100%" }]);
export const bar72 = style([chartBarActive, { height: "72%" }]);
export const bar16 = style([chartBar, { height: "16%" }]);
export const bar6 = style([chartBar, { height: "6%" }]);
export const purchaseIcon = style({ width: 44, height: 44, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "50%", background: high });
