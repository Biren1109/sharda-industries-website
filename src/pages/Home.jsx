import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import Products from "../components/Products";
import WhyUs from "../components/WhyUs";
import { WA_LINK } from "../data";

export default function Home({ navigate }) {
  return (
    <>
      <Hero navigate={navigate} />
      <TrustStrip />
      <Products navigate={navigate} />
      <WhyUs />
      <section className="stats-section">
        <div className="wrap stats-grid">
          <div className="section-intro">
            <p className="eyebrow">Built for industry</p>
            <h2>Experience that shows up in every shipment.</h2>
          </div>
          <div className="stats">
            <div><strong>35+</strong><span>Years of experience</span></div>
            <div><strong>500+</strong><span>Global clients</span></div>
            <div><strong>20+</strong><span>Countries served</span></div>
          </div>
        </div>
      </section>
      <section className="home-cta">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">Ready when you are</p>
            <h2>Strengthen your supply chain.</h2>
            <p>Tell us what you need and our team will help you find the right material and specification.</p>
          </div>
          <div className="cta-actions">
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp">Chat on WhatsApp</a>
            <button className="btn btn-outline-light" onClick={() => navigate("/contact")}>Request a Quote</button>
          </div>
        </div>
      </section>
    </>
  );
}
