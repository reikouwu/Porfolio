export default function Contact() {
  return (
    <div className="contact">
      <h2 className="section-title">Contact</h2>
      <p className="section-subtitle text-muted">
        Feel free to reach out for collaborations, project inquiries, or work opportunities.
      </p>

      <div className="contact-card">
        <div className="contact-row">
          <span className="contact-label">Email</span>
          <span className="contact-value">nicoleeiii0112@gmail.com</span>
        </div>

        <div className="contact-row">
          <span className="contact-label">GitHub</span>
          <span className="contact-value">github.com/yourprofile</span>
        </div>

        <div className="contact-row">
          <span className="contact-label">LinkedIn</span>
          <span className="contact-value">linkedin.com/in/yourprofile</span>
        </div>

        <div className="contact-row">
          <span className="contact-label">Location</span>
          <span className="contact-value">Greater Toronto Area</span>
        </div>
      </div>
    </div>
  );
}
