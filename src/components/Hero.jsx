import { profile } from '../data/portfolio.js';

export default function Hero() {
  return (
    <header id="top" className="hero wrap">
      <div>
        <h1>Arunish<br />Chandra</h1>
        <p className="role">{profile.role}</p>
        <p>{profile.intro}</p>
        <a className="button" href={`mailto:${profile.email}`}>Email me</a>
        {profile.resume && <a className="button ghost" href={profile.resume} download>Download resume</a>}
      </div>
      <img src="./profile.jpg" alt="Arunish Chandra" />
    </header>
  );
}
