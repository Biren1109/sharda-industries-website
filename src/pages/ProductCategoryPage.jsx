import { PRODUCT_CATEGORIES, PRODUCTS, WA_LINK, PHONE_TEL, PHONE_DISPLAY } from "../data";
import spools from "../assets/products/spools.jpg";
import granules from "../assets/products/granules.jpg";
import ppwoven from "../assets/products/ppwoven.jpg";
import twine from "../assets/products/twine.jpg";
import rope from "../assets/products/rope.jpg";
import hdpe from "../assets/products/hdpe.jpg";

const images = { spools, granules, ppwoven, twine, rope, hdpe };

export default function ProductCategoryPage({ navigate, slug }) {
  const cat = PRODUCT_CATEGORIES.find((c) => c.slug === slug);

  if (!cat) {
    return (
      <div className="inner-page">
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">Home / Products</p>
            <h1>Category not found</h1>
            <p>That product category doesn't exist.</p>
            <button className="btn btn-primary" onClick={() => navigate("/products")} style={{ marginTop: 24 }}>
              View all products →
            </button>
          </div>
        </section>
      </div>
    );
  }

  const related = PRODUCTS.filter((p) => p.category === cat.category);

  return (
    <div className="inner-page category-page">
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Home / Products / {cat.name}</p>
          <h1>{cat.name}</h1>
          <p>{cat.tagline}</p>
        </div>
      </section>

      <section className="category-detail">
        <div className="wrap category-detail-layout">
          <div className="category-image">
            <img src={images[cat.image]} alt={cat.name} />
          </div>
          <div className="category-copy">
            <p className="eyebrow">Overview</p>
            <h2>{cat.tagline}</h2>
            <p>{cat.description}</p>
            <ul className="info-points">
              {cat.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="cta-actions">
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp">Enquire on WhatsApp</a>
              <button className="btn btn-primary" onClick={() => navigate("/contact")}>Request a Quote</button>
            </div>
          </div>
        </div>
      </section>

      <section className="catalog">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Related products</p>
              <h2>Products in this category.</h2>
            </div>
            <button className="text-link" onClick={() => navigate("/products")}>View all products <span>→</span></button>
          </div>
          <div className="catalog-grid">
            {related.map((p) => (
              <article className="catalog-card" key={p.code}>
                <div className="catalog-image">
                  <img src={images[p.image]} alt={p.name} />
                  <span>{p.code}</span>
                </div>
                <div className="catalog-body">
                  <p className="product-category">{p.category}</p>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <ul>
                    {p.specs.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div className="card-bottom">
                    <strong>{p.price}</strong>
                    <button onClick={() => navigate("/contact")} className="btn btn-primary btn-small">Request Quote</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">Need this in a specific spec?</p>
            <h2>Let's talk about your requirement.</h2>
            <p>Share your grade, dimension or quantity and we'll get back with pricing and lead time.</p>
          </div>
          <div className="cta-actions">
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp">Chat on WhatsApp</a>
            <a href={`tel:${PHONE_TEL}`} className="btn btn-outline-light">Call {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
