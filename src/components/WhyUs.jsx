import { WHY } from "../data";
export default function WhyUs() {
  return <section className="why"><div className="wrap"><div className="section-head light"><div><p className="eyebrow eyebrow-light">Why Sharda</p><h2>Engineered excellence in every fiber.</h2></div><p>From material selection to dispatch, we focus on the details that matter to industrial buyers.</p></div><div className="why-grid">{WHY.map((w,i)=><article key={w.code}><span className="why-number">0{i+1}</span><div className="why-icon">{w.icon}</div><h3>{w.title}</h3><p>{w.desc}</p></article>)}</div></div></section>;
}
