import { Check, Copy, ArrowUpRight, GitBranch, MessageCircle, Phone, Share2 } from "lucide-react";
import ChapterFlow from "@/features/page-transitions/ChapterFlow";
import Plotter from "@/features/signature-plotter/Plotter";
import ContactAction from "./ContactAction";
import "./contact.css";

const channelIcons = { github: GitBranch, zalo: MessageCircle, phone: Phone, facebook: Share2 };

export default function ContactFooter({ profile, copy, copied, onCopy }) {
  const { contact } = profile;
  const [user, domain] = contact.email.split("@");
  return (
    <>
      <section className="contact-desk" aria-labelledby="contact-heading">
        <header>
          <p className="desk-label">{copy.kicker} / {profile.city}</p>
          <h1 id="contact-heading">{copy.hello} <em>{copy.together}</em></h1>
          <p className="desk-lead">{copy.lead}</p>
          <div className="desk-email">
            <a href={contact.emailHref}>{user}@<wbr />{domain}</a>
            <button type="button" onClick={onCopy}
              aria-label={copied ? copy.copiedLabel : copy.copyEmailLabel}
              title={copied ? copy.copiedLabel : copy.copyEmailLabel}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <ul className="desk-channels" aria-label={copy.channelsLabel}>
            {profile.socialLinks.map(channel => {
              const Icon = channelIcons[channel.id];
              return (
                <li key={channel.id}>
                  <a href={channel.href} target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}>
                    <Icon size={17} aria-hidden="true" />
                    {channel.id === "phone" ? channel.displayValue : channel.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </header>
        <ContactAction copy={copy} profile={profile} />
      </section>
      <ChapterFlow chapter={5} />
      <Plotter as="section" showColophon={false} copy={copy.plotter} />
    </>
  );
}
