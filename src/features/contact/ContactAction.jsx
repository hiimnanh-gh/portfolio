import { useRef, useState } from "react";
import { useToastActions } from "@/shared/contexts/toastContext";
import { Copy, Send, BriefcaseBusiness, CodeXml, GraduationCap, Cpu } from "lucide-react";

const topics = { job: BriefcaseBusiness, web: CodeXml, teaching: GraduationCap, lab: Cpu };

function Postmark({ icon: Icon }) {
  return (
    <div className="letter-postmark" aria-hidden="true">
      <svg viewBox="0 0 100 58" fill="none" stroke="currentColor">
        {[12, 20, 28, 36, 44].map(y =>
          <path key={y} d={`M0 ${y}q10-6 20 0t20 0t20 0t20 0t20 0`} />
        )}
      </svg>
      <span><Icon strokeWidth={1.45} size={29} />VN</span>
    </div>
  );
}

export default function ContactAction({ copy, profile }) {
  const [topic, setTopic] = useState("job");
  const [drafts, setDrafts] = useState({});
  const { showToast } = useToastActions();
  const messageRef = useRef(null);
  const selected = copy.topics[topic];
  const body = drafts[topic] ?? selected.body;
  const params = new URLSearchParams({
    subject: selected.subject,
    body: body.replace(/\r?\n/g, "\r\n"),
  }).toString().replaceAll("+", "%20");

  async function copyBody() {
    try {
      await navigator.clipboard.writeText(body);
      showToast(copy.bodyCopied);
    } catch {
      messageRef.current?.select();
      showToast(copy.manualCopy);
    }
  }

  return (
    <section className="desk-letter" aria-labelledby="letter-title">
      <div className="letter-address">
        <div>
          <h2 id="letter-title">{copy.draft}</h2>
          <p>{copy.to} {profile.fullName}</p>
        </div>
        <Postmark key={topic} icon={topics[topic]} />
      </div>
      <div className="letter-topics" role="group" aria-label={copy.areasAria}>
        {Object.keys(topics).map(id => (
          <button key={id} type="button" aria-pressed={topic === id}
            onClick={() => setTopic(id)}>{copy.topics[id].label}</button>
        ))}
      </div>
      <p className="letter-subject" aria-live="polite">{selected.subject}</p>
      <label className="letter-body">
        <span className="sr-only">{copy.message}</span>
        <textarea ref={messageRef} value={body} maxLength={450} rows={5} autoComplete="off"
          onChange={event => setDrafts({ ...drafts, [topic]: event.target.value })} />
      </label>
      <div className="letter-end">
        <span>{body.length} / 450</span>
        <button type="button" onClick={copyBody} disabled={!body}
          title={copy.copyBody} aria-label={copy.copyBody}><Copy size={17} /></button>
        <a href={profile.contact.emailHref + "?" + params}>
          {copy.openMail}<Send size={17} aria-hidden="true" />
        </a>
      </div>
      <p className="letter-help">{copy.review}</p>
    </section>
  );
}
