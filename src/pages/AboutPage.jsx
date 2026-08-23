import { STATS, PHONE_TEL, PHONE_DISPLAY, EMAIL, ADDRESS } from "../data";

const milestones=[
 ["2000s","Expanding capabilities","The product portfolio grows across industrial threads, yarns, rope and packaging materials."],
 ["2010s","Building partnerships","Long-term relationships with industrial buyers expand the company's reach."],
 ["2020s","Ready for the next chapter","A broader product range and customer-first approach support growing requirements."],
 ["Today","Stronger future","Sharda continues to focus on quality, dependable supply and practical solutions."],
];

export default function AboutPage(){
 return <div className="inner-page about-page">
  <section className="about-hero"><div className="about-hero-overlay"/><div className="wrap"><p className="eyebrow eyebrow-light">Based in Ahmedabad, Gujarat</p><h1>Stronger threads,<br/><em>stronger future.</em></h1><p>Built in Ahmedabad. Driven by consistency. Focused on helping businesses build better.</p></div></section>
   <section className="story-section"><div className="wrap story-layout"><div><p className="eyebrow">Our story</p><h2>Three decades of learning what reliability really means.</h2></div><div><p className="lead-copy">Sharda Industries delivers high-quality industrial materials for businesses that cannot compromise on consistency.</p><p>From threads and yarns to woven products, rope and plastic materials, our approach is simple: understand the application, maintain dependable standards and make it easy for customers to get what they need.</p><p>We are based in Ahmedabad, Gujarat, with a growing network of customers and supply relationships built through responsive service and long-term trust.</p></div></div></section>
   <section className="stats-band"><div className="wrap stats-four">{STATS.map(([n,l])=><div key={l}><strong>{n}</strong><span>{l}</span></div>)}</div></section>
   <section className="values-section"><div className="wrap"><div className="section-head"><div><p className="eyebrow">What guides us</p><h2>Our mission, values and promise.</h2></div><p>Good industrial partnerships are built on clear communication, repeatable quality and accountability.</p></div><div className="values-grid"><article><span>01</span><h3>Quality first</h3><p>We keep quality and consistency at the centre of material selection and production.</p></article><article><span>02</span><h3>Customer focused</h3><p>We listen to the application before recommending a product or specification.</p></article><article><span>03</span><h3>Dependable supply</h3><p>We value clear commitments and reliable coordination from enquiry through dispatch.</p></article></div></div></section>
   <section className="timeline-section"><div className="wrap"><p className="eyebrow">Our journey</p><h2>Milestones that shaped us.</h2><div className="timeline">{milestones.map(([year,title,text])=><div className="timeline-item" key={year}><span>{year}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>
   <section className="promise-section"><div className="wrap promise"><div><p className="eyebrow eyebrow-light">Looking ahead</p><h2>A stronger future is built one reliable partnership at a time.</h2></div><div><p>Our goal is to keep expanding our product capabilities while making the buying experience simpler for industrial customers.</p><a href={`tel:${PHONE_TEL}`} className="btn btn-primary">Talk to our team</a></div></div></section>
   <section className="contact-mini"><div className="wrap mini-grid"><div><p className="eyebrow">Visit / contact</p><h2>Let's build something stronger.</h2></div><div><p>{ADDRESS}</p><a href={`tel:${PHONE_TEL}`}>+91 {PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div></section>
 </div>
}
