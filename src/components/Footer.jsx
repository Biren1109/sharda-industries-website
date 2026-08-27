import logo from "../assets/logo.jpg";
import { PHONE_TEL, PHONE_DISPLAY, EMAIL, ADDRESS, PRODUCT_CATEGORIES } from "../data";

export default function Footer({ navigate }) {
  const go = (e, p) => {
    e.preventDefault();
    navigate(p);
  };
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <button className="brand brand-button" onClick={() => navigate("/")}>
              <img src={logo} alt="" className="brand-logo" />
              <span className="brand-text">SHARDA<span className="brand-sub">Industries</span></span>
            </button>
            <p>Manufacturers and suppliers of industrial threads, yarns, rope, woven products and plastic materials — based in Ahmedabad, Gujarat.</p>

          </div>

          <div>
            <h4>Sharda@Glance</h4>
            <a href="/about" onClick={(e) => go(e, "/about")}>About Us</a>
            <a href="/infrastructure" onClick={(e) => go(e, "/infrastructure")}>Infrastructure</a>
            <a href="/vision-mission" onClick={(e) => go(e, "/vision-mission")}>Vision & Mission</a>
            <a href="/quality-policy" onClick={(e) => go(e, "/quality-policy")}>Quality Policy</a>
            <a href="/sustainability-initiatives" onClick={(e) => go(e, "/sustainability-initiatives")}>Sustainability</a>
            <a href="/exports" onClick={(e) => go(e, "/exports")}>Exports</a>
          </div>

          <div>
            <h4>Products</h4>
            {PRODUCT_CATEGORIES.map((c) => (
              <a key={c.slug} href={`/products/${c.slug}`} onClick={(e) => go(e, `/products/${c.slug}`)}>{c.name}</a>
            ))}
            <a href="/gallery" onClick={(e) => go(e, "/gallery")}>Photo Gallery</a>
            <a href="/downloads" onClick={(e) => go(e, "/downloads")}>Download</a>
          </div>

          <div>
            <h4>Contact</h4>
            <a href={`tel:${PHONE_TEL}`}>+91 {PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>{ADDRESS}</span>
            <button className="text-link footer-link" onClick={() => navigate("/contact")}>Start an enquiry →</button>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Sharda Industries. All rights reserved.</span>
          <span>Stronger Threads. Stronger Future.</span>
        </div>
      </div>
    </footer>
  );
}
