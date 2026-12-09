"use client";

/* eslint-disable @next/next/no-img-element -- os logos SVG locais são renderizados sem otimização pelo Next. */

import type { ReactNode } from "react";
import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShowcaseIcon } from "../SaaeShowcase/icons";
import {
  ShowcaseScreenAction,
  ShowcaseScreenProvider,
  useShowcaseScreen,
} from "../ShowcaseScreenModal";
import {
  phonePlaceholder,
  phoneTrigger,
} from "../ShowcaseScreenModal/style.css";
import { useLienneShowcaseFullViewModel } from "./viewmodel";
import * as s from "./style.css";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

type GlyphName = "menu" | "close" | "search" | "check" | "spark" | "arrowUp";
const glyphPaths: Record<GlyphName, ReactNode> = {
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  spark: <path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" />,
  arrowUp: <path d="M12 19V5m-6 6 6-6 6 6" />,
};

function Glyph({ name, className = s.harnessIcon }: { name: GlyphName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {glyphPaths[name]}
    </svg>
  );
}

function WindowControls() {
  return (
    <div className={s.topActions}>
      <span className={s.controlButton}><svg viewBox="0 0 12 12" className={s.harnessIcon}><path d="M2.5 6H9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span>
      <span className={s.controlButton}><svg viewBox="0 0 12 12" className={s.harnessIcon}><rect x="2.5" y="2.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" /></svg></span>
      <span className={s.controlButton}><Glyph name="close" /></span>
    </div>
  );
}

function HarnessTop({ session = false }: { session?: boolean }) {
  return (
    <header className={s.harnessTop}>
      <div className={s.topLeft}>
        <span className={s.iconButton}><Glyph name="menu" /></span>
        {session ? (
          <div className={s.tab}>
            <Glyph name="spark" />
            <span>Me diga qual modelo você é?</span>
            <span className={s.textOutline}>cancelled</span>
            <span className={s.textOutline}>•••</span>
            <Glyph name="close" />
          </div>
        ) : null}
        <span className={s.iconButton}><ShowcaseIcon name="plus" className={s.harnessIcon} /></span>
      </div>
      <WindowControls />
    </header>
  );
}

function Composer() {
  return (
    <div className={s.composer}>
      <span className={s.textOutline}>Pergunte sobre este espaço de trabalho...</span>
      <div className={s.composerRow}>
        <div className={s.composerTools}>
          <ShowcaseIcon name="plus" className={s.harnessIcon} />
          <span className={`${s.composerChip} ${s.textSky}`}>Build</span>
          <span className={s.composerChip}>NVIDIA</span>
          <span className={`${s.composerChip} ${s.mono}`}>poolside/laguna-xs-2.1</span>
          <span className={`${s.composerChip} ${s.textPink}`}>high</span>
        </div>
        <span className={s.sendButton}><Glyph name="arrowUp" /></span>
      </div>
    </div>
  );
}

function ConversationScreen() {
  const reduceMotion = useReducedMotion();
  return (
    <div className={s.harness}>
      <HarnessTop session />
      <main className={s.workspace}>
        <section className={s.conversationStream}>
          <div className={s.userBubble}>Me diga qual modelo você é?</div>
          <article className={s.responseCard}>
            <h2 className={s.responseTitle}>Identificação do Modelo</h2>
            <p className={s.textTertiary}>
              Eu sou o <strong className={s.textPink}>poolside/laguna-xs-2.1</strong>, executando através do provedor <code className={s.textPink}>NVIDIA</code> no modo <strong className={s.textPink}>Build</strong>.
            </p>
            <h3 className={s.responseSubtitle}>Capacidades Ativas</h3>
            <ul className={s.capabilityList}>
              <li className={s.capabilityItem}><span className={s.textPink}>•</span><span><strong className={s.textPink}>Leitura de workspace:</strong> análise direta de código e dependências Gradle.</span></li>
              <li className={s.capabilityItem}><span className={s.textPink}>•</span><span><strong className={s.textPink}>Raciocínio:</strong> configurado no nível <code className={s.textPink}>high</code> para refatoração e build.</span></li>
              <li className={s.capabilityItem}><span className={s.textAmber}>•</span><span><strong className={s.textAmber}>Atenção:</strong> 2 dependências desatualizadas identificadas no módulo principal.</span></li>
            </ul>
            <span className={s.responseTime}>1.8s</span>
          </article>
          <div className={s.liveRow}>
            <motion.span
              className={s.liveBlob}
              animate={reduceMotion ? undefined : { rotate: [0, 180, 360], scale: [0.95, 1.1, 0.95] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span>Analysing</span>
          </div>
        </section>
      </main>
      <Composer />
    </div>
  );
}

function HomeScreen() {
  const gradientId = useId().replace(/:/g, "");
  return (
    <div className={s.harness}>
      <HarnessTop />
      <main className={s.homeCenter}>
        <div className={s.homeContent}>
          <div className={s.homeBrand}>
            <svg viewBox="0 0 1080 1080" className={s.homeLogo} aria-hidden="true">
              <defs><linearGradient id={gradientId} x1="18%" y1="93%" x2="78%" y2="12%"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="52%" stopColor="#B4B4BC" /><stop offset="100%" stopColor="#18181B" /></linearGradient></defs>
              <path d="M 684 232 L 851 298 Q 814 382 755 483 Q 691 567 628 632 Q 556 692 459 754 Q 358 802 274 831 L 221 660 Q 317 624 382 591 Q 441 553 511 495 Q 561 442 612 373 Q 654 300 684 232 Z" fill={`url(#${gradientId})`} />
            </svg>
            <span className={s.homeWordmark}>LIENNE</span>
          </div>
          <Composer />
        </div>
      </main>
    </div>
  );
}

const settingsNavItems = [
  { id: "provider", label: "Provedor", icon: "settings" },
  { id: "models", label: "Modelos", icon: "code" },
  { id: "mcps", label: "MCPs", icon: "plus" },
  { id: "plugins", label: "Plugins", icon: "document" },
  { id: "preferences", label: "Configurações de Preferência", icon: "settings" },
  { id: "shortcuts", label: "Atalhos", icon: "info" },
] as const;

function SettingsNav({ active }: { active: string }) {
  return (
    <nav className={s.settingsNav}>
      <div className={s.navGroup}>
        <span className={s.navGroupTitle}>Motor & Conexões</span>
        {settingsNavItems.slice(0, 4).map((item) => (
          <span key={item.id} className={item.id === active ? s.navItemActive : s.navItem}>
            <span className={s.navLeading}><ShowcaseIcon name={item.icon} className={s.harnessIcon} /><span>{item.label}</span></span>
            {item.id === "provider" ? <span className={s.navBadge}>NVIDIA</span> : null}
            {item.id === "mcps" ? <span className={s.navBadge}>2 ativos</span> : null}
          </span>
        ))}
      </div>
      <div className={s.navGroup}>
        <span className={s.navGroupTitle}>Sistema</span>
        {settingsNavItems.slice(4).map((item) => (
          <span key={item.id} className={item.id === active ? s.navItemActive : s.navItem}>
            <span className={s.navLeading}><ShowcaseIcon name={item.icon} className={s.harnessIcon} /><span>{item.label}</span></span>
          </span>
        ))}
      </div>
    </nav>
  );
}

function SettingsTop() {
  return (
    <header className={s.harnessTop}>
      <div className={s.topLeft}>
        <span className={s.iconButton}><Glyph name="menu" /></span>
        <div className={s.topLeft}>
          <span className={s.whiteText}>Configurações do Harness</span>
          <span className={`${s.mono} ${s.textOutline}`}>lienne-workspace</span>
        </div>
      </div>
      <span className={s.panelAction}>Fechar <Glyph name="close" /></span>
    </header>
  );
}

function SettingsShell({
  active,
  title,
  subtitle,
  action,
  children,
  dimmed = false,
  overlay,
}: {
  active: string;
  title: string;
  subtitle: string;
  action?: string;
  children: ReactNode;
  dimmed?: boolean;
  overlay?: ReactNode;
}) {
  return (
    <div className={`${s.harness} ${s.harnessLowBg}`}>
      <SettingsTop />
      <div className={s.settingsBody}>
        <SettingsNav active={active} />
        <div className={dimmed ? s.settingsContentDimmed : s.settingsContent}>
          <div className={s.panelHeader}>
            <div><h2 className={s.panelTitle}>{title}</h2><p className={s.panelSubtitle}>{subtitle}</p></div>
            {action ? <span className={s.panelAction}><ShowcaseIcon name="plus" className={s.harnessIcon} />{action}</span> : null}
          </div>
          {children}
        </div>
      </div>
      {overlay}
    </div>
  );
}

function SearchBar({ placeholder }: { placeholder: string }) {
  return <div className={s.searchBar}><Glyph name="search" /><span>{placeholder}</span></div>;
}

function Toggle({ enabled = true }: { enabled?: boolean }) {
  return <span className={enabled ? s.toggle : s.toggleOff}><span className={enabled ? s.toggleKnob : s.toggleKnobOff} /></span>;
}

const providerIcons: Record<string, string> = {
  nvidia: "/lienne-icons/nvidia.svg",
  openai: "/lienne-icons/openai.svg",
  anthropic: "/lienne-icons/anthropic.svg",
  gemini: "/lienne-icons/gemini.svg",
  deepseek: "/lienne-icons/deepseek.svg",
  groq: "/lienne-icons/groq.svg",
  openrouter: "/lienne-icons/openrouter.svg",
  ollama: "/lienne-icons/ollama.svg",
  mistral: "/lienne-icons/mistral.svg",
  xai: "/lienne-icons/xai.svg",
  together: "/lienne-icons/together.svg",
  fireworks: "/lienne-icons/fireworks.svg",
  bedrock: "/lienne-icons/bedrock.svg",
  azure: "/lienne-icons/azure.svg",
};

function ProviderIcon({ icon }: { icon: string }) {
  return <span className={s.providerIcon}><img src={providerIcons[icon]} alt="" className={s.providerImage} /></span>;
}

function ProviderGrid({ providers, compact = false }: { providers: readonly { name: string; status: string; icon: string; active?: boolean }[]; compact?: boolean }) {
  return (
    <div className={s.listGrid}>
      {providers.slice(0, compact ? 6 : providers.length).map((provider) => (
        <div key={provider.name} className={provider.active ? s.listRowActive : s.listRow}>
          <div className={s.listLeading}>
            <ProviderIcon icon={provider.icon} />
            <div className={s.listText}><span className={s.listTitle}>{provider.name}</span><span className={provider.active ? s.statusConnected : s.statusMuted}>{provider.status}</span></div>
          </div>
          {provider.active ? <span className={s.textSky}><Glyph name="check" /></span> : <ShowcaseIcon name="chevron" className={s.harnessIcon} />}
        </div>
      ))}
    </div>
  );
}

type Content = ReturnType<typeof useLienneShowcaseFullViewModel>["content"];

function ProvidersPanel({ content, compact = false }: { content: Content; compact?: boolean }) {
  return (
    <>
      <SearchBar placeholder="Pesquisar provedor (ex: NVIDIA, OpenAI, Anthropic, Gemini)..." />
      <ProviderGrid providers={content.providers} compact={compact} />
    </>
  );
}

function ModelsPanel({ content }: { content: Content }) {
  return (
    <>
      <div className={s.effortBar}>
        <div className={s.listText}><span className={s.listTitle}>Nível de capacidade</span><span className={s.listDetail}>Define o orçamento de raciocínio antes de responder</span></div>
        <div className={s.effortGroup}>{["low", "medium", "high", "xhigh", "max"].map((level) => <span key={level} className={level === "high" ? s.effortActive : s.effortButton}>{level}</span>)}</div>
      </div>
      <SearchBar placeholder="Filtrar modelos por nome ou provedor..." />
      <div className={s.listStack}>
        {content.models.map((model) => (
          <div key={model.name} className={model.active ? s.listRowActive : s.listRow}>
            <div className={s.listLeading}><ProviderIcon icon={model.provider} /><div className={s.listText}><div className={s.topLeft}><span className={`${s.listTitle} ${s.mono}`}>{model.name}</span>{model.active ? <span className={s.activeBadge}>Ativo</span> : null}</div><span className={s.listDetail}>{model.detail}</span></div></div>
            <span className={model.active ? s.textSky : s.statusMuted}>{model.active ? <Glyph name="check" /> : model.level}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function McpsPanel({ content }: { content: Content }) {
  return (
    <>
      <SearchBar placeholder="Pesquisar servidor MCP ou ferramenta..." />
      <div className={s.listStack}>
        {content.mcps.map((server) => (
          <div key={server.name} className={server.enabled ? s.listRowActive : s.listRow}>
            <div className={s.listLeading}><span className={server.enabled ? s.statusConnected : s.statusMuted}>●</span><div className={s.listText}><div className={s.topLeft}><span className={`${s.listTitle} ${s.mono}`}>{server.name}</span><span className={s.navBadge}>{server.protocol}</span></div><span className={s.listDetail}>{server.detail}</span></div></div>
            <Toggle enabled={server.enabled} />
          </div>
        ))}
      </div>
    </>
  );
}

function PluginsPanel({ content }: { content: Content }) {
  return (
    <>
      <SearchBar placeholder="Pesquisar plugin por nome ou categoria..." />
      <div className={s.listStack}>
        {content.plugins.map((plugin) => (
          <div key={plugin.name} className={plugin.enabled ? s.listRowActive : s.listRow}>
            <div className={s.listLeading}><span className={s.providerIcon}><ShowcaseIcon name={plugin.enabled ? "check" : "code"} className={s.harnessIcon} /></span><div className={s.listText}><div className={s.topLeft}><span className={s.listTitle}>{plugin.name}</span><span className={s.navBadge}>{plugin.version}</span></div><span className={s.listDetail}>{plugin.detail}</span></div></div>
            <Toggle enabled={plugin.enabled} />
          </div>
        ))}
      </div>
    </>
  );
}

function PreferencesPanel({ content }: { content: Content }) {
  return (
    <>
      {content.preferences.map((group) => (
        <div key={group.group} className={s.listStack}>
          <span className={s.navGroupTitle}>{group.group}</span>
          {group.group === "Sessão & Execução" ? (
            <div className={s.listRow}><div className={s.listText}><span className={s.listTitle}>Modo inicial da sessão</span><span className={s.listDetail}>Define se novas abas iniciam em Build ou Plan</span></div><div className={s.effortGroup}><span className={s.effortActive}>Build</span><span className={s.effortButton}>Plan</span></div></div>
          ) : null}
          {group.items.map((item) => (
            <div key={item.title} className={s.listRow}><div className={s.listText}><span className={s.listTitle}>{item.title}</span><span className={s.listDetail}>{item.detail}</span></div><Toggle enabled={item.enabled} /></div>
          ))}
        </div>
      ))}
    </>
  );
}

function ShortcutsPanel({ content }: { content: Content }) {
  return (
    <>
      {content.shortcuts.map((group) => (
        <div key={group.group} className={s.listStack}>
          <span className={s.navGroupTitle}>{group.group}</span>
          <div className={s.shortcutGrid}>
            {group.items.map((item) => (
              <div key={item.label} className={s.listRow}><span className={s.listTitle}>{item.label}</span><span className={s.kbdGroup}>{item.keys.map((key) => <kbd key={key} className={s.kbd}>{key}</kbd>)}</span></div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function ApiKeyOverlay() {
  return (
    <div className={s.apiOverlay}>
      <div className={s.apiModal}>
        <div className={s.apiHeader}>
          <div className={s.listLeading}><ProviderIcon icon="openai" /><div className={s.listText}><span className={s.panelTitle}>Conectar OpenAI</span><span className={`${s.statusMuted} ${s.mono}`}>api.openai.com/v1</span></div></div>
          <span className={s.iconButton}><Glyph name="close" /></span>
        </div>
        <div className={s.modeGrid}><span className={s.modeActive}>API Key</span><span className={s.modeButton}>Conectar Headless</span></div>
        <div className={s.field}>
          <div className={s.panelHeader}><span className={s.listDetail}>Chave de API</span><span className={s.statusMuted}>Obrigatório</span></div>
          <div className={s.inputShell}><span>sk-proj-lienne-demo-key-9482xK</span><ShowcaseIcon name="eye" className={s.harnessIcon} /></div>
          <span className={s.listDetail}>Armazenada localmente com criptografia no cofre do sistema.</span>
        </div>
        <div className={s.field}>
          <div className={s.panelHeader}><span className={s.listDetail}>Base URL</span><span className={s.statusMuted}>Opcional</span></div>
          <div className={s.inputShell}><span>https://api.openai.com/v1</span></div>
        </div>
        <div className={s.modalFooter}><span className={s.panelAction}>Cancelar</span><span className={`${s.panelAction} ${s.whiteText}`}>Conectar</span></div>
      </div>
    </div>
  );
}

type ScreenTone = "hero" | "secondary" | "small" | "large";
const windowClasses: Record<ScreenTone, string> = {
  hero: s.heroWindow,
  secondary: s.secondaryWindow,
  small: s.smallWindow,
  large: s.largeWindow,
};

function DesktopScreen({ label, tone, children, detail, small = false }: { label: string; tone: ScreenTone; children: ReactNode; detail?: string; small?: boolean }) {
  const window = <div className={windowClasses[tone]} aria-hidden="true">{children}</div>;
  const { isSelected, layoutId, open, onKeyDown, reduceMotion } = useShowcaseScreen(label, window, "desktop");
  const caption = <figcaption className={`${s.screenCaption} ${small ? s.smallCaption : ""}`}><span className={small ? s.smallLabel : s.screenLabel}>{label}</span>{detail ? <span className={s.screenDetail}>{detail}</span> : null}</figcaption>;
  if (isSelected) return <figure className={`${s.screenItem} ${phonePlaceholder}`} aria-hidden="true">{window}{caption}</figure>;
  return (
    <motion.figure layoutId={layoutId} data-screen-trigger={layoutId} className={`${s.screenItem} ${phoneTrigger}`} variants={itemVariants} role="button" tabIndex={0} aria-label={`Abrir código da tela ${label}`} aria-haspopup="dialog" onClick={open} onKeyDown={onKeyDown} whileHover={{ scale: reduceMotion ? 1 : 1.025 }}>
      {window}
      <ShowcaseScreenAction />
      {caption}
    </motion.figure>
  );
}

function LienneMark() {
  return <svg viewBox="0 0 1080 1080" className={s.mark} fill="currentColor" aria-hidden="true"><path d="M 684 232 L 851 298 Q 814 382 755 483 Q 691 567 628 632 Q 556 692 459 754 Q 358 802 274 831 L 221 660 Q 317 624 382 591 Q 441 553 511 495 Q 561 442 612 373 Q 654 300 684 232 Z" /></svg>;
}

export function LienneShowcaseFull() {
  const { content, reduceMotion } = useLienneShowcaseFullViewModel();
  const { screens } = content;
  return (
    <ShowcaseScreenProvider project="lienne">
      <motion.section className={s.showcase} aria-label="Showcase completo do Lienne Harness" initial={reduceMotion ? false : "hidden"} animate="visible" variants={containerVariants}>
        <span className={s.texture} aria-hidden="true" />
        <motion.header className={s.header} variants={itemVariants}>
          <div className={s.brand}><LienneMark /><div className={s.brandText}><span className={s.brandTitle}>{content.name}</span><span className={s.tagline}>{content.tagline}</span></div></div>
          <div className={s.badges}>{content.badges.map((badge, index) => <span key={badge} className={index === content.badges.length - 1 ? s.badgeDark : s.badge}>{badge}</span>)}</div>
        </motion.header>
        <div className={s.mainGrid}>
          <DesktopScreen label={screens.conversation.label} detail={screens.conversation.detail} tone="hero"><ConversationScreen /></DesktopScreen>
          <DesktopScreen label={screens.home.label} detail={screens.home.detail} tone="secondary"><HomeScreen /></DesktopScreen>
        </div>
        <section className={s.settingsSection}>
          <div className={s.sectionHeader}><span className={s.sectionTitle}>{content.sectionTitle}</span><span className={s.sectionDetail}>{content.sectionDetail}</span></div>
          <div className={s.smallGrid}>
            <DesktopScreen label={screens.providers.label} tone="small" small><SettingsShell active="provider" title="Provedores" subtitle="Escolha um provedor pré-definido ou adicione manualmente." action="Adicionar manualmente"><ProvidersPanel content={content} /></SettingsShell></DesktopScreen>
            <DesktopScreen label={screens.apiKey.label} tone="small" small><SettingsShell active="provider" title="Provedores" subtitle="Escolha um provedor pré-definido ou adicione manualmente." action="Adicionar manualmente" dimmed overlay={<ApiKeyOverlay />}><ProvidersPanel content={content} compact /></SettingsShell></DesktopScreen>
            <DesktopScreen label={screens.models.label} tone="small" small><SettingsShell active="models" title="Modelos & Raciocínio" subtitle="Selecione o modelo ativo e a profundidade de raciocínio." action="Adicionar modelo"><ModelsPanel content={content} /></SettingsShell></DesktopScreen>
            <DesktopScreen label={screens.servers.label} tone="small" small><SettingsShell active="mcps" title="Servidores MCP" subtitle="Ferramentas externas expostas ao agente neste workspace." action="Adicionar MCP"><McpsPanel content={content} /></SettingsShell></DesktopScreen>
          </div>
          <div className={s.largeGrid}>
            <DesktopScreen label={screens.plugins.label} tone="large" small><SettingsShell active="plugins" title="Plugins" subtitle="Extensões instaladas que adicionam comandos, hooks e integrações ao Harness." action="Instalar plugin"><PluginsPanel content={content} /></SettingsShell></DesktopScreen>
            <DesktopScreen label={screens.preferences.label} tone="large" small><SettingsShell active="preferences" title="Configurações de Preferência" subtitle="Ajuste o comportamento da interface, leitura semântica e segurança de execução."><PreferencesPanel content={content} /></SettingsShell></DesktopScreen>
            <DesktopScreen label={screens.shortcuts.label} tone="large" small><SettingsShell active="shortcuts" title="Atalhos" subtitle="Navegue entre sessões e controle o agente rapidamente pelo teclado." action="Restaurar padrão"><ShortcutsPanel content={content} /></SettingsShell></DesktopScreen>
          </div>
        </section>
      </motion.section>
    </ShowcaseScreenProvider>
  );
}
