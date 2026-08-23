import logo from "../assets/logo.jpg";
import { PHONE_TEL, PHONE_DISPLAY, EMAIL, ADDRESS } from "../data";
export default function Footer({navigate}){
 const go=(e,p)=>{e.preventDefault();navigate(p)};
 return <footer className="site-footer"><div className="wrap"><div className="footer-grid">
  <div className="footer-brand"><button className="brand brand-button" onClick={()=>navigate("/")}><img src={logo} alt="" className="brand-logo"/><span className="brand-text">SHARDA<span className="brand-sub">Industries</span></span></button><p>Manufacturers and suppliers of industrial threads, yarns, rope, woven products and plastic materials — based in Ahmedabad, Gujarat.</p></div>
  <div><h4>Company</h4><a href="/" onClick={e=>go(e,"/")}>Home</a><a href="/about" onClick={e=>go(e,"/about")}>About us</a><a href="/products" onClick={e=>go(e,"/products")}>Products</a><a href="/contact" onClick={e=>go(e,"/contact")}>Contact</a></div>
  <div><h4>Contact</h4><a href={`tel:${PHONE_TEL}`}>+91 {PHONE_DISPLAY}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><span>{ADDRESS}</span></div>
  <div><h4>Need a quote?</h4><p>Tell us your product, quantity and delivery requirement.</p><button className="text-link footer-link" onClick={()=>navigate("/contact")}>Start an enquiry →</button></div>
 </div><div className="foot-bottom"><span>© 2026 Sharda Industries. All rights reserved.</span><span>Stronger Threads. Stronger Future.</span></div></div></footer>
}
