import heroImage from '../assets/hero-background.png';
import SectionIntro from '../components/SectionIntro';
import { cateringPackages, contactDetails } from '../data/siteData';

export default function HomePage() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero__overlay">
          <div className="container hero__content">
            <p className="eyebrow">Westminster cafe & catering</p>
            <h1>Caribbean roots. Arabic soul.</h1>
            <p className="hero__lede">
              Carab Community Cafe was born from the friendship and sisterhood of two women
              from different cultures who connected through a love of cooking.
            </p>
            <p className="hero__copy">
              Now a registered caterer for Westminster City Council with a home at the Brunel
              Happy Hub, Carab brings people together through warm hospitality, vibrant food
              and calm, beautiful service.
            </p>
            <div className="hero__actions">
              <a className="button" href="/catering">View catering</a>
              <a className="button button--ghost" href="/contact">Make an enquiry</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <SectionIntro eyebrow="Our story" title="Built on friendship, food and community.">
            <p>
              What started in home kitchens, through shared recipes and stories, has grown into
              a cafe and catering company that celebrates both heritage and everyday connection.
            </p>
            <p>
              The food reflects a meeting point: Caribbean warmth, Arabic depth, bright herbs,
              spice, slow-cooked comfort and generous plates made to be shared.
            </p>
          </SectionIntro>

          <div className="story-card">
            <div className="story-card__stat">
              <strong>Registered caterer</strong>
              <span>Westminster City Council</span>
            </div>
            <div className="story-card__stat">
              <strong>Find us at</strong>
              <span>Brunel Happy Hub cafe</span>
            </div>
            <div className="story-card__stat">
              <strong>Best contact method</strong>
              <span>Email for catering, visit for cafe service</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <SectionIntro eyebrow="Catering packages" title="Food for gatherings big and small." />
          <div className="card-grid">
            {cateringPackages.map((pkg) => (
              <article className="price-card" key={pkg.name}>
                <h3>{pkg.name}</h3>
                <p className="price-card__description">{pkg.description}</p>
                <p className="price-card__price">{pkg.price}</p>
                <p className="price-card__meta">{pkg.per}</p>
                <p className="price-card__meta">{pkg.minimum}</p>
                <ul>
                  {pkg.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-banner">
          <div>
            <p className="eyebrow">How to contact us</p>
            <h2>For catering, email is the quickest route.</h2>
            <p>
              Send your date, guest count, venue, dietary requirements and event type.
              For cafe visits, you can find us in person at the Brunel Happy Hub.
            </p>
          </div>
          <div className="contact-stack">
            <p>{contactDetails.email}</p>
            <p>{contactDetails.phone}</p>
            <a className="button" href="/contact">Open contact page</a>
          </div>
        </div>
      </section>
    </>
  );
}
