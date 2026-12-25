import { projects } from '../data/portfolio.js';

export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <h2>Projects</h2>
      {projects.map((p) => (
        <article className="row" key={p.name}>
          <h3>{p.name}</h3>
          <div>
            <p>{p.text}</p>
            <small>{p.tags}</small>
            <p className="links">
              {p.live && <a href={p.live}>View live site</a>}
              {p.code && <a href={p.code}>View code</a>}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
