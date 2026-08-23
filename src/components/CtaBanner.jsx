import { WA_LINK, PHONE_TEL, PHONE_DISPLAY } from "../data";

export default function CtaBanner() {
  return (
    <section className="cta-banner" id="contact">
      <div className="wrap cta-content">
        <p className="eyebrow eyebrow-light">Get In Touch</p>
        <h2 className="cta-title">Let's build something stronger.</h2>
        <p className="light-p">
          Send your requirement on WhatsApp and get a quote — no long forms,
          no waiting on hold.
        </p>
        <div className="cta-actions">
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-brass">
            Enquire on WhatsApp
          </a>
          <a href={`tel:${PHONE_TEL}`} className="btn btn-ghost-light">
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
