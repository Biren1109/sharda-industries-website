import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import Products from "../components/Products";
import WhyUs from "../components/WhyUs";
import { WA_LINK, CERTIFICATIONS, MEMBERSHIPS, GALLERY } from "../data";
import spools from "../assets/products/spools.jpg";
import granules from "../assets/products/granules.jpg";
import ppwoven from "../assets/products/ppwoven.jpg";
import twine from "../assets/products/twine.jpg";
import rope from "../assets/products/rope.jpg";
import hdpe from "../assets/products/hdpe.jpg";

const images = { spools, granules, ppwoven, twine, rope, hdpe };

const GLANCE = [
  { href: "/about", label: "About Us", icon: "＋" },
  { href: "/infrastructure", label: "Infrastructure", icon: "◌" },
  { href: "/vision-mission", label: "Vision & Mission", icon: "✦" },
  { href: "/quality-policy", label: "Quality Policy", icon: "↗" },
  { href: "/sustainability-initiatives", label: "Sustainability Initiatives", icon: "◌" },
  { href: "/exports", label: "Exports", icon: "✦" },
];

export default function Home({ navigate }) {
  return (
    <>
      <Hero navigate={navigate} />
      <TrustStrip />
      <Products navigate={navigate} />
      <WhyUs />

      <section className="glance-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Sharda@Glance</p>
              <h2>Get to know us a little better.</h2>
            </div>
          </div>
          <div className="glance-grid">
            {GLANCE.map((g) => (
              <button className="glance-card" key={g.href} onClick={() => navigate(g.href)}>
                <span className="glance-icon">{g.icon}</span>
                <span>{g.label}</span>
                <span className="glance-arrow">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-preview">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Showcase</p>
              <h2>A look at our products.</h2>
            </div>
            <button className="text-link" onClick={() => navigate("/gallery")}>View photo gallery <span>→</span></button>
          </div>
          <div className="gallery-strip">
            {GALLERY.slice(0, 6).map((g) => (
              <button className="gallery-strip-item" key={g.title} onClick={() => navigate("/gallery")}>
                <img src={images[g.image]} alt={g.title} />
                <span>{g.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="credentials-section">
        <div className="wrap credentials-grid">
          <div>
            <p className="eyebrow">Certification</p>
            <div className="credential-list">
              {CERTIFICATIONS.map((c) => (
                <div className="credential-item" key={c.name}>
                  <strong>{c.name}</strong>
                  <small>{c.note}</small>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Memberships</p>
            <div className="credential-list">
              {MEMBERSHIPS.map((m) => (
                <div className="credential-item" key={m.name}>
                  <strong>{m.name}</strong>
                  <small>{m.note}</small>
                </div>
              ))}
            </div>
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
