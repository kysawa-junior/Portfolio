import { style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

const blue = "#0066FF";
const primary = "#0050CB";
const surface = "#F2F0F1";
const onSurface = "#191B24";
const muted = "#424656";
const white = "#FFFFFF";

export const showcase = style({
  position: "relative",
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: 32,
  padding: 32,
  background: blue,
  color: onSurface,
  fontFamily: vars.font.body,
});

export const header = style({
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  alignItems: "center",
});

export const headerLogo = style({
  gridColumn: 2,
  width: 80,
  height: "auto",
});

export const codePreview = style({
  gridColumn: 3,
  justifySelf: "end",
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  marginRight: 40,
  padding: "8px 16px",
  borderRadius: 999,
  background: white,
  color: primary,
  fontSize: 14,
  fontWeight: 600,
  lineHeight: "18px",
  whiteSpace: "nowrap",
  "@media": {
    "(max-width: 600px)": {
      display: "none",
    },
  },
});

export const screensGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, 216px)",
  justifyContent: "center",
  columnGap: 24,
  rowGap: 32,
});

export const phoneItem = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
});

export const phone = style({
  width: 216,
  height: 448,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  border: "5px solid #191B24",
  borderRadius: 28,
  background: "#0B0E16",
  boxShadow: "0 12px 28px rgba(0, 0, 0, 0.24)",
});

export const statusBar = style({
  height: 14,
  flexShrink: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const statusBlue = style([statusBar, { background: blue }]);
export const statusLight = style([statusBar, { background: surface }]);

export const statusSpeaker = style({
  width: 40,
  height: 4,
  borderRadius: 999,
});

export const statusSpeakerBlue = style([
  statusSpeaker,
  { background: "rgba(255, 255, 255, 0.3)" },
]);
export const statusSpeakerLight = style([
  statusSpeaker,
  { background: "rgba(194, 198, 216, 0.6)" },
]);

export const screen = style({
  position: "relative",
  width: 206,
  flex: 1,
  overflow: "hidden",
});

export const screenBlue = style([screen, { background: blue }]);
export const screenLight = style([screen, { background: surface }]);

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
});

export const bottomBar = style({
  height: 10,
  flexShrink: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const bottomBarBlue = style([bottomBar, { background: blue }]);
export const bottomBarLight = style([bottomBar, { background: white }]);
export const bottomBarSurface = style([bottomBar, { background: surface }]);

export const bottomIndicator = style({
  width: 56,
  height: 2,
  borderRadius: 999,
});

export const bottomIndicatorBlue = style([
  bottomIndicator,
  { background: "rgba(255, 255, 255, 0.4)" },
]);
export const bottomIndicatorLight = style([
  bottomIndicator,
  { background: "rgba(194, 198, 216, 0.7)" },
]);

export const phoneLabel = style({
  color: white,
  fontSize: 12,
  fontWeight: 500,
  lineHeight: "16px",
  textAlign: "center",
});

export const appPage = style({
  width: "100%",
  height: "100%",
  minHeight: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  background: surface,
  color: onSurface,
});

export const appPageBlue = style([appPage, { background: blue, color: white }]);
export const splashContent = style({
  flex: 1,
  display: "grid",
  placeItems: "center",
  padding: 20,
});
export const splashLogo = style({ width: 256, height: 256, objectFit: "contain" });

export const appContent = style({
  display: "flex",
  flexDirection: "column",
  gap: 16,
  padding: "16px 20px",
});
export const appContentGrow = style([appContent, { flex: 1 }]);
export const appHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
});
export const contextHeader = style({
  display: "flex",
  alignItems: "center",
  gap: 8,
});
export const headerText = style({ display: "flex", flexDirection: "column" });
export const headerTitle = style({
  color: onSurface,
  fontSize: 20,
  fontWeight: 600,
  lineHeight: "26px",
});
export const headerSubtitle = style({
  color: muted,
  fontSize: 12,
  lineHeight: "16px",
  fontVariantNumeric: "tabular-nums",
});
export const headerActions = style({ display: "flex", alignItems: "center", gap: 4 });
export const headerIconButton = style({
  width: 40,
  height: 40,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: onSurface,
});
export const icon = style({ width: 24, height: 24, flexShrink: 0 });
export const smallIcon = style({ width: 16, height: 16, flexShrink: 0 });
export const mediumIcon = style({ width: 20, height: 20, flexShrink: 0 });
export const largeIcon = style({ width: 26, height: 26, flexShrink: 0 });

export const stack4 = style({ display: "flex", flexDirection: "column", gap: 4 });
export const stack8 = style({ display: "flex", flexDirection: "column", gap: 8 });
export const stack16 = style({ display: "flex", flexDirection: "column", gap: 16 });
export const row = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
});
export const rowStart = style({ display: "flex", alignItems: "center", gap: 8 });
export const rowTop = style({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 8,
});
export const sectionTitle = style({
  color: onSurface,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: "22px",
});
export const bodyText = style({ fontSize: 14, lineHeight: "20px" });
export const labelText = style({ fontSize: 14, fontWeight: 600, lineHeight: "18px" });
export const smallText = style({ fontSize: 12, fontWeight: 500, lineHeight: "16px" });
export const monoText = style({
  fontFamily: vars.font.mono,
  fontSize: 13,
  fontWeight: 500,
  lineHeight: "18px",
  fontVariantNumeric: "tabular-nums",
});
export const mutedText = style({ color: muted });
export const primaryText = style({ color: primary });
export const whiteText = style({ color: white });
export const serviceText = style({ color: "#2E313D" });
export const amount = style({
  fontSize: 32,
  fontWeight: 700,
  lineHeight: "38px",
  letterSpacing: "-0.2px",
  fontVariantNumeric: "tabular-nums",
});

export const blueCard = style({
  display: "flex",
  flexDirection: "column",
  gap: 8,
  padding: 16,
  borderRadius: 28,
  background: blue,
  color: white,
});
export const blueCardCompact = style([blueCard, { borderRadius: 20 }]);
export const whiteCard = style({
  display: "flex",
  flexDirection: "column",
  gap: 8,
  padding: 16,
  borderRadius: 28,
  background: white,
});
export const whiteCardCompact = style([whiteCard, { borderRadius: 20 }]);
export const statusChip = style({
  display: "inline-flex",
  alignItems: "center",
  padding: "4px 8px",
  borderRadius: 999,
  background: "#ECEDFA",
  color: primary,
  fontSize: 12,
  fontWeight: 500,
  lineHeight: "16px",
  whiteSpace: "nowrap",
});
export const statusChipDark = style([statusChip, { background: primary, color: white }]);

export const buttonGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 8,
});
export const button = style({
  minWidth: 0,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 4,
  padding: "16px 8px",
  borderRadius: 16,
  fontSize: 14,
  fontWeight: 600,
  lineHeight: "18px",
  textAlign: "center",
});
export const buttonWhite = style([button, { background: white, color: primary }]);
export const buttonPrimary = style([button, { background: primary, color: white }]);
export const buttonSurface = style([button, { background: surface, color: onSurface }]);
export const buttonCompact = style([button, { padding: "8px 16px" }]);

export const serviceGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 16,
});
export const serviceCard = style({
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "32px 16px",
  borderRadius: 20,
  background: white,
  color: "#2E313D",
  fontSize: 14,
  fontWeight: 600,
  lineHeight: "18px",
  textAlign: "center",
});
export const serviceIcon = style({ width: 26, height: 26, color: blue });

export const bottomNav = style({
  width: "100%",
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: 4,
  padding: 16,
  borderRadius: "28px 28px 0 0",
  background: white,
});
export const navItem = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 4,
  padding: "4px 8px",
  borderRadius: 999,
  color: muted,
  fontSize: 12,
  fontWeight: 500,
  lineHeight: "16px",
});
export const navItemActive = style([navItem, { background: blue, color: white }]);
export const navIcon = style({ width: 24, height: 24 });

export const chartGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
  gap: 8,
  alignItems: "end",
  paddingTop: 4,
});
export const chartItem = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 4,
  color: "#F8F7FF",
});
export const chartBar = style({
  width: "100%",
  borderRadius: "6px 6px 0 0",
  background: "rgba(255, 255, 255, 0.35)",
});
export const chartBarActive = style([chartBar, { background: white }]);
export const bar32 = style([chartBar, { height: 32 }]);
export const bar36 = style([chartBar, { height: 36 }]);
export const bar40 = style([chartBar, { height: 40 }]);
export const bar44 = style([chartBar, { height: 44 }]);
export const bar48 = style([chartBar, { height: 48 }]);
export const bar40Active = style([chartBarActive, { height: 40 }]);

export const newsCard = style({
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  borderRadius: 28,
  background: white,
});
export const newsImage = style({
  height: 144,
  display: "grid",
  placeItems: "center",
  background: "linear-gradient(135deg, #B0E4E9, #98BEFA)",
  color: primary,
});
export const newsImageAlt = style([
  newsImage,
  { background: "linear-gradient(135deg, #F2DEAB, #C8F8DC)" },
]);
export const newsImageIcon = style({ width: 56, height: 56 });
export const newsContent = style({
  display: "flex",
  flexDirection: "column",
  gap: 4,
  padding: 16,
});

export const authHeader = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 16,
  padding: "32px 20px 24px",
  color: white,
  textAlign: "center",
});
export const authLogo = style({ width: 96, height: 112, objectFit: "contain" });
export const authTitle = style({ fontSize: 26, fontWeight: 700, lineHeight: "32px" });
export const authSubtitle = style({ color: "#F8F7FF", fontSize: 14, lineHeight: "20px" });
export const authSheet = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  gap: 24,
  padding: "32px 20px",
  borderRadius: "28px 28px 0 0",
  background: white,
});
export const field = style({ display: "flex", flexDirection: "column", gap: 4 });
export const inputShell = style({
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: 16,
  borderRadius: 12,
  background: surface,
  color: muted,
});
export const inputPlaceholder = style({
  minWidth: 0,
  color: muted,
  fontSize: 14,
  lineHeight: "20px",
});
export const authFooter = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 4,
  paddingTop: 16,
  textAlign: "center",
});

export const filterRow = style({ display: "flex", alignItems: "center", gap: 8 });
export const filterChip = style({
  padding: "4px 16px",
  borderRadius: 999,
  background: white,
  color: "#2E313D",
  fontSize: 12,
  fontWeight: 500,
  lineHeight: "16px",
});
export const filterChipActive = style([filterChip, { background: blue, color: white }]);
export const invoiceItem = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  padding: 16,
  borderRadius: 20,
  background: white,
});
export const invoiceItemRight = style({
  display: "flex",
  alignItems: "center",
  gap: 8,
  flexShrink: 0,
});
export const invoiceIconCircle = style({
  width: 36,
  height: 36,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "50%",
  background: "#F2F3FF",
  color: blue,
});

export const avatar = style({
  width: 64,
  height: 64,
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  borderRadius: "50%",
  background: white,
  color: blue,
  fontSize: 26,
  fontWeight: 700,
});
export const preferenceList = style({
  display: "flex",
  flexDirection: "column",
  borderRadius: 20,
  background: white,
});
export const preferenceItem = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  padding: 16,
});
export const preferenceLeading = style({
  display: "flex",
  alignItems: "center",
  gap: 16,
  minWidth: 0,
});
export const preferenceIcon = style({ width: 20, height: 20, flexShrink: 0, color: blue });
export const logoutButton = style([
  button,
  { width: "100%", background: white, color: "#BA1A1A" },
]);

export const chatProtocol = style({
  alignSelf: "center",
  padding: "4px 16px",
  borderRadius: 999,
  background: "#ECEDFA",
  color: muted,
  fontFamily: vars.font.mono,
  fontSize: 13,
  lineHeight: "18px",
});
export const chatMessageRow = style({ display: "flex", maxWidth: "85%" });
export const chatMessageRowUser = style({
  display: "flex",
  justifyContent: "flex-end",
});
export const chatBubble = style({
  display: "flex",
  flexDirection: "column",
  gap: 4,
  padding: 16,
  borderRadius: "20px 20px 20px 4px",
  background: white,
  color: onSurface,
});
export const chatBubbleUser = style([
  chatBubble,
  { maxWidth: "85%", borderRadius: "20px 20px 4px 20px", background: blue, color: white },
]);
export const chatTime = style({ alignSelf: "flex-end", fontSize: 12, lineHeight: "16px" });
export const quickReplyColumn = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: 8,
  paddingTop: 4,
});
export const quickReply = style({
  padding: "12px 16px",
  borderRadius: 999,
  background: white,
  color: primary,
  fontSize: 12,
  fontWeight: 500,
});
export const chatComposer = style({
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: 16,
  borderRadius: "28px 28px 0 0",
  background: white,
});
export const chatInput = style({
  flex: 1,
  display: "flex",
  alignItems: "center",
  gap: 4,
  padding: 4,
  borderRadius: 20,
  background: surface,
  color: muted,
  fontSize: 14,
});
export const chatSend = style({
  width: 44,
  height: 44,
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  borderRadius: "50%",
  background: blue,
  color: white,
});

export const toggle = style({
  width: 44,
  height: 24,
  display: "flex",
  alignItems: "center",
  flexShrink: 0,
  padding: 4,
  borderRadius: 999,
});
export const toggleOn = style([toggle, { justifyContent: "flex-end", background: blue }]);
export const toggleOff = style([toggle, { justifyContent: "flex-start", background: "#DEE2F5" }]);
export const toggleKnob = style({
  width: 16,
  height: 16,
  borderRadius: "50%",
  background: white,
});
