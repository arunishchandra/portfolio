import { skills } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section id="skills" className="wrap">
      <h2>Skills</h2>
      {Object.entries(skills).map(([group, list]) => (
        <div className="row" key={group}>
          <h3>{group}</h3>
          <p>{list}</p>
        </div>
      ))}
    </section>
  );
}
