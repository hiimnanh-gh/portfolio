import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { SectionLink } from "./Navbar";
import ChapterFlow from "./ChapterFlow";
import RevealSection from "./RevealSection";
import Plotter from "./Plotter";

export default function ContactFooter({
  contact,
  profileMeta,
  lang,
  copiedEmail,
  onCopyEmail,
}) {
  const cvPath = `/${profileMeta.cvFileName}`;

  return (
    <>
      <RevealSection
        id="contact"
        showRule={false}
        ariaLabelledBy="contact-heading"
        className="scroll-mt-[68px] py-12 sm:py-16 lg:py-20"
      >
        <div className="return-line">
          <span>{profileMeta.location[lang]} / UTC+7</span>
          <SectionLink href="#hero">{lang === "vi" ? "Về đầu trang" : "Back to top"} ↑</SectionLink>
        </div>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column — Editorial Invitation */}
          <div className="min-w-0 lg:col-span-7">
            <h2
              id="contact-heading"
              className="font-sans text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink-primary text-balance"
            >
              {contact.heading}
              <span
                aria-hidden="true"
                className="font-serif italic font-medium text-blueprint"
              >
                .
              </span>
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              {contact.lead}
            </p>
          </div>

          {/* Right Column — High-Contrast Tactile Action Sheet */}
          <div className="min-w-0 lg:col-span-5">
            <div className="contact-actions rounded-studio-md border border-hairline bg-sheet p-5 sm:p-6">
              <a
                href={`mailto:${profileMeta.email}`}
                className="tabular-nums-mono block break-words text-base font-medium text-blueprint underline decoration-blueprint/40 underline-offset-4 transition-colors hover:text-blueprint-hover hover:decoration-blueprint [overflow-wrap:anywhere] sm:text-lg"
              >
                {profileMeta.email}
              </a>

              <div className="mt-5 flex flex-col gap-3 text-sm">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn-primary min-h-[44px] w-full"
                >
                  <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                    <Copy
                      size={16}
                      className={`absolute inset-0 transition-[transform,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none ${
                        copiedEmail ? "scale-75 opacity-0" : "scale-100 opacity-100"
                      }`}
                    />
                    <Check
                      size={16}
                      className={`absolute inset-0 transition-[transform,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none ${
                        copiedEmail ? "scale-100 opacity-100" : "scale-75 opacity-0"
                      }`}
                    />
                  </span>
                  <span>{copiedEmail ? contact.copiedLabel : contact.copyEmailLabel}</span>
                </button>

                <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                  <a href={cvPath} download className="btn-secondary min-h-[44px]">
                    <Download size={16} aria-hidden="true" />
                    <span>{contact.downloadCvLabel}</span>
                  </a>
                  <a
                    href={profileMeta.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary min-h-[44px]"
                  >
                    <span>{contact.githubLabel}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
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
