import { COMPANY_PAGES, WA_LINK, PHONE_TEL, PHONE_DISPLAY } from "../data";

export default function InfoPage({ navigate, slug }) {
  const page = COMPANY_PAGES[slug];
  if (!page) return null;

  return (
    <div className="inner-page info-page">
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
        </div>
      </section>

      <section className="info-blocks">
        <div className="wrap">
          {page.blocks.map((b, i) => (
            <div className="info-block" key={b.heading}>
              <span className="info-block-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2>{b.heading}</h2>
                <p>{b.text}</p>
                {b.points && (
                  <ul className="info-points">
                    {b.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">Get in touch</p>
            <h2>Have a question about this?</h2>
            <p>Talk to our team directly — no long forms, no waiting on hold.</p>
          </div>
          <div className="cta-actions">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Enquire on WhatsApp</a>
            <a href={`tel:${PHONE_TEL}`} className="btn btn-outline-light">Call {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
