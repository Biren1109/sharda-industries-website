import { useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, ADDRESS, WA_LINK, PRODUCTS } from "../data";

export default function ContactPage() {
  const [sent,setSent]=useState(false);
  const submit=(e)=>{e.preventDefault();setSent(true)};
  return <div className="inner-page contact-page">
    <section className="page-hero contact-hero"><div className="wrap"><p className="eyebrow">Home / Contact & Quote</p><h1>Get your quote.</h1><p>Tell us what you need and we'll help you find the right material, specification and supply option.</p></div></section>
    <section className="quote-section"><div className="wrap quote-layout">
      <div className="quote-form-wrap"><p className="eyebrow">Request a custom quote</p><h2>Let's talk requirements.</h2><p className="form-intro">Complete the form and we'll respond within one business day.</p>
      {sent ? <div className="success-card"><span>✓</span><h3>Request received.</h3><p>Thanks for reaching out. We'll review your requirement and get back to you shortly.</p><button className="text-link" onClick={()=>setSent(false)}>Submit another request →</button></div> :
      <form className="quote-form" onSubmit={submit}>
        <div className="form-grid"><label>Company name<input required placeholder="Your company" /></label><label>Contact person<input required placeholder="Full name" /></label><label>Business email<input required type="email" placeholder="name@company.com" /></label><label>Phone number<input required type="tel" placeholder="+91..." /></label><label>Product selection<select required defaultValue=""><option value="" disabled>Select a product</option>{PRODUCTS.map(p=><option key={p.code}>{p.name}</option>)}</select></label><label>Required quantity<input required placeholder="e.g. 500 kg" /></label><label>Delivery location<input required placeholder="City / State / Country" /></label><label>Special requirements<textarea placeholder="Grade, colour, dimensions, packaging, application..." rows="4" /></label></div>
        <label className="privacy"><input type="checkbox" required /> I agree that my information may be used to respond to this enquiry.</label><button className="btn btn-primary submit-btn">Submit request →</button>
      </form>}
      </div>
      <aside className="contact-side"><p className="eyebrow">Talk to our team</p><h2>We're here to help.</h2><p>Choose the channel that works best for you.</p>
        <a className="contact-card" href={`tel:${PHONE_TEL}`}><span className="contact-icon">↗</span><div><small>Call us</small><strong>+91 {PHONE_DISPLAY}</strong><em>Speak with sales</em></div></a>
        <a className="contact-card" href={WA_LINK} target="_blank" rel="noreferrer"><span className="contact-icon">◌</span><div><small>WhatsApp</small><strong>Chat with our team</strong><em>Fastest for enquiries</em></div></a>
        <a className="contact-card" href={`mailto:${EMAIL}`}><span className="contact-icon">@</span><div><small>Email</small><strong>{EMAIL}</strong><em>For detailed requirements</em></div></a>
        <div className="office-info"><small>Manufacturing unit</small><p>{ADDRESS}</p><small>Business hours</small><p>Mon–Sat · 9:00 AM–6:00 PM</p></div>
      </aside>
    </div></section>
    <section className="map-section"><div className="wrap map-wrap"><div><p className="eyebrow">Find us</p><h2>Our manufacturing unit.</h2><p>{ADDRESS}</p></div><div className="map-card"><iframe title="Sharda Industries location" src="https://www.google.com/maps?q=Odhav%20Industrial%20Area%2C%20Ahmedabad%2C%20Gujarat%2C%20India&output=embed" loading="lazy" /></div></div></section>
  </div>
}
