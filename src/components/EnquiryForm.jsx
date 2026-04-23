export default function EnquiryForm() {
  return (
    <form className="enquiry-form">
      <div className="form-grid">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="Your email" />
        </label>
        <label>
          Phone
          <input type="tel" name="phone" placeholder="Phone number" />
        </label>
        <label>
          Event Date
          <input type="date" name="eventDate" />
        </label>
      </div>

      <label>
        Guest Count
        <input type="number" name="guests" min="1" placeholder="Estimated guest count" />
      </label>

      <label>
        Tell us about your event
        <textarea
          name="message"
          rows="6"
          placeholder="Share your event type, location, menu needs and anything else helpful."
        />
      </label>

      <div className="form-note">
        <p>
          Best for detailed requests: email us directly with your date, guest count,
          venue and any dietary needs.
        </p>
        <a className="button" href="mailto:cateringcarab@gmail.com?subject=Catering%20Enquiry">
          Email your enquiry
        </a>
      </div>
    </form>
  );
}
