"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ShowcaseIcon } from "../SaaeShowcase/icons";
import type { ShowcaseIconName } from "../SaaeShowcase/icons";
import { saaeShowcaseModel } from "../SaaeShowcase/model";
import { useSaaeShowcaseFullViewModel } from "./viewmodel";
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

const barClasses = {
  32: s.bar32,
  36: s.bar36,
  40: s.bar40,
  44: s.bar44,
  48: s.bar48,
};

interface PhoneProps {
  label: string;
  tone?: "blue" | "light";
  children: ReactNode;
}

function Phone({ label, tone = "light", children }: PhoneProps) {
  const phone = (
    <div className={s.phone}>
      <div className={tone === "blue" ? s.statusBlue : s.statusLight}>
        <span className={tone === "blue" ? s.statusSpeakerBlue : s.statusSpeakerLight} />
      </div>
      <div className={tone === "blue" ? s.screenBlue : s.screenLight}>
        <div className={s.screenScale} aria-hidden="true">
          {children}
        </div>
      </div>
      <div className={tone === "blue" ? s.bottomBarBlue : s.bottomBarLight}>
        <span className={tone === "blue" ? s.bottomIndicatorBlue : s.bottomIndicatorLight} />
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
  { id: "home", label: "Início", icon: "home" },
  { id: "invoices", label: "Faturas", icon: "receipt" },
  { id: "services", label: "Serviços", icon: "wrench" },
  { id: "profile", label: "Perfil", icon: "person" },
] satisfies readonly { id: string; label: string; icon: ShowcaseIconName }[];

function BottomNav({ active }: { active: string }) {
  return (
    <nav className={s.bottomNav}>
      {navItems.map((item) => (
        <span
          key={item.id}
          className={item.id === active ? s.navItemActive : s.navItem}
        >
          <ShowcaseIcon name={item.icon} className={s.navIcon} />
          <span>{item.label}</span>
        </span>
      ))}
    </nav>
  );
}

function AppHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className={s.appHeader}>
      <div className={s.headerText}>
        <span className={s.headerTitle}>{title}</span>
        <span className={s.headerSubtitle}>{subtitle ?? "Matrícula 048291-7"}</span>
      </div>
      <div className={s.headerActions}>
        <span className={s.headerIconButton}>
          <ShowcaseIcon name="bell" className={s.icon} />
        </span>
        <span className={s.headerIconButton}>
          <ShowcaseIcon name="settings" className={s.icon} />
        </span>
      </div>
    </header>
  );
}

function InvoiceCard({
  invoice,
  consumption = false,
}: {
  invoice: typeof saaeShowcaseModel.invoice;
  consumption?: boolean;
}) {
  return (
    <section className={s.blueCard}>
      <div className={s.rowTop}>
        <div className={s.stack4}>
          <span className={s.bodyText}>{invoice.label}</span>
          <span className={s.labelText}>{invoice.period}</span>
        </div>
        {consumption ? (
          <span className={s.statusChipDark}>14 m³</span>
        ) : (
          <ShowcaseIcon name="calendar" className={s.mediumIcon} />
        )}
      </div>
      <div className={s.stack4}>
        <p className={s.amount}>{invoice.amount}</p>
        <p className={s.bodyText}>{invoice.dueDate}</p>
      </div>
      <div className={s.buttonGrid}>
        <span className={s.buttonWhite}>
          <ShowcaseIcon name="qr" className={s.mediumIcon} />
          <span>{invoice.primaryAction}</span>
        </span>
        <span className={s.buttonPrimary}>{invoice.secondaryAction}</span>
      </div>
    </section>
  );
}

export function SaaeShowcaseFull() {
  const { content, reduceMotion } = useSaaeShowcaseFullViewModel();
  const { home } = content;

  return (
    <ShowcaseScreenProvider project="saae">
      <motion.section
        className={s.showcase}
      aria-label="Showcase completo do aplicativo SAAE"
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={containerVariants}
    >
      <motion.header className={s.header} variants={itemVariants}>
        <Image
          src="/saae-logo.svg"
          alt="Logotipo do SAAE"
          width={215}
          height={295}
          unoptimized
          className={s.headerLogo}
        />
        <span className={s.codePreview}>
          <ShowcaseIcon name="code" className={s.smallIcon} />
          <span>Ver Prévia de Código</span>
        </span>
      </motion.header>

      <div className={s.screensGrid}>
        <Phone label={content.labels.splash} tone="blue">
          <div className={s.appPageBlue}>
            <div className={s.splashContent}>
              <Image src="/saae-logo.svg" alt="" width={215} height={295} unoptimized className={s.splashLogo} />
            </div>
          </div>
        </Phone>

        <Phone label={content.labels.auth} tone="blue">
          <div className={s.appPageBlue}>
            <header className={s.authHeader}>
              <Image src="/saae-logo.svg" alt="" width={215} height={295} unoptimized className={s.authLogo} />
              <div className={s.stack4}>
                <span className={s.authTitle}>Acesse sua conta</span>
                <span className={s.authSubtitle}>Gerencie suas faturas, consumo e serviços</span>
              </div>
            </header>
            <div className={s.authSheet}>
              <div className={s.stack16}>
                <div className={s.field}>
                  <span className={`${s.smallText} ${s.mutedText}`}>CPF ou Matrícula</span>
                  <div className={s.inputShell}>
                    <ShowcaseIcon name="person" className={s.mediumIcon} />
                    <span className={s.inputPlaceholder}>000.000.000-00 ou 048291-7</span>
                  </div>
                </div>
                <div className={s.field}>
                  <div className={s.row}>
                    <span className={`${s.smallText} ${s.mutedText}`}>Senha</span>
                    <span className={`${s.smallText} ${s.primaryText}`}>Esqueci minha senha</span>
                  </div>
                  <div className={s.inputShell}>
                    <ShowcaseIcon name="lock" className={s.mediumIcon} />
                    <span className={s.inputPlaceholder}>Digite sua senha</span>
                    <ShowcaseIcon name="eye" className={s.mediumIcon} />
                  </div>
                </div>
                <div className={s.stack8}>
                  <span className={s.buttonPrimary}>Entrar</span>
                  <span className={s.buttonSurface}>Primeiro acesso</span>
                </div>
              </div>
              <footer className={s.authFooter}>
                <span className={`${s.smallText} ${s.mutedText}`}>Precisa de ajuda para acessar?</span>
                <span className={`${s.rowStart} ${s.smallText} ${s.primaryText}`}>
                  <ShowcaseIcon name="person" className={s.smallIcon} />
                  <span>Fale com o SAAE</span>
                </span>
              </footer>
            </div>
          </div>
        </Phone>

        <Phone label={content.labels.home}>
          <div className={s.appPage}>
            <div className={s.appContent}>
              <AppHeader title={home.greeting} subtitle={home.enrollment} />
              <main className={s.stack16}>
                <InvoiceCard invoice={home.invoice} />
                <section className={s.stack8}>
                  <span className={s.sectionTitle}>{home.servicesTitle}</span>
                  <div className={s.serviceGrid}>
                    {home.services.map((service) => (
                      <div key={service.id} className={s.serviceCard}>
                        <ShowcaseIcon name={service.icon} className={s.serviceIcon} />
                        <span>{service.label}</span>
                      </div>
                    ))}
                  </div>
                </section>
                <section className={s.blueCardCompact}>
                  <div className={s.rowTop}>
                    <div>
                      <span className={s.labelText}>{home.consumption.title}</span>
                      <div className={s.smallText}>{home.consumption.unit}</div>
                    </div>
                    <span className={s.rowStart}>
                      <span className={s.labelText}>{home.consumption.action}</span>
                      <ShowcaseIcon name="chevron" className={s.smallIcon} />
                    </span>
                  </div>
                  <div className={s.chartGrid}>
                    {content.consumption.map((item) => (
                      <div key={item.month} className={s.chartItem}>
                        <span className={s.smallText}>{item.value}</span>
                        <div className={item.month === "Nov" ? s.bar40Active : barClasses[item.height]} />
                        <span className={s.smallText}>{item.month}</span>
                      </div>
                    ))}
                  </div>
                </section>
                <section className={s.stack8}>
                  <span className={s.sectionTitle}>Comunicados e Notícias</span>
                  <div className={s.stack16}>
                    {content.news.map((news, index) => (
                      <article key={news.title} className={s.newsCard}>
                        {/* shortcut: as URLs externas não entregam imagens válidas; usar assets locais quando disponíveis. */}
                        <div className={index === 0 ? s.newsImage : s.newsImageAlt}>
                          <ShowcaseIcon name={index === 0 ? "drop" : "person"} className={s.newsImageIcon} />
                        </div>
                        <div className={s.newsContent}>
                          <div className={s.row}>
                            <span className={`${s.smallText} ${s.primaryText}`}>{news.type}</span>
                            <span className={`${s.smallText} ${s.mutedText}`}>{news.date}</span>
                          </div>
                          <span className={s.sectionTitle}>{news.title}</span>
                          <p className={`${s.bodyText} ${s.mutedText}`}>{news.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </main>
            </div>
            <BottomNav active="home" />
          </div>
        </Phone>

        <Phone label={content.labels.invoices}>
          <div className={s.appPage}>
            <div className={s.appContent}>
              <AppHeader title="Faturas" />
              <main className={s.stack16}>
                <InvoiceCard invoice={home.invoice} consumption />
                <section className={s.stack8}>
                  <div className={s.row}>
                    <span className={s.sectionTitle}>Histórico de faturas</span>
                    <span className={`${s.smallText} ${s.mutedText}`}>2026</span>
                  </div>
                  <div className={s.filterRow}>
                    <span className={s.filterChipActive}>Todas</span>
                    <span className={s.filterChip}>Em aberto</span>
                    <span className={s.filterChip}>Pagas</span>
                  </div>
                  <div className={s.stack8}>
                    {content.invoices.map((invoice) => (
                      <article key={invoice.period} className={s.invoiceItem}>
                        <div className={s.stack4}>
                          <span className={`${s.labelText} ${s.serviceText}`}>{invoice.period}</span>
                          <span className={`${s.smallText} ${s.mutedText}`}>{invoice.detail}</span>
                        </div>
                        <div className={s.invoiceItemRight}>
                          <div className={s.stack4}>
                            <span className={s.sectionTitle}>{invoice.amount}</span>
                            <span className={s.statusChip}>Paga</span>
                          </div>
                          <span className={s.invoiceIconCircle}>
                            <ShowcaseIcon name="receipt" className={s.mediumIcon} />
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </main>
            </div>
            <BottomNav active="invoices" />
          </div>
        </Phone>

        <Phone label={content.labels.services}>
          <div className={s.appPage}>
            <div className={s.appContent}>
              <AppHeader title="Serviços" />
              <main className={s.stack16}>
                <section className={s.blueCard}>
                  <div className={s.rowTop}>
                    <div className={s.stack4}>
                      <span className={s.labelText}>Atendimento rápido 24h</span>
                      <p className={s.bodyText}>Registre vazamentos ou falta de água no seu endereço.</p>
                    </div>
                    <ShowcaseIcon name="person" className={s.mediumIcon} />
                  </div>
                  <span className={`${s.buttonWhite} ${s.buttonCompact}`}>
                    <ShowcaseIcon name="bell" className={s.mediumIcon} />
                    <span>Abrir chamado</span>
                  </span>
                </section>
                <section className={s.stack8}>
                  <span className={s.sectionTitle}>Solicitações</span>
                  <div className={s.serviceGrid}>
                    {content.serviceCatalog.map((service) => (
                      <div key={service.label} className={s.serviceCard}>
                        <ShowcaseIcon name={service.icon} className={s.serviceIcon} />
                        <span>{service.label}</span>
                      </div>
                    ))}
                  </div>
                </section>
                <section className={s.stack8}>
                  <div className={s.row}>
                    <span className={s.sectionTitle}>Meus protocolos</span>
                    <span className={`${s.smallText} ${s.primaryText}`}>Ver todos</span>
                  </div>
                  <article className={s.invoiceItem}>
                    <div className={s.stack4}>
                      <span className={s.labelText}>Aferição de hidrômetro</span>
                      <span className={`${s.monoText} ${s.mutedText}`}>#2026-04189</span>
                    </div>
                    <span className={s.statusChip}>Em análise</span>
                  </article>
                </section>
              </main>
            </div>
            <BottomNav active="services" />
          </div>
        </Phone>

        <Phone label={content.labels.profile}>
          <div className={s.appPage}>
            <div className={s.appContent}>
              <AppHeader title="Perfil" />
              <main className={s.stack16}>
                <section className={s.blueCard}>
                  <div className={s.rowStart}>
                    <span className={s.avatar}>{content.profile.initials}</span>
                    <div className={s.stack4}>
                      <span className={s.headerTitle}>{content.profile.name}</span>
                      <span className={s.bodyText}>{content.profile.document}</span>
                    </div>
                  </div>
                  <div className={s.stack8}>
                    <div className={s.rowStart}>
                      <ShowcaseIcon name="mail" className={s.mediumIcon} />
                      <div><div className={s.smallText}>E-mail</div><div className={s.bodyText}>{content.profile.email}</div></div>
                    </div>
                    <div className={s.rowStart}>
                      <ShowcaseIcon name="phone" className={s.mediumIcon} />
                      <div><div className={s.smallText}>Celular</div><div className={s.bodyText}>{content.profile.phone}</div></div>
                    </div>
                  </div>
                  <span className={`${s.buttonWhite} ${s.buttonCompact}`}>Alterar meus dados</span>
                </section>
                <section className={s.stack8}>
                  <div className={s.row}>
                    <span className={s.sectionTitle}>Imóvel vinculado</span>
                    <span className={`${s.smallText} ${s.primaryText}`}>Trocar matrícula</span>
                  </div>
                  <div className={s.invoiceItem}>
                    <ShowcaseIcon name="location" className={s.serviceIcon} />
                    <div className={s.stack4}>
                      <span className={s.labelText}>{content.profile.address}</span>
                      <span className={`${s.smallText} ${s.mutedText}`}>{content.profile.meter}</span>
                    </div>
                  </div>
                </section>
                <section className={s.stack8}>
                  <span className={s.sectionTitle}>Conta e preferências</span>
                  <div className={s.preferenceList}>
                    <div className={s.preferenceItem}>
                      <span className={s.preferenceLeading}><ShowcaseIcon name="mail" className={s.preferenceIcon} /><span className={s.labelText}>Fatura digital</span></span>
                      <span className={s.statusChip}>Ativada</span>
                    </div>
                    <div className={s.preferenceItem}>
                      <span className={s.preferenceLeading}><ShowcaseIcon name="bell" className={s.preferenceIcon} /><span className={s.labelText}>Alertas de vencimento</span></span>
                      <span className={s.statusChip}>Ativada</span>
                    </div>
                    <div className={s.preferenceItem}>
                      <span className={s.preferenceLeading}><ShowcaseIcon name="lock" className={s.preferenceIcon} /><span className={s.labelText}>Alterar senha</span></span>
                      <ShowcaseIcon name="chevron" className={s.mediumIcon} />
                    </div>
                  </div>
                </section>
                <span className={s.logoutButton}><ShowcaseIcon name="logout" className={s.mediumIcon} />Sair da conta</span>
              </main>
            </div>
            <BottomNav active="profile" />
          </div>
        </Phone>

        <Phone label={content.labels.support}>
          <div className={s.appPage}>
            <div className={s.appContentGrow}>
              <header className={s.contextHeader}>
                <ShowcaseIcon name="back" className={s.icon} />
                <span className={s.headerTitle}>Atendimento Online</span>
              </header>
              <main className={s.stack16}>
                <span className={s.chatProtocol}>Hoje • Protocolo #2026-8419</span>
                {content.chat.map((message, index) => (
                  <div key={index} className={message.from === "user" ? s.chatMessageRowUser : s.chatMessageRow}>
                    <div className={message.from === "user" ? s.chatBubbleUser : s.chatBubble}>
                      {message.from === "saae" ? <span className={`${s.smallText} ${s.primaryText}`}>SAAE</span> : null}
                      <p className={s.bodyText}>{message.text}</p>
                      <span className={s.chatTime}>{message.time}{message.from === "user" ? " ✓✓" : ""}</span>
                    </div>
                  </div>
                ))}
              </main>
              <div className={s.quickReplyColumn}>
                {content.quickReplies.map((reply) => <span key={reply} className={s.quickReply}>{reply}</span>)}
              </div>
            </div>
            <footer className={s.chatComposer}>
              <div className={s.chatInput}>
                <ShowcaseIcon name="attach" className={s.icon} />
                <span>Digite sua mensagem...</span>
              </div>
              <span className={s.chatSend}><ShowcaseIcon name="send" className={s.mediumIcon} /></span>
            </footer>
          </div>
        </Phone>

        <Phone label={content.labels.settings}>
          <div className={`${s.appPage} ${s.appContent}`}>
            <header className={s.contextHeader}>
              <ShowcaseIcon name="back" className={s.icon} />
              <span className={s.headerTitle}>Configurações</span>
            </header>
            <main className={s.stack16}>
              <section className={s.stack8}>
                <span className={s.sectionTitle}>Notificações</span>
                <div className={s.preferenceList}>
                  {content.notificationSettings.map((setting) => (
                    <div key={setting.title} className={s.preferenceItem}>
                      <span className={s.preferenceLeading}>
                        <ShowcaseIcon name={setting.icon} className={s.preferenceIcon} />
                        <span><span className={s.labelText}>{setting.title}</span><div className={`${s.smallText} ${s.mutedText}`}>{setting.description}</div></span>
                      </span>
                      <span className={setting.enabled ? s.toggleOn : s.toggleOff}><span className={s.toggleKnob} /></span>
                    </div>
                  ))}
                </div>
              </section>
              <section className={s.stack8}>
                <span className={s.sectionTitle}>Segurança e aparência</span>
                <div className={s.preferenceList}>
                  <div className={s.preferenceItem}>
                    <span className={s.preferenceLeading}><ShowcaseIcon name="lock" className={s.preferenceIcon} /><span className={s.labelText}>Entrar com biometria</span></span>
                    <span className={s.toggleOn}><span className={s.toggleKnob} /></span>
                  </div>
                  <div className={s.preferenceItem}>
                    <span className={s.preferenceLeading}><ShowcaseIcon name="lock" className={s.preferenceIcon} /><span className={s.labelText}>Alterar senha</span></span>
                    <ShowcaseIcon name="chevron" className={s.mediumIcon} />
                  </div>
                  <div className={s.preferenceItem}>
                    <span className={s.preferenceLeading}><ShowcaseIcon name="moon" className={s.preferenceIcon} /><span><span className={s.labelText}>Modo escuro</span><div className={`${s.smallText} ${s.mutedText}`}>Use tons escuros para conforto visual</div></span></span>
                    <span className={s.toggleOff}><span className={s.toggleKnob} /></span>
                  </div>
                </div>
              </section>
              <section className={s.stack8}>
                <span className={s.sectionTitle}>Sobre o SAAE Mobile</span>
                <div className={s.preferenceList}>
                  <div className={s.preferenceItem}><span className={s.preferenceLeading}><ShowcaseIcon name="document" className={s.preferenceIcon} /><span className={s.labelText}>Termos de uso</span></span><ShowcaseIcon name="chevron" className={s.mediumIcon} /></div>
                  <div className={s.preferenceItem}><span className={s.preferenceLeading}><ShowcaseIcon name="document" className={s.preferenceIcon} /><span className={s.labelText}>Política de privacidade</span></span><ShowcaseIcon name="chevron" className={s.mediumIcon} /></div>
                  <div className={s.preferenceItem}><span className={s.preferenceLeading}><ShowcaseIcon name="info" className={s.preferenceIcon} /><span className={s.labelText}>Versão do aplicativo</span></span><span className={`${s.monoText} ${s.mutedText}`}>v2.4.0</span></div>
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
