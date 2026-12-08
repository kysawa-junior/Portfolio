"use client";

import { motion } from "motion/react";
import { DalenCurrency, DalenIcon, DalenMark } from "./icons";
import { useDalenShowcaseViewModel } from "./viewmodel";
import {
  showcase,
  logoSide,
  logoMark,
  phoneSide,
  phone,
  statusBar,
  speaker,
  screen,
  topHeader,
  accountInfo,
  accountLabel,
  greeting,
  headerActions,
  headerAction,
  headerIcon,
  notificationDot,
  mainContent,
  balanceCard,
  balanceHeader,
  balanceLabelGroup,
  balanceMark,
  mutedLabel,
  addressBadge,
  addressText,
  copyIcon,
  balanceContent,
  balanceAmount,
  balanceCurrency,
  fiatRow,
  bodySmall,
  changeBadge,
  balanceActions,
  sendAction,
  receiveAction,
  actionIcon,
  quickActions,
  quickAction,
  quickActionCircle,
  quickActionIcon,
  quickActionLabel,
  creditSection,
  sectionHeader,
  sectionTitle,
  sectionAction,
  sectionActionIcon,
  cardsCard,
  cardInfo,
  creditCardIconCircle,
  creditCardIcon,
  cardTextGroup,
  cardTitle,
  cardDescription,
  cardChevron,
  invoiceCard,
  invoiceHeader,
  statusBadge,
  invoiceAmountGroup,
  invoiceAmount,
  invoiceCurrency,
  invoiceFooter,
  availableLimit,
  availableCurrency,
  closingDate,
} from "./style.css";

export function DalenShowcase() {
  const { content, reduceMotion } = useDalenShowcaseViewModel();
  const { balance, credit } = content;

  return (
    <div
      className={showcase}
      role="img"
      aria-label="Prévia da tela inicial da carteira Dalen"
    >
      <motion.div
        className={logoSide}
        data-reveal
        initial={reduceMotion ? false : { opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <DalenMark className={logoMark} />
      </motion.div>

      <motion.div
        className={phoneSide}
        data-reveal
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.65,
          delay: reduceMotion ? 0 : 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className={phone}>
          <div className={statusBar}>
            <span className={speaker} />
          </div>

          <div className={screen}>
            <header className={topHeader}>
              <div className={accountInfo}>
                <span className={accountLabel}>{content.accountLabel}</span>
                <span className={greeting}>{content.greeting}</span>
              </div>
              <div className={headerActions}>
                <span className={headerAction}>
                  <DalenIcon name="eye" className={headerIcon} />
                </span>
                <span className={headerAction}>
                  <DalenIcon name="bell" className={headerIcon} />
                  <span className={notificationDot} />
                </span>
              </div>
            </header>

            <div className={mainContent}>
              <article className={balanceCard}>
                <header className={balanceHeader}>
                  <div className={balanceLabelGroup}>
                    <DalenMark className={balanceMark} />
                    <span className={mutedLabel}>{balance.label}</span>
                  </div>
                  <span className={addressBadge}>
                    <span className={addressText}>{balance.address}</span>
                    <DalenIcon name="copy" className={copyIcon} />
                  </span>
                </header>

                <div className={balanceContent}>
                  <p className={balanceAmount}>
                    <DalenCurrency className={balanceCurrency} />
                    {balance.amount}
                  </p>
                  <div className={fiatRow}>
                    <p className={bodySmall}>{balance.fiat}</p>
                    <span className={changeBadge}>{balance.change}</span>
                  </div>
                </div>

                <footer className={balanceActions}>
                  <span className={sendAction}>
                    <DalenIcon name="arrowUp" className={actionIcon} />
                    <span>{balance.send}</span>
                  </span>
                  <span className={receiveAction}>
                    <DalenIcon name="arrowDown" className={actionIcon} />
                    <span>{balance.receive}</span>
                  </span>
                </footer>
              </article>

              <section className={quickActions} aria-label="Ações rápidas">
                {content.quickActions.map((action) => (
                  <div key={action.id} className={quickAction}>
                    <span className={quickActionCircle}>
                      <DalenIcon name={action.icon} className={quickActionIcon} />
                    </span>
                    <span className={quickActionLabel}>{action.label}</span>
                  </div>
                ))}
              </section>

              <section className={creditSection}>
                <div className={sectionHeader}>
                  <span className={sectionTitle}>{credit.title}</span>
                  <span className={sectionAction}>
                    <span>{credit.action}</span>
                    <DalenIcon name="chevron" className={sectionActionIcon} />
                  </span>
                </div>

                <div className={cardsCard}>
                  <div className={cardInfo}>
                    <span className={creditCardIconCircle}>
                      <DalenIcon name="card" className={creditCardIcon} />
                    </span>
                    <div className={cardTextGroup}>
                      <span className={cardTitle}>{credit.cardsTitle}</span>
                      <span className={cardDescription}>
                        {credit.cardsDescription}
                      </span>
                    </div>
                  </div>
                  <DalenIcon name="chevron" className={cardChevron} />
                </div>

                <div className={invoiceCard}>
                  <div className={invoiceHeader}>
                    <span className={mutedLabel}>{credit.invoiceLabel}</span>
                    <span className={statusBadge}>{credit.invoiceStatus}</span>
                  </div>
                  <div className={invoiceAmountGroup}>
                    <p className={invoiceAmount}>
                      <DalenCurrency className={invoiceCurrency} />
                      {credit.invoiceAmount}
                    </p>
                    <span className={bodySmall}>{credit.invoiceFiat}</span>
                  </div>
                  <div className={invoiceFooter}>
                    <span className={availableLimit}>
                      {credit.availableLabel}
                      <DalenCurrency className={availableCurrency} />
                      {credit.availableAmount}
                    </span>
                    <span className={closingDate}>{credit.closingDate}</span>
                  </div>
                </div>
              </section>

              <section className={creditSection}>
                <div className={sectionHeader}>
                  <span className={sectionTitle}>{content.statement.title}</span>
                  <span className={sectionAction}>
                    <span>{content.statement.action}</span>
                    <DalenIcon name="chevron" className={sectionActionIcon} />
                  </span>
                </div>
              </section>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
