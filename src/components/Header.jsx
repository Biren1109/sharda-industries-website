import { useState } from "react";
import logo from "../assets/logo.jpg";
import { WA_LINK } from "../data";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ path, navigate }) {
  const [open, setOpen] = useState(false);

  const go = (href) => {
    setOpen(false);
    navigate(href);
  };

  return (
    <header className="site-header">
      <div className="wrap nav-row">
        <button className="brand brand-button" onClick={() => go("/")} aria-label="Sharda Industries home">
          <img src={logo} alt="" className="brand-logo" />
          <span className="brand-text">SHARDA<span className="brand-sub">Industries</span></span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <button key={link.href} className={path === link.href ? "active" : ""} onClick={() => go(link.href)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-small btn-whatsapp">WhatsApp Us</a>
          <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open navigation">☰</button>
        </div>
      </div>

      {open && (
        <div className="mobile-drawer">
          <button className="drawer-close" onClick={() => setOpen(false)} aria-label="Close navigation">×</button>
          {links.map((link) => (
            <button key={link.href} className={path === link.href ? "active" : ""} onClick={() => go(link.href)}>
              {link.label}
            </button>
          ))}
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp mobile-quote">WhatsApp Us</a>
        </div>
      )}
    </header>
  );
}
