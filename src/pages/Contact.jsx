import { useState } from "react";
import { solutions } from "../data/solutions";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire this to your backend, form service (Formspree, Basin, etc.)
    // or an email API. For now it confirms locally.
    setSent(true);
  };

  return (
    <main>
      <div className="wrap contact-grid">
        <aside className="contact-aside">
          <p className="eyebrow">Contact</p>
          <h1 className="display">Tell us what should work better</h1>
          <p>
            Describe the workflow, the system, or the spreadsheet that's
            holding things up. We'll reply within one business day — in
            Amharic or English, whichever you prefer — with a short set of
            questions and a proposed first call.
          </p>
          <div className="contact-channels">
            <a href="mailto:hello@xyz.example">hello@xyz.example</a>
            <a href="tel:+251900000000">+251 90 000 0000</a>
            <span>Bole, Addis Ababa, Ethiopia</span>
          </div>
        </aside>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" required autoComplete="organization" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="email">Work email</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="interest">What are you looking to build?</label>
            <select id="interest" name="interest" defaultValue="">
              <option value="" disabled>
                Choose a solution area
              </option>
              {solutions.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} — {s.name}
                </option>
              ))}
              <option value="unsure">Not sure yet</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="message">The problem, in your words</label>
            <textarea
              id="message"
              name="message"
              placeholder="e.g. Our loan approvals take three weeks and live in email threads…"
              required
            />
          </div>
          {sent ? (
            <p className="form-success" role="status">
              Message received. We'll get back to you within one business day.
            </p>
          ) : (
            <button type="submit" className="btn btn-primary" style={{ justifySelf: "start" }}>
              Send message <span className="arrow">→</span>
            </button>
          )}
          <p className="form-note">
            We only use these details to reply to you. No newsletters, no CRM
            drip campaigns.
          </p>
        </form>
      </div>
    </main>
  );
}
