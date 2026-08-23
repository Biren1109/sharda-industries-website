import { PRODUCTS } from "../data";
import spools from "../assets/products/spools.jpg";
import granules from "../assets/products/granules.jpg";
import ppwoven from "../assets/products/ppwoven.jpg";

const images = { spools, granules, ppwoven };

export default function Products({ navigate }) {
  const featured = PRODUCTS.slice(0, 3);
  return (
    <section className="products-home" id="products">
      <div className="wrap">
        <div className="section-head">
          <div><p className="eyebrow">Our range</p><h2>Product lines built for performance.</h2></div>
          <button className="text-link" onClick={() => navigate("/products")}>View all products <span>→</span></button>
        </div>
        <div className="product-showcase">
          {featured.map((p, i) => (
            <article className="product-card" key={p.code}>
              <div className="product-image"><img src={images[p.image]} alt={p.name} /><span>{String(i + 1).padStart(2, "0")}</span></div>
              <div className="product-card-body">
                <p className="product-category">{p.category}</p>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <button onClick={() => navigate("/products")} className="text-link">Explore range <span>→</span></button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
