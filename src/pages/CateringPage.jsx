import SectionIntro from '../components/SectionIntro';
import EnquiryForm from '../components/EnquiryForm';
import { cateringPackages } from '../data/siteData';

export default function CateringPage() {
  return (
    <section className="section page-top">
      <div className="container">
        <SectionIntro eyebrow="Catering" title="Tiered menus priced per head.">
          <p>
            Designed for meetings, celebrations, community events and private gatherings.
            These packages are a clean starting point and can be tailored to your event.
          </p>
        </SectionIntro>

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

        <div className="section split-panel">
          <SectionIntro eyebrow="Enquiries" title="Tell us what you need.">
            <p>
              Share your event date, guest count, location and any dietary requirements.
              We can then suggest the best package and next steps.
            </p>
          </SectionIntro>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
