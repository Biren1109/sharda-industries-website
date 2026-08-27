import { useMemo, useState } from "react";
import { PRODUCTS, FAQS, PRODUCT_CATEGORIES } from "../data";
import spools from "../assets/products/spools.jpg";
import granules from "../assets/products/granules.jpg";
import ppwoven from "../assets/products/ppwoven.jpg";
import twine from "../assets/products/twine.jpg";
import rope from "../assets/products/rope.jpg";
import hdpe from "../assets/products/hdpe.jpg";
const images={spools,granules,ppwoven,twine,rope,hdpe};

export default function ProductsPage({ navigate }) {
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All");
  const [open,setOpen]=useState(null);
  const categories=["All","Threads","Plastics","Fabrics","Rope"];
  const filtered=useMemo(()=>PRODUCTS.filter(p=>(category==="All"||p.category===category)&&`${p.name} ${p.desc}`.toLowerCase().includes(query.toLowerCase())),[query,category]);

  return <div className="inner-page products-page">
    <PageHero eyebrow="Home / Products" title="Products engineered for performance" text="High-performance materials for demanding industrial, construction, textile and packaging applications." />
    <section className="category-nav"><div className="wrap"><div className="category-nav-row">{PRODUCT_CATEGORIES.map(c=><button key={c.slug} className="category-chip" onClick={()=>navigate(`/products/${c.slug}`)}>{c.name} <span>→</span></button>)}</div></div></section>
    <section className="catalog"><div className="wrap">
      <div className="catalog-toolbar">
        <div><p className="eyebrow">Our product range</p><h2>{filtered.length} product families</h2></div>
        <div className="filters"><label className="search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..." /></label><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
      </div>
      <div className="catalog-layout">
        <div className="catalog-grid">{filtered.map(p=><article className="catalog-card" key={p.code}><div className="catalog-image"><img src={images[p.image]} alt={p.name}/><span>{p.code}</span></div><div className="catalog-body"><p className="product-category">{p.category}</p><h3>{p.name}</h3><p>{p.desc}</p><ul>{p.specs.map(s=><li key={s}>{s}</li>)}</ul><div className="card-bottom"><strong>{p.price}</strong><button onClick={()=>navigate("/contact")} className="btn btn-primary btn-small">Request Quote</button></div></div></article>)}</div>
        <aside className="catalog-sidebar"><div className="side-badge">Quality<br/><span>Focused</span></div><p className="eyebrow">Technical information</p><h3>Built to your specification.</h3><p>Need a particular grade, size, colour, packaging format or performance characteristic? Share the details with our team.</p><div className="side-points"><span>✓ Precision manufacturing</span><span>✓ Quality-focused sourcing</span><span>✓ Global delivery support</span></div><button className="text-link" onClick={()=>navigate("/contact")}>Talk to an expert →</button></aside>
      </div>
    </div></section>
    <section className="stories"><div className="wrap story-card"><div><p className="eyebrow eyebrow-light">Customer stories</p><h2>Trusted by teams that build.</h2></div><div><div className="stars">★★★★★</div><blockquote>“Consistent quality, responsive communication and dependable supply have made Sharda a reliable partner for our requirements.”</blockquote><small>Industrial procurement team · Gujarat</small></div></div></section>
    <section className="faq"><div className="wrap faq-layout"><div><p className="eyebrow">Common questions</p><h2>Need to know more?</h2><p>Have a technical question that isn't covered here? <button className="text-link" onClick={()=>navigate("/contact")}>Ask our team →</button></p></div><div>{FAQS.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setOpen(open===i?null:i)}><span>{q}</span><b>{open===i?"−":"+"}</b></button>{open===i&&<p>{a}</p>}</div>)}</div></div></section>
  </div>;
}
function PageHero({eyebrow,title,text}){return <section className="page-hero"><div className="wrap"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{text}</p></div></section>}
