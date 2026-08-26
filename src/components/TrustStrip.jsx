const ITEMS = [
  ["✦", "Premium Quality", "ISO-minded quality standards"],
  ["◌", "Durability", "Built to perform longer"],
  ["↗", "Reliability", "On-time supply coordination"],
];
export default function TrustStrip() {
  return <section className="trust"><div className="wrap trust-grid">{ITEMS.map(([icon, title, text]) => <div className="trust-item" key={title}><span className="trust-icon">{icon}</span><div><strong>{title}</strong><small>{text}</small></div></div>)}</div></section>;
}
