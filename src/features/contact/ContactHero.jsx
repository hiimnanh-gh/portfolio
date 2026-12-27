import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  GitBranch,
  Mail,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import HanoiClock from "@/features/footer/HanoiClock";

const SOCIAL_ICONS = {
  github: GitBranch,
  zalo: MessageCircle,
  facebook: Share2,
};

/**
 * Contact Hero Left Column + Direct Public Channels.
 * Surfaces immediate availability, Hanoi local clock (UTC+7), and all 5 owner-approved
 * contact channels (Email, Phone, Zalo, GitHub, Facebook) with independent accessible copy controls.
 */
export default function ContactHero({
  lang,
  copy,
  profile,
  clipboard,
}) {
  const { contact } = profile;
  const [emailUser, emailDomain] = contact.email.split("@");
  const externalChannels = profile.socialLinks.filter((ch) => ch.id !== "phone");

  const emailCopied = clipboard.copiedKey === "email";
  const phoneCopied = clipboard.copiedKey === "phone";

  return (
    <header className="ct-hero-copy">
      <div className="ct-availability-bar tabular-nums-mono">
        <span className="ct-avail-pill">
          <span className="ct-avail-dot" aria-hidden="true" />
          <span>{copy.availabilityLabel}</span>
        </span>
      </div>

      <p className="ct-kicker tabular-nums-mono">
        {copy.kicker} · {copy.locationLabel}
      </p>

      <h1 id="contact-heading" className="ct-heading">
        <span>{copy.headingLine1}</span>
        <em className="ct-heading-italic">{copy.headingLine2}</em>
      </h1>

      <p className="ct-intro">{copy.intro}</p>

      {/* Isolated Hanoi Local Time */}
      <div className="ct-clock-row tabular-nums-mono">
        <Clock size={14} aria-hidden="true" />
        <span>{copy.clockPrefix}:</span>
        <HanoiClock lang={lang} />
      </div>

      {/* Direct Public Contact Channels */}
      <div className="ct-channels" aria-label={copy.directChannelsAria}>
        {/* 01. Email */}
        <div className="ct-channel-row ct-channel-row--featured">
          <div className="ct-channel-info">
            <span className="ct-channel-tag tabular-nums-mono">01 / {copy.emailLabel}</span>
            <a href={contact.emailHref} className="ct-channel-primary">
              <Mail size={17} aria-hidden="true" />
              <span>
                {emailUser}@<wbr />
                {emailDomain}
              </span>
            </a>
          </div>
          <button
            type="button"
            className="ct-copy-btn"
            aria-label={emailCopied ? copy.copiedEmail : copy.copyEmail}
            title={emailCopied ? copy.copiedEmail : copy.copyEmail}
            data-copied={emailCopied ? "true" : "false"}
            onClick={() =>
              clipboard.copyText({
                key: "email",
                text: contact.email,
                successMessage: copy.copiedEmail,
                failureMessage: copy.copyFailed,
              })
            }
          >
            {emailCopied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          </button>
        </div>

        {/* 02. Phone */}
        <div className="ct-channel-row">
          <div className="ct-channel-info">
            <span className="ct-channel-tag tabular-nums-mono">02 / {copy.phoneLabel}</span>
            <a href={contact.phoneHref} className="ct-channel-link tabular-nums-mono">
              <Phone size={16} aria-hidden="true" />
              <span>{contact.phoneDisplay}</span>
              <span className="ct-phone-intl">(+84 934 510 350)</span>
            </a>
          </div>
          <button
            type="button"
            className="ct-copy-btn"
            aria-label={phoneCopied ? copy.copiedPhone : copy.copyPhone}
            title={phoneCopied ? copy.copiedPhone : copy.copyPhone}
            data-copied={phoneCopied ? "true" : "false"}
            onClick={() =>
              clipboard.copyText({
                key: "phone",
                text: contact.phoneDisplay,
                successMessage: copy.copiedPhone,
                failureMessage: copy.copyFailed,
              })
            }
          >
            {phoneCopied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          </button>
        </div>

        {/* 03–05. Zalo, GitHub, Facebook */}
        <ul className="ct-social-grid">
          {externalChannels.map((channel, idx) => {
            const Icon = SOCIAL_ICONS[channel.id] ?? Share2;
            const code = String(idx + 3).padStart(2, "0");
            return (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-social-link"
                >
                  <span className="ct-social-top tabular-nums-mono">
                    <span>{code}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                  <span className="ct-social-name">
                    <Icon size={16} aria-hidden="true" />
                    <span>{channel.label}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Polite accessible live region for clipboard confirmations & fallbacks */}
      <p
        className="ct-copy-status tabular-nums-mono"
        role="status"
        aria-live="polite"
        data-type={clipboard.status.type}
      >
        {clipboard.status.message}
      </p>
    </header>
  );
}
