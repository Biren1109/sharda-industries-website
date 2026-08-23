import { WA_LINK, PHONE_TEL, PHONE_DISPLAY } from "../data";
import spools from "../assets/products/spools.jpg";

export default function Hero({ navigate }) {
  return (
    <section className="hero" id="top">
      <div className="hero-photo"><img src={spools} alt="Industrial thread spools" /><div className="hero-scrim" /></div>
      <div className="wrap hero-content">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-light">Ahmedabad, Gujarat</p>
          <h1>Stronger threads,<br /><em>stronger future.</em></h1>
          <p className="hero-lead">Premium industrial threads, yarns, rope and plastic products — manufactured for businesses that build on consistency.</p>
          <div className="hero-ctas">
            <button onClick={() => navigate("/products")} className="btn btn-primary">Explore Products <span>→</span></button>
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-outline-light">Talk to Sales</a>
          </div>
          <div className="hero-meta"><span>✓ Premium quality</span><span>✓ Reliable supply</span><span>✓ Custom solutions</span></div>
        </div>
      </div>
    </section>
  );
}
