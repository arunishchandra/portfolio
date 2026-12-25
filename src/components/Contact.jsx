import { profile } from '../data/portfolio.js';

export default function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Let’s work together</h2>
        <p>I’m looking to grow as a frontend developer. Write to me.</p>
        <p className="links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.github && <a href={profile.github}>GitHub</a>}
          {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
        </p>
      </div>
    </footer>
  );
}
