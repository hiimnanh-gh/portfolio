import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ChapterFlow from "@/features/page-transitions/ChapterFlow";
import RevealSection from "@/shared/motion/RevealSection";
import ScanText from "@/shared/motion/ScanText";
import Plotter from "@/features/signature-plotter/Plotter";
import {
  CopyEmailButton,
  DownloadCvButton,
  GithubSourceButton,
  ReturnToOriginLink,
} from "./ContactAction";
import "./contact.css";

function formatHanoiTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  } catch {
    return "";
  }
}

export default function ContactFooter({
  contact,
  profileMeta,
  lang,
  copiedEmail,
  onCopyEmail,
}) {
  const vi = lang === "vi";
  const cvPath = `/${profileMeta.cvFileName}`;

  const wrapRef = useRef(null);
  const timeRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [inView, setInView] = useState(false);

  // Viewport reveal + offscreen/hidden-tab suspension for lightweight Hanoi clock
  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;

    let visible = false;
    let timerId = null;

    function updateClock() {
      if (timeRef.current) {
        timeRef.current.textContent = formatHanoiTime();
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
      { threshold: 0.08 }
    );

    io.observe(node);
    document.addEventListener("visibilitychange", syncClock);

    return () => {
      stopClock();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncClock);
    };
  }, []);

  // Split email at "@" strictly for clean responsive break hint without altering real copy
  const [emailUser, emailDomain] = String(profileMeta.email || "").split("@");

  return (
    <>
      <RevealSection
        id="contact"
        showRule={false}
        ariaLabelledBy="contact-heading"
        className="contact-stage scroll-mt-[68px]"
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
                <span>{profileMeta.location[lang]}</span>
                <span aria-hidden="true" className="contact-meta-dot">·</span>
                <span>UTC+7</span>
                <time ref={timeRef} className="contact-local-time" />
              </p>

              <ReturnToOriginLink label={vi ? "Về đầu trang" : "Back to top"} />
            </div>
          </div>

          {/* Asymmetric Editorial Contact Composition */}
          <div className="contact-grid">
            {/* Left Column — Oversized ScanText Heading & Factual Invitation */}
            <div className="contact-editorial">
              <p className="contact-kicker tabular-nums-mono">
                <span className="contact-kicker-rule" aria-hidden="true" />
                <span>{vi ? "KẾT NỐI TRỰC TIẾP" : "THE FINAL CONNECTION"}</span>
              </p>

              <h2 id="contact-heading" className="contact-scan-title" aria-label={contact.heading}>
                <ScanText text={contact.heading} />
                <span aria-hidden="true" className="contact-period">
                  .
                </span>
              </h2>

              <p className="contact-lead">{contact.lead}</p>

              <ul
                className="contact-disciplines tabular-nums-mono"
                aria-label={vi ? "Lĩnh vực trao đổi" : "Areas of focus"}
              >
                <li>{vi ? "Kỹ thuật phần mềm" : "Software engineering"}</li>
                <li>{vi ? "Hệ nhúng STM32" : "Embedded systems"}</li>
                <li>{vi ? "Giáo dục Robotics" : "Robotics education"}</li>
              </ul>
            </div>

            {/* Right Column — Direct Email Signal & Tactile Conversion Actions */}
            <div className="contact-channel-panel">
              <div className="contact-channel-head tabular-nums-mono">
                <span className="contact-signal-dot" aria-hidden="true" />
                <span>{vi ? "EMAIL CHÍNH THỨC" : "DIRECT EMAIL"}</span>
              </div>

              {/* Primary Selectable Email Link with Electrical Signal Hover */}
              <a
                href={`mailto:${profileMeta.email}`}
                className="contact-email-link tabular-nums-mono"
              >
                <span className="contact-email-text">
                  {emailDomain ? (
                    <>
                      {emailUser}@<wbr />
                      {emailDomain}
                    </>
                  ) : (
                    profileMeta.email
                  )}
                </span>
                <ArrowUpRight size={20} aria-hidden="true" className="contact-email-arrow" />

                <span className="contact-email-circuit" aria-hidden="true">
                  <svg viewBox="0 0 360 10" preserveAspectRatio="none">
                    <line
                      className="email-rail-base"
                      x1="0"
                      y1="5"
                      x2="360"
                      y2="5"
                    />
                    <path
                      className="email-rail-active"
                      pathLength="1"
                      d="M0 5 H280 L286 2 H348 L354 5 H360"
                    />
                  </svg>
                  <span className="email-signal-pulse" />
                </span>
              </a>

              {/* Action Controls — Copy Email, Download CV, GitHub */}
              <div className="contact-cta-stack">
                <CopyEmailButton
                  copied={copiedEmail}
                  copyLabel={contact.copyEmailLabel}
                  copiedLabel={contact.copiedLabel}
                  onClick={onCopyEmail}
                />

                <div className="contact-cta-pair">
                  <DownloadCvButton href={cvPath} label={contact.downloadCvLabel} />
                  <GithubSourceButton
                    href={profileMeta.githubUrl}
                    label={contact.githubLabel}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <ChapterFlow chapter={5} />
      <Plotter lang={lang} note={contact.footerNote} />
    </>
  );
}
