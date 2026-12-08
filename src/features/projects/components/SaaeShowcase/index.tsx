"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ShowcaseIcon } from "./icons";
import { useSaaeShowcaseViewModel } from "./viewmodel";
import {
  showcase,
  logoSide,
  logo,
  phoneSide,
  phone,
  statusBar,
  speaker,
  screen,
  screenContent,
  header,
  userInfo,
  greeting,
  enrollment,
  headerActions,
  headerAction,
  headerIcon,
  invoice,
  invoiceTop,
  invoicePeriodGroup,
  invoiceLabel,
  invoicePeriod,
  invoiceCalendar,
  invoiceValueGroup,
  invoiceAmount,
  invoiceDue,
  invoiceActions,
  payInvoiceButton,
  duplicateInvoiceButton,
  payIcon,
  services,
  servicesTitle,
  serviceGrid,
  serviceCard,
  serviceIcon,
  serviceLabel,
  consumption,
  consumptionHeader,
  consumptionTitleGroup,
  consumptionTitle,
  consumptionUnit,
  consumptionDetails,
  consumptionChevron,
} from "./style.css";

export function SaaeShowcase() {
  const { content, reduceMotion } = useSaaeShowcaseViewModel();
  const { invoice: invoiceContent } = content;

  return (
    <div
      className={showcase}
      role="img"
      aria-label="Prévia da tela inicial do aplicativo SAAE"
    >
      <motion.div
        className={logoSide}
        data-reveal
        initial={reduceMotion ? false : { opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/saae-logo.svg"
          alt=""
          width={215}
          height={295}
          unoptimized
          className={logo}
        />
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
            <div className={screenContent}>
              <header className={header}>
                <div className={userInfo}>
                  <span className={greeting}>{content.greeting}</span>
                  <span className={enrollment}>{content.enrollment}</span>
                </div>
                <div className={headerActions}>
                  <span className={headerAction}>
                    <ShowcaseIcon name="bell" className={headerIcon} />
                  </span>
                  <span className={headerAction}>
                    <ShowcaseIcon name="settings" className={headerIcon} />
                  </span>
                </div>
              </header>

              <section className={invoice}>
                <div className={invoiceTop}>
                  <div className={invoicePeriodGroup}>
                    <span className={invoiceLabel}>{invoiceContent.label}</span>
                    <span className={invoicePeriod}>{invoiceContent.period}</span>
                  </div>
                  <ShowcaseIcon name="calendar" className={invoiceCalendar} />
                </div>

                <div className={invoiceValueGroup}>
                  <p className={invoiceAmount}>{invoiceContent.amount}</p>
                  <p className={invoiceDue}>{invoiceContent.dueDate}</p>
                </div>

                <div className={invoiceActions}>
                  <span className={payInvoiceButton}>
                    <ShowcaseIcon name="qr" className={payIcon} />
                    <span>{invoiceContent.primaryAction}</span>
                  </span>
                  <span className={duplicateInvoiceButton}>
                    {invoiceContent.secondaryAction}
                  </span>
                </div>
              </section>

              <section className={services}>
                <span className={servicesTitle}>{content.servicesTitle}</span>
                <div className={serviceGrid}>
                  {content.services.map((service) => (
                    <div key={service.id} className={serviceCard}>
                      <ShowcaseIcon name={service.icon} className={serviceIcon} />
                      <span className={serviceLabel}>{service.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className={consumption}>
                <div className={consumptionHeader}>
                  <div className={consumptionTitleGroup}>
                    <span className={consumptionTitle}>
                      {content.consumption.title}
                    </span>
                    <span className={consumptionUnit}>
                      {content.consumption.unit}
                    </span>
                  </div>
                  <span className={consumptionDetails}>
                    <span>{content.consumption.action}</span>
                    <ShowcaseIcon name="chevron" className={consumptionChevron} />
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
