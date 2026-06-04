import { useState, type FC, type FormEvent } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Contact: FC = () => {
  const infoRef = useScrollReveal<HTMLDivElement>({ delay: 0 });
  const formRef = useScrollReveal<HTMLDivElement>({ delay: 200 });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    location: '',
    budget: '',
    spaceType: '',
    timeline: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production, this would send data to an API
    console.log('Form submitted:', formState);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({
      name: '',
      email: '',
      phone: '',
      subject: '',
      location: '',
      budget: '',
      spaceType: '',
      timeline: '',
      message: '',
    });
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info" ref={infoRef}>
            <div className="section-label">Get In Touch</div>
            <h2 className="section-title">
              Let's Create<br />
              Something <em>Beautiful</em>
            </h2>
            <p className="section-desc" style={{ marginBottom: '2.5rem' }}>
              Ready to transform your space? We'd love to hear about your
              vision. Reach out and let's start a conversation.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-label">Visit Us</div>
              <div className="contact-detail-value">
                LIT Rd, Marartoli, Ram Nagar,
                <br />
                Nagpur, Maharashtra 440033
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-label">Working Hours</div>
              <div className="contact-detail-value">
                Monday — Saturday
                <br />
                10:00 AM — 5:00 PM
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-label">Contact</div>
              <div className="contact-detail-value">
                <a href="tel:+918999793397">+91 89997 93397</a>
                <br />
                <a href="mailto:hello@nteriors.in">
                  hello@nteriors.in
                </a>
              </div>
            </div>

            <div className="contact-social">
              <a
                href="#"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="5" />
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                title="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Pinterest"
                title="Pinterest"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.25 2.67 7.9 6.44 9.34-.09-.78-.17-1.98.04-2.83.19-.78 1.22-5.17 1.22-5.17s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.58 2.25-.87 3.5-.25 1.05.52 1.9 1.55 1.9 1.86 0 3.29-1.96 3.29-4.79 0-2.51-1.8-4.26-4.38-4.26-2.98 0-4.74 2.24-4.74 4.55 0 .9.35 1.87.78 2.4.09.1.1.2.07.3-.08.32-.25 1.05-.29 1.2-.04.19-.15.23-.35.14-1.31-.61-2.13-2.53-2.13-4.07 0-3.31 2.41-6.36 6.95-6.36 3.65 0 6.48 2.6 6.48 6.07 0 3.62-2.29 6.54-5.46 6.54-1.07 0-2.07-.55-2.41-1.21l-.66 2.5c-.24.91-.88 2.06-1.31 2.76A10 10 0 0022 12c0-5.52-4.48-10-10-10z" />
                </svg>
              </a>
              <a
                href="https://www.google.com/maps/place/Nteriors/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                title="Google Maps"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </a>
            </div>
          </div>

          <div className="contact-form-container" ref={formRef}>
            <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    id="input-name"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    id="input-email"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formState.phone}
                    onChange={handleChange}
                    id="input-phone"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Project Type"
                    value={formState.subject}
                    onChange={handleChange}
                    id="input-subject"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="location"
                    placeholder="Project Location (City / Area)"
                    value={formState.location}
                    onChange={handleChange}
                    id="input-location"
                  />
                </div>
                <div className="form-group has-select">
                  <select
                    name="budget"
                    value={formState.budget}
                    onChange={handleChange}
                    id="select-budget"
                    required
                  >
                    <option value="" disabled hidden>Estimated Budget</option>
                    <option value="Under ₹10L">Under ₹10 Lakhs</option>
                    <option value="₹10L - ₹25L">₹10 Lakhs - ₹25 Lakhs</option>
                    <option value="₹25L - ₹50L">₹25 Lakhs - ₹50 Lakhs</option>
                    <option value="₹50L+">₹50 Lakhs+</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group has-select">
                  <select
                    name="spaceType"
                    value={formState.spaceType}
                    onChange={handleChange}
                    id="select-spaceType"
                    required
                  >
                    <option value="" disabled hidden>Space Type</option>
                    <option value="Residential">Residential Design</option>
                    <option value="Commercial">Commercial Spaces</option>
                    <option value="Renovation">Renovation / Refurbishment</option>
                    <option value="Bespoke Furniture">Bespoke Furniture / Decor</option>
                  </select>
                </div>
                <div className="form-group has-select">
                  <select
                    name="timeline"
                    value={formState.timeline}
                    onChange={handleChange}
                    id="select-timeline"
                    required
                  >
                    <option value="" disabled hidden>Preferred Timeline</option>
                    <option value="Immediate">Immediate (Within 1 Month)</option>
                    <option value="1-3 Months">1 to 3 Months</option>
                    <option value="3-6 Months">3 to 6 Months</option>
                    <option value="Planning Stage">Planning Stage / Flexible</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Tell us about your dream space..."
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  required
                  id="input-message"
                />
              </div>
              <button type="submit" className="btn-submit" id="btn-submit">
                {submitted ? '✓ Message Sent!' : 'Send Message'}
                {!submitted && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
