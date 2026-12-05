import { links } from '../data.js';
import { Icon, Reveal } from './ui.jsx';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal className="contact-card">
          <div className="contact-copy">
            <p className="kicker"><span>06</span>Contact</p>
            <h2>Let's work together</h2>
            <p className="sub">
              I'm open to full-time Data Analyst, Data Scientist and ML/AI Engineer opportunities.
              The fastest way to reach me is email.
            </p>
            <div className="cta">
              <a className="btn btn-primary" href={`mailto:${links.email}`}><Icon name="fa-paper-plane" /> Send an Email</a>
              <a className="btn btn-ghost" href={links.resume} target="_blank" rel="noopener">
                <Icon name="fa-file-arrow-down" /> Resume (PDF)
              </a>
            </div>
          </div>
          <ul className="contact-list">
            <li><a href={`mailto:${links.email}`}><Icon name="fa-envelope" /><span>Email</span>{links.email}</a></li>
            <li><a href={`tel:${links.phone}`}><Icon name="fa-phone" /><span>Phone</span>{links.phoneLabel}</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noopener"><Icon brand name="fa-linkedin-in" /><span>LinkedIn</span>linkedin.com/in/mohd-anas</a></li>
            <li><a href={links.github} target="_blank" rel="noopener"><Icon brand name="fa-github" /><span>GitHub</span>github.com/anaschouhan001</a></li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
