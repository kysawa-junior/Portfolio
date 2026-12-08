import { globalStyle, style } from "@vanilla-extract/css";
import { vars } from "@/styles/theme.css";

const brand = "#FFDB6F";
const surface = "#F2F0F1";
const ink = "#1E1B14";
const muted = "#4D4636";
const primary = "#735C00";
const white = "#FFFFFF";
const border = "#CFC6B1";
const tertiary = "#006874";
const cardShadow = "0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)";

export const showcase = style({
  position: "relative",
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: 32,
  padding: 32,
  background: brand,
  color: ink,
  fontFamily: vars.font.body,
  "@media": {
    "(max-width: 600px)": { gap: 24, padding: 16 },
  },
});

export const header = style({
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  alignItems: "center",
  "@media": {
    "(max-width: 600px)": { gridTemplateColumns: "1fr", justifyItems: "center", gap: 16 },
  },
});
export const headerBrand = style({
  gridColumn: 2,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  "@media": { "(max-width: 600px)": { gridColumn: 1 } },
});
export const headerLogo = style({ width: 44, height: 44, objectFit: "contain" });
export const wordmark = style({ fontSize: 24, fontWeight: 700, lineHeight: 1, letterSpacing: 2 });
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
  color: ink,
  boxShadow: cardShadow,
  fontSize: 14,
  fontWeight: 600,
  lineHeight: "18px",
  whiteSpace: "nowrap",
  "@media": {
    "(max-width: 600px)": { gridColumn: 1, justifySelf: "center", marginRight: 0 },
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
  width: 216,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
  margin: 0,
});
export const phone = style({
  width: 216,
  height: 448,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  boxSizing: "border-box",
  border: `5px solid ${ink}`,
  borderRadius: 28,
  background: "#100E08",
  boxShadow: "0 12px 28px rgba(0, 0, 0, 0.24)",
});
const statusBar = style({ height: 14, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" });
export const statusBrand = style([statusBar, { background: brand }]);
export const statusLight = style([statusBar, { background: surface }]);
const statusSpeaker = style({ width: 40, height: 4, borderRadius: 999 });
export const statusSpeakerBrand = style([statusSpeaker, { background: "rgba(30, 27, 20, 0.25)" }]);
export const statusSpeakerLight = style([statusSpeaker, { background: "rgba(126, 118, 100, 0.45)" }]);
const screen = style({ position: "relative", width: 206, flex: 1, overflow: "hidden" });
export const screenBrand = style([screen, { background: brand }]);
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
  color: ink,
});
const bottomBar = style({ height: 10, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" });
export const bottomBarBrand = style([bottomBar, { background: brand }]);
export const bottomBarLight = style([bottomBar, { background: white }]);
const bottomIndicator = style({ width: 56, height: 2, borderRadius: 999 });
export const bottomIndicatorBrand = style([bottomIndicator, { background: "rgba(30, 27, 20, 0.35)" }]);
export const bottomIndicatorLight = style([bottomIndicator, { background: "rgba(207, 198, 177, 0.8)" }]);
export const phoneLabel = style({ color: ink, fontSize: 12, fontWeight: 600, lineHeight: "16px", textAlign: "center" });

const page = style({
  width: "100%",
  height: 804,
  minHeight: 804,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  overflow: "hidden",
  background: surface,
  color: ink,
});
export const pageBrand = style([page, { background: brand }]);
export const pageWithNav = style([page, { position: "relative" }]);
export const pageProduct = style([page, { position: "relative" }]);
export const pageSettings = style([page, { justifyContent: "flex-start", gap: 16, padding: "16px 20px 24px" }]);
export const splashContent = style({ flex: 1, display: "grid", placeItems: "center", padding: 20 });
export const splashLogo = style({ width: 156, height: 156, objectFit: "contain" });

export const appContent = style({ display: "flex", flexDirection: "column", gap: 16, padding: "16px 20px" });
export const appHeader = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 });
export const appHeaderLead = style({ minWidth: 0, display: "flex", alignItems: "center", gap: 4 });
export const headerText = style({ minWidth: 0, display: "flex", flexDirection: "column" });
export const appTitle = style({ fontSize: 20, fontWeight: 600, lineHeight: "26px" });
export const appSubtitle = style({ display: "flex", alignItems: "center", gap: 2, color: muted, fontSize: 12, lineHeight: "16px" });
export const headerActions = style({ display: "flex", alignItems: "center", gap: 2, flexShrink: 0 });
export const iconButton = style({ position: "relative", width: 36, height: 36, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, borderRadius: "50%", color: ink });
export const icon = style({ width: 22, height: 22, flexShrink: 0 });
export const mediumIcon = style({ width: 20, height: 20, flexShrink: 0 });
export const smallIcon = style({ width: 16, height: 16, flexShrink: 0 });
export const tinyIcon = style({ width: 14, height: 14, flexShrink: 0 });
export const bagBadge = style({ position: "absolute", top: 0, right: 0, minWidth: 16, height: 16, display: "grid", placeItems: "center", padding: "0 4px", borderRadius: 999, background: brand, color: ink, fontSize: 10, fontWeight: 700, lineHeight: "16px", fontVariantNumeric: "tabular-nums" });
export const searchBar = style({ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "12px 16px", borderRadius: 12, background: white, color: muted, boxShadow: cardShadow, fontSize: 14, lineHeight: "20px" });
export const contextHeader = style({ display: "flex", alignItems: "center", gap: 8 });
export const bottomNav = style({ width: "100%", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 4, padding: 16, borderRadius: "20px 20px 0 0", background: white });
export const navItem = style({ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, padding: "4px 8px", borderRadius: 999, color: muted, fontSize: 12, fontWeight: 500, lineHeight: "16px" });
export const navItemActive = style([navItem, { background: brand, color: ink }]);
export const navIcon = style({ width: 24, height: 24 });

export const stack4 = style({ display: "flex", flexDirection: "column", gap: 4 });
export const stack8 = style({ display: "flex", flexDirection: "column", gap: 8 });
export const stack16 = style({ display: "flex", flexDirection: "column", gap: 16 });
export const row = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 });
export const rowStart = style({ display: "flex", alignItems: "center", gap: 8 });
export const sectionTitle = style({ margin: 0, fontSize: 16, fontWeight: 600, lineHeight: "22px" });
export const sectionAction = style({ display: "inline-flex", alignItems: "center", gap: 2, color: primary, fontSize: 12, fontWeight: 600 });
export const mutedText = style({ color: muted, fontSize: 12, lineHeight: "16px" });
export const primaryText = style({ color: primary, fontSize: 12, fontWeight: 600, lineHeight: "16px" });

export const buttonGrid = style({ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 });
const button = style({ minWidth: 0, minHeight: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 4, padding: "12px 16px", borderRadius: 12, fontSize: 14, fontWeight: 600, lineHeight: "18px", textAlign: "center" });
export const buttonBrand = style([button, { width: "100%", background: brand, color: ink, boxShadow: cardShadow }]);
export const buttonSoft = style([button, { width: "100%", background: surface, color: ink }]);
export const buttonDark = style([button, { background: ink, color: white }]);
export const buttonWhite = style([button, { background: white, color: ink }]);

export const offerCard = style({ display: "flex", flexDirection: "column", gap: 8, padding: 16, borderRadius: 20, background: brand, color: ink, boxShadow: cardShadow });
export const offerTitle = style({ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 600, lineHeight: "18px" });
export const timer = style({ padding: "4px 8px", borderRadius: 999, background: ink, color: white, fontFamily: vars.font.mono, fontSize: 12, lineHeight: "16px", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" });
export const offerAmount = style({ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: "38px", letterSpacing: "-0.2px", fontVariantNumeric: "tabular-nums" });
export const offerDescription = style({ margin: 0, color: "#554817", fontSize: 14, lineHeight: "20px" });
export const benefitGrid = style({ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 });
const benefit = style({ minWidth: 0, minHeight: 58, display: "flex", alignItems: "center", gap: 8, padding: 10, borderRadius: 14, boxShadow: cardShadow });
globalStyle(`${benefit} strong`, { fontSize: 13, lineHeight: "16px" });
globalStyle(`${benefit} small`, { fontSize: 10, lineHeight: "13px" });
export const benefitDark = style([benefit, { background: ink, color: white }]);
globalStyle(`${benefitDark} strong`, { color: brand });
export const benefitLight = style([benefit, { background: white, color: ink, border: `1px solid ${brand}` }]);
globalStyle(`${benefitLight} small`, { color: muted });
const benefitIcon = style({ width: 32, height: 32, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "50%" });
export const benefitIconBrand = style([benefitIcon, { background: brand, color: ink }]);
export const benefitIconSoft = style([benefitIcon, { background: "#FFF0BF", color: ink }]);

export const productGrid = style({ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8, alignItems: "stretch" });
export const productCard = style({ minWidth: 0, display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: 15, background: white, boxShadow: cardShadow });
export const productImage = style({ aspectRatio: "1", display: "grid", placeItems: "center", background: "linear-gradient(135deg, #FBF3E6, #ECE1CC)", color: ink });
export const productVector = style({ width: 112, height: 112 });
export const productVectorLarge = style({ width: 230, height: 230 });
export const productInfo = style({ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 4, padding: 8 });
export const productName = style({ margin: 0, fontSize: 13, fontWeight: 700, lineHeight: "17px", textTransform: "uppercase" });
export const rating = style({ display: "inline-flex", alignItems: "center", lineHeight: 1 });
export const star = style({ width: 16, height: 16, color: "#D69B00" });
export const starMuted = style([star, { color: border }]);
export const productPriceRow = style({ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 4 });
export const priceStack = style({ minWidth: 0, display: "flex", flexDirection: "column" });
export const price = style({ fontSize: 16, fontWeight: 700, lineHeight: "20px", fontVariantNumeric: "tabular-nums" });
export const oldPrice = style({ color: muted, fontSize: 10, lineHeight: "14px", textDecoration: "line-through", fontVariantNumeric: "tabular-nums" });
export const soldBox = style({ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0, padding: "2px 5px", border: `1px solid ${border}`, borderRadius: 8, color: muted, fontSize: 9, lineHeight: "12px", textAlign: "center" });
export const selectionBanner = style({ position: "relative", height: 208, overflow: "hidden", borderRadius: 20, background: ink, color: white, boxShadow: cardShadow });
globalStyle(`${selectionBanner} > svg`, { position: "absolute", top: -10, right: -20, color: brand, opacity: 0.35 });
export const selectionOverlay = style({ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(30,27,20,1), rgba(30,27,20,.78) 65%, rgba(30,27,20,.15))" });
export const selectionContent = style({ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 8, padding: 16 });
export const selectionTag = style({ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 8px", borderRadius: 999, background: brand, color: ink, fontSize: 11, fontWeight: 700 });
export const selectionToday = style({ padding: "4px 8px", borderRadius: 999, background: "rgba(30,27,20,.75)", color: white, fontSize: 11 });
export const selectionTitle = style({ margin: 0, fontSize: 20, lineHeight: "26px" });
export const selectionDescription = style({ margin: 0, color: "#F8F0E4", fontSize: 13, lineHeight: "18px" });
export const selectionDiscount = style({ color: brand, fontFamily: vars.font.mono, fontSize: 12, lineHeight: "16px" });

export const productDetailCard = style({ overflow: "hidden", borderRadius: 16, background: white, boxShadow: cardShadow });
export const productGallery = style({ position: "relative", aspectRatio: "1", display: "grid", placeItems: "center", background: "linear-gradient(135deg, #FBF3E6, #ECE1CC)", color: ink });
export const discountBadge = style({ position: "absolute", top: 12, left: 12, display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 999, background: brand, color: ink, fontSize: 12, fontWeight: 600 });
export const galleryDots = style({ position: "absolute", bottom: 12, left: "50%", display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 999, background: "rgba(30,27,20,.7)", transform: "translateX(-50%)" });
globalStyle(`${galleryDots} i`, { width: 6, height: 6, borderRadius: 999, background: "rgba(255,255,255,.6)" });
globalStyle(`${galleryDots} i:first-child`, { width: 16, background: brand });
export const productDetailContent = style({ display: "flex", flexDirection: "column", gap: 16, padding: 16 });
export const productCategory = style({ color: primary, fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" });
export const soldDetail = style({ padding: "2px 8px", border: `1px solid ${border}`, borderRadius: 6, color: muted, fontSize: 11, whiteSpace: "nowrap" });
export const detailTitle = style({ margin: 0, fontSize: 26, lineHeight: "32px", letterSpacing: "-0.2px" });
export const ratingValue = style({ fontSize: 12, fontWeight: 600 });
export const reviewText = style({ color: muted, fontSize: 12 });
export const detailPrice = style({ fontSize: 32, fontWeight: 700, lineHeight: "38px", fontVariantNumeric: "tabular-nums" });
export const pixBadge = style({ alignSelf: "flex-start", padding: "4px 8px", borderRadius: 6, background: "rgba(132,238,255,.4)", color: tertiary, fontSize: 12, fontWeight: 600 });
export const detailSection = style({ display: "flex", flexDirection: "column", gap: 8, paddingTop: 16, borderTop: "1px solid rgba(207,198,177,.5)" });
export const colorGrid = style({ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 });
export const colorChip = style({ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, padding: 8, border: `1px solid ${border}`, borderRadius: 12, background: surface, fontSize: 12 });
export const colorActive = style([colorChip, { border: `2px solid ${ink}`, background: brand }]);
const colorDot = style({ width: 12, height: 12, display: "inline-block", flexShrink: 0, borderRadius: "50%" });
export const colorBlack = style([colorDot, { background: ink }]);
export const colorSilver = style([colorDot, { background: "#7E7664" }]);
export const colorSand = style([colorDot, { background: "#ECE1CC", border: `1px solid ${border}` }]);
export const shippingRow = style({ display: "flex", alignItems: "center", gap: 8, paddingTop: 16, borderTop: "1px solid rgba(207,198,177,.5)" });
globalStyle(`${shippingRow} > div`, { flex: 1, minWidth: 0 });
globalStyle(`${shippingRow} strong`, { color: tertiary, fontSize: 13, lineHeight: "17px" });
export const shippingIcon = style({ width: 40, height: 40, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: 12, background: brand });
export const highlightList = style({ display: "flex", flexDirection: "column", gap: 4, margin: 0, padding: 0, listStyle: "none" });
globalStyle(`${highlightList} li`, { display: "flex", alignItems: "center", gap: 8, color: muted, fontSize: 13, lineHeight: "18px" });
globalStyle(`${highlightList} li > svg`, { color: primary, flexShrink: 0 });
export const purchaseBar = style({ display: "flex", alignItems: "center", gap: 8, padding: "16px 20px", borderRadius: "20px 20px 0 0", background: white, boxShadow: cardShadow });
export const quantity = style({ display: "flex", alignItems: "center", flexShrink: 0, padding: 4, borderRadius: 12, background: surface });
globalStyle(`${quantity} > span`, { width: 28, height: 36, display: "grid", placeItems: "center", fontSize: 20 });
globalStyle(`${quantity} strong`, { width: 24, textAlign: "center", fontSize: 14 });

export const categoryGrid = style({ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 });
export const categoryCard = style({ position: "relative", height: 144, display: "grid", placeItems: "center", overflow: "hidden", borderRadius: 15, background: ink, color: brand, boxShadow: cardShadow });
export const categoryShade = style({ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(30,27,20,.95), rgba(30,27,20,.25) 75%, transparent)" });
export const categoryText = style({ position: "absolute", right: 12, bottom: 12, left: 12, display: "flex", flexDirection: "column", gap: 2, color: white });
globalStyle(`${categoryText} strong`, { fontSize: 15, lineHeight: "19px" });
globalStyle(`${categoryText} span`, { color: brand, fontSize: 11, lineHeight: "15px" });
export const popularList = style({ display: "flex", flexWrap: "wrap", gap: 8 });
export const popularChip = style({ padding: "4px 16px", borderRadius: 999, background: white, color: "#2E313D", fontSize: 12, fontWeight: 500, lineHeight: "16px" });

export const profileCard = style({ display: "flex", flexDirection: "column", gap: 12, padding: 16, borderRadius: 12, background: brand, boxShadow: cardShadow });
export const memberBadge = style({ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 8px", borderRadius: 999, background: ink, color: brand, fontSize: 12, lineHeight: "16px" });
export const pointsBadge = style({ padding: "4px 8px", borderRadius: 999, background: "rgba(255,255,255,.9)", color: ink, fontFamily: vars.font.mono, fontSize: 12, fontWeight: 600 });
export const profileIdentity = style({ display: "flex", alignItems: "center", gap: 12, minWidth: 0 });
globalStyle(`${profileIdentity} > div > span`, { fontSize: 12, lineHeight: "16px" });
export const avatar = style({ width: 56, height: 56, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "50%", background: ink, color: brand, fontSize: 20, fontWeight: 600 });
export const profileName = style({ margin: 0, fontSize: 20, lineHeight: "26px" });
export const profileContact = style({ display: "flex", flexDirection: "column", gap: 4 });
globalStyle(`${profileContact} > span`, { display: "flex", alignItems: "center", gap: 8, fontSize: 12, lineHeight: "16px" });
export const quickGrid = style({ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 });
export const quickCard = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: 12, borderRadius: 12, background: white, boxShadow: cardShadow, fontSize: 12, textAlign: "center" });
globalStyle(`${quickCard} strong`, { fontSize: 14, lineHeight: "18px" });
const quickIcon = style({ width: 36, height: 36, display: "grid", placeItems: "center", borderRadius: "50%", color: ink });
export const quickIconBrand = style([quickIcon, { background: "#FFF0BF" }]);
export const quickIconSoft = style([quickIcon, { background: surface, color: primary }]);
export const addressCard = style({ display: "flex", alignItems: "center", gap: 8, padding: 16, borderRadius: 12, background: white, boxShadow: cardShadow });
globalStyle(`${addressCard} > div`, { flex: 1, minWidth: 0 });
globalStyle(`${addressCard} strong`, { fontSize: 13, lineHeight: "17px" });
export const addressIcon = style({ width: 40, height: 40, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "50%", background: "#FFF0BF" });
export const listCard = style({ display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: 12, background: white, boxShadow: cardShadow });
export const listRow = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 16px" });
export const listLeading = style({ minWidth: 0, display: "flex", alignItems: "center", gap: 8 });
export const listIcon = style({ width: 36, height: 36, display: "grid", placeItems: "center", flexShrink: 0, borderRadius: "50%", background: "#FFF0BF", color: ink });
export const listTitle = style({ fontSize: 14, fontWeight: 600, lineHeight: "18px" });
export const listDescription = style({ color: muted, fontSize: 11, lineHeight: "15px" });
export const logoutButton = style([button, { width: "100%", background: white, color: "#BA1A1A", boxShadow: cardShadow }]);

export const authHeader = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "72px 20px 36px", textAlign: "center" });
export const authBrand = style({ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8 });
export const authLogo = style({ width: 52, height: 52, objectFit: "contain" });
export const authWordmark = style({ fontSize: 26, fontWeight: 700, lineHeight: 1, letterSpacing: 2 });
export const authIntro = style({ maxWidth: 300, display: "flex", flexDirection: "column", gap: 4 });
export const authTitle = style({ margin: 0, fontSize: 26, fontWeight: 700, lineHeight: "32px" });
export const authSubtitle = style({ margin: 0, color: "#554817", fontSize: 14, lineHeight: "20px" });
export const authSheet = style({ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 24, padding: "32px 20px", borderRadius: "28px 28px 0 0", background: white });
export const field = style({ display: "flex", flexDirection: "column", gap: 4 });
export const fieldLabel = style({ color: muted, fontSize: 12, fontWeight: 500, lineHeight: "16px" });
export const inputShell = style({ display: "flex", alignItems: "center", gap: 8, padding: 16, borderRadius: 12, background: surface, color: muted });
export const inputPlaceholder = style({ minWidth: 0, flex: 1, color: muted, fontSize: 14, lineHeight: "20px", textAlign: "left" });
export const authFooter = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, paddingTop: 16, textAlign: "center" });
export const helpLink = style({ display: "inline-flex", alignItems: "center", gap: 4, color: primary, fontSize: 12, fontWeight: 600 });

const toggle = style({ width: 44, height: 24, display: "flex", alignItems: "center", flexShrink: 0, padding: 4, borderRadius: 999 });
export const toggleOn = style([toggle, { justifyContent: "flex-end", background: brand }]);
export const toggleOff = style([toggle, { justifyContent: "flex-start", background: "#ECE1CC" }]);
const toggleKnob = style({ width: 16, height: 16, borderRadius: "50%" });
export const toggleKnobOn = style([toggleKnob, { background: ink }]);
export const toggleKnobOff = style([toggleKnob, { background: white }]);
export const version = style({ color: muted, fontFamily: vars.font.mono, fontSize: 13, lineHeight: "18px", fontVariantNumeric: "tabular-nums" });
