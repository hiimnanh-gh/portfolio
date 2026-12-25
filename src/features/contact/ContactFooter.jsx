import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ChapterFlow from "@/features/page-transitions/ChapterFlow";
import RevealSection from "@/shared/motion/RevealSection";
import ScanText from "@/shared/motion/ScanText";
import Plotter from "@/features/signature-plotter/Plotter";
import {
  ContactChannelLink,
  CopyEmailButton,
  ReturnToOriginLink,
} from "./ContactAction";
import { getFooterColophon } from "@/content";
import "./contact.css";

function formatLocalTime(timezone) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  } catch {
    return "";
  }
}

export default function ContactFooter({
  lang,
  contactCopy,
  profile,
  copiedEmail,
  onCopyEmail,
  headingTag = "h2",
  showPlotterColophon = true,
}) {
  const wrapRef = useRef(null);
  const timeRef = useRef(null);
  const [revealed, setRevealed] = useState(() => headingTag === "h1");
  const [inView, setInView] = useState(() => headingTag === "h1");

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;

    let visible = false;
    let timerId = null;

    function updateClock() {
      if (timeRef.current) {
        timeRef.current.textContent = formatLocalTime(profile.timezone);
      }
    }

    function stopClock() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function syncClock() {
      stopClock();
      if (!visible || document.hidden) return;
      updateClock();
      timerId = setInterval(updateClock, 15000);
    }

    updateClock();

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) setRevealed(true);
        syncClock();
      },
      { threshold: 0 }
    );

    io.observe(node);
    document.addEventListener("visibilitychange", syncClock);

    return () => {
      stopClock();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncClock);
    };
  }, [profile.timezone]);

  const [emailUser, emailDomain] = String(profile.contact.email || "").split("@");
  const colophonNote = getFooterColophon(lang);

  return (
    <>
      <RevealSection
        id="contact"
        showRule={false}
        ariaLabelledBy="contact-heading"
        className="contact-stage scroll-mt-[var(--header-height)]"
      >
        <div
          ref={wrapRef}
          className="contact-shell"
          data-revealed={revealed ? "true" : "false"}
          data-in-view={inView ? "true" : "false"}
        >
          {/* Top Technical Registration Rule & Location / Return-to-Origin Bar */}
          <div className="contact-top-bar">
            <div className="contact-top-rule" aria-hidden="true">
              <span className="contact-top-rule-dot" />
              <span className="contact-top-rule-line" />
            </div>

            <div className="contact-meta-strip">
              <p className="contact-location tabular-nums-mono">
                <span className="contact-chapter-code">04</span>
                <span aria-hidden="true" className="contact-meta-slash">/</span>
                <span>{profile.location}</span>
                <span aria-hidden="true" className="contact-meta-dot">·</span>
                <span>{profile.utcOffset}</span>
                <time ref={timeRef} className="contact-local-time" />
              </p>

              <ReturnToOriginLink label={contactCopy.backToTopLabel} />
            </div>
          </div>

          {/* Asymmetric Editorial Contact Composition */}
          <div className="contact-grid">
            {/* Left Column — Oversized ScanText Heading & Factual Invitation */}
            <div className="contact-editorial">
              <p className="contact-kicker tabular-nums-mono">
                <span className="contact-kicker-rule" aria-hidden="true" />
                <span>{contactCopy.kicker}</span>
              </p>

              {headingTag === "h1" ? (
                <h1 id="contact-heading" className="contact-scan-title" aria-label={contactCopy.heading}>
                  <ScanText text={contactCopy.heading} />
                  <span aria-hidden="true" className="contact-period">
                    .
                  </span>
                </h1>
              ) : (
                <h2 id="contact-heading" className="contact-scan-title" aria-label={contactCopy.heading}>
                  <ScanText text={contactCopy.heading} />
                  <span aria-hidden="true" className="contact-period">
                    .
                  </span>
                </h2>
              )}

              <p className="contact-lead">{contactCopy.lead}</p>

              <ul
                className="contact-disciplines tabular-nums-mono"
                aria-label={contactCopy.areasAria}
              >
                {contactCopy.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            {/* Right Column — Approved Public Contact Channels (Email, Phone, Zalo, GitHub, Facebook) */}
            <div className="contact-channel-panel">
              <div className="contact-channel-head tabular-nums-mono">
                <span className="contact-signal-dot" aria-hidden="true" />
                <span>{contactCopy.directEmailLabel}</span>
              </div>

              <a
                href={profile.contact.emailHref}
                className="contact-email-link tabular-nums-mono"
              >
                <span className="contact-email-text">
                  {emailDomain ? (
                    <>
                      {emailUser}@<wbr />
                      {emailDomain}
                    </>
                  ) : (
                    profile.contact.email
                  )}
                </span>
                <ArrowUpRight size={20} aria-hidden="true" className="contact-email-arrow" />

                <span className="contact-email-circuit" aria-hidden="true">
                  <svg viewBox="0 0 360 10" preserveAspectRatio="none">
                    <line className="email-rail-base" x1="0" y1="5" x2="360" y2="5" />
                    <path
                      className="email-rail-active"
                      pathLength="1"
                      d="M0 5 H280 L286 2 H348 L354 5 H360"
                    />
                  </svg>
                  <span className="email-signal-pulse" />
                </span>
              </a>

              <div className="contact-cta-stack">
                <CopyEmailButton
                  copied={copiedEmail}
                  copyLabel={contactCopy.copyEmailLabel}
                  copiedLabel={contactCopy.copiedLabel}
                  onClick={onCopyEmail}
                />

                <div
                  className="contact-cta-pair"
                  role="group"
                  aria-label={contactCopy.channelsLabel}
                >
                  {profile.socialLinks.map((channel) => (
                    <ContactChannelLink
                      key={channel.id}
                      id={channel.id}
                      href={channel.href}
                      label={channel.label}
                      displayValue={channel.displayValue}
                      external={channel.external}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <ChapterFlow chapter={5} />
      <Plotter
        as={showPlotterColophon ? "footer" : "section"}
        showColophon={showPlotterColophon}
        copy={contactCopy.plotter}
        backToTopLabel={contactCopy.backToTopLabel}
        note={colophonNote}
      />
    </>
  );
}
