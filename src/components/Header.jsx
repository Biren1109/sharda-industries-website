import { useState } from "react";
import logo from "../assets/logo.jpg";
import { WA_LINK, PRODUCT_CATEGORIES } from "../data";

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/vision-mission", label: "Vision & Mission" },
  { href: "/quality-policy", label: "Quality Policy" },
  { href: "/sustainability-initiatives", label: "Sustainability Initiatives" },
  { href: "/exports", label: "Exports" },
];

const productLinks = PRODUCT_CATEGORIES.map((c) => ({
  href: `/products/${c.slug}`,
  label: c.name,
}));

export default function Header({ path, navigate }) {
  const [open, setOpen] = useState(false);
  const [drawerSection, setDrawerSection] = useState(null);
  const [desktopMenu, setDesktopMenu] = useState(null);

  const go = (href) => {
    setOpen(false);
    setDrawerSection(null);
    setDesktopMenu(null);
    navigate(href);
  };

  const isCompanyActive = companyLinks.some((l) => l.href === path);
  const isProductsActive = path === "/products" || path.startsWith("/products/");

  return (
    <header className="site-header">


      <div className="wrap nav-row">
        <button className="brand brand-button" onClick={() => go("/")} aria-label="Sharda Industries home">
          <img src={logo} alt="" className="brand-logo" />
          <span className="brand-text">SHARDA<span className="brand-sub">Industries</span></span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          <button className={path === "/" ? "active" : ""} onClick={() => go("/")}>Home</button>

          <div
            className="nav-dropdown-wrap"
            onMouseEnter={() => setDesktopMenu("company")}
            onMouseLeave={() => setDesktopMenu(null)}
          >
            <button className={isCompanyActive ? "active" : ""} onClick={() => setDesktopMenu(desktopMenu === "company" ? null : "company")}>
              Sharda@Glance <span className="caret">▾</span>
            </button>
            {desktopMenu === "company" && (
              <div className="nav-dropdown">
                {companyLinks.map((l) => (
                  <button key={l.href} onClick={() => go(l.href)}>{l.label}</button>
                ))}
              </div>
            )}
          </div>

          <div
            className="nav-dropdown-wrap"
            onMouseEnter={() => setDesktopMenu("products")}
            onMouseLeave={() => setDesktopMenu(null)}
          >
            <button className={isProductsActive ? "active" : ""} onClick={() => setDesktopMenu(desktopMenu === "products" ? null : "products")}>
              Products <span className="caret">▾</span>
            </button>
            {desktopMenu === "products" && (
              <div className="nav-dropdown">
                {productLinks.map((l) => (
                  <button key={l.href} onClick={() => go(l.href)}>{l.label}</button>
                ))}
                <button className="dropdown-viewall" onClick={() => go("/products")}>View all products →</button>
              </div>
            )}
          </div>

          <button className={path === "/gallery" ? "active" : ""} onClick={() => go("/gallery")}>Photo Gallery</button>
          <button className={path === "/downloads" ? "active" : ""} onClick={() => go("/downloads")}>Download</button>
          <button className={path === "/contact" ? "active" : ""} onClick={() => go("/contact")}>Contact Us</button>
        </nav>

        <div className="nav-right">
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-small btn-whatsapp">WhatsApp Us</a>
          <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open navigation">☰</button>
        </div>
      </div>

      {open && (
        <div className="mobile-drawer">
          <button className="drawer-close" onClick={() => setOpen(false)} aria-label="Close navigation">×</button>

          <button className={path === "/" ? "active" : ""} onClick={() => go("/")}>Home</button>

          <div className="drawer-accordion">
            <button className="drawer-accordion-head" onClick={() => setDrawerSection(drawerSection === "company" ? null : "company")}>
              Sharda@Glance <b>{drawerSection === "company" ? "−" : "+"}</b>
            </button>
            {drawerSection === "company" && (
              <div className="drawer-accordion-body">
                {companyLinks.map((l) => (
                  <button key={l.href} className={path === l.href ? "active" : ""} onClick={() => go(l.href)}>{l.label}</button>
                ))}
              </div>
            )}
          </div>

          <div className="drawer-accordion">
            <button className="drawer-accordion-head" onClick={() => setDrawerSection(drawerSection === "products" ? null : "products")}>
              Products <b>{drawerSection === "products" ? "−" : "+"}</b>
            </button>
            {drawerSection === "products" && (
              <div className="drawer-accordion-body">
                {productLinks.map((l) => (
                  <button key={l.href} className={path === l.href ? "active" : ""} onClick={() => go(l.href)}>{l.label}</button>
                ))}
                <button onClick={() => go("/products")}>View all products →</button>
              </div>
            )}
          </div>

          <button className={path === "/gallery" ? "active" : ""} onClick={() => go("/gallery")}>Photo Gallery</button>
          <button className={path === "/downloads" ? "active" : ""} onClick={() => go("/downloads")}>Download</button>
          <button className={path === "/contact" ? "active" : ""} onClick={() => go("/contact")}>Contact Us</button>

          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp mobile-quote">WhatsApp Us</a>
        </div>
      )}
    </header>
  );
}
