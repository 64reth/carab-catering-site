import EnquiryForm from '../components/EnquiryForm';
import SectionIntro from '../components/SectionIntro';
import { contactDetails } from '../data/siteData';

export default function ContactPage() {
  return (
    <section className="section page-top">
      <div className="container split-panel">
        <div>
          <SectionIntro eyebrow="Contact" title="Let’s make contact simple.">
            <p>
              For catering requests, email is best because it lets you include all the practical
              details in one place. For cafe visits, come by the Brunel Happy Hub.
            </p>
          </SectionIntro>

          <div className="contact-card">
            <h3>Email</h3>
            <p>{contactDetails.email}</p>
            <h3>Phone</h3>
            <p>{contactDetails.phone}</p>
            <h3>Address</h3>
            {contactDetails.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <EnquiryForm />
      </div>
    </section>
  );
}
