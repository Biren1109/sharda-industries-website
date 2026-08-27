import { useState } from "react";
import { GALLERY } from "../data";
import spools from "../assets/products/spools.jpg";
import granules from "../assets/products/granules.jpg";
import ppwoven from "../assets/products/ppwoven.jpg";
import twine from "../assets/products/twine.jpg";
import rope from "../assets/products/rope.jpg";
import hdpe from "../assets/products/hdpe.jpg";

const images = { spools, granules, ppwoven, twine, rope, hdpe };

export default function GalleryPage() {
  const [active, setActive] = useState(null);

  return (
    <div className="inner-page gallery-page">
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Home / Photo Gallery</p>
          <h1>A look at our products.</h1>
          <p>A showcase of our manufacturing range — click any image to view it larger.</p>
        </div>
      </section>

      <section className="gallery-section">
        <div className="wrap">
          <div className="gallery-grid">
            {GALLERY.map((g) => (
              <button className="gallery-item" key={g.title} onClick={() => setActive(g)}>
                <img src={images[g.image]} alt={g.title} />
                <span>{g.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close">×</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={images[active.image]} alt={active.title} />
            <figcaption>{active.title}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
