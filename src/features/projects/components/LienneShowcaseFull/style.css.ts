import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

const ink = "#080808";
const muted = "#526071";
const surface = "#F3F6FA";

export const showcase = style({
  position: "relative",
  width: "100%",
  minHeight: 1020,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  gap: 40,
  overflow: "hidden",
  padding: 40,
  background: surface,
  color: ink,
  fontFamily: "var(--font-instrument-sans), var(--font-inter), sans-serif",
});

export const texture = style({
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  backgroundImage: "radial-gradient(rgba(8, 8, 8, 0.08) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
  WebkitMaskImage: "radial-gradient(ellipse 85% 85% at 50% 45%, rgba(0,0,0,.9) 0%, transparent 100%)",
  maskImage: "radial-gradient(ellipse 85% 85% at 50% 45%, rgba(0,0,0,.9) 0%, transparent 100%)",
});

export const header = style({
  position: "relative",
  zIndex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 32,
  "@media": {
    "(max-width: 900px)": {
      alignItems: "flex-start",
      flexDirection: "column",
    },
  },
});

export const brand = style({ display: "flex", alignItems: "center", gap: 16 });
export const mark = style({ width: 64, height: 64, color: ink, opacity: 0.96, userSelect: "none" });
export const brandText = style({ display: "flex", flexDirection: "column" });
export const brandTitle = style({
  color: ink,
  fontFamily: "var(--font-sora), var(--font-outfit), sans-serif",
  fontSize: 36,
  fontWeight: 600,
  letterSpacing: "-0.04em",
  lineHeight: 1,
});
export const tagline = style({
  marginTop: 6,
  color: muted,
  fontSize: 14,
  fontWeight: 500,
  letterSpacing: "0.01em",
});
export const badges = style({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, fontFamily: vars.font.mono });
export const badge = style({
  padding: "6px 12px",
  borderRadius: 999,
  background: "rgba(255,255,255,.9)",
  color: ink,
  boxShadow: "0 2px 10px rgba(8,8,8,.06)",
  fontSize: 11,
  fontWeight: 500,
  whiteSpace: "nowrap",
});
export const badgeDark = style([badge, { background: ink, color: surface, boxShadow: "0 4px 14px rgba(8,8,8,.18)" }]);

export const mainGrid = style({
  position: "relative",
  zIndex: 1,
  display: "grid",
  gridTemplateColumns: "1.18fr .82fr",
  alignItems: "center",
  gap: 24,
  "@media": {
    "(max-width: 900px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});

export const screenItem = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  gap: 8,
  minWidth: 0,
  margin: 0,
});

export const desktopWindow = style({
  position: "relative",
  width: "100%",
  aspectRatio: "5 / 3",
  overflow: "hidden",
  containerType: "inline-size",
  border: "1px solid rgba(0,0,0,.15)",
  background: "#050505",
});
export const heroWindow = style([desktopWindow, { boxShadow: "0 26px 64px rgba(8,8,8,.24)" }]);
export const secondaryWindow = style([desktopWindow, { boxShadow: "0 22px 50px rgba(8,8,8,.20)" }]);
export const smallWindow = style([desktopWindow, { boxShadow: "0 14px 34px rgba(8,8,8,.16)" }]);
export const largeWindow = style([desktopWindow, { boxShadow: "0 14px 34px rgba(8,8,8,.16)" }]);
export const desktopImage = style({ display: "block", width: "100%", height: "100%", objectFit: "cover" });

export const screenCaption = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "0 4px" });
export const screenLabel = style({
  color: ink,
  fontFamily: "var(--font-sora), var(--font-outfit), sans-serif",
  fontSize: 12,
  fontWeight: 600,
});
export const screenDetail = style({ color: muted, fontFamily: vars.font.mono, fontSize: 11, textAlign: "right" });
export const smallCaption = style({ padding: "0 2px" });
export const smallLabel = style([screenLabel, { fontFamily: "var(--font-instrument-sans), var(--font-inter), sans-serif", fontSize: 11, fontWeight: 500 }]);

export const settingsSection = style({ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 12 });
export const sectionHeader = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" });
export const sectionTitle = style({ color: muted, fontFamily: vars.font.mono, fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" });
export const sectionDetail = style({ color: muted, fontSize: 11 });
export const smallGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: 16,
  "@media": {
    "(max-width: 1000px)": { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
    "(max-width: 600px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});
export const largeGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 20,
  "@media": {
    "(max-width: 1000px)": { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
    "(max-width: 600px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});

const harnessSurface = "#050505";
const harnessLow = "#0E0E0F";
const harnessContainer = "#141416";
const harnessHigh = "#1C1C1F";
const harnessText = "#F4F4F5";
const harnessMuted = "#A1A1AA";
const harnessOutline = "#8E8E98";
const harnessSky = "#38BDF8";

export const harness = style({
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  background: harnessSurface,
  color: harnessText,
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "1.3cqw",
});
export const harnessLowBg = style({ background: harnessLow });
export const harnessTop = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.2cqw", flexShrink: 0, padding: "0.8cqw 1.2cqw" });
export const topLeft = style({ display: "flex", alignItems: "center", gap: "0.8cqw", minWidth: 0 });
export const topActions = style({ display: "flex", alignItems: "center", gap: "0.4cqw", flexShrink: 0 });
export const iconButton = style({ width: "2.8cqw", height: "2.8cqw", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, borderRadius: "0.8cqw", background: harnessLow, color: harnessMuted });
export const controlButton = style([iconButton, { width: "2cqw", height: "2cqw", background: "transparent", color: harnessText }]);
export const harnessIcon = style({ width: "1.6cqw", height: "1.6cqw", flexShrink: 0 });
export const tab = style({ display: "flex", alignItems: "center", gap: "0.8cqw", minWidth: 0, padding: "0.4cqw 1.2cqw", borderRadius: "0.8cqw", background: harnessLow, color: harnessText, fontSize: "1.3cqw", whiteSpace: "nowrap" });
export const workspace = style({ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", padding: "1.2cqw 2.4cqw" });
export const conversationStream = style({ width: "100%", maxWidth: "63.6cqw", display: "flex", flexDirection: "column", gap: "1.6cqw", margin: "0 auto", overflow: "hidden" });
export const userBubble = style({ alignSelf: "flex-end", maxWidth: "44.8cqw", padding: "0.8cqw 1.6cqw", borderRadius: "0.8cqw", background: harnessLow });
export const responseCard = style({ display: "flex", flexDirection: "column", gap: "0.8cqw", maxWidth: "57.6cqw", padding: "1.2cqw 1.6cqw", borderRadius: "0.8cqw", background: harnessLow });
export const responseTitle = style({ color: "#F43F5E", fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.5cqw", fontWeight: 600, lineHeight: "2.2cqw" });
export const responseSubtitle = style({ color: "#FB7185", fontFamily: "var(--font-outfit), sans-serif", fontSize: "1.3cqw", fontWeight: 600 });
export const responseTime = style({ alignSelf: "flex-end", color: harnessOutline, fontFamily: vars.font.mono, fontSize: "1.1cqw" });
export const textSecondary = style({ color: harnessMuted });
export const textTertiary = style({ color: "#D4D4D8" });
export const textOutline = style({ color: harnessOutline });
export const textPink = style({ color: "#FDA4AF" });
export const textAmber = style({ color: "#FBBF24" });
export const textSky = style({ color: harnessSky });
export const mono = style({ fontFamily: vars.font.mono });
export const capabilityList = style({ display: "flex", flexDirection: "column", gap: "0.4cqw", margin: 0, padding: 0, listStyle: "none", color: harnessMuted });
export const capabilityItem = style({ display: "flex", alignItems: "flex-start", gap: "0.8cqw" });
export const liveRow = style({ display: "flex", alignItems: "center", gap: "0.8cqw", paddingTop: "0.4cqw" });
export const liveBlob = style({ width: "1.2cqw", height: "1.2cqw", flexShrink: 0, borderRadius: "62% 38% 54% 46% / 44% 58% 42% 56%", background: "linear-gradient(135deg,#F3F6FA,#CBD5E1)", boxShadow: "0 0 10px rgba(243,246,250,.35)" });
export const homeCenter = style({ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2.4cqw" });
export const homeContent = style({ width: "100%", maxWidth: "67.2cqw", display: "flex", flexDirection: "column", alignItems: "center", gap: "2.4cqw" });
export const homeBrand = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8cqw" });
export const homeLogo = style({ width: "8cqw", height: "8cqw" });
export const homeWordmark = style({ color: "#D4D4D8", fontFamily: "var(--font-outfit), sans-serif", fontSize: "3.6cqw", fontWeight: 600, letterSpacing: "0.06em", lineHeight: 1 });
export const composer = style({ width: "100%", maxWidth: "57.6cqw", display: "flex", flexDirection: "column", gap: "0.8cqw", margin: "0 auto", padding: "0.8cqw 1.2cqw", borderRadius: "1cqw", background: harnessLow });
export const composerRow = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8cqw" });
export const composerTools = style({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.8cqw", minWidth: 0 });
export const composerChip = style({ padding: "0.2cqw 0.4cqw", borderRadius: "0.4cqw", fontSize: "1.2cqw", whiteSpace: "nowrap" });
export const sendButton = style({ width: "2.8cqw", height: "2.8cqw", display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "50%", background: "#FFFFFF", color: "#09090B" });

export const settingsBody = style({ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "24cqw minmax(0, 1fr)" });
export const settingsNav = style({ display: "flex", flexDirection: "column", gap: "1.6cqw", minHeight: 0, padding: "0.4cqw 1.2cqw 1.6cqw", background: harnessLow });
export const navGroup = style({ display: "flex", flexDirection: "column", gap: "0.4cqw" });
export const navGroupTitle = style({ padding: "0 0.8cqw", color: harnessOutline, fontFamily: vars.font.mono, fontSize: "1cqw", letterSpacing: "0.12em", textTransform: "uppercase" });
export const navItem = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8cqw", padding: "0.8cqw", borderRadius: "0.8cqw", color: harnessMuted, fontSize: "1.3cqw" });
export const navItemActive = style([navItem, { background: harnessHigh, color: "#FFFFFF" }]);
export const navLeading = style({ display: "flex", alignItems: "center", gap: "0.8cqw", minWidth: 0 });
export const navBadge = style({ padding: "0.2cqw 0.6cqw", borderRadius: "0.4cqw", background: harnessContainer, color: harnessSky, fontFamily: vars.font.mono, fontSize: "1.1cqw", whiteSpace: "nowrap" });
export const settingsContent = style({ display: "flex", flexDirection: "column", gap: "1.2cqw", minHeight: 0, overflow: "hidden", padding: "0.4cqw 1.6cqw 1.6cqw" });
export const settingsContentDimmed = style([settingsContent, { opacity: 0.45 }]);
export const panelHeader = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8cqw", flexShrink: 0 });
export const panelTitle = style({ color: "#FFFFFF", fontFamily: "var(--font-outfit), sans-serif", fontSize: "2cqw", fontWeight: 600, lineHeight: "2.6cqw", letterSpacing: "-0.02em" });
export const panelSubtitle = style({ color: harnessMuted, fontSize: "1.3cqw", lineHeight: "2cqw" });
export const panelAction = style({ display: "inline-flex", alignItems: "center", gap: "0.4cqw", flexShrink: 0, padding: "0.4cqw 1.2cqw", borderRadius: "0.8cqw", background: harnessHigh, color: "#FFFFFF", fontSize: "1.2cqw", fontWeight: 500 });
export const searchBar = style({ display: "flex", alignItems: "center", gap: "0.8cqw", padding: "0.8cqw 1.2cqw", borderRadius: "1cqw", background: harnessContainer, color: harnessOutline });
export const listGrid = style({ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "0.8cqw" });
export const listStack = style({ display: "flex", flexDirection: "column", gap: "0.8cqw" });
export const listRow = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8cqw", minWidth: 0, padding: "0.8cqw 1.2cqw", borderRadius: "1cqw", background: harnessContainer });
export const listRowActive = style([listRow, { background: harnessHigh }]);
export const listLeading = style({ display: "flex", alignItems: "center", gap: "0.8cqw", minWidth: 0 });
export const listText = style({ display: "flex", flexDirection: "column", minWidth: 0 });
export const listTitle = style({ color: harnessText, fontSize: "1.4cqw", fontWeight: 600, lineHeight: "1.8cqw" });
export const listDetail = style({ color: harnessMuted, fontSize: "1.2cqw", lineHeight: "1.6cqw" });
export const providerIcon = style({ width: "3.6cqw", height: "3.6cqw", display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "0.8cqw", background: "rgba(255,255,255,.1)" });
export const providerImage = style({ width: "2cqw", height: "2cqw", objectFit: "contain" });
export const statusConnected = style({ color: "#4ADE80", fontFamily: vars.font.mono, fontSize: "1.1cqw" });
export const statusMuted = style({ color: harnessOutline, fontFamily: vars.font.mono, fontSize: "1.1cqw", whiteSpace: "nowrap" });
export const activeBadge = style({ padding: "0.2cqw 0.6cqw", borderRadius: "0.4cqw", background: "rgba(56,189,248,.15)", color: harnessSky, fontFamily: vars.font.mono, fontSize: "1cqw" });
export const toggle = style({ width: "3.6cqw", height: "2cqw", display: "flex", alignItems: "center", justifyContent: "flex-end", flexShrink: 0, padding: "0.2cqw", borderRadius: 999, background: harnessSky });
export const toggleOff = style([toggle, { justifyContent: "flex-start", background: harnessHigh }]);
export const toggleKnob = style({ width: "1.6cqw", height: "1.6cqw", borderRadius: "50%", background: "#FFFFFF" });
export const toggleKnobOff = style([toggleKnob, { background: harnessOutline }]);
export const effortBar = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8cqw", padding: "0.8cqw 1.2cqw", borderRadius: "1cqw", background: harnessContainer });
export const effortGroup = style({ display: "flex", alignItems: "center", gap: "0.4cqw", padding: "0.2cqw", borderRadius: "0.8cqw", background: harnessLow });
export const effortButton = style({ padding: "0.4cqw 0.8cqw", borderRadius: "0.6cqw", color: harnessOutline, fontFamily: vars.font.mono, fontSize: "1.1cqw" });
export const effortActive = style([effortButton, { background: harnessHigh, color: "#FF3B5C", fontWeight: 600 }]);
export const apiOverlay = style({ position: "absolute", inset: 0, zIndex: 20, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.6cqw", background: "rgba(0,0,0,.7)", backdropFilter: "blur(3px)" });
export const apiModal = style({ width: "100%", maxWidth: "44cqw", display: "flex", flexDirection: "column", gap: "1.2cqw", padding: "1.6cqw", borderRadius: "1.2cqw", background: harnessContainer, boxShadow: "0 24px 60px rgba(0,0,0,.85)" });
export const apiHeader = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8cqw" });
export const modeGrid = style({ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "0.4cqw", padding: "0.4cqw", borderRadius: "0.8cqw", background: harnessLow });
export const modeButton = style({ padding: "0.4cqw 0.8cqw", borderRadius: "0.6cqw", color: harnessOutline, fontSize: "1.2cqw", textAlign: "center" });
export const modeActive = style([modeButton, { background: harnessHigh, color: "#FFFFFF" }]);
export const field = style({ display: "flex", flexDirection: "column", gap: "0.4cqw" });
export const inputShell = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8cqw", padding: "0.8cqw 1.2cqw", borderRadius: "0.8cqw", background: harnessLow, color: harnessText, fontFamily: vars.font.mono, fontSize: "1.2cqw" });
export const modalFooter = style({ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "0.8cqw", paddingTop: "0.4cqw" });
export const shortcutGrid = style({ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "0.8cqw" });
export const kbdGroup = style({ display: "flex", alignItems: "center", gap: "0.4cqw", fontFamily: vars.font.mono });
export const kbd = style({ padding: "0.2cqw 0.8cqw", borderRadius: "0.4cqw", background: harnessHigh, color: harnessText, fontSize: "1.1cqw" });
export const whiteText = style({ color: "#FFFFFF" });
