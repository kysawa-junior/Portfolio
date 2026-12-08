"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { DalenCurrency, DalenIcon, DalenMark } from "../DalenShowcase/icons";
import { ShowcaseIcon } from "../SaaeShowcase/icons";
import { useDalenShowcaseFullViewModel } from "./viewmodel";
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
  | "close"
  | "flashlight"
  | "keyboard"
  | "gallery"
  | "fingerprint"
  | "key"
  | "contactless"
  | "addCard"
  | "single"
  | "bag"
  | "cloud"
  | "flag";

const glyphPaths: Record<GlyphName, ReactNode> = {
  close: <path d="m6 6 12 12M18 6 6 18" />,
  flashlight: (
    <>
      <path d="M8 2h8l-2 6v13h-4V8L8 2Z" />
      <path d="M9 11h6M12 14v2" />
    </>
  ),
  keyboard: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8" />
    </>
  ),
  gallery: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </>
  ),
  fingerprint: (
    <>
      <path d="M12 11a2 2 0 0 1 2 2c0 4-1 7-2 9M8 13a4 4 0 0 1 8 0c0 3-.5 6-1.5 8" />
      <path d="M5 13a7 7 0 0 1 14 0c0 2-.2 4-.7 6M8 17c0 2-.5 4-1 5M12 15c0 3-.5 5-1 7" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9m-3 3 3 3m-6 0 3 3" />
    </>
  ),
  contactless: (
    <>
      <path d="M6 8a6 6 0 0 1 0 8M10 5a10 10 0 0 1 0 14M14 2a14 14 0 0 1 0 20" />
    </>
  ),
  addCard: (
    <>
      <rect x="2" y="5" width="18" height="14" rx="2" />
      <path d="M2 10h18M17 13v4m-2-2h4" />
    </>
  ),
  single: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 9 2-1v8m-2 0h4" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" />
    </>
  ),
  cloud: <path d="M7 18h11a4 4 0 0 0 .5-8A6 6 0 0 0 7 8a5 5 0 0 0 0 10Z" />,
  flag: <path d="M5 22V3m0 1h12l-2 4 2 4H5" />,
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

function Phone({ label, children }: { label: string; children: ReactNode }) {
  const phone = (
    <div className={s.phone}>
      <div className={s.statusBar}>
        <span className={s.statusSpeaker} />
      </div>
      <div className={s.screen}>
        <div className={s.screenScale} aria-hidden="true">
          {children}
        </div>
      </div>
      <div className={s.bottomBar}>
        <span className={s.bottomIndicator} />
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

function AppHeader({
  accountLabel,
  greeting,
  mark = false,
}: {
  accountLabel: string;
  greeting: string;
  mark?: boolean;
}) {
  return (
    <header className={s.headerApp}>
      <div className={s.headerGroup}>
        {mark ? (
          <span className={s.markBox}>
            <DalenMark className={s.markIcon} />
          </span>
        ) : null}
        <div className={s.headerText}>
          <span className={s.headerSubtitle}>{accountLabel}</span>
          <h1 className={s.headerTitle}>{greeting}</h1>
        </div>
      </div>
      <div className={s.headerActions}>
        <span className={s.iconButton}>
          <DalenIcon name="eye" className={s.icon} />
        </span>
        <span className={s.iconButton}>
          <DalenIcon name="bell" className={s.icon} />
          <span className={s.notificationDot} />
        </span>
      </div>
    </header>
  );
}

function ScreenHeader({ title, action }: { title: string; action: ReactNode }) {
  return (
    <header className={s.headerScreen}>
      <span className={s.iconButton}>
        <ShowcaseIcon name="back" className={s.icon} />
      </span>
      <h1 className={s.headerTitle}>{title}</h1>
      <span className={s.iconButton}>{action}</span>
    </header>
  );
}

const navItems = [
  { id: "home", label: "Início" },
  { id: "pay", label: "Pagar" },
  { id: "network", label: "Rede" },
  { id: "profile", label: "Perfil" },
] as const;

function BottomNav({ active }: { active: (typeof navItems)[number]["id"] }) {
  return (
    <nav className={s.nav}>
      {navItems.map((item) => (
        <span key={item.id} className={item.id === active ? s.navItemActive : s.navItem}>
          {item.id === "home" ? <ShowcaseIcon name="home" className={s.iconLarge} /> : null}
          {item.id === "pay" ? <DalenIcon name="scan" className={s.iconLarge} /> : null}
          {item.id === "network" ? <DalenIcon name="network" className={s.iconLarge} /> : null}
          {item.id === "profile" ? <ShowcaseIcon name="person" className={s.iconLarge} /> : null}
          <span>{item.label}</span>
        </span>
      ))}
    </nav>
  );
}

function ActionButton({
  children,
  icon,
  tone = "primary",
  large = false,
}: {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "primary" | "secondary" | "danger";
  large?: boolean;
}) {
  const toneClass = tone === "primary" ? s.buttonPrimary : tone === "secondary" ? s.buttonSecondary : s.buttonDanger;
  return (
    <span className={`${toneClass}${large ? ` ${s.buttonLarge}` : ""}`}>
      {icon}
      <span>{children}</span>
    </span>
  );
}

function Amount({ value, small = false, prefix }: { value: string; small?: boolean; prefix?: string }) {
  return (
    <p className={small ? s.amountSmall : s.amount}>
      {prefix}
      <DalenCurrency className={s.currencyIcon} />
      {value}
    </p>
  );
}

function Toggle({ off = false }: { off?: boolean }) {
  return (
    <span className={off ? s.toggleOff : s.toggle}>
      <span className={s.toggleKnob} />
    </span>
  );
}

function Segmented() {
  return (
    <span className={s.chipGroup}>
      <span className={s.chipGroupActive}>DLN</span>
      <span className={s.chipGroupIdle}>BRL</span>
    </span>
  );
}

function Presets({ values, active }: { values: readonly string[]; active: string }) {
  return (
    <div className={s.grid4}>
      {values.map((value) => (
        <span key={value} className={value === active ? s.buttonPrimary : s.buttonSecondary}>
          {value}
        </span>
      ))}
    </div>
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
    <div className={s.listItem}>
      <div className={s.rowStart}>
        <span className={s.listIcon}>{icon}</span>
        <div className={s.stack4}>
          <span className={s.body}>{title}</span>
          {description ? <span className={`${s.bodySmall} ${s.mutedText}`}>{description}</span> : null}
        </div>
      </div>
      {trailing}
    </div>
  );
}

function InfoRow({
  label,
  value,
  primary = false,
  mono = false,
}: {
  label: string;
  value: string;
  primary?: boolean;
  mono?: boolean;
}) {
  return (
    <div className={s.row}>
      <span className={`${s.bodySmall} ${s.mutedText}`}>{label}</span>
      <span className={`${mono ? s.mono : s.small}${primary ? ` ${s.primaryText}` : ""}`}>{value}</span>
    </div>
  );
}

function ScreenFooter({ children }: { children: ReactNode }) {
  return <footer className={s.content}>{children}</footer>;
}

function BottomSheet({
  title,
  subtitle,
  children,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className={s.pageSheet}>
      <div className={s.sheetBackdrop} />
      <section className={s.sheet}>
        <span className={s.sheetHandle} />
        <div className={s.rowTop}>
          {title ? (
            <div className={s.stack4}>
              <h1 className={s.title}>{title}</h1>
              {subtitle ? <p className={`${s.bodySmall} ${s.mutedText}`}>{subtitle}</p> : null}
            </div>
          ) : (
            <span />
          )}
          <span className={s.iconButton}>
            <Glyph name="close" className={s.icon} />
          </span>
        </div>
        {children}
      </section>
    </div>
  );
}

function CardNetwork() {
  return (
    <svg viewBox="0 0 36 22" className={s.markIcon} aria-hidden="true">
      <circle cx="12" cy="11" r="10" fill="#E86A6A" fillOpacity="0.85" />
      <circle cx="24" cy="11" r="10" fill="#B45309" fillOpacity="0.85" />
    </svg>
  );
}

const creditClasses = {
  black: s.creditBlack,
  platinum: s.creditPlatinum,
  gold: s.creditGold,
};

function CreditCard({
  name,
  tone,
  detailed = false,
}: {
  name: string;
  tone: keyof typeof creditClasses;
  detailed?: boolean;
}) {
  if (detailed) {
    return (
      <article className={creditClasses[tone]}>
        <div className={s.row}>
          <div className={s.cardBrand}>
            <DalenMark className={s.markIcon} />
            <span>Dalen {name}</span>
          </div>
          <span className={s.chipPrimary}>
            <span className={s.dot} />
            Ativo · Físico
          </span>
        </div>
        <div className={s.stack8}>
          <div className={s.row}>
            <span className={s.mono}>•••• •••• •••• 4829</span>
            <DalenIcon name="eye" className={s.icon} />
          </div>
          <div className={s.rowStart}>
            <span className={`${s.small} ${s.mutedText}`}>Validade 09/29</span>
            <span className={`${s.small} ${s.mutedText}`}>CVV •••</span>
          </div>
        </div>
        <div className={s.row}>
          <span className={s.label}>Lucas Mendes</span>
          <span className={`${s.rowStart} ${s.small} ${s.mutedText}`}>
            <Glyph name="contactless" className={s.icon} />
            Crédito
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className={creditClasses[tone]}>
      <div className={s.row}>
        <div className={s.rowStart}>
          <span className={s.cardChip} />
          <Glyph name="contactless" className={s.icon} />
        </div>
        <div className={s.cardBrand}>
          <DalenMark className={s.icon} />
          <span>Dalen</span>
        </div>
      </div>
      <div className={s.row}>
        <div className={s.stack4}>
          <span className={`${s.small} ${s.mutedText}`}>{name}</span>
          <span className={s.bodySmall}>Débito e crédito</span>
        </div>
        <CardNetwork />
      </div>
    </article>
  );
}

function QrCode() {
  return (
    <div className={s.qrShell}>
      <svg viewBox="0 0 210 210" className={s.qrCode} fill="currentColor" aria-hidden="true">
        <path d="M10 10h60v60H10V10zm10 10v40h40V20H20zm10 10h20v20H30V30z" />
        <path d="M140 10h60v60h-60V10zm10 10v40h40V20h-40zm10 10h20v20h-20V30z" />
        <path d="M10 140h60v60H10v-60zm10 10v40h40v-40H20zm10 10h20v20H30v-20z" />
        <rect x="82" y="12" width="10" height="10" />
        <rect x="104" y="12" width="10" height="10" />
        <rect x="122" y="12" width="10" height="10" />
        <rect x="82" y="30" width="10" height="10" />
        <rect x="96" y="30" width="18" height="10" />
        <rect x="122" y="34" width="10" height="10" />
        <rect x="82" y="52" width="18" height="10" />
        <rect x="112" y="52" width="16" height="10" />
        <rect x="12" y="82" width="10" height="10" />
        <rect x="34" y="82" width="18" height="10" />
        <rect x="64" y="82" width="10" height="10" />
        <rect x="12" y="102" width="18" height="10" />
        <rect x="44" y="102" width="10" height="10" />
        <rect x="64" y="102" width="10" height="10" />
        <rect x="12" y="120" width="10" height="10" />
        <rect x="30" y="120" width="22" height="10" />
        <rect x="142" y="82" width="18" height="10" />
        <rect x="174" y="82" width="14" height="10" />
        <rect x="142" y="102" width="10" height="10" />
        <rect x="162" y="102" width="26" height="10" />
        <rect x="142" y="120" width="18" height="10" />
        <rect x="172" y="120" width="18" height="10" />
        <rect x="82" y="142" width="10" height="18" />
        <rect x="104" y="142" width="18" height="10" />
        <rect x="132" y="142" width="10" height="10" />
        <rect x="154" y="142" width="18" height="10" />
        <rect x="182" y="142" width="14" height="18" />
        <rect x="82" y="170" width="22" height="10" />
        <rect x="116" y="164" width="10" height="16" />
        <rect x="138" y="170" width="22" height="10" />
        <rect x="170" y="170" width="10" height="10" />
        <rect x="82" y="188" width="10" height="10" />
        <rect x="102" y="188" width="18" height="10" />
        <rect x="132" y="188" width="12" height="10" />
        <rect x="158" y="188" width="28" height="10" />
      </svg>
      <span className={s.qrMark}>
        <DalenMark className={s.icon} />
      </span>
    </div>
  );
}

const avatarClasses = {
  violet: s.avatarSmall,
  orchid: s.avatarOrchid,
  green: s.avatarGreen,
};

const barClasses = {
  64: s.bar64,
  100: s.bar100,
  72: s.bar72,
  16: s.bar16,
  6: s.bar6,
};

export function DalenShowcaseFull() {
  const { content, reduceMotion } = useDalenShowcaseFullViewModel();
  const { home } = content;
  const { balance, credit } = home;

  return (
    <ShowcaseScreenProvider project="dalen">
      <motion.section
        className={s.showcase}
      aria-label="Showcase completo da carteira Dalen"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={containerVariants}
    >
      <motion.header className={s.header} variants={itemVariants}>
        <DalenMark className={s.headerLogo} />
        <span className={s.codePreview}>
          <ShowcaseIcon name="code" className={s.iconSmall} />
          <span>Ver Prévia de Código</span>
        </span>
      </motion.header>

      <div className={s.screensGrid}>
        <Phone label={content.labels.splash}>
          <div className={s.page}>
            <div className={s.splash}>
              <DalenMark className={s.splashLogo} />
            </div>
          </div>
        </Phone>

        <Phone label={content.labels.home}>
          <div className={s.pageNav}>
            <AppHeader accountLabel={home.accountLabel} greeting={home.greeting} />
            <main className={s.contentGrow}>
              <article className={s.card}>
                <header className={s.row}>
                  <div className={s.rowStart}>
                    <DalenMark className={s.icon} />
                    <span className={`${s.small} ${s.mutedText}`}>{balance.label}</span>
                  </div>
                  <span className={s.chip}>
                    <span className={s.mono}>{balance.address}</span>
                    <DalenIcon name="copy" className={s.iconSmall} />
                  </span>
                </header>
                <div className={s.stack4}>
                  <Amount value={balance.amount} />
                  <div className={s.rowStart}>
                    <span className={`${s.bodySmall} ${s.mutedText}`}>{balance.fiat}</span>
                    <span className={s.chipPrimary}>{balance.change}</span>
                  </div>
                </div>
                <footer className={s.grid2}>
                  <ActionButton icon={<DalenIcon name="arrowUp" className={s.icon} />}>
                    {balance.send}
                  </ActionButton>
                  <ActionButton tone="secondary" icon={<DalenIcon name="arrowDown" className={s.icon} />}>
                    {balance.receive}
                  </ActionButton>
                </footer>
              </article>

              <section className={s.quickGrid}>
                {home.quickActions.map((action) => (
                  <div key={action.id} className={s.quickItem}>
                    <span className={s.quickCircle}>
                      <DalenIcon name={action.icon} className={s.iconLarge} />
                    </span>
                    <span>{action.label}</span>
                  </div>
                ))}
              </section>

              <section className={s.stack12}>
                <div className={s.row}>
                  <h2 className={s.title}>{credit.title}</h2>
                  <span className={`${s.rowStart} ${s.small} ${s.primaryText}`}>
                    {credit.action}
                    <DalenIcon name="chevron" className={s.iconSmall} />
                  </span>
                </div>
                <div className={s.cardCompact}>
                  <ListRow
                    icon={<DalenIcon name="card" className={s.icon} />}
                    title={credit.cardsTitle}
                    description={credit.cardsDescription}
                    trailing={<DalenIcon name="chevron" className={s.icon} />}
                  />
                </div>
                <div className={s.cardCompact}>
                  <div className={s.row}>
                    <span className={`${s.small} ${s.mutedText}`}>{credit.invoiceLabel}</span>
                    <span className={s.chipViolet}>{credit.invoiceStatus}</span>
                  </div>
                  <Amount value={credit.invoiceAmount} small />
                  <span className={`${s.bodySmall} ${s.mutedText}`}>{credit.invoiceFiat}</span>
                </div>
              </section>
            </main>
            <BottomNav active="home" />
          </div>
        </Phone>

        <Phone label={content.labels.send}>
          <div className={s.page}>
            <ScreenHeader title="Enviar DLN" action={<DalenIcon name="scan" className={s.icon} />} />
            <main className={s.contentGrow}>
              <section className={s.card}>
                <div className={s.row}>
                  <span className={`${s.small} ${s.mutedText}`}>Valor a enviar</span>
                  <div className={s.rowStart}>
                    <span className={`${s.small} ${s.mutedText}`}>Disp: 12.480,50</span>
                    <span className={s.chipPrimary}>Máx</span>
                  </div>
                </div>
                <div className={s.row}>
                  <Amount value="250,00" />
                  <Segmented />
                </div>
                <p className={`${s.bodySmall} ${s.mutedText}`}>≈ R$ 700,00 BRL · 1 DLN = R$ 2,80</p>
                <Presets values={["50", "100", "250", "500"]} active="250" />
              </section>

              <section className={s.cardCompact}>
                <div className={s.row}>
                  <span className={`${s.small} ${s.mutedText}`}>Destinatário</span>
                  <span className={`${s.rowStart} ${s.small} ${s.primaryText}`}>
                    <ShowcaseIcon name="document" className={s.iconSmall} />
                    Colar
                  </span>
                </div>
                <div className={`${s.innerCard} ${s.mono}`}>dln1m8k4p9w2x7n5v3q8z6r4t2y9</div>
                <div className={s.stack8}>
                  <span className={`${s.small} ${s.mutedText}`}>Contatos recentes</span>
                  <div className={s.grid3}>
                    {content.contacts.map((contact) => (
                      <div key={contact.initials} className={s.contact}>
                        <span className={avatarClasses[contact.tone]}>{contact.initials}</span>
                        <span className={s.small}>{contact.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className={s.cardCompact}>
                <InfoRow label="Taxa de rede" value="0,002 DLN" />
                <InfoRow label="Total" value="250,002 DLN" />
              </section>
            </main>
            <ScreenFooter>
              <ActionButton large icon={<DalenIcon name="arrowUp" className={s.icon} />}>
                Enviar 250,00 DLN
              </ActionButton>
            </ScreenFooter>
          </div>
        </Phone>

        <Phone label={content.labels.receive}>
          <div className={s.page}>
            <ScreenHeader title="Receber DLN" action={<ShowcaseIcon name="send" className={s.icon} />} />
            <main className={s.contentGrow}>
              <section className={s.card}>
                <div className={s.center}>
                  <span className={s.chip}>
                    <DalenMark className={s.iconSmall} />
                    Dalen Network (DPCA)
                  </span>
                  <QrCode />
                  <div className={s.stack4}>
                    <p className={s.title}>Lucas Mendes</p>
                    <p className={`${s.bodySmall} ${s.mutedText}`}>Qualquer valor em DLN</p>
                  </div>
                </div>
                <div className={s.stack8}>
                  <div className={s.row}>
                    <span className={`${s.small} ${s.mutedText}`}>Definir valor da cobrança</span>
                    <Segmented />
                  </div>
                  <Presets values={["Livre", "50", "100", "250"]} active="Livre" />
                </div>
              </section>
              <section className={s.cardCompact}>
                <span className={`${s.small} ${s.mutedText}`}>Seu endereço Dalen</span>
                <div className={`${s.innerCard} ${s.mono}`}>dln1q9v8k4m2p7w5x9n3v6z8r4t2y7x4k</div>
              </section>
            </main>
            <ScreenFooter>
              <div className={s.grid2}>
                <ActionButton large icon={<DalenIcon name="copy" className={s.icon} />}>
                  Copiar
                </ActionButton>
                <ActionButton large tone="secondary" icon={<ShowcaseIcon name="send" className={s.icon} />}>
                  Compartilhar
                </ActionButton>
              </div>
            </ScreenFooter>
          </div>
        </Phone>

        <Phone label={content.labels.network}>
          <div className={s.pageNav}>
            <AppHeader accountLabel={home.accountLabel} greeting={home.greeting} mark />
            <main className={s.contentGrow}>
              <article className={s.card}>
                <header className={s.row}>
                  <div className={s.stack4}>
                    <span className={`${s.small} ${s.mutedText}`}>Dalen Network</span>
                    <h2 className={s.title}>Status do consenso</h2>
                  </div>
                  <span className={s.chipPrimary}>
                    <span className={s.dot} />
                    84% Quórum
                  </span>
                </header>
                <div className={s.grid2}>
                  {content.networkStats.map((stat) => (
                    <div key={stat.label} className={s.innerCard}>
                      <span className={`${s.small} ${s.mutedText}`}>{stat.label}</span>
                      <span className={s.amountSmall}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </article>

              <section className={s.cardCompact}>
                <div className={s.row}>
                  <h2 className={s.title}>Ciclo DPCA</h2>
                  <span className={`${s.small} ${s.mutedText}`}>Sem mineração ou staking</span>
                </div>
                <Presets values={["Propose", "Prepare", "Commit", "Finalize"]} active="Commit" />
                <div className={s.innerCard}>
                  <span className={s.label}>03 · Commit</span>
                  <p className={`${s.bodySmall} ${s.mutedText}`}>
                    Os validadores independentes verificam o estado e assinam o certificado de commit.
                  </p>
                </div>
              </section>

              <section className={s.stack8}>
                <div className={s.row}>
                  <h2 className={s.title}>Validadores ativos</h2>
                  <span className={`${s.small} ${s.mutedText}`}>Mín. 80% quórum</span>
                </div>
                <div className={s.cardCompact}>
                  <div className={s.grid2}>
                    <div className={s.innerCard}>
                      <span className={`${s.small} ${s.mutedText}`}>Total registrados</span>
                      <span className={s.amountSmall}>128</span>
                    </div>
                    <div className={s.innerCard}>
                      <span className={`${s.small} ${s.mutedText}`}>Validadores ativos</span>
                      <span className={`${s.amountSmall} ${s.primaryText}`}>114 · 89%</span>
                    </div>
                  </div>
                </div>
              </section>
            </main>
            <BottomNav active="network" />
          </div>
        </Phone>

        <Phone label={content.labels.profile}>
          <div className={s.pageNav}>
            <AppHeader accountLabel={home.accountLabel} greeting={home.greeting} mark />
            <main className={s.contentGrow}>
              <section className={s.cardCompact}>
                <div className={s.row}>
                  <div className={s.rowStart}>
                    <span className={s.avatar}>LM</span>
                    <div className={s.stack4}>
                      <h2 className={s.title}>Lucas Mendes</h2>
                      <span className={`${s.mono} ${s.mutedText}`}>{balance.address}</span>
                    </div>
                  </div>
                  <span className={s.chipPrimary}>
                    <span className={s.dot} />
                    Backup OK
                  </span>
                </div>
              </section>

              <section className={s.stack8}>
                <h2 className={`${s.small} ${s.mutedText}`}>Segurança</h2>
                <div className={s.cardCompact}>
                  <ListRow
                    icon={<Glyph name="fingerprint" className={s.icon} />}
                    title="Biometria"
                    description="Exigir ao abrir e enviar"
                    trailing={<Toggle />}
                  />
                  <ListRow
                    icon={<Glyph name="key" className={s.icon} />}
                    title="Frase de recuperação"
                    description="12 palavras protegidas"
                    trailing={<DalenIcon name="chevron" className={s.icon} />}
                  />
                  <ListRow
                    icon={<ShowcaseIcon name="lock" className={s.icon} />}
                    title="PIN de acesso"
                    description="Alterar senha de 6 dígitos"
                    trailing={<DalenIcon name="chevron" className={s.icon} />}
                  />
                </div>
              </section>

              <section className={s.stack8}>
                <h2 className={`${s.small} ${s.mutedText}`}>Preferências</h2>
                <div className={s.cardCompact}>
                  <ListRow
                    icon={<DalenIcon name="card" className={s.icon} />}
                    title="Moeda local"
                    trailing={<span className={`${s.small} ${s.mutedText}`}>BRL · R$</span>}
                  />
                </div>
              </section>
              <ActionButton tone="danger" icon={<ShowcaseIcon name="logout" className={s.icon} />}>
                Desconectar carteira
              </ActionButton>
            </main>
            <BottomNav active="profile" />
          </div>
        </Phone>

        <Phone label={content.labels.receipt}>
          <div className={s.page}>
            <ScreenHeader title="Comprovante" action={<ShowcaseIcon name="send" className={s.icon} />} />
            <main className={s.contentGrow}>
              <section className={s.card}>
                <div className={s.center}>
                  <span className={s.successCircle}>
                    <ShowcaseIcon name="check" className={s.iconLarge} />
                  </span>
                  <div className={s.stack4}>
                    <span className={`${s.small} ${s.primaryText}`}>Transferência finalizada</span>
                    <Amount value="420,00" prefix="+" />
                    <p className={`${s.bodySmall} ${s.mutedText}`}>≈ R$ 1.176,00 BRL</p>
                  </div>
                  <span className={s.chip}>Hoje, 14:32 · Época #482</span>
                </div>
              </section>

              <section className={s.cardCompact}>
                <InfoRow label="Origem" value="Marina Silva · dln1m8k4...4t2y9" />
                <InfoRow label="Destino" value="Lucas Mendes · dln1q9v8...7x4k" />
              </section>
              <section className={s.cardCompact}>
                <InfoRow label="Consenso" value="DPCA Finalizado (84%)" />
                <InfoRow label="Hash DPCA" value="0x9f4c...e82a1" mono />
              </section>
            </main>
            <ScreenFooter>
              <ActionButton large icon={<ShowcaseIcon name="send" className={s.icon} />}>
                Compartilhar comprovante
              </ActionButton>
              <ActionButton large tone="secondary" icon={<DalenIcon name="network" className={s.icon} />}>
                Ver na rede Dalen
              </ActionButton>
            </ScreenFooter>
          </div>
        </Phone>

        <Phone label={content.labels.qr}>
          <div className={s.page}>
            <ScreenHeader title="Pagar com QR" action={<Glyph name="flashlight" className={s.icon} />} />
            <main className={s.contentGrow}>
              <section className={s.card}>
                <div className={s.center}>
                  <div className={s.scanner}>
                    <span className={s.scannerTopLeft} />
                    <span className={s.scannerTopRight} />
                    <span className={s.scannerBottomLeft} />
                    <span className={s.scannerBottomRight} />
                    <div className={s.center}>
                      <DalenIcon name="scan" className={s.iconLarge} />
                      <span className={`${s.small} ${s.mutedText}`}>Enquadre o QR Code</span>
                    </div>
                  </div>
                  <p className={`${s.bodySmall} ${s.mutedText}`}>
                    Aponte a câmera para um código QR da Dalen Network para pagar instantaneamente.
                  </p>
                </div>
              </section>
              <section className={s.cardCompact}>
                <ListRow
                  icon={<ShowcaseIcon name="document" className={s.icon} />}
                  title="Colar código Dalen"
                  description="Usar endereço copiado"
                  trailing={<DalenIcon name="chevron" className={s.icon} />}
                />
                <ListRow
                  icon={<Glyph name="gallery" className={s.icon} />}
                  title="Escolher da galeria"
                  description="Ler QR salvo em imagem"
                  trailing={<DalenIcon name="chevron" className={s.icon} />}
                />
              </section>
            </main>
            <ScreenFooter>
              <ActionButton large icon={<Glyph name="keyboard" className={s.icon} />}>
                Digitar endereço
              </ActionButton>
            </ScreenFooter>
          </div>
        </Phone>

        <Phone label={content.labels.cards}>
          <div className={s.page}>
            <ScreenHeader title="Meus cartões" action={<ShowcaseIcon name="settings" className={s.icon} />} />
            <main className={s.contentGrow}>
              <div className={s.row}>
                <span className={`${s.small} ${s.mutedText}`}>Toque em um cartão para gerenciar</span>
                <span className={`${s.small} ${s.primaryText}`}>4 categorias</span>
              </div>
              {content.cardTiers.map((tier) => (
                <CreditCard key={tier.name} name={tier.name} tone={tier.tone} />
              ))}
            </main>
          </div>
        </Phone>

        <Phone label={content.labels.card}>
          <div className={s.page}>
            <ScreenHeader title="Meus cartões" action={<ShowcaseIcon name="plus" className={s.icon} />} />
            <main className={s.contentGrow}>
              <div className={s.grid2}>
                <ActionButton icon={<DalenIcon name="card" className={s.icon} />}>Cartão físico</ActionButton>
                <ActionButton tone="secondary" icon={<ShowcaseIcon name="lock" className={s.icon} />}>
                  Cartão virtual
                </ActionButton>
              </div>
              <CreditCard name="Black" tone="black" detailed />
              <section className={s.grid3}>
                <div className={`${s.innerCard} ${s.center}`}>
                  <ShowcaseIcon name="lock" className={`${s.iconLarge} ${s.primaryText}`} />
                  <span className={s.small}>Bloquear</span>
                </div>
                <div className={`${s.innerCard} ${s.center}`}>
                  <ShowcaseIcon name="settings" className={s.iconLarge} />
                  <span className={s.small}>Ajustar limite</span>
                </div>
                <div className={`${s.innerCard} ${s.center}`}>
                  <DalenIcon name="copy" className={s.iconLarge} />
                  <span className={s.small}>Copiar</span>
                </div>
              </section>
              <section className={s.cardCompact}>
                <div className={s.row}>
                  <div className={s.stack4}>
                    <span className={s.body}>Limite configurado</span>
                    <span className={`${s.bodySmall} ${s.mutedText}`}>1.699,71 disponível</span>
                  </div>
                  <span className={`${s.label} ${s.primaryText}`}>2.142,86</span>
                </div>
                <div className={s.row}>
                  <span className={s.body}>Aproximação NFC</span>
                  <Toggle />
                </div>
              </section>
            </main>
            <ScreenFooter>
              <ActionButton large icon={<Glyph name="addCard" className={s.icon} />}>
                Criar cartão virtual
              </ActionButton>
            </ScreenFooter>
          </div>
        </Phone>

        <Phone label={content.labels.limit}>
          <BottomSheet title="Ajustar limite" subtitle="Dalen Black · Final 4829">
            <div className={`${s.innerCard} ${s.center}`}>
              <span className={`${s.small} ${s.mutedText}`}>Limite selecionado</span>
              <Amount value="2.142,86" small />
              <span className={`${s.bodySmall} ${s.mutedText}`}>Em uso: 443,14 · Máx: 4.250,00</span>
            </div>
            <div className={s.stack8}>
              <div className={s.progress}>
                <span className={s.progressFill} />
                <span className={s.progressKnob} />
              </div>
              <div className={`${s.row} ${s.small} ${s.mutedText}`}>
                <span>500</span>
                <span>4.250</span>
              </div>
            </div>
            <Presets values={["1.000", "2.140", "3.200", "4.250"]} active="2.140" />
            <div className={s.innerCard}>
              <InfoRow label="Disponível após ajuste" value="1.699,72" />
              <InfoRow label="Vigência da alteração" value="Imediata" primary />
            </div>
            <ActionButton large icon={<ShowcaseIcon name="check" className={s.icon} />}>
              Confirmar novo limite
            </ActionButton>
            <ActionButton tone="secondary">Cancelar</ActionButton>
          </BottomSheet>
        </Phone>

        <Phone label={content.labels.limitUpdated}>
          <BottomSheet>
            <div className={s.center}>
              <span className={s.successCircle}>
                <ShowcaseIcon name="check" className={s.iconLarge} />
              </span>
              <h1 className={s.title}>Limite atualizado</h1>
              <p className={`${s.bodySmall} ${s.mutedText}`}>Seu novo limite já está ativo no Dalen Black.</p>
            </div>
            <div className={`${s.innerCard} ${s.center}`}>
              <span className={`${s.small} ${s.mutedText}`}>Novo limite configurado</span>
              <Amount value="3.000,00" small />
              <span className={`${s.small} ${s.primaryText}`}>2.556,86 disponível agora</span>
            </div>
            <div className={s.innerCard}>
              <InfoRow label="Cartão" value="Dalen Black · Final 4829" />
              <InfoRow label="Em uso na fatura" value="443,14" />
              <InfoRow label="Vigência" value="Imediata" primary />
            </div>
            <ActionButton large>Voltar para Meus cartões</ActionButton>
          </BottomSheet>
        </Phone>

        <Phone label={content.labels.createVirtual}>
          <BottomSheet title="Criar cartão virtual" subtitle="Vinculado ao Dalen Black">
            <div className={s.innerCard}>
              <span className={`${s.small} ${s.mutedText}`}>Apelido do cartão</span>
              <span className={s.body}>Assinaturas e streaming</span>
            </div>
            <div className={s.stack8}>
              <span className={`${s.small} ${s.mutedText}`}>Tipo de uso</span>
              <div className={s.grid2}>
                <div className={s.innerCard}>
                  <div className={s.row}>
                    <ShowcaseIcon name="renew" className={`${s.icon} ${s.primaryText}`} />
                    <ShowcaseIcon name="check" className={`${s.icon} ${s.primaryText}`} />
                  </div>
                  <span className={`${s.label} ${s.primaryText}`}>Uso recorrente</span>
                  <span className={`${s.bodySmall} ${s.mutedText}`}>Assinaturas e apps</span>
                </div>
                <div className={s.innerCard}>
                  <Glyph name="single" className={s.icon} />
                  <span className={s.label}>Uso único</span>
                  <span className={`${s.bodySmall} ${s.mutedText}`}>Expira após 1ª compra</span>
                </div>
              </div>
            </div>
            <div className={s.innerCard}>
              <div className={s.row}>
                <div className={s.stack4}>
                  <span className={s.body}>Limite mensal dedicado</span>
                  <span className={`${s.bodySmall} ${s.mutedText}`}>Até 535,00 por fatura</span>
                </div>
                <Toggle />
              </div>
              <div className={s.row}>
                <div className={s.stack4}>
                  <span className={s.body}>CVV dinâmico automático</span>
                  <span className={`${s.bodySmall} ${s.mutedText}`}>Renova o código a cada 24h</span>
                </div>
                <Toggle />
              </div>
            </div>
            <ActionButton large icon={<Glyph name="addCard" className={s.icon} />}>
              Gerar cartão virtual
            </ActionButton>
            <ActionButton tone="secondary">Cancelar</ActionButton>
          </BottomSheet>
        </Phone>

        <Phone label={content.labels.virtualCreated}>
          <BottomSheet>
            <div className={s.center}>
              <span className={s.successCircle}>
                <Glyph name="addCard" className={s.iconLarge} />
              </span>
              <h1 className={s.title}>Cartão virtual criado</h1>
              <p className={`${s.bodySmall} ${s.mutedText}`}>
                Assinaturas e streaming · Pronto para uso imediato
              </p>
            </div>
            <div className={s.innerCard}>
              <div className={s.row}>
                <span className={s.small}>Dalen Black · Virtual</span>
                <span className={`${s.small} ${s.primaryText}`}>Uso recorrente</span>
              </div>
              <span className={`${s.title} ${s.mono}`}>5429 7741 6208 9104</span>
              <div className={s.grid3}>
                <div className={s.stack4}>
                  <span className={`${s.small} ${s.mutedText}`}>Validade</span>
                  <span className={s.mono}>11/28</span>
                </div>
                <div className={s.stack4}>
                  <span className={`${s.small} ${s.mutedText}`}>CVV 24h</span>
                  <span className={s.mono}>892</span>
                </div>
                <div className={s.stack4}>
                  <span className={`${s.small} ${s.mutedText}`}>Limite</span>
                  <span className={s.mono}>535,00</span>
                </div>
              </div>
            </div>
            <ActionButton large icon={<DalenIcon name="copy" className={s.icon} />}>
              Copiar dados do cartão
            </ActionButton>
            <ActionButton tone="secondary">Concluir</ActionButton>
          </BottomSheet>
        </Phone>

        <Phone label={content.labels.invoice}>
          <div className={s.page}>
            <ScreenHeader title="Fatura" action={<ShowcaseIcon name="receipt" className={s.icon} />} />
            <main className={s.contentGrow}>
              <section className={s.card}>
                <div className={s.row}>
                  <span className={`${s.small} ${s.mutedText}`}>Fatura atual · Novembro</span>
                  <span className={s.chipViolet}>Aberta</span>
                </div>
                <div className={s.chartGrid}>
                  {content.invoiceChart.map((item) => (
                    <div key={item.month} className={s.chartColumn}>
                      <span className={`${s.small}${item.month === "Nov" ? ` ${s.primaryText}` : ` ${s.mutedText}`}`}>
                        {item.value}
                      </span>
                      <div className={s.chartTrack}>
                        <div className={barClasses[item.height]} />
                      </div>
                      <span className={item.month === "Nov" ? s.small : `${s.small} ${s.mutedText}`}>{item.month}</span>
                    </div>
                  ))}
                </div>
                <div className={s.stack4}>
                  <Amount value={credit.invoiceAmount} />
                  <span className={`${s.bodySmall} ${s.mutedText}`}>{credit.invoiceFiat}</span>
                </div>
                <div className={s.progress}>
                  <span className={s.progressFill21} />
                </div>
                <footer className={s.grid2}>
                  <ActionButton icon={<ShowcaseIcon name="check" className={s.icon} />}>Pagar fatura</ActionButton>
                  <ActionButton tone="secondary" icon={<ShowcaseIcon name="settings" className={s.icon} />}>
                    Ajustar limite
                  </ActionButton>
                </footer>
              </section>

              <section className={s.stack12}>
                <div className={s.row}>
                  <h2 className={s.title}>Lançamentos</h2>
                  <span className={`${s.small} ${s.mutedText}`}>5 compras</span>
                </div>
                <div className={s.cardCompact}>
                  {content.purchases.map((purchase) => (
                    <div key={purchase.name} className={s.listItem}>
                      <div className={s.rowStart}>
                        <span className={s.purchaseIcon}>
                          <Glyph name={purchase.icon} className={s.icon} />
                        </span>
                        <div className={s.stack4}>
                          <span className={s.body}>{purchase.name}</span>
                          <span className={`${s.bodySmall} ${s.mutedText}`}>{purchase.detail}</span>
                        </div>
                      </div>
                      <span className={s.label}>{purchase.amount}</span>
                    </div>
                  ))}
                </div>
              </section>
            </main>
          </div>
        </Phone>

        <Phone label={content.labels.purchase}>
          <div className={s.page}>
            <ScreenHeader title="Detalhes da compra" action={<ShowcaseIcon name="send" className={s.icon} />} />
            <main className={s.contentGrow}>
              <section className={s.card}>
                <div className={s.center}>
                  <span className={s.successCircle}>
                    <Glyph name="bag" className={s.iconLarge} />
                  </span>
                  <div className={s.stack4}>
                    <h2 className={s.title}>Mercado Central</h2>
                    <span className={`${s.bodySmall} ${s.mutedText}`}>Supermercado · 28 Nov, 16:42</span>
                  </div>
                  <span className={s.chipPrimary}>
                    <ShowcaseIcon name="check" className={s.iconSmall} />
                    Confirmada na fatura
                  </span>
                  <div className={s.stack4}>
                    <Amount value="185,40" />
                    <p className={`${s.bodySmall} ${s.mutedText}`}>≈ R$ 519,12 BRL · 1 DLN = R$ 2,80</p>
                  </div>
                </div>
              </section>

              <section className={s.cardCompact}>
                <div className={s.grid2}>
                  <div className={s.innerCard}>
                    <span className={`${s.small} ${s.mutedText}`}>Cartão utilizado</span>
                    <span className={s.label}>Black · •••• 4829</span>
                  </div>
                  <div className={s.innerCard}>
                    <span className={`${s.small} ${s.mutedText}`}>Fatura</span>
                    <span className={`${s.label} ${s.primaryText}`}>Nov · Aberta</span>
                  </div>
                </div>
                <div className={s.stack8}>
                  <InfoRow label="Modalidade" value="Cartão físico (Chip)" />
                  <InfoRow label="Parcelamento" value="À vista (1x)" />
                  <InfoRow label="Local" value="São Paulo, SP" />
                  <InfoRow label="Autorização" value="AUTH-948210" mono />
                </div>
              </section>
            </main>
            <ScreenFooter>
              <ActionButton large icon={<ShowcaseIcon name="receipt" className={s.icon} />}>
                Baixar comprovante
              </ActionButton>
              <ActionButton large tone="secondary" icon={<Glyph name="flag" className={s.icon} />}>
                Reportar problema
              </ActionButton>
            </ScreenFooter>
          </div>
        </Phone>
      </div>
      </motion.section>
    </ShowcaseScreenProvider>
  );
}
