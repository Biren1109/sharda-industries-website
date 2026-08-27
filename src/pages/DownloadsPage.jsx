import { DOWNLOADS, WA_NUMBER, EMAIL } from "../data";

export default function DownloadsPage() {
  return (
    <div className="inner-page downloads-page">
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Home / Download</p>
          <h1>Documents & resources.</h1>
          <p>Request the latest version of our company documents — our team will send them straight to you.</p>
        </div>
      </section>

      <section className="downloads-section">
        <div className="wrap downloads-grid">
          {DOWNLOADS.map((d) => (
            <article className="download-card" key={d.title}>
              <span className="download-type">{d.type}</span>
              <h3>{d.title}</h3>
              <p>{d.desc}</p>
              <div className="download-actions">
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi Sharda Industries, could you please share your ${d.title}?`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp btn-small"
                >
                  Request on WhatsApp
                </a>
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Request: ${d.title}`)}`} className="text-link">
                  Email request →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
