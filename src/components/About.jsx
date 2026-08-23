import { PHONE_TEL, PHONE_DISPLAY, EMAIL, ADDRESS } from "../data";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="lead-line">
            Your trusted partner for industrial, construction &amp; textile needs.
          </p>
          <p>
            Sharda Industries delivers a wide range of high-quality industrial
            materials with reliable service and competitive prices —
            manufactured to serve businesses that need consistency they can
            build on, shipment after shipment.
          </p>
          <p className="signoff">Together, we build a stronger tomorrow.</p>
        </div>
        <div className="loc-card">
          <div className="loc-block">
            <div className="loc-label">Manufacturing Unit</div>
            <div className="loc-value">{ADDRESS}</div>
          </div>
          <div className="loc-block">
            <div className="loc-label">Phone</div>
            <div className="loc-value">
              <a href={`tel:${PHONE_TEL}`}>+91 {PHONE_DISPLAY}</a>
            </div>
          </div>
          <div className="loc-block">
            <div className="loc-label">Email</div>
            <div className="loc-value">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
