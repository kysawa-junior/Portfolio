"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ShowcaseIcon } from "../SaaeShowcase/icons";
import type { DoravaProductArt } from "./model";
import { useDoravaShowcaseFullViewModel } from "./viewmodel";
import {
  ShowcaseScreenProvider,
  useShowcaseScreen,
} from "../ShowcaseScreenModal";
import {
  phonePlaceholder,
  phoneTrigger,
} from "../ShowcaseScreenModal/style.css";
import * as s from "./style.css";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

type GlyphName =
  | "bag"
  | "heart"
  | "search"
  | "grid"
  | "star"
  | "truck"
  | "tag"
  | "devices"
  | "sparkles"
  | "card"
  | "fingerprint"
  | "edit"
  | "shield"
  | "bolt"
  | "arrowForward";

const glyphPaths: Record<GlyphName, ReactNode> = {
  bag: (
    <>
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" />
    </>
  ),
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  star: <path fill="currentColor" stroke="none" d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z" />,
  truck: (
    <>
      <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  tag: (
    <>
      <path d="M20 13 13 20 3 10V3h7l10 10Z" />
      <circle cx="7.5" cy="7.5" r="1" />
    </>
  ),
  devices: (
    <>
      <rect x="3" y="4" width="13" height="12" rx="1" />
      <path d="M7 20h5M9 16v4" />
      <rect x="17" y="8" width="4" height="12" rx="1" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3ZM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
    </>
  ),
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20M6 15h4" />
    </>
  ),
  fingerprint: (
    <>
      <path d="M12 11a2 2 0 0 1 2 2c0 4-1 7-2 9M8 13a4 4 0 0 1 8 0c0 3-.5 6-1.5 8" />
      <path d="M5 13a7 7 0 0 1 14 0c0 2-.2 4-.7 6M8 17c0 2-.5 4-1 5M12 15c0 3-.5 5-1 7" />
    </>
  ),
  edit: (
    <>
      <path d="m4 16-.8 4.8L8 20l11-11-4-4L4 16Z" />
      <path d="m13 6 4 4M4 16l4 4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  bolt: <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z" />,
  arrowForward: <path d="M4 12h16m-6-6 6 6-6 6" />,
};

function Glyph({ name, className }: { name: GlyphName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {glyphPaths[name]}
    </svg>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? s.authBrand : s.headerBrand}>
      <Image
        src="/dorava-logo.svg"
        alt=""
        width={1738}
        height={1730}
        unoptimized
        className={compact ? s.authLogo : s.headerLogo}
      />
      <span className={compact ? s.authWordmark : s.wordmark}>DORAVA</span>
    </span>
  );
}

function Phone({
  label,
  tone = "light",
  children,
}: {
  label: string;
  tone?: "brand" | "light";
  children: ReactNode;
}) {
  const phone = (
    <div className={s.phone}>
      <div className={tone === "brand" ? s.statusBrand : s.statusLight}>
        <span className={tone === "brand" ? s.statusSpeakerBrand : s.statusSpeakerLight} />
      </div>
      <div className={tone === "brand" ? s.screenBrand : s.screenLight}>
        <div className={s.screenScale} aria-hidden="true">
          {children}
        </div>
      </div>
      <div className={tone === "brand" ? s.bottomBarBrand : s.bottomBarLight}>
        <span className={tone === "brand" ? s.bottomIndicatorBrand : s.bottomIndicatorLight} />
      </div>
    </div>
  );
  const { isSelected, layoutId, open, onKeyDown, reduceMotion } =
    useShowcaseScreen(label, phone);

  if (isSelected) {
    return (
      <figure className={`${s.phoneItem} ${phonePlaceholder}`} aria-hidden="true">
        {phone}
        <figcaption className={s.phoneLabel}>{label}</figcaption>
      </figure>
    );
  }

  return (
    <motion.figure
      layoutId={layoutId}
      data-screen-trigger={layoutId}
      className={`${s.phoneItem} ${phoneTrigger}`}
      variants={itemVariants}
      role="button"
      tabIndex={0}
      aria-label={`Abrir código da tela ${label}`}
      aria-haspopup="dialog"
      onClick={open}
      onKeyDown={onKeyDown}
      whileHover={{ scale: reduceMotion ? 1 : 1.04 }}
    >
      {phone}
      <figcaption className={s.phoneLabel}>{label}</figcaption>
    </motion.figure>
  );
}

const navItems = [
  { id: "home", label: "Início" },
  { id: "categories", label: "Categorias" },
  { id: "profile", label: "Perfil" },
] as const;

function BottomNav({ active }: { active: (typeof navItems)[number]["id"] }) {
  return (
    <nav className={s.bottomNav} aria-label="Navegação principal">
      {navItems.map((item) => (
        <span key={item.id} className={item.id === active ? s.navItemActive : s.navItem}>
          {item.id === "home" ? <ShowcaseIcon name="home" className={s.navIcon} /> : null}
          {item.id === "categories" ? <Glyph name="grid" className={s.navIcon} /> : null}
          {item.id === "profile" ? <ShowcaseIcon name="person" className={s.navIcon} /> : null}
          <span>{item.label}</span>
        </span>
      ))}
    </nav>
  );
}

function AppHeader({
  title,
  subtitle,
  back = false,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
}) {
  return (
    <header className={s.appHeader}>
      <div className={s.appHeaderLead}>
        {back ? (
          <span className={s.iconButton}>
            <ShowcaseIcon name="back" className={s.icon} />
          </span>
        ) : null}
        <div className={s.headerText}>
          <span className={s.appTitle}>{title}</span>
          {subtitle ? (
            <span className={s.appSubtitle}>
              {subtitle}
              {!back && title === "Olá, Mariana" ? <ShowcaseIcon name="chevron" className={s.tinyIcon} /> : null}
            </span>
          ) : null}
        </div>
      </div>
      <div className={s.headerActions}>
        <span className={s.iconButton}>
          <Glyph name="bag" className={s.icon} />
          <span className={s.bagBadge}>2</span>
        </span>
        <span className={s.iconButton}>
          <Glyph name="heart" className={s.icon} />
        </span>
        <span className={s.iconButton}>
          <ShowcaseIcon name="settings" className={s.icon} />
        </span>
      </div>
    </header>
  );
}

function SearchBar({ categories = false }: { categories?: boolean }) {
  return (
    <div className={s.searchBar}>
      <span>{categories ? "Buscar categorias ou produtos..." : "Buscar produtos na Dorava..."}</span>
      <Glyph name="search" className={s.mediumIcon} />
    </div>
  );
}

function Rating({ value = 5 }: { value?: number }) {
  return (
    <span className={s.rating}>
      {Array.from({ length: 5 }, (_, index) => (
        <Glyph key={index} name="star" className={index < value ? s.star : s.starMuted} />
      ))}
    </span>
  );
}

// shortcut: fotos externas do protótipo foram substituídas por vetores locais; trocar por assets locais quando existirem.
const productArtPaths: Record<DoravaProductArt, ReactNode> = {
  headphones: (
    <>
      <path d="M55 105V78a45 45 0 0 1 90 0v27" />
      <path d="M55 94H45a10 10 0 0 0-10 10v35a10 10 0 0 0 10 10h20V94ZM145 94h10a10 10 0 0 1 10 10v35a10 10 0 0 1-10 10h-20V94Z" />
      <path d="M65 149v15a35 35 0 0 0 70 0v-15M100 164v16" />
    </>
  ),
  watch: (
    <>
      <path d="m78 25-7 45h58l-7-45H78ZM71 135h58l-7 40H78l-7-40Z" />
      <rect x="55" y="65" width="90" height="80" rx="20" />
      <rect x="70" y="80" width="60" height="50" rx="10" />
      <path d="M100 90v15l10 7M145 92h8v20h-8" />
    </>
  ),
  sneaker: (
    <>
      <path d="m38 122 24-9 18-48 20 8-3 30 18 17 40 12c13 4 20 12 18 25H35c-8-9-6-25 3-35Z" />
      <path d="m80 65 20 8M74 82l25 8M65 98l32 9M42 139h125M105 120l-12 19M124 126l-12 13" />
    </>
  ),
  backpack: (
    <>
      <path d="M65 65V48a35 35 0 0 1 70 0v17" />
      <rect x="42" y="62" width="116" height="103" rx="22" />
      <path d="M42 101h116M70 115h60v35H70zM85 48h30M58 165v12M142 165v12" />
    </>
  ),
  home: (
    <>
      <path d="M55 55h90v95H55zM45 150h110M70 55V38h60v17M75 82h50M100 82v38" />
      <path d="M78 120h44l-6 25H84l-6-25ZM145 75h12a12 12 0 0 1 0 24h-12" />
    </>
  ),
  beauty: (
    <>
      <path d="M55 80h42v85H55zM61 80V58h30v22M67 58V42h18v16M113 95h38v70h-38zM119 95V73h26v22M125 73V56h14v17" />
      <path d="M65 110h22M123 125h18" />
    </>
  ),
  sport: (
    <>
      <path d="M35 82v36M50 72v56M65 88v24M135 88v24M150 72v56M165 82v36M50 100h100M25 92v16M175 92v16" />
    </>
  ),
};

function ProductArt({ kind, large = false }: { kind: DoravaProductArt; large?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={large ? s.productVectorLarge : s.productVector}
      aria-hidden="true"
    >
      {productArtPaths[kind]}
    </svg>
  );
}

type Product = {
  art: DoravaProductArt;
  cardName: string;
  price: string;
  oldPrice: string;
  sold: string;
  rating: number;
};

function ProductCard({ product }: { product: Product }) {
  return (
    <article className={s.productCard}>
      <div className={s.productImage}>
        <ProductArt kind={product.art} />
      </div>
      <div className={s.productInfo}>
        <div className={s.stack4}>
          <h3 className={s.productName}>{product.cardName}</h3>
          <Rating value={product.rating} />
        </div>
        <div className={s.productPriceRow}>
          <div className={s.priceStack}>
            <span className={s.price}>{product.price}</span>
            <span className={s.oldPrice}>{product.oldPrice}</span>
          </div>
          <span className={s.soldBox}>
            <strong>{product.sold}</strong>
            <span>Vendidos</span>
          </span>
        </div>
      </div>
    </article>
  );
}

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <span className={enabled ? s.toggleOn : s.toggleOff}>
      <span className={enabled ? s.toggleKnobOn : s.toggleKnobOff} />
    </span>
  );
}

function ListRow({
  icon,
  title,
  description,
  trailing,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  trailing?: ReactNode;
}) {
  return (
    <div className={s.listRow}>
      <div className={s.listLeading}>
        <span className={s.listIcon}>{icon}</span>
        <div className={s.stack4}>
          <span className={s.listTitle}>{title}</span>
          {description ? <span className={s.listDescription}>{description}</span> : null}
        </div>
      </div>
      {trailing}
    </div>
  );
}

export function DoravaShowcaseFull() {
  const { content, reduceMotion } = useDoravaShowcaseFullViewModel();
  const { home, product } = content;

  return (
    <ShowcaseScreenProvider project="dorava">
      <motion.section
        className={s.showcase}
      aria-label="Showcase completo do e-commerce Dorava"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={containerVariants}
    >
      <motion.header className={s.header} variants={itemVariants}>
        <span />
        <Brand />
        <span className={s.codePreview}>
          <ShowcaseIcon name="code" className={s.smallIcon} />
          <span>Ver Prévia de Código</span>
        </span>
      </motion.header>

      <div className={s.screensGrid}>
        <Phone label={content.labels.splash} tone="brand">
          <div className={s.pageBrand}>
            <div className={s.splashContent}>
              <Image src="/dorava-logo.svg" alt="" width={1738} height={1730} unoptimized className={s.splashLogo} />
            </div>
          </div>
        </Phone>

        <Phone label={content.labels.auth} tone="brand">
          <div className={s.pageBrand}>
            <header className={s.authHeader}>
              <Brand compact />
              <div className={s.authIntro}>
                <h1 className={s.authTitle}>Entre na sua conta</h1>
                <p className={s.authSubtitle}>Acompanhe pedidos, cupons e ofertas exclusivas</p>
              </div>
            </header>
            <main className={s.authSheet}>
              <div className={s.stack16}>
                <div className={s.field}>
                  <span className={s.fieldLabel}>E-mail, celular ou CPF</span>
                  <div className={s.inputShell}>
                    <ShowcaseIcon name="person" className={s.mediumIcon} />
                    <span className={s.inputPlaceholder}>seuemail@exemplo.com ou CPF</span>
                  </div>
                </div>
                <div className={s.field}>
                  <div className={s.row}>
                    <span className={s.fieldLabel}>Senha</span>
                    <span className={s.primaryText}>Esqueci minha senha</span>
                  </div>
                  <div className={s.inputShell}>
                    <ShowcaseIcon name="lock" className={s.mediumIcon} />
                    <span className={s.inputPlaceholder}>Digite sua senha</span>
                    <ShowcaseIcon name="eye" className={s.mediumIcon} />
                  </div>
                </div>
                <div className={s.stack8}>
                  <span className={s.buttonBrand}>Entrar</span>
                  <span className={s.buttonSoft}>Criar conta grátis</span>
                </div>
              </div>
              <footer className={s.authFooter}>
                <span className={s.mutedText}>Precisa de ajuda com sua conta ou pedido?</span>
                <span className={s.helpLink}>
                  <ShowcaseIcon name="chat" className={s.smallIcon} />
                  Central de Ajuda Dorava
                </span>
              </footer>
            </main>
          </div>
        </Phone>

        <Phone label={content.labels.home}>
          <div className={s.pageWithNav}>
            <div className={s.appContent}>
              <AppHeader title={home.greeting} subtitle={home.address} />
              <SearchBar />
              <main className={s.stack16}>
                <section className={s.offerCard}>
                  <div className={s.row}>
                    <span className={s.offerTitle}>
                      <Glyph name="bolt" className={s.mediumIcon} />
                      {home.offer}
                    </span>
                    <span className={s.timer}>{home.timer}</span>
                  </div>
                  <div className={s.stack4}>
                    <p className={s.offerAmount}>{home.discount}</p>
                    <p className={s.offerDescription}>{home.shipping}</p>
                  </div>
                  <div className={s.buttonGrid}>
                    <span className={s.buttonDark}>
                      <Glyph name="tag" className={s.smallIcon} />
                      Ver ofertas
                    </span>
                    <span className={s.buttonWhite}>Meus cupons</span>
                  </div>
                </section>

                <section className={s.benefitGrid} aria-label="Destaques Dorava">
                  <div className={s.benefitDark}>
                    <span className={s.benefitIconBrand}><Glyph name="truck" className={s.smallIcon} /></span>
                    <span className={s.stack4}><strong>Frete Grátis</strong><small>Acima de R$ 79</small></span>
                  </div>
                  <div className={s.benefitLight}>
                    <span className={s.benefitIconSoft}><Glyph name="tag" className={s.smallIcon} /></span>
                    <span className={s.stack4}><strong>Cupom R$ 20</strong><small>Use DORAVA20</small></span>
                  </div>
                </section>

                <section className={s.stack8}>
                  <div className={s.row}>
                    <h2 className={s.sectionTitle}>Mais vendidos</h2>
                    <span className={s.sectionAction}>Ver todos <ShowcaseIcon name="chevron" className={s.tinyIcon} /></span>
                  </div>
                  <div className={s.productGrid}>
                    {content.products.map((item) => <ProductCard key={item.id} product={item} />)}
                  </div>
                </section>

                <section className={s.stack8}>
                  <h2 className={s.sectionTitle}>Seleção Dorava</h2>
                  <div className={s.selectionBanner}>
                    <ProductArt kind="headphones" large />
                    <div className={s.selectionOverlay} />
                    <div className={s.selectionContent}>
                      <div className={s.row}>
                        <span className={s.selectionTag}><Glyph name="sparkles" className={s.tinyIcon} />Edição Limitada</span>
                        <span className={s.selectionToday}>Somente hoje</span>
                      </div>
                      <div className={s.stack4}>
                        <h3 className={s.selectionTitle}>Combo Tecnologia &amp; Estilo</h3>
                        <p className={s.selectionDescription}>Entrega expressa grátis e até 10x sem juros no app.</p>
                        <span className={s.selectionDiscount}>+ R$ 20 OFF no checkout</span>
                      </div>
                    </div>
                  </div>
                </section>
              </main>
            </div>
            <BottomNav active="home" />
          </div>
        </Phone>

        <Phone label={content.labels.product}>
          <div className={s.pageProduct}>
            <div className={s.appContent}>
              <AppHeader title="Produto" back />
              <main className={s.stack16}>
                <article className={s.productDetailCard}>
                  <div className={s.productGallery}>
                    <ProductArt kind="headphones" large />
                    <span className={s.discountBadge}><Glyph name="bolt" className={s.tinyIcon} />36% OFF</span>
                    <span className={s.galleryDots}><i /><i /><i /></span>
                  </div>
                  <div className={s.productDetailContent}>
                    <div className={s.stack8}>
                      <div className={s.row}>
                        <span className={s.productCategory}>{product.category}</span>
                        <span className={s.soldDetail}>{product.sold}</span>
                      </div>
                      <h2 className={s.detailTitle}>{product.title}</h2>
                      <div className={s.rowStart}><Rating /><span className={s.ratingValue}>{product.rating}</span><span className={s.reviewText}>{product.reviews}</span></div>
                      <div className={s.stack4}>
                        <div className={s.rowStart}><span className={s.detailPrice}>{product.price}</span><span className={s.oldPrice}>{product.oldPrice}</span></div>
                        <span className={s.mutedText}>{product.installments}</span>
                        <span className={s.pixBadge}>{product.pix}</span>
                      </div>
                    </div>
                    <div className={s.detailSection}>
                      <div className={s.row}><h3 className={s.sectionTitle}>Cor</h3><span className={s.mutedText}>Preto Fosco</span></div>
                      <div className={s.colorGrid}>
                        {product.colors.map((color, index) => <span key={color} className={index === 0 ? s.colorActive : s.colorChip}><i className={index === 0 ? s.colorBlack : index === 1 ? s.colorSilver : s.colorSand} />{color}</span>)}
                      </div>
                    </div>
                    <div className={s.shippingRow}>
                      <span className={s.shippingIcon}><Glyph name="truck" className={s.mediumIcon} /></span>
                      <div className={s.stack4}><strong>Frete Grátis • Chega amanhã</strong><span className={s.mutedText}>Para Rua das Acácias, 240</span></div>
                      <ShowcaseIcon name="chevron" className={s.smallIcon} />
                    </div>
                    <div className={s.detailSection}>
                      <h3 className={s.sectionTitle}>Destaques do produto</h3>
                      <ul className={s.highlightList}>
                        {product.highlights.map((highlight) => <li key={highlight}><ShowcaseIcon name="check" className={s.smallIcon} />{highlight}</li>)}
                      </ul>
                    </div>
                  </div>
                </article>
                <section className={s.stack8}>
                  <h2 className={s.sectionTitle}>Produtos relacionados</h2>
                  <div className={s.productGrid}>{content.products.slice(1, 3).map((item) => <ProductCard key={item.id} product={item} />)}</div>
                </section>
              </main>
            </div>
            <footer className={s.purchaseBar}>
              <span className={s.quantity}><span>−</span><strong>1</strong><span>+</span></span>
              <span className={s.buttonBrand}><Glyph name="bag" className={s.smallIcon} />Adicionar à sacola</span>
            </footer>
          </div>
        </Phone>

        <Phone label={content.labels.categories}>
          <div className={s.pageWithNav}>
            <div className={s.appContent}>
              <AppHeader title="Categorias" subtitle="Explore por departamento" />
              <SearchBar categories />
              <main className={s.stack16}>
                <section className={s.offerCard}>
                  <div className={s.row}><span className={s.offerTitle}><Glyph name="tag" className={s.mediumIcon} />Semana da Tecnologia</span><span className={s.timer}>Até 50% OFF</span></div>
                  <p className={s.offerDescription}>Fones Bluetooth, smartwatches e acessórios com entrega expressa.</p>
                  <span className={s.buttonDark}><Glyph name="devices" className={s.smallIcon} />Explorar Eletrônicos</span>
                </section>
                <section className={s.stack8}>
                  <div className={s.row}><h2 className={s.sectionTitle}>Departamentos</h2><span className={s.mutedText}>6 categorias</span></div>
                  <div className={s.categoryGrid}>
                    {content.categories.map((category) => <div key={category.name} className={s.categoryCard}><ProductArt kind={category.art} /><div className={s.categoryShade} /><div className={s.categoryText}><strong>{category.name}</strong><span>{category.count}</span></div></div>)}
                  </div>
                </section>
                <section className={s.stack8}>
                  <h2 className={s.sectionTitle}>Mais procurados</h2>
                  <div className={s.popularList}>{content.popularSearches.map((item) => <span key={item} className={s.popularChip}>{item}</span>)}</div>
                </section>
              </main>
            </div>
            <BottomNav active="categories" />
          </div>
        </Phone>

        <Phone label={content.labels.profile}>
          <div className={s.pageWithNav}>
            <div className={s.appContent}>
              <AppHeader title="Perfil" subtitle={content.profile.membership} />
              <main className={s.stack16}>
                <section className={s.profileCard}>
                  <div className={s.row}><span className={s.memberBadge}><Glyph name="sparkles" className={s.tinyIcon} />Membro Ouro</span><span className={s.pointsBadge}>480 pts</span></div>
                  <div className={s.profileIdentity}><span className={s.avatar}>{content.profile.initials}</span><div className={s.stack4}><h2 className={s.profileName}>{content.profile.name}</h2><span>{content.profile.status}</span></div></div>
                  <div className={s.profileContact}><span><ShowcaseIcon name="mail" className={s.smallIcon} />{content.profile.email}</span><span><ShowcaseIcon name="phone" className={s.smallIcon} />{content.profile.phone}</span></div>
                  <span className={s.buttonDark}><Glyph name="edit" className={s.smallIcon} />Editar perfil</span>
                </section>
                <section className={s.quickGrid}>
                  <div className={s.quickCard}><span className={s.quickIconBrand}><Glyph name="truck" className={s.mediumIcon} /></span><strong>Pedidos</strong><span className={s.primaryText}>1 em trânsito</span></div>
                  <div className={s.quickCard}><span className={s.quickIconSoft}><Glyph name="tag" className={s.mediumIcon} /></span><strong>Cupons</strong><span className={s.mutedText}>2 ativos</span></div>
                </section>
                <section className={s.stack8}>
                  <div className={s.row}><h2 className={s.sectionTitle}>Endereço de entrega</h2><span className={s.primaryText}>Trocar</span></div>
                  <div className={s.addressCard}><span className={s.addressIcon}><ShowcaseIcon name="location" className={s.mediumIcon} /></span><div className={s.stack4}><strong>{content.profile.address}</strong><span className={s.mutedText}>{content.profile.addressDetail}</span></div><ShowcaseIcon name="chevron" className={s.smallIcon} /></div>
                </section>
                <section className={s.stack8}>
                  <h2 className={s.sectionTitle}>Conta e pagamentos</h2>
                  <div className={s.listCard}>
                    <ListRow icon={<Glyph name="card" className={s.mediumIcon} />} title="Formas de pagamento" description={content.profile.payment} trailing={<ShowcaseIcon name="chevron" className={s.smallIcon} />} />
                    <ListRow icon={<ShowcaseIcon name="person" className={s.mediumIcon} />} title="Dados pessoais" trailing={<ShowcaseIcon name="chevron" className={s.smallIcon} />} />
                    <ListRow icon={<ShowcaseIcon name="lock" className={s.mediumIcon} />} title="Alterar senha" trailing={<ShowcaseIcon name="chevron" className={s.smallIcon} />} />
                  </div>
                </section>
                <span className={s.logoutButton}><ShowcaseIcon name="logout" className={s.smallIcon} />Sair da conta</span>
              </main>
            </div>
            <BottomNav active="profile" />
          </div>
        </Phone>

        <Phone label={content.labels.settings}>
          <div className={s.pageSettings}>
            <header className={s.contextHeader}><span className={s.iconButton}><ShowcaseIcon name="back" className={s.icon} /></span><h1 className={s.appTitle}>Configurações</h1></header>
            <main className={s.stack16}>
              <section className={s.stack8}>
                <h2 className={s.sectionTitle}>Notificações</h2>
                <div className={s.listCard}>{content.notificationSettings.map((setting) => <ListRow key={setting.title} icon={<ShowcaseIcon name={setting.icon} className={s.mediumIcon} />} title={setting.title} description={setting.description} trailing={<Toggle enabled={setting.enabled} />} />)}</div>
              </section>
              <section className={s.stack8}>
                <h2 className={s.sectionTitle}>Segurança e aparência</h2>
                <div className={s.listCard}>
                  <ListRow icon={<Glyph name="fingerprint" className={s.mediumIcon} />} title="Entrar com biometria" trailing={<Toggle enabled />} />
                  <ListRow icon={<ShowcaseIcon name="lock" className={s.mediumIcon} />} title="Alterar senha" trailing={<ShowcaseIcon name="chevron" className={s.smallIcon} />} />
                  <ListRow icon={<ShowcaseIcon name="moon" className={s.mediumIcon} />} title="Modo escuro" description="Use tons escuros para conforto visual" trailing={<Toggle enabled={false} />} />
                </div>
              </section>
              <section className={s.stack8}>
                <h2 className={s.sectionTitle}>Sobre a Dorava</h2>
                <div className={s.listCard}>
                  <ListRow icon={<ShowcaseIcon name="document" className={s.mediumIcon} />} title="Termos de uso" trailing={<ShowcaseIcon name="chevron" className={s.smallIcon} />} />
                  <ListRow icon={<Glyph name="shield" className={s.mediumIcon} />} title="Política de privacidade" trailing={<ShowcaseIcon name="chevron" className={s.smallIcon} />} />
                  <ListRow icon={<ShowcaseIcon name="info" className={s.mediumIcon} />} title="Versão do aplicativo" trailing={<span className={s.version}>v2.4.0</span>} />
                </div>
              </section>
            </main>
          </div>
        </Phone>
      </div>
      </motion.section>
    </ShowcaseScreenProvider>
  );
}
